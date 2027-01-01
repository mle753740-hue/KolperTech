import { and, asc, desc, eq, gte, ilike, inArray, lte, or, sql, type SQL } from 'drizzle-orm';
import { db } from './index.ts';
import {
  brands,
  catalogConfigurations,
  catalogModels,
  changeHistory,
  headphoneSpecs,
  keyboardSpecs,
  laptopConfigurations,
  laptopModels,
  laptopSpecs,
  priceObservations,
  productSeries,
  smartphoneSpecs,
  sources,
  specCitations,
  users,
} from './schema.ts';

export type OfficialProductCategory = 'laptops' | 'smartphones' | 'headphones' | 'keyboards';
export type SupportedLang = 'en' | 'vi';

export interface ProductListParams {
  category?: OfficialProductCategory;
  brand?: string;
  series?: string;
  q?: string;
  status?: 'verified' | 'partially_verified' | 'unverified' | 'discontinued';
  market?: string;
  releaseYear?: number;
  minRamGb?: number;
  minStorageGb?: number;
  minRefreshHz?: number;
  maxWeightG?: number;
  sort?: 'name_asc' | 'name_desc' | 'year_desc' | 'weight_asc' | 'ram_desc' | 'updated_desc';
  limit: number;
  offset: number;
}

const DB_GENERIC_ERROR = 'Database query failed. Please try again later.';

export async function upsertUserByFirebaseUid(uid: string, email: string) {
  try {
    const rows = await db
      .insert(users)
      .values({ uid, email })
      .onConflictDoUpdate({
        target: users.uid,
        set: { email, updatedAt: new Date() },
      })
      .returning({
        id: users.id,
        uid: users.uid,
        email: users.email,
        role: users.role,
      });
    return rows[0];
  } catch (error) {
    console.error('Database user upsert failed:', error);
    throw new Error(DB_GENERIC_ERROR, { cause: error });
  }
}

export async function listBrands(category?: OfficialProductCategory) {
  try {
    if (category) {
      return await db
        .selectDistinct({
          id: brands.id,
          slug: brands.slug,
          name: brands.name,
          websiteUrl: brands.websiteUrl,
          country: brands.country,
          isActive: brands.isActive,
        })
        .from(brands)
        .innerJoin(productSeries, eq(productSeries.brandId, brands.id))
        .where(and(eq(brands.isActive, true), eq(productSeries.category, category)))
        .orderBy(asc(brands.name));
    }

    return await db
      .select({
        id: brands.id,
        slug: brands.slug,
        name: brands.name,
        websiteUrl: brands.websiteUrl,
        country: brands.country,
        isActive: brands.isActive,
      })
      .from(brands)
      .where(eq(brands.isActive, true))
      .orderBy(asc(brands.name));
  } catch (error) {
    console.error('Failed to list brands:', error);
    throw new Error(DB_GENERIC_ERROR, { cause: error });
  }
}

export async function listLaptops(params: ProductListParams) {
  try {
    const conditions: SQL[] = [];
    if (params.brand) {
      conditions.push(eq(brands.slug, params.brand));
    }
    if (params.series) {
      conditions.push(eq(productSeries.slug, params.series));
    }
    if (params.status) {
      conditions.push(eq(laptopConfigurations.verificationStatus, params.status));
    }
    if (params.market) {
      conditions.push(eq(laptopConfigurations.marketCode, params.market.toUpperCase()));
    }
    if (params.releaseYear) {
      conditions.push(eq(laptopModels.releaseYear, params.releaseYear));
    }
    if (params.minRamGb !== undefined) {
      conditions.push(gte(laptopSpecs.ramCapacityGb, params.minRamGb));
    }
    if (params.minStorageGb !== undefined) {
      conditions.push(gte(laptopSpecs.storageCapacityGb, params.minStorageGb));
    }
    if (params.minRefreshHz !== undefined) {
      conditions.push(gte(laptopSpecs.refreshRateHz, params.minRefreshHz));
    }
    if (params.maxWeightG !== undefined) {
      conditions.push(lte(laptopSpecs.weightG, params.maxWeightG));
    }
    if (params.q && params.q.trim().length > 0) {
      const pattern = `%${params.q.trim()}%`;
      conditions.push(
        or(
          ilike(laptopModels.modelName, pattern),
          ilike(laptopConfigurations.configLabel, pattern),
          ilike(laptopConfigurations.modelNumber, pattern),
          ilike(laptopConfigurations.sku, pattern),
          ilike(brands.name, pattern),
          ilike(productSeries.name, pattern),
          ilike(laptopSpecs.cpuDisplayEn, pattern),
          ilike(laptopSpecs.gpuDisplayEn, pattern)
        )!
      );
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    // Đưa giá trị NULL xuống cuối danh sách cho mọi kiểu sắp xếp theo trường có thể trống
    let orderByExprs: SQL[];
    switch (params.sort) {
      case 'name_desc':
        orderByExprs = [desc(laptopConfigurations.configLabel)];
        break;
      case 'year_desc':
        orderByExprs = [
          sql`${laptopModels.releaseYear} DESC NULLS LAST`,
          asc(laptopConfigurations.configLabel),
        ];
        break;
      case 'weight_asc':
        orderByExprs = [
          sql`${laptopSpecs.weightG} ASC NULLS LAST`,
          asc(laptopConfigurations.configLabel),
        ];
        break;
      case 'ram_desc':
        orderByExprs = [
          sql`${laptopSpecs.ramCapacityGb} DESC NULLS LAST`,
          asc(laptopConfigurations.configLabel),
        ];
        break;
      case 'updated_desc':
        orderByExprs = [desc(laptopConfigurations.updatedAt), asc(laptopConfigurations.configLabel)];
        break;
      case 'name_asc':
      default:
        orderByExprs = [asc(laptopConfigurations.configLabel)];
        break;
    }

    const [countResult] = await db
      .select({ total: sql<number>`count(*)::int` })
      .from(laptopConfigurations)
      .innerJoin(laptopModels, eq(laptopConfigurations.modelId, laptopModels.id))
      .innerJoin(productSeries, eq(laptopModels.seriesId, productSeries.id))
      .innerJoin(brands, eq(laptopConfigurations.brandId, brands.id))
      .leftJoin(laptopSpecs, eq(laptopSpecs.configurationId, laptopConfigurations.id))
      .where(whereClause);

    const rows = await db
      .select({
        id: laptopConfigurations.id,
        slug: laptopConfigurations.slug,
        category: sql<OfficialProductCategory>`'laptops'`,
        configLabel: laptopConfigurations.configLabel,
        modelNumber: laptopConfigurations.modelNumber,
        sku: laptopConfigurations.sku,
        marketCode: laptopConfigurations.marketCode,
        verificationStatus: laptopConfigurations.verificationStatus,
        missingFields: laptopConfigurations.missingFields,
        lastVerifiedAt: laptopConfigurations.lastVerifiedAt,
        updatedAt: laptopConfigurations.updatedAt,
        brand: {
          slug: brands.slug,
          name: brands.name,
        },
        series: {
          slug: productSeries.slug,
          name: productSeries.name,
        },
        model: {
          slug: laptopModels.slug,
          name: laptopModels.modelName,
          generation: laptopModels.generation,
          releaseYear: laptopModels.releaseYear,
          status: laptopModels.status,
          imageUrl: laptopModels.imageUrl,
          imageAltEn: laptopModels.imageAltEn,
          imageAltVi: laptopModels.imageAltVi,
          officialPageUrl: laptopModels.officialPageUrl,
        },
        specs: {
          cpuDisplayEn: laptopSpecs.cpuDisplayEn,
          cpuDisplayVi: laptopSpecs.cpuDisplayVi,
          gpuDisplayEn: laptopSpecs.gpuDisplayEn,
          gpuDisplayVi: laptopSpecs.gpuDisplayVi,
          ramCapacityGb: laptopSpecs.ramCapacityGb,
          ramDisplayEn: laptopSpecs.ramDisplayEn,
          ramDisplayVi: laptopSpecs.ramDisplayVi,
          storageCapacityGb: laptopSpecs.storageCapacityGb,
          storageDisplayEn: laptopSpecs.storageDisplayEn,
          storageDisplayVi: laptopSpecs.storageDisplayVi,
          displaySizeIn: laptopSpecs.displaySizeIn,
          displaySizeEn: laptopSpecs.displaySizeEn,
          displaySizeVi: laptopSpecs.displaySizeVi,
          resolutionEn: laptopSpecs.resolutionEn,
          resolutionVi: laptopSpecs.resolutionVi,
          refreshRateHz: laptopSpecs.refreshRateHz,
          refreshRateEn: laptopSpecs.refreshRateEn,
          refreshRateVi: laptopSpecs.refreshRateVi,
          batteryCapacityWh: laptopSpecs.batteryCapacityWh,
          batteryEn: laptopSpecs.batteryEn,
          batteryVi: laptopSpecs.batteryVi,
          weightG: laptopSpecs.weightG,
          weightEn: laptopSpecs.weightEn,
          weightVi: laptopSpecs.weightVi,
          osEn: laptopSpecs.osEn,
          osVi: laptopSpecs.osVi,
        },
      })
      .from(laptopConfigurations)
      .innerJoin(laptopModels, eq(laptopConfigurations.modelId, laptopModels.id))
      .innerJoin(productSeries, eq(laptopModels.seriesId, productSeries.id))
      .innerJoin(brands, eq(laptopConfigurations.brandId, brands.id))
      .leftJoin(laptopSpecs, eq(laptopSpecs.configurationId, laptopConfigurations.id))
      .where(whereClause)
      .orderBy(...orderByExprs)
      .limit(params.limit)
      .offset(params.offset);

    return {
      items: rows,
      total: countResult?.total ?? 0,
      limit: params.limit,
      offset: params.offset,
    };
  } catch (error) {
    console.error('Failed to list laptops:', error);
    throw new Error(DB_GENERIC_ERROR, { cause: error });
  }
}

export async function listCatalogProducts(params: ProductListParams) {
  const category = params.category ?? 'smartphones';
  try {
    const conditions: SQL[] = [eq(catalogConfigurations.category, category)];
    if (params.brand) conditions.push(eq(brands.slug, params.brand));
    if (params.series) conditions.push(eq(productSeries.slug, params.series));
    if (params.status) conditions.push(eq(catalogConfigurations.verificationStatus, params.status));
    if (params.market) conditions.push(eq(catalogConfigurations.marketCode, params.market.toUpperCase()));
    if (params.releaseYear) conditions.push(eq(catalogModels.releaseYear, params.releaseYear));
    if (params.q && params.q.trim().length > 0) {
      const pattern = `%${params.q.trim()}%`;
      conditions.push(
        or(
          ilike(catalogModels.modelName, pattern),
          ilike(catalogConfigurations.configLabel, pattern),
          ilike(catalogConfigurations.modelNumber, pattern),
          ilike(catalogConfigurations.sku, pattern),
          ilike(brands.name, pattern)
        )!
      );
    }

    const whereClause = and(...conditions);

    let orderByExprs: SQL[];
    switch (params.sort) {
      case 'name_desc':
        orderByExprs = [desc(catalogConfigurations.configLabel)];
        break;
      case 'year_desc':
        orderByExprs = [
          sql`${catalogModels.releaseYear} DESC NULLS LAST`,
          asc(catalogConfigurations.configLabel),
        ];
        break;
      case 'updated_desc':
        orderByExprs = [desc(catalogConfigurations.updatedAt), asc(catalogConfigurations.configLabel)];
        break;
      case 'name_asc':
      default:
        orderByExprs = [asc(catalogConfigurations.configLabel)];
        break;
    }

    const [countResult] = await db
      .select({ total: sql<number>`count(*)::int` })
      .from(catalogConfigurations)
      .innerJoin(catalogModels, eq(catalogConfigurations.modelId, catalogModels.id))
      .innerJoin(productSeries, eq(catalogModels.seriesId, productSeries.id))
      .innerJoin(brands, eq(catalogConfigurations.brandId, brands.id))
      .where(whereClause);

    const rows = await db
      .select({
        id: catalogConfigurations.id,
        slug: catalogConfigurations.slug,
        category: catalogConfigurations.category,
        configLabel: catalogConfigurations.configLabel,
        modelNumber: catalogConfigurations.modelNumber,
        sku: catalogConfigurations.sku,
        marketCode: catalogConfigurations.marketCode,
        verificationStatus: catalogConfigurations.verificationStatus,
        missingFields: catalogConfigurations.missingFields,
        lastVerifiedAt: catalogConfigurations.lastVerifiedAt,
        updatedAt: catalogConfigurations.updatedAt,
        brand: { slug: brands.slug, name: brands.name },
        series: { slug: productSeries.slug, name: productSeries.name },
        model: {
          slug: catalogModels.slug,
          name: catalogModels.modelName,
          generation: catalogModels.generation,
          releaseYear: catalogModels.releaseYear,
          status: catalogModels.status,
          imageUrl: catalogModels.imageUrl,
          imageAltEn: catalogModels.imageAltEn,
          imageAltVi: catalogModels.imageAltVi,
          officialPageUrl: catalogModels.officialPageUrl,
        },
      })
      .from(catalogConfigurations)
      .innerJoin(catalogModels, eq(catalogConfigurations.modelId, catalogModels.id))
      .innerJoin(productSeries, eq(catalogModels.seriesId, productSeries.id))
      .innerJoin(brands, eq(catalogConfigurations.brandId, brands.id))
      .where(whereClause)
      .orderBy(...orderByExprs)
      .limit(params.limit)
      .offset(params.offset);

    return {
      items: rows,
      total: countResult?.total ?? 0,
      limit: params.limit,
      offset: params.offset,
    };
  } catch (error) {
    console.error(`Failed to list ${category} products:`, error);
    throw new Error(DB_GENERIC_ERROR, { cause: error });
  }
}

export async function getProductDetailBySlug(slug: string) {
  try {
    const [laptopRow] = await db
      .select({
        configuration: laptopConfigurations,
        model: laptopModels,
        series: productSeries,
        brand: brands,
        specs: laptopSpecs,
      })
      .from(laptopConfigurations)
      .innerJoin(laptopModels, eq(laptopConfigurations.modelId, laptopModels.id))
      .innerJoin(productSeries, eq(laptopModels.seriesId, productSeries.id))
      .innerJoin(brands, eq(laptopConfigurations.brandId, brands.id))
      .leftJoin(laptopSpecs, eq(laptopSpecs.configurationId, laptopConfigurations.id))
      .where(eq(laptopConfigurations.slug, slug))
      .limit(1);

    if (laptopRow) {
      // Chạy song song 3 truy vấn phụ để giảm độ trễ phản hồi
      const [citations, prices, history] = await Promise.all([
        db
          .select({
            fieldName: specCitations.fieldName,
            verifiedAt: specCitations.verifiedAt,
            note: specCitations.note,
            sourceName: sources.sourceName,
            sourceUrl: sources.url,
            sourceType: sources.sourceType,
            publisher: sources.publisher,
          })
          .from(specCitations)
          .innerJoin(sources, eq(specCitations.sourceId, sources.id))
          .where(
            or(
              and(
                eq(specCitations.entityType, 'laptop_configuration'),
                eq(specCitations.entityId, laptopRow.configuration.id)
              ),
              and(
                eq(specCitations.entityType, 'laptop_model'),
                eq(specCitations.entityId, laptopRow.model.id)
              )
            )
          ),
        db
          .select()
          .from(priceObservations)
          .where(
            and(
              eq(priceObservations.entityType, 'laptop_configuration'),
              eq(priceObservations.entityId, laptopRow.configuration.id)
            )
          )
          .orderBy(desc(priceObservations.observedAt)),
        db
          .select()
          .from(changeHistory)
          .where(
            and(
              eq(changeHistory.entityType, 'laptop_configuration'),
              eq(changeHistory.entityId, laptopRow.configuration.id)
            )
          )
          .orderBy(desc(changeHistory.changedAt))
          .limit(20),
      ]);

      return {
        category: 'laptops' as OfficialProductCategory,
        configuration: laptopRow.configuration,
        model: laptopRow.model,
        series: laptopRow.series,
        brand: laptopRow.brand,
        specs: laptopRow.specs,
        citations,
        prices,
        history,
      };
    }

    const [catalogRow] = await db
      .select({
        configuration: catalogConfigurations,
        model: catalogModels,
        series: productSeries,
        brand: brands,
      })
      .from(catalogConfigurations)
      .innerJoin(catalogModels, eq(catalogConfigurations.modelId, catalogModels.id))
      .innerJoin(productSeries, eq(catalogModels.seriesId, productSeries.id))
      .innerJoin(brands, eq(catalogConfigurations.brandId, brands.id))
      .where(eq(catalogConfigurations.slug, slug))
      .limit(1);

    if (!catalogRow) return null;

    let specsRow: Record<string, unknown> | null = null;
    if (catalogRow.configuration.category === 'smartphones') {
      const [s] = await db
        .select()
        .from(smartphoneSpecs)
        .where(eq(smartphoneSpecs.configurationId, catalogRow.configuration.id))
        .limit(1);
      specsRow = s ?? null;
    } else if (catalogRow.configuration.category === 'headphones') {
      const [h] = await db
        .select()
        .from(headphoneSpecs)
        .where(eq(headphoneSpecs.configurationId, catalogRow.configuration.id))
        .limit(1);
      specsRow = h ?? null;
    } else if (catalogRow.configuration.category === 'keyboards') {
      const [k] = await db
        .select()
        .from(keyboardSpecs)
        .where(eq(keyboardSpecs.configurationId, catalogRow.configuration.id))
        .limit(1);
      specsRow = k ?? null;
    }

    const citations = await db
      .select({
        fieldName: specCitations.fieldName,
        verifiedAt: specCitations.verifiedAt,
        note: specCitations.note,
        sourceName: sources.sourceName,
        sourceUrl: sources.url,
        sourceType: sources.sourceType,
        publisher: sources.publisher,
      })
      .from(specCitations)
      .innerJoin(sources, eq(specCitations.sourceId, sources.id))
      .where(
        and(
          eq(specCitations.entityType, 'catalog_configuration'),
          eq(specCitations.entityId, catalogRow.configuration.id)
        )
      );

    return {
      category: catalogRow.configuration.category,
      configuration: catalogRow.configuration,
      model: catalogRow.model,
      series: catalogRow.series,
      brand: catalogRow.brand,
      specs: specsRow,
      citations,
      prices: [],
      history: [],
    };
  } catch (error) {
    console.error('Failed to fetch product detail:', error);
    throw new Error(DB_GENERIC_ERROR, { cause: error });
  }
}

export async function listConfigurations(params: {
  modelSlug?: string;
  category?: OfficialProductCategory;
  brand?: string;
  sku?: string;
  market?: string;
  limit: number;
  offset: number;
}) {
  try {
    if (!params.category || params.category === 'laptops') {
      const conds: SQL[] = [];
      if (params.modelSlug) conds.push(eq(laptopModels.slug, params.modelSlug));
      if (params.brand) conds.push(eq(brands.slug, params.brand));
      if (params.sku) conds.push(ilike(laptopConfigurations.sku, `%${params.sku}%`));
      if (params.market) conds.push(eq(laptopConfigurations.marketCode, params.market.toUpperCase()));

      const whereClause = conds.length > 0 ? and(...conds) : undefined;
      const items = await db
        .select({
          id: laptopConfigurations.id,
          slug: laptopConfigurations.slug,
          category: sql<OfficialProductCategory>`'laptops'`,
          modelSlug: laptopModels.slug,
          modelName: laptopModels.modelName,
          brandSlug: brands.slug,
          brandName: brands.name,
          configLabel: laptopConfigurations.configLabel,
          modelNumber: laptopConfigurations.modelNumber,
          sku: laptopConfigurations.sku,
          marketCode: laptopConfigurations.marketCode,
          verificationStatus: laptopConfigurations.verificationStatus,
          missingFields: laptopConfigurations.missingFields,
          lastVerifiedAt: laptopConfigurations.lastVerifiedAt,
        })
        .from(laptopConfigurations)
        .innerJoin(laptopModels, eq(laptopConfigurations.modelId, laptopModels.id))
        .innerJoin(brands, eq(laptopConfigurations.brandId, brands.id))
        .where(whereClause)
        .orderBy(asc(laptopConfigurations.configLabel))
        .limit(params.limit)
        .offset(params.offset);

      return { items, limit: params.limit, offset: params.offset };
    }

    const conds: SQL[] = [eq(catalogConfigurations.category, params.category)];
    if (params.modelSlug) conds.push(eq(catalogModels.slug, params.modelSlug));
    if (params.brand) conds.push(eq(brands.slug, params.brand));
    if (params.sku) conds.push(ilike(catalogConfigurations.sku, `%${params.sku}%`));
    if (params.market) conds.push(eq(catalogConfigurations.marketCode, params.market.toUpperCase()));

    const items = await db
      .select({
        id: catalogConfigurations.id,
        slug: catalogConfigurations.slug,
        category: catalogConfigurations.category,
        modelSlug: catalogModels.slug,
        modelName: catalogModels.modelName,
        brandSlug: brands.slug,
        brandName: brands.name,
        configLabel: catalogConfigurations.configLabel,
        modelNumber: catalogConfigurations.modelNumber,
        sku: catalogConfigurations.sku,
        marketCode: catalogConfigurations.marketCode,
        verificationStatus: catalogConfigurations.verificationStatus,
        missingFields: catalogConfigurations.missingFields,
        lastVerifiedAt: catalogConfigurations.lastVerifiedAt,
      })
      .from(catalogConfigurations)
      .innerJoin(catalogModels, eq(catalogConfigurations.modelId, catalogModels.id))
      .innerJoin(brands, eq(catalogConfigurations.brandId, brands.id))
      .where(and(...conds))
      .orderBy(asc(catalogConfigurations.configLabel))
      .limit(params.limit)
      .offset(params.offset);

    return { items, limit: params.limit, offset: params.offset };
  } catch (error) {
    console.error('Failed to list configurations:', error);
    throw new Error(DB_GENERIC_ERROR, { cause: error });
  }
}

export async function compareLaptopSlugs(slugs: string[], lang: SupportedLang = 'en') {
  try {
    const rows = await db
      .select({
        configuration: laptopConfigurations,
        model: laptopModels,
        series: productSeries,
        brand: brands,
        specs: laptopSpecs,
      })
      .from(laptopConfigurations)
      .innerJoin(laptopModels, eq(laptopConfigurations.modelId, laptopModels.id))
      .innerJoin(productSeries, eq(laptopModels.seriesId, productSeries.id))
      .innerJoin(brands, eq(laptopConfigurations.brandId, brands.id))
      .leftJoin(laptopSpecs, eq(laptopSpecs.configurationId, laptopConfigurations.id))
      .where(inArray(laptopConfigurations.slug, slugs));

    const mapBySlug = new Map(rows.map((r) => [r.configuration.slug, r]));
    const ordered = slugs.map((slug) => mapBySlug.get(slug)).filter(Boolean) as typeof rows;
    const missingSlugs = slugs.filter((slug) => !mapBySlug.has(slug));

    // Batch query citations + sources cho toàn bộ sản phẩm trong 1 truy vấn duy nhất (tránh N+1)
    const configIds = ordered.map((r) => r.configuration.id);
    const modelIds = Array.from(new Set(ordered.map((r) => r.model.id)));

    const citationRows =
      configIds.length > 0
        ? await db
            .select({
              entityType: specCitations.entityType,
              entityId: specCitations.entityId,
              fieldName: specCitations.fieldName,
              verifiedAt: specCitations.verifiedAt,
              note: specCitations.note,
              sourceId: sources.id,
              sourceName: sources.sourceName,
              sourceUrl: sources.url,
              sourceType: sources.sourceType,
              publisher: sources.publisher,
            })
            .from(specCitations)
            .innerJoin(sources, eq(specCitations.sourceId, sources.id))
            .where(
              or(
                and(
                  eq(specCitations.entityType, 'laptop_configuration'),
                  inArray(specCitations.entityId, configIds)
                ),
                and(
                  eq(specCitations.entityType, 'laptop_model'),
                  inArray(specCitations.entityId, modelIds)
                )
              )
            )
        : [];

    const citationsByConfig = new Map<number, typeof citationRows>();
    const citationsByModel = new Map<number, typeof citationRows>();
    for (const c of citationRows) {
      if (c.entityType === 'laptop_configuration') {
        const list = citationsByConfig.get(c.entityId) ?? [];
        list.push(c);
        citationsByConfig.set(c.entityId, list);
      } else if (c.entityType === 'laptop_model') {
        const list = citationsByModel.get(c.entityId) ?? [];
        list.push(c);
        citationsByModel.set(c.entityId, list);
      }
    }

    const enrichedItems = ordered.map((row) => {
      const mergedCitations = [
        ...(citationsByConfig.get(row.configuration.id) ?? []),
        ...(citationsByModel.get(row.model.id) ?? []),
      ];
      return {
        ...row,
        citations: mergedCitations,
      };
    });

    const compareFieldDefs =
      lang === 'vi'
        ? ([
            { key: 'processor', specCol: 'cpuDisplayVi' },
            { key: 'graphics', specCol: 'gpuDisplayVi' },
            { key: 'ram', specCol: 'ramDisplayVi' },
            { key: 'storage', specCol: 'storageDisplayVi' },
            { key: 'displaySize', specCol: 'displaySizeVi' },
            { key: 'resolution', specCol: 'resolutionVi' },
            { key: 'displayTech', specCol: 'displayTechVi' },
            { key: 'refreshRate', specCol: 'refreshRateVi' },
            { key: 'battery', specCol: 'batteryVi' },
            { key: 'weight', specCol: 'weightVi' },
            { key: 'connectivity', specCol: 'connectivityVi' },
            { key: 'os', specCol: 'osVi' },
          ] as const)
        : ([
            { key: 'processor', specCol: 'cpuDisplayEn' },
            { key: 'graphics', specCol: 'gpuDisplayEn' },
            { key: 'ram', specCol: 'ramDisplayEn' },
            { key: 'storage', specCol: 'storageDisplayEn' },
            { key: 'displaySize', specCol: 'displaySizeEn' },
            { key: 'resolution', specCol: 'resolutionEn' },
            { key: 'displayTech', specCol: 'displayTechEn' },
            { key: 'refreshRate', specCol: 'refreshRateEn' },
            { key: 'battery', specCol: 'batteryEn' },
            { key: 'weight', specCol: 'weightEn' },
            { key: 'connectivity', specCol: 'connectivityEn' },
            { key: 'os', specCol: 'osEn' },
          ] as const);

    const differences = compareFieldDefs.map(({ key, specCol }) => {
      const values = ordered.map((row) => row.specs?.[specCol] ?? null);
      const present = values.filter((v): v is string => typeof v === 'string' && v.trim().length > 0);
      const unique = new Set(present.map((v) => v.trim().toLowerCase()));
      let state: 'identical' | 'different' | 'partial_missing' | 'all_missing';
      if (present.length === 0) state = 'all_missing';
      else if (present.length < values.length) state = 'partial_missing';
      else state = unique.size > 1 ? 'different' : 'identical';
      return { field: key, state, values };
    });

    return {
      lang,
      items: enrichedItems,
      differences,
      missingSlugs,
    };
  } catch (error) {
    console.error('Failed to compare laptops:', error);
    throw new Error(DB_GENERIC_ERROR, { cause: error });
  }
}

export async function createLaptopConfiguration(
  payload: {
    brandSlug: string;
    brandName?: string;
    seriesSlug: string;
    seriesName?: string;
    modelSlug: string;
    modelName: string;
    generation?: string;
    releaseYear?: number;
    configSlug: string;
    configLabel: string;
    modelNumber: string;
    sku: string;
    marketCode: string;
    verificationStatus: 'verified' | 'partially_verified' | 'unverified' | 'discontinued';
    officialSourceUrl?: string;
    officialSourceName?: string;
    verifiedAt?: string;
  },
  actorEmail: string
) {
  try {
    return await db.transaction(async (tx) => {
      await tx
        .insert(brands)
        .values({
          slug: payload.brandSlug,
          name: payload.brandName ?? payload.brandSlug,
          isActive: true,
        })
        .onConflictDoNothing({ target: brands.slug });

      const [brandRow] = await tx
        .select()
        .from(brands)
        .where(eq(brands.slug, payload.brandSlug))
        .limit(1);
      if (!brandRow) throw new Error('Brand resolution failed');

      // Kiểm tra chống trùng SKU / modelNumber / marketCode trong cùng brand
      const duplicate = await tx
        .select({ id: laptopConfigurations.id, slug: laptopConfigurations.slug })
        .from(laptopConfigurations)
        .where(
          and(
            eq(laptopConfigurations.brandId, brandRow.id),
            eq(laptopConfigurations.modelNumber, payload.modelNumber),
            eq(laptopConfigurations.sku, payload.sku),
            eq(laptopConfigurations.marketCode, payload.marketCode)
          )
        )
        .limit(1);

      if (duplicate.length > 0) {
        throw new Error('DUPLICATE_SKU');
      }

      await tx
        .insert(productSeries)
        .values({
          brandId: brandRow.id,
          category: 'laptops',
          slug: payload.seriesSlug,
          name: payload.seriesName ?? payload.seriesSlug,
        })
        .onConflictDoNothing({
          target: [productSeries.brandId, productSeries.category, productSeries.slug],
        });

      const [seriesRow] = await tx
        .select()
        .from(productSeries)
        .where(
          and(
            eq(productSeries.brandId, brandRow.id),
            eq(productSeries.category, 'laptops'),
            eq(productSeries.slug, payload.seriesSlug)
          )
        )
        .limit(1);
      if (!seriesRow) throw new Error('Series resolution failed');

      // Bảo đảm nhất quán brand_id & category giữa series và cấu hình
      if (seriesRow.brandId !== brandRow.id || seriesRow.category !== 'laptops') {
        throw new Error('CONSISTENCY_CONFLICT');
      }

      await tx
        .insert(laptopModels)
        .values({
          seriesId: seriesRow.id,
          slug: payload.modelSlug,
          modelName: payload.modelName,
          generation: payload.generation ?? null,
          releaseYear: payload.releaseYear ?? null,
          officialPageUrl: payload.officialSourceUrl ?? null,
          status: payload.verificationStatus === 'discontinued' ? 'discontinued' : 'active',
        })
        .onConflictDoNothing({ target: laptopModels.slug });

      const [modelRow] = await tx
        .select()
        .from(laptopModels)
        .where(eq(laptopModels.slug, payload.modelSlug))
        .limit(1);
      if (!modelRow) throw new Error('Model resolution failed');

      // Nếu model đã tồn tại, bắt buộc cùng series/brand/category
      if (modelRow.seriesId !== seriesRow.id) {
        throw new Error('CONSISTENCY_CONFLICT');
      }

      const [created] = await tx
        .insert(laptopConfigurations)
        .values({
          modelId: modelRow.id,
          brandId: brandRow.id,
          slug: payload.configSlug,
          configLabel: payload.configLabel,
          modelNumber: payload.modelNumber,
          sku: payload.sku,
          marketCode: payload.marketCode,
          verificationStatus: payload.verificationStatus,
          missingFields: [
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
          ],
          lastVerifiedAt: payload.verifiedAt ?? null,
        })
        .returning();

      await tx.insert(laptopSpecs).values({ configurationId: created.id });

      // Ghi nhận nguồn và citation trong CÙNG transaction để đảm bảo rollback nếu lỗi
      let citationRecord: { sourceId: number; url: string; verifiedAt: string } | null = null;
      if (payload.officialSourceUrl) {
        const verifiedDate = payload.verifiedAt ?? new Date().toISOString().slice(0, 10);
        const sourceName =
          payload.officialSourceName?.trim() || `${brandRow.name} Official Specification`;

        await tx
          .insert(sources)
          .values({
            sourceName,
            url: payload.officialSourceUrl,
            sourceType: 'manufacturer',
            publisher: brandRow.name,
            lastCheckedAt: verifiedDate,
          })
          .onConflictDoNothing({ target: sources.url });

        const [sourceRow] = await tx
          .select()
          .from(sources)
          .where(eq(sources.url, payload.officialSourceUrl))
          .limit(1);
        if (!sourceRow) throw new Error('Source resolution failed');

        await tx
          .insert(specCitations)
          .values({
            entityType: 'laptop_configuration',
            entityId: created.id,
            fieldName: 'official_record',
            sourceId: sourceRow.id,
            verifiedAt: verifiedDate,
            note: 'Created with official source via Admin API',
          })
          .onConflictDoNothing({
            target: [
              specCitations.entityType,
              specCitations.entityId,
              specCitations.fieldName,
              specCitations.sourceId,
            ],
          });

        citationRecord = {
          sourceId: sourceRow.id,
          url: sourceRow.url,
          verifiedAt: verifiedDate,
        };
      }

      await tx.insert(changeHistory).values({
        entityType: 'laptop_configuration',
        entityId: created.id,
        fieldName: 'record_created',
        oldValue: null,
        newValue: JSON.stringify({
          modelNumber: payload.modelNumber,
          sku: payload.sku,
          marketCode: payload.marketCode,
          sourceUrl: payload.officialSourceUrl ?? null,
        }),
        sourceId: citationRecord?.sourceId ?? null,
        reason: 'Created via Admin API',
        changedBy: actorEmail,
      });

      return { configuration: created, citation: citationRecord };
    });
  } catch (error) {
    if (error instanceof Error && (error.message === 'DUPLICATE_SKU' || error.message === 'CONSISTENCY_CONFLICT')) {
      throw error;
    }
    const pgCode =
      typeof error === 'object' && error !== null && 'code' in error
        ? String((error as { code?: unknown }).code)
        : '';
    if (pgCode === '23505') {
      throw new Error('DUPLICATE_SKU', { cause: error });
    }
    console.error('Failed to create laptop configuration:', error);
    throw new Error(DB_GENERIC_ERROR, { cause: error });
  }
}

/**
 * Xóa cấu hình laptop kèm toàn bộ metadata đa hình (citations, price observations, change history)
 * trong cùng transaction để không bao giờ để lại bản ghi mồ côi.
 */
export async function deleteLaptopConfigurationWithMetadata(configurationId: number) {
  try {
    return await db.transaction(async (tx) => {
      await tx
        .delete(specCitations)
        .where(
          and(
            eq(specCitations.entityType, 'laptop_configuration'),
            eq(specCitations.entityId, configurationId)
          )
        );
      await tx
        .delete(priceObservations)
        .where(
          and(
            eq(priceObservations.entityType, 'laptop_configuration'),
            eq(priceObservations.entityId, configurationId)
          )
        );
      await tx
        .delete(changeHistory)
        .where(
          and(
            eq(changeHistory.entityType, 'laptop_configuration'),
            eq(changeHistory.entityId, configurationId)
          )
        );

      const deleted = await tx
        .delete(laptopConfigurations)
        .where(eq(laptopConfigurations.id, configurationId))
        .returning({ id: laptopConfigurations.id, slug: laptopConfigurations.slug });

      return deleted[0] ?? null;
    });
  } catch (error) {
    console.error('Failed to delete laptop configuration with metadata:', error);
    throw new Error(DB_GENERIC_ERROR, { cause: error });
  }
}
