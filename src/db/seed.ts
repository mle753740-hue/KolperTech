import * as dotenv from 'dotenv';
import { eq, and } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema.ts';
import { buildPoolConfig } from './config.ts';
import { COMPARISON_PRODUCTS } from '../data/products.ts';
import type { ComparisonProduct } from '../data/types.ts';

dotenv.config();

// Ánh xạ chính xác dòng sản phẩm, năm phát hành, thị trường & mã SKU cho 10 laptop thật hiện có
// Không tự bịa thông số hay mã model không có trong dữ liệu gốc
const LAPTOP_METADATA: Record<
  string,
  {
    seriesSlug: string;
    seriesName: string;
    releaseYear: number | null;
    generation: string | null;
    sku: string;
    marketCode: string;
    brandWebsite: string;
  }
> = {
  'apple-macbook-air-13-m4-2025': {
    seriesSlug: 'macbook-air',
    seriesName: 'MacBook Air',
    releaseYear: 2025,
    generation: 'M4',
    sku: '',
    marketCode: 'GLOBAL',
    brandWebsite: 'https://www.apple.com',
  },
  'apple-macbook-pro-14-m4-2024': {
    seriesSlug: 'macbook-pro',
    seriesName: 'MacBook Pro',
    releaseYear: 2024,
    generation: 'M4',
    sku: '',
    marketCode: 'GLOBAL',
    brandWebsite: 'https://www.apple.com',
  },
  'lenovo-thinkpad-x1-carbon-g13-21nx005wya': {
    seriesSlug: 'thinkpad',
    seriesName: 'ThinkPad',
    releaseYear: null,
    generation: 'Gen 13 Aura Edition',
    sku: '21NX005WYA',
    marketCode: 'GLOBAL',
    brandWebsite: 'https://www.lenovo.com',
  },
  'lenovo-yoga-slim-7-14q8x9-83ed0008mx': {
    seriesSlug: 'yoga',
    seriesName: 'Yoga',
    releaseYear: null,
    generation: '14Q8X9 (Yoga Slim 7x Gen 9)',
    sku: '83ED0008MX',
    marketCode: 'MX',
    brandWebsite: 'https://www.lenovo.com',
  },
  'asus-zenbook-s-14-ux5406aa': {
    seriesSlug: 'zenbook',
    seriesName: 'Zenbook',
    releaseYear: null,
    generation: 'S 14 (UX5406AA)',
    sku: 'UX5406AA',
    marketCode: 'GLOBAL',
    brandWebsite: 'https://www.asus.com',
  },
  'lenovo-yoga-slim-7-14ill10-83jx00exin': {
    seriesSlug: 'yoga',
    seriesName: 'Yoga',
    releaseYear: null,
    generation: '14ILL10 (Aura Edition)',
    sku: '83JX00EXIN',
    marketCode: 'IN',
    brandWebsite: 'https://www.lenovo.com',
  },
  'lenovo-thinkpad-t14s-g6-21qx00qsth': {
    seriesSlug: 'thinkpad',
    seriesName: 'ThinkPad',
    releaseYear: null,
    generation: 'Gen 6 (Intel)',
    sku: '21QX00QSTH',
    marketCode: 'TH',
    brandWebsite: 'https://www.lenovo.com',
  },
  'acer-swift-go-14-ai-sfg14-01-x006': {
    seriesSlug: 'swift',
    seriesName: 'Swift',
    releaseYear: null,
    generation: 'Go 14 AI',
    sku: 'SFG14-01-X006',
    marketCode: 'US',
    brandWebsite: 'https://www.acer.com',
  },
  'hp-omnibook-ultra-flip-14-fh0047nr': {
    seriesSlug: 'omnibook',
    seriesName: 'OmniBook',
    releaseYear: null,
    generation: 'Ultra Flip 14',
    sku: 'AA3B6UA#ABA',
    marketCode: 'US',
    brandWebsite: 'https://www.hp.com',
  },
  'acer-swift-go-14-sfg14-72-72yk': {
    seriesSlug: 'swift',
    seriesName: 'Swift',
    releaseYear: null,
    generation: 'Go 14',
    sku: 'SFG14-72-72YK',
    marketCode: 'US',
    brandWebsite: 'https://www.acer.com',
  },
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Chỉ trích xuất giá trị số khi chuỗi nguồn có căn cứ rõ ràng; tuyệt đối không suy đoán cho model nhiều cấu hình
export function parseDisplaySizeInches(text?: string | null): string | null {
  if (!text) return null;
  const match = text.match(/(\d{2}(?:\.\d{1,2})?)\s*(?:-?\s*inch|"|″|in\b)/i);
  return match ? Number(match[1]).toFixed(2) : null;
}

/**
 * Lấy tần số quét số (Hz). Với màn hình biến thiên (ví dụ "48–120 Hz" hoặc "adaptive up to 120 Hz"),
 * lưu giá trị tối đa công bố tường minh để phục vụ lọc; chuỗi hiển thị gốc vẫn giữ nguyên không đổi.
 */
export function parseExactSingleRefreshHz(text?: string | null): number | null {
  if (!text) return null;
  // Loại trừ các chuỗi mô tả nhiều tùy chọn màn hình không xác định SKU
  if (/\b(?:varies by|tùy theo|configurable|tùy chọn)\b/i.test(text)) return null;

  const rangeMatch = text.match(/\b(\d{2,3})\s*[-–]\s*(\d{2,3})\s*Hz\b/i);
  if (rangeMatch) return Number(rangeMatch[2]);

  const upToMatch = text.match(/\b(?:up to|tối đa)\s*(\d{2,3})\s*Hz\b/i);
  if (upToMatch) return Number(upToMatch[1]);

  const singleMatch = text.match(/^\s*(\d{2,3})\s*Hz\b/i);
  return singleMatch ? Number(singleMatch[1]) : null;
}

/**
 * Lấy trọng lượng (gram). Cho phép tiền tố "Approx." / "Starting at" khi chỉ có MỘT con số duy nhất;
 * giữ NULL nếu là khoảng giá trị (ví dụ "1.2–1.4 kg") hoặc phụ thuộc cấu hình không xác định.
 */
export function parseExactSingleWeightG(text?: string | null): number | null {
  if (!text) return null;
  if (/\b(?:varies by|tùy theo)\b/i.test(text)) return null;
  // Chặn khoảng trọng lượng (ví dụ "1.2–1.4 kg" hoặc "1200-1400 g")
  if (/\d+(?:\.\d+)?\s*(?:kg|g)?\s*[-–]\s*\d+(?:\.\d+)?\s*(?:kg|g)\b/i.test(text)) return null;

  const normalized = text
    .trim()
    .replace(/^(?:approx\.?|approximately|starting at|khoảng|từ)\s+/i, '');

  const kgMatch = normalized.match(/^(\d+(?:\.\d{1,3})?)\s*kg\b/i);
  if (kgMatch) return Math.round(Number(kgMatch[1]) * 1000);

  const gMatch = normalized.match(/^(\d{3,4})\s*g\b/i);
  return gMatch ? Number(gMatch[1]) : null;
}

export function parseExactBatteryWh(text?: string | null): string | null {
  if (!text) return null;
  const match = text.match(/(\d{2,3}(?:\.\d{1,2})?)\s*Wh\b/i);
  return match ? Number(match[1]).toFixed(2) : null;
}

/**
 * Lấy dung lượng RAM (GB) khi SKU chỉ có MỘT mức dung lượng duy nhất.
 * Không loại bỏ chuỗi chỉ vì tên chuẩn RAM chứa dấu gạch nối (ví dụ LPDDR5X-8533, LPDDR5x-8448).
 * Giữ NULL với các model liệt kê nhiều tùy chọn RAM (configurable, varies by, up to, "16 GB, 24 GB, or 32 GB"...).
 */
export function parseExactRamGb(text?: string | null): number | null {
  if (!text) return null;
  if (/\b(?:up to|tối đa|configurable|tùy chọn|varies by|tùy theo)\b/i.test(text)) return null;

  // Tìm toàn bộ các giá trị dung lượng GB trong chuỗi (tránh nhầm tốc độ MT/s như LPDDR5X-8533)
  const sanitized = text.replace(/\b(?:LP)?DDR\d[a-zA-Z]*-\d{3,5}\b/gi, '');
  const capacityMatches = [...sanitized.matchAll(/\b(\d{1,3})\s*GB\b/gi)];
  if (capacityMatches.length !== 1) return null;

  // Nếu có thêm mẫu liệt kê như "16 / 32 GB"
  if (/\b\d{1,3}\s*(?:\/|\bor\b|\bhoặc\b)\s*\d{1,3}\s*GB\b/i.test(sanitized)) return null;

  return Number(capacityMatches[0][1]);
}

export function parseExactStorageGb(text?: string | null): number | null {
  if (!text) return null;
  if (/\b(?:up to|tối đa|configurable|tùy chọn|varies by|tùy theo)\b/i.test(text)) return null;

  // Loại bỏ ký hiệu chuẩn kích thước SSD như M.2-2280 hoặc PCIe 4.0 x4
  const sanitized = text.replace(/\bM\.2-\d{4}\b/gi, '');
  const tbMatches = [...sanitized.matchAll(/\b(\d+(?:\.\d)?)\s*TB\b/gi)];
  const gbMatches = [...sanitized.matchAll(/\b(\d{3,4})\s*GB\b/gi)];

  if (tbMatches.length + gbMatches.length !== 1) return null;
  if (/\b\d+(?:\.\d)?\s*(?:\/|\bor\b|\bhoặc\b)\s*\d+(?:\.\d)?\s*(?:GB|TB)\b/i.test(sanitized)) {
    return null;
  }

  if (tbMatches.length === 1) return Math.round(Number(tbMatches[0][1]) * 1024);
  return Number(gbMatches[0][1]);
}

function computeMissingFields(product: ComparisonProduct): string[] {
  const missing: string[] = [];
  const coreKeys = [
    'processor',
    'graphics',
    'ram',
    'storage',
    'displaySize',
    'resolution',
    'displayTech',
    'refreshRate',
    'battery',
    'weight',
    'connectivity',
    'os',
  ];
  for (const key of coreKeys) {
    if (!product.specs[key]) missing.push(key);
  }
  const detailedPendingFields = [
    'cpuCores',
    'cpuThreads',
    'cpuBaseClockGhz',
    'cpuBoostClockGhz',
    'cpuCacheMb',
    'cpuTdpW',
    'gpuVramGb',
    'gpuTgpW',
    'ramUpgradeable',
    'storageSlots',
    'brightnessNits',
    'colorGamut',
    'dimensionsMm',
    'chassisMaterial',
    'chargerWattageW',
    'testedBatteryLifeHours',
    'pricing',
  ];
  missing.push(...detailedPendingFields);
  return missing;
}

async function runSeed() {
  const adminUser = process.env['SQL_ADMIN_USER']?.trim();
  const adminPassword = process.env['SQL_ADMIN_PASSWORD'];

  if (!process.env['DATABASE_URL'] && (!process.env['SQL_HOST'] || !process.env['SQL_DB_NAME'])) {
    throw new Error('Missing DATABASE_URL or SQL_HOST/SQL_DB_NAME.');
  }

  const pool = new Pool(
    buildPoolConfig({
      ...(adminUser ? { user: adminUser } : {}),
      ...(adminPassword ? { password: adminPassword } : {}),
      max: 4,
    })
  );
  const db = drizzle(pool, { schema });

  const realLaptops = COMPARISON_PRODUCTS.filter(
    (item) => item.category === 'laptops' && item.dataStatus !== 'demo'
  );

  let migratedCount = 0;
  let sourcesUpserted = 0;
  let citationsInserted = 0;
  let numericSpecsSynced = 0;

  try {
    for (const laptop of realLaptops) {
      const meta = LAPTOP_METADATA[laptop.id];
      if (!meta) {
        console.warn(`Skipping laptop without migration metadata: ${laptop.id}`);
        continue;
      }

      const brandSlug = slugify(laptop.brand.en);
      await db
        .insert(schema.brands)
        .values({
          slug: brandSlug,
          name: laptop.brand.en,
          websiteUrl: meta.brandWebsite,
          isActive: true,
        })
        .onConflictDoNothing({ target: schema.brands.slug });

      const [brandRow] = await db
        .select()
        .from(schema.brands)
        .where(eq(schema.brands.slug, brandSlug))
        .limit(1);
      if (!brandRow) throw new Error(`Failed to resolve brand row for ${brandSlug}`);

      await db
        .insert(schema.productSeries)
        .values({
          brandId: brandRow.id,
          category: 'laptops',
          slug: meta.seriesSlug,
          name: meta.seriesName,
        })
        .onConflictDoNothing({
          target: [
            schema.productSeries.brandId,
            schema.productSeries.category,
            schema.productSeries.slug,
          ],
        });

      const [seriesRow] = await db
        .select()
        .from(schema.productSeries)
        .where(
          and(
            eq(schema.productSeries.brandId, brandRow.id),
            eq(schema.productSeries.category, 'laptops'),
            eq(schema.productSeries.slug, meta.seriesSlug)
          )
        )
        .limit(1);
      if (!seriesRow) throw new Error(`Failed to resolve series row for ${meta.seriesSlug}`);

      const firstSource = laptop.verification?.sources[0] ?? null;

      await db
        .insert(schema.laptopModels)
        .values({
          seriesId: seriesRow.id,
          slug: laptop.id,
          modelName: laptop.name.en,
          generation: meta.generation,
          releaseYear: meta.releaseYear,
          officialPageUrl: firstSource?.url ?? null,
          imageUrl: laptop.image ?? null,
          imageAltEn: laptop.imageAlt.en,
          imageAltVi: laptop.imageAlt.vi,
          imageSourceName: laptop.imageSource?.sourceName ?? null,
          imageSourceUrl: laptop.imageSource?.sourceUrl ?? null,
          imageLicenseNoteEn: laptop.imageSource?.licenseNote.en ?? null,
          imageLicenseNoteVi: laptop.imageSource?.licenseNote.vi ?? null,
          imageVerifiedAt: laptop.imageSource?.verifiedAt ?? null,
          status: 'active',
        })
        .onConflictDoNothing({ target: schema.laptopModels.slug });

      const [modelRow] = await db
        .select()
        .from(schema.laptopModels)
        .where(eq(schema.laptopModels.slug, laptop.id))
        .limit(1);
      if (!modelRow) throw new Error(`Failed to resolve laptop model row for ${laptop.id}`);

      const verificationStatus =
        laptop.dataStatus === 'verified' ? 'verified' : 'partially_verified';
      const missingFields = computeMissingFields(laptop);
      const modelNumber = laptop.modelCode ?? laptop.id;

      await db
        .insert(schema.laptopConfigurations)
        .values({
          modelId: modelRow.id,
          brandId: brandRow.id,
          slug: laptop.id,
          configLabel: laptop.name.en,
          modelNumber,
          sku: meta.sku,
          marketCode: meta.marketCode,
          verificationStatus,
          verificationNoteEn: laptop.verification?.verificationNote?.en ?? null,
          verificationNoteVi: laptop.verification?.verificationNote?.vi ?? null,
          skuStatusNoteEn: laptop.verification?.skuStatusNote?.en ?? null,
          skuStatusNoteVi: laptop.verification?.skuStatusNote?.vi ?? null,
          missingFields,
          lastVerifiedAt: firstSource?.verifiedAt ?? null,
        })
        .onConflictDoNothing({ target: schema.laptopConfigurations.slug });

      const [configRow] = await db
        .select()
        .from(schema.laptopConfigurations)
        .where(eq(schema.laptopConfigurations.slug, laptop.id))
        .limit(1);
      if (!configRow) throw new Error(`Failed to resolve laptop config row for ${laptop.id}`);

      const s = laptop.specs;
      const parsedRamGb = parseExactRamGb(s.ram?.en);
      const parsedStorageGb = parseExactStorageGb(s.storage?.en);
      const parsedDisplayIn = parseDisplaySizeInches(s.displaySize?.en);
      const parsedRefreshHz = parseExactSingleRefreshHz(s.refreshRate?.en);
      const parsedBatteryWh = parseExactBatteryWh(s.battery?.en);
      const parsedWeightG = parseExactSingleWeightG(s.weight?.en);

      await db
        .insert(schema.laptopSpecs)
        .values({
          configurationId: configRow.id,
          cpuDisplayEn: s.processor?.en ?? null,
          cpuDisplayVi: s.processor?.vi ?? null,
          gpuDisplayEn: s.graphics?.en ?? null,
          gpuDisplayVi: s.graphics?.vi ?? null,
          ramCapacityGb: parsedRamGb,
          ramDisplayEn: s.ram?.en ?? null,
          ramDisplayVi: s.ram?.vi ?? null,
          storageCapacityGb: parsedStorageGb,
          storageDisplayEn: s.storage?.en ?? null,
          storageDisplayVi: s.storage?.vi ?? null,
          displaySizeIn: parsedDisplayIn,
          displaySizeEn: s.displaySize?.en ?? null,
          displaySizeVi: s.displaySize?.vi ?? null,
          resolutionEn: s.resolution?.en ?? null,
          resolutionVi: s.resolution?.vi ?? null,
          displayTechEn: s.displayTech?.en ?? null,
          displayTechVi: s.displayTech?.vi ?? null,
          refreshRateHz: parsedRefreshHz,
          refreshRateEn: s.refreshRate?.en ?? null,
          refreshRateVi: s.refreshRate?.vi ?? null,
          batteryCapacityWh: parsedBatteryWh,
          batteryEn: s.battery?.en ?? null,
          batteryVi: s.battery?.vi ?? null,
          weightG: parsedWeightG,
          weightEn: s.weight?.en ?? null,
          weightVi: s.weight?.vi ?? null,
          connectivityEn: s.connectivity?.en ?? null,
          connectivityVi: s.connectivity?.vi ?? null,
          osEn: s.os?.en ?? null,
          osVi: s.os?.vi ?? null,
          summaryEn: laptop.summary.en,
          summaryVi: laptop.summary.vi,
          targetUserEn: laptop.targetUser.en,
          targetUserVi: laptop.targetUser.vi,
          editorialFocusEn: laptop.editorialFocus.en,
          editorialFocusVi: laptop.editorialFocus.vi,
          featuresJson: laptop.features,
          advantagesJson: laptop.advantages,
          limitationsJson: laptop.limitations,
        })
        .onConflictDoUpdate({
          target: schema.laptopSpecs.configurationId,
          // Đồng bộ idempotent riêng các cột số dẫn xuất từ chuỗi nguồn gốc (không đụng tới thông số chi tiết chưa xác minh hay SKU)
          set: {
            ramCapacityGb: parsedRamGb,
            storageCapacityGb: parsedStorageGb,
            displaySizeIn: parsedDisplayIn,
            refreshRateHz: parsedRefreshHz,
            batteryCapacityWh: parsedBatteryWh,
            weightG: parsedWeightG,
            updatedAt: new Date(),
          },
        });
      numericSpecsSynced += 1;

      // Ghi nhận toàn bộ nguồn tham khảo chính thức và trích dẫn trường
      for (const src of laptop.verification?.sources ?? []) {
        await db
          .insert(schema.sources)
          .values({
            sourceName: src.sourceName,
            url: src.url,
            sourceType: 'manufacturer',
            publisher: laptop.brand.en,
            lastCheckedAt: src.verifiedAt,
          })
          .onConflictDoNothing({ target: schema.sources.url });

        const [srcRow] = await db
          .select()
          .from(schema.sources)
          .where(eq(schema.sources.url, src.url))
          .limit(1);
        if (srcRow) {
          sourcesUpserted += 1;
          const inserted = await db
            .insert(schema.specCitations)
            .values({
              entityType: 'laptop_configuration',
              entityId: configRow.id,
              fieldName: src.field,
              sourceId: srcRow.id,
              verifiedAt: src.verifiedAt,
            })
            .onConflictDoNothing({
              target: [
                schema.specCitations.entityType,
                schema.specCitations.entityId,
                schema.specCitations.fieldName,
                schema.specCitations.sourceId,
              ],
            })
            .returning();
          citationsInserted += inserted.length;
        }
      }

      // Ghi nhận nguồn hình ảnh chính thức nếu có (tính đủ vào tổng citationsInserted)
      if (laptop.imageSource) {
        await db
          .insert(schema.sources)
          .values({
            sourceName: laptop.imageSource.sourceName,
            url: laptop.imageSource.sourceUrl,
            sourceType: 'manufacturer',
            publisher: laptop.brand.en,
            lastCheckedAt: laptop.imageSource.verifiedAt,
          })
          .onConflictDoNothing({ target: schema.sources.url });

        const [imgSrcRow] = await db
          .select()
          .from(schema.sources)
          .where(eq(schema.sources.url, laptop.imageSource.sourceUrl))
          .limit(1);
        if (imgSrcRow) {
          sourcesUpserted += 1;
          const insertedImg = await db
            .insert(schema.specCitations)
            .values({
              entityType: 'laptop_model',
              entityId: modelRow.id,
              fieldName: 'image_url',
              sourceId: imgSrcRow.id,
              verifiedAt: laptop.imageSource.verifiedAt,
              note: laptop.imageSource.licenseNote.en,
            })
            .onConflictDoNothing({
              target: [
                schema.specCitations.entityType,
                schema.specCitations.entityId,
                schema.specCitations.fieldName,
                schema.specCitations.sourceId,
              ],
            })
            .returning();
          citationsInserted += insertedImg.length;
        }
      }

      // Lưu lịch sử migrate ban đầu (idempotent)
      const existingHistory = await db
        .select({ id: schema.changeHistory.id })
        .from(schema.changeHistory)
        .where(
          and(
            eq(schema.changeHistory.entityType, 'laptop_configuration'),
            eq(schema.changeHistory.entityId, configRow.id),
            eq(schema.changeHistory.changedBy, 'phase-a-migration')
          )
        )
        .limit(1);

      if (existingHistory.length === 0) {
        await db.insert(schema.changeHistory).values({
          entityType: 'laptop_configuration',
          entityId: configRow.id,
          fieldName: 'initial_migration',
          oldValue: null,
          newValue: JSON.stringify({ modelNumber, verificationStatus, missingFieldsCount: missingFields.length }),
          reason: 'Migrated existing real laptop record from src/data/products.ts (Phase A)',
          changedBy: 'phase-a-migration',
        });
      }

      migratedCount += 1;
    }

    console.log(
      JSON.stringify({
        ok: true,
        migratedLaptops: migratedCount,
        numericSpecsSynced,
        sourcesReferenced: sourcesUpserted,
        citationsInserted,
      })
    );
  } finally {
    await pool.end();
  }
}

runSeed().catch((err) => {
  console.error('Seed migration failed:', err);
  process.exit(1);
});
