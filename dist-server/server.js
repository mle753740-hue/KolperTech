var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// server.ts
import cors from "cors";
import * as dotenv from "dotenv";
import express from "express";
import { rateLimit } from "express-rate-limit";
import fs3 from "fs";
import helmet from "helmet";
import path2 from "path";
import { z } from "zod";

// src/db/catalogQueries.ts
import { and, asc, desc, eq, gte, ilike, inArray, lte, or, sql } from "drizzle-orm";

// src/db/index.ts
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

// src/db/config.ts
import fs from "fs";
function readCaCert(rawValue) {
  const trimmed = rawValue?.trim();
  if (!trimmed) return void 0;
  if (trimmed.includes("BEGIN CERTIFICATE")) {
    return trimmed.replace(/\\n/g, "\n");
  }
  if (fs.existsSync(trimmed)) {
    return fs.readFileSync(trimmed, "utf8");
  }
  throw new Error("SQL_SSL_CA does not contain a PEM certificate or valid file path.");
}
function isUnixSocketHost(host) {
  if (!host) return false;
  return host.startsWith("/");
}
function resolveSslConfig(isTcpConnection) {
  if (!isTcpConnection) {
    return false;
  }
  const isProd = process.env["NODE_ENV"] === "production";
  const rawMode = process.env["SQL_SSL_MODE"]?.trim().toLowerCase();
  const caCert = readCaCert(process.env["SQL_SSL_CA"]);
  const sslMode = rawMode ? rawMode : caCert ? "verify-full" : isProd ? "verify-full" : "disable";
  if (sslMode !== "disable" && sslMode !== "require" && sslMode !== "verify-full") {
    throw new Error("Invalid SQL_SSL_MODE. Allowed values: disable, require, verify-full.");
  }
  if (isProd && sslMode === "disable") {
    throw new Error("Unencrypted TCP PostgreSQL connections are disallowed in production.");
  }
  if (sslMode === "disable") {
    return false;
  }
  if (sslMode === "verify-full") {
    return caCert ? { ca: caCert, rejectUnauthorized: true } : { rejectUnauthorized: true };
  }
  if (caCert) {
    return { ca: caCert, rejectUnauthorized: true };
  }
  console.warn(
    "SQL_SSL_MODE=require is active without SQL_SSL_CA. Configure SQL_SSL_CA and SQL_SSL_MODE=verify-full for full certificate verification."
  );
  return { rejectUnauthorized: false };
}
function buildPoolConfig(overrides) {
  const connectionString = process.env["DATABASE_URL"]?.trim();
  const maxConnections = overrides?.max ?? Number(process.env["SQL_POOL_MAX"] ?? 10);
  if (connectionString && !overrides?.user && !overrides?.password) {
    let isTcp2 = true;
    try {
      const parsed = new URL(connectionString);
      const socketHost = parsed.searchParams.get("host");
      if (socketHost && isUnixSocketHost(socketHost)) {
        isTcp2 = false;
      }
    } catch {
    }
    return {
      connectionString,
      ssl: resolveSslConfig(isTcp2),
      max: maxConnections,
      idleTimeoutMillis: 3e4,
      connectionTimeoutMillis: 15e3
    };
  }
  const host = process.env["SQL_HOST"];
  const port = process.env["SQL_PORT"] ? Number(process.env["SQL_PORT"]) : void 0;
  const user = overrides?.user ?? process.env["SQL_USER"];
  const password = overrides?.password ?? process.env["SQL_PASSWORD"];
  const database = process.env["SQL_DB_NAME"];
  const isTcp = !isUnixSocketHost(host);
  return {
    host,
    ...port && Number.isFinite(port) ? { port } : {},
    user,
    password,
    database,
    ssl: resolveSslConfig(isTcp),
    max: maxConnections,
    idleTimeoutMillis: 3e4,
    connectionTimeoutMillis: 15e3
  };
}

// src/db/schema.ts
var schema_exports = {};
__export(schema_exports, {
  brands: () => brands,
  brandsRelations: () => brandsRelations,
  catalogConfigurations: () => catalogConfigurations,
  catalogModels: () => catalogModels,
  changeHistory: () => changeHistory,
  entityTypeEnum: () => entityTypeEnum,
  headphoneFormFactorEnum: () => headphoneFormFactorEnum,
  headphoneSpecs: () => headphoneSpecs,
  keyboardSpecs: () => keyboardSpecs,
  keyboardTypeEnum: () => keyboardTypeEnum,
  laptopConfigurations: () => laptopConfigurations,
  laptopConfigurationsRelations: () => laptopConfigurationsRelations,
  laptopModels: () => laptopModels,
  laptopModelsRelations: () => laptopModelsRelations,
  laptopSpecs: () => laptopSpecs,
  modelLifecycleStatusEnum: () => modelLifecycleStatusEnum,
  priceObservations: () => priceObservations,
  priceTypeEnum: () => priceTypeEnum,
  productCategoryEnum: () => productCategoryEnum,
  productSeries: () => productSeries,
  productSeriesRelations: () => productSeriesRelations,
  smartphoneSpecs: () => smartphoneSpecs,
  sourceTypeEnum: () => sourceTypeEnum,
  sources: () => sources,
  specCitations: () => specCitations,
  specCitationsRelations: () => specCitationsRelations,
  users: () => users,
  verificationStatusEnum: () => verificationStatusEnum
});
import { relations } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex
} from "drizzle-orm/pg-core";
var productCategoryEnum = pgEnum("product_category", [
  "laptops",
  "smartphones",
  "headphones",
  "keyboards"
]);
var modelLifecycleStatusEnum = pgEnum("model_lifecycle_status", [
  "active",
  "discontinued",
  "upcoming"
]);
var verificationStatusEnum = pgEnum("verification_status", [
  "verified",
  "partially_verified",
  "unverified",
  "discontinued"
]);
var sourceTypeEnum = pgEnum("source_type", [
  "manufacturer",
  "tech_doc",
  "database",
  "retailer",
  "lab_review"
]);
var priceTypeEnum = pgEnum("price_type", ["launch", "current"]);
var entityTypeEnum = pgEnum("catalog_entity_type", [
  "laptop_model",
  "laptop_configuration",
  "catalog_model",
  "catalog_configuration",
  "brand",
  "product_series"
]);
var headphoneFormFactorEnum = pgEnum("headphone_form_factor", [
  "over_ear",
  "on_ear",
  "in_ear",
  "tws",
  "wired"
]);
var keyboardTypeEnum = pgEnum("keyboard_type", [
  "mechanical",
  "membrane",
  "low_profile",
  "wireless",
  "wired",
  "gaming"
]);
var users = pgTable("users", {
  id: serial("id").primaryKey(),
  uid: text("uid").notNull().unique(),
  // Firebase Auth UID
  email: text("email").notNull(),
  role: text("role").notNull().default("reader"),
  // 'reader' | 'admin'
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var brands = pgTable(
  "brands",
  {
    id: serial("id").primaryKey(),
    slug: text("slug").notNull().unique(),
    name: text("name").notNull(),
    websiteUrl: text("website_url"),
    country: text("country"),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull()
  },
  (table) => [index("brands_name_idx").on(table.name)]
);
var productSeries = pgTable(
  "product_series",
  {
    id: serial("id").primaryKey(),
    brandId: integer("brand_id").notNull().references(() => brands.id, { onDelete: "restrict" }),
    category: productCategoryEnum("category").notNull(),
    slug: text("slug").notNull(),
    name: text("name").notNull(),
    subcategory: text("subcategory"),
    descriptionEn: text("description_en"),
    descriptionVi: text("description_vi"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull()
  },
  (table) => [
    uniqueIndex("product_series_brand_cat_slug_uq").on(table.brandId, table.category, table.slug),
    index("product_series_category_idx").on(table.category)
  ]
);
var laptopModels = pgTable(
  "laptop_models",
  {
    id: serial("id").primaryKey(),
    seriesId: integer("series_id").notNull().references(() => productSeries.id, { onDelete: "restrict" }),
    slug: text("slug").notNull().unique(),
    modelName: text("model_name").notNull(),
    generation: text("generation"),
    releaseYear: integer("release_year"),
    formFactor: text("form_factor"),
    officialPageUrl: text("official_page_url"),
    imageUrl: text("image_url"),
    imageAltEn: text("image_alt_en"),
    imageAltVi: text("image_alt_vi"),
    imageSourceName: text("image_source_name"),
    imageSourceUrl: text("image_source_url"),
    imageLicenseNoteEn: text("image_license_note_en"),
    imageLicenseNoteVi: text("image_license_note_vi"),
    imageVerifiedAt: text("image_verified_at"),
    status: modelLifecycleStatusEnum("status").notNull().default("active"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull()
  },
  (table) => [
    index("laptop_models_series_idx").on(table.seriesId),
    index("laptop_models_release_year_idx").on(table.releaseYear)
  ]
);
var laptopConfigurations = pgTable(
  "laptop_configurations",
  {
    id: serial("id").primaryKey(),
    modelId: integer("model_id").notNull().references(() => laptopModels.id, { onDelete: "cascade" }),
    brandId: integer("brand_id").notNull().references(() => brands.id, { onDelete: "restrict" }),
    slug: text("slug").notNull().unique(),
    configLabel: text("config_label").notNull(),
    modelNumber: text("model_number").notNull(),
    sku: text("sku").notNull().default(""),
    marketCode: text("market_code").notNull().default("GLOBAL"),
    verificationStatus: verificationStatusEnum("verification_status").notNull().default("unverified"),
    verificationNoteEn: text("verification_note_en"),
    verificationNoteVi: text("verification_note_vi"),
    skuStatusNoteEn: text("sku_status_note_en"),
    skuStatusNoteVi: text("sku_status_note_vi"),
    missingFields: jsonb("missing_fields").$type().notNull().default([]),
    lastVerifiedAt: text("last_verified_at"),
    // YYYY-MM-DD
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull()
  },
  (table) => [
    // Khóa duy nhất ngăn trùng lặp SKU / model number trong cùng hãng và thị trường
    uniqueIndex("laptop_configs_brand_model_sku_market_uq").on(
      table.brandId,
      table.modelNumber,
      table.sku,
      table.marketCode
    ),
    index("laptop_configs_model_idx").on(table.modelId),
    index("laptop_configs_status_idx").on(table.verificationStatus),
    index("laptop_configs_market_idx").on(table.marketCode)
  ]
);
var laptopSpecs = pgTable(
  "laptop_specs",
  {
    configurationId: integer("configuration_id").primaryKey().references(() => laptopConfigurations.id, { onDelete: "cascade" }),
    // B. Processor
    cpuManufacturer: text("cpu_manufacturer"),
    cpuModel: text("cpu_model"),
    cpuGeneration: text("cpu_generation"),
    cpuCores: integer("cpu_cores"),
    cpuThreads: integer("cpu_threads"),
    cpuBaseClockGhz: numeric("cpu_base_clock_ghz", { precision: 4, scale: 2 }),
    cpuBoostClockGhz: numeric("cpu_boost_clock_ghz", { precision: 4, scale: 2 }),
    cpuCacheMb: numeric("cpu_cache_mb", { precision: 6, scale: 2 }),
    cpuTdpW: integer("cpu_tdp_w"),
    cpuDisplayEn: text("cpu_display_en"),
    cpuDisplayVi: text("cpu_display_vi"),
    // C. Graphics
    gpuManufacturer: text("gpu_manufacturer"),
    gpuModel: text("gpu_model"),
    gpuType: text("gpu_type"),
    // 'integrated' | 'dedicated' | null
    gpuVramGb: integer("gpu_vram_gb"),
    gpuTgpW: integer("gpu_tgp_w"),
    gpuDisplayEn: text("gpu_display_en"),
    gpuDisplayVi: text("gpu_display_vi"),
    // D. Memory & Storage
    ramCapacityGb: integer("ram_capacity_gb"),
    ramType: text("ram_type"),
    ramSpeedMt: integer("ram_speed_mt"),
    ramUpgradeable: boolean("ram_upgradeable"),
    ramSlots: integer("ram_slots"),
    ramDisplayEn: text("ram_display_en"),
    ramDisplayVi: text("ram_display_vi"),
    storageCapacityGb: integer("storage_capacity_gb"),
    storageType: text("storage_type"),
    ssdInterface: text("ssd_interface"),
    storageSlots: integer("storage_slots"),
    storageDisplayEn: text("storage_display_en"),
    storageDisplayVi: text("storage_display_vi"),
    // E. Display
    displaySizeIn: numeric("display_size_in", { precision: 4, scale: 2 }),
    resolutionW: integer("resolution_w"),
    resolutionH: integer("resolution_h"),
    panelType: text("panel_type"),
    refreshRateHz: integer("refresh_rate_hz"),
    brightnessNits: integer("brightness_nits"),
    colorGamut: text("color_gamut"),
    aspectRatio: text("aspect_ratio"),
    touchscreen: boolean("touchscreen"),
    hdrSupport: text("hdr_support"),
    displaySizeEn: text("display_size_en"),
    displaySizeVi: text("display_size_vi"),
    resolutionEn: text("resolution_en"),
    resolutionVi: text("resolution_vi"),
    displayTechEn: text("display_tech_en"),
    displayTechVi: text("display_tech_vi"),
    refreshRateEn: text("refresh_rate_en"),
    refreshRateVi: text("refresh_rate_vi"),
    // F. Design & Build
    dimensionsMm: text("dimensions_mm"),
    weightG: integer("weight_g"),
    weightEn: text("weight_en"),
    weightVi: text("weight_vi"),
    chassisMaterial: text("chassis_material"),
    colorOptions: text("color_options"),
    keyboardLayout: text("keyboard_layout"),
    keyboardBacklight: boolean("keyboard_backlight"),
    webcam: text("webcam"),
    fingerprintSensor: boolean("fingerprint_sensor"),
    // G. Connectivity
    usbPorts: text("usb_ports"),
    thunderbolt: text("thunderbolt"),
    usbC: text("usb_c"),
    hdmi: text("hdmi"),
    displayPort: text("display_port"),
    audioJack: text("audio_jack"),
    wifiStandard: text("wifi_standard"),
    bluetoothVersion: text("bluetooth_version"),
    ethernet: text("ethernet"),
    sdCardReader: text("sd_card_reader"),
    connectivityEn: text("connectivity_en"),
    connectivityVi: text("connectivity_vi"),
    // H. Battery & Power
    batteryCapacityWh: numeric("battery_capacity_wh", { precision: 5, scale: 2 }),
    batteryType: text("battery_type"),
    chargerWattageW: integer("charger_wattage_w"),
    chargingTech: text("charging_tech"),
    testedBatteryLifeHours: numeric("tested_battery_life_hours", { precision: 4, scale: 1 }),
    batteryEn: text("battery_en"),
    batteryVi: text("battery_vi"),
    // I. Operating System
    osEn: text("os_en"),
    osVi: text("os_vi"),
    preinstalledSoftware: text("preinstalled_software"),
    supportedOs: text("supported_os"),
    // Editorial Metadata (strictly preserved from existing catalog; null if absent)
    summaryEn: text("summary_en"),
    summaryVi: text("summary_vi"),
    targetUserEn: text("target_user_en"),
    targetUserVi: text("target_user_vi"),
    editorialFocusEn: text("editorial_focus_en"),
    editorialFocusVi: text("editorial_focus_vi"),
    featuresJson: jsonb("features_json").$type().default([]),
    advantagesJson: jsonb("advantages_json").$type().default([]),
    limitationsJson: jsonb("limitations_json").$type().default([]),
    updatedAt: timestamp("updated_at").defaultNow().notNull()
  },
  (table) => [
    index("laptop_specs_ram_idx").on(table.ramCapacityGb),
    index("laptop_specs_storage_idx").on(table.storageCapacityGb),
    index("laptop_specs_display_idx").on(table.displaySizeIn),
    index("laptop_specs_refresh_idx").on(table.refreshRateHz),
    index("laptop_specs_weight_idx").on(table.weightG)
  ]
);
var catalogModels = pgTable(
  "catalog_models",
  {
    id: serial("id").primaryKey(),
    seriesId: integer("series_id").notNull().references(() => productSeries.id, { onDelete: "restrict" }),
    category: productCategoryEnum("category").notNull(),
    // 'smartphones' | 'headphones' | 'keyboards'
    slug: text("slug").notNull().unique(),
    modelName: text("model_name").notNull(),
    generation: text("generation"),
    releaseYear: integer("release_year"),
    officialPageUrl: text("official_page_url"),
    imageUrl: text("image_url"),
    imageAltEn: text("image_alt_en"),
    imageAltVi: text("image_alt_vi"),
    status: modelLifecycleStatusEnum("status").notNull().default("active"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull()
  },
  (table) => [index("catalog_models_cat_idx").on(table.category)]
);
var catalogConfigurations = pgTable(
  "catalog_configurations",
  {
    id: serial("id").primaryKey(),
    modelId: integer("model_id").notNull().references(() => catalogModels.id, { onDelete: "cascade" }),
    brandId: integer("brand_id").notNull().references(() => brands.id, { onDelete: "restrict" }),
    category: productCategoryEnum("category").notNull(),
    slug: text("slug").notNull().unique(),
    configLabel: text("config_label").notNull(),
    modelNumber: text("model_number").notNull(),
    sku: text("sku").notNull().default(""),
    marketCode: text("market_code").notNull().default("GLOBAL"),
    verificationStatus: verificationStatusEnum("verification_status").notNull().default("unverified"),
    missingFields: jsonb("missing_fields").$type().notNull().default([]),
    lastVerifiedAt: text("last_verified_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull()
  },
  (table) => [
    uniqueIndex("catalog_configs_brand_cat_model_sku_market_uq").on(
      table.brandId,
      table.category,
      table.modelNumber,
      table.sku,
      table.marketCode
    ),
    index("catalog_configs_cat_idx").on(table.category)
  ]
);
var smartphoneSpecs = pgTable("smartphone_specs", {
  configurationId: integer("configuration_id").primaryKey().references(() => catalogConfigurations.id, { onDelete: "cascade" }),
  socChipset: text("soc_chipset"),
  ramGb: integer("ram_gb"),
  storageGb: integer("storage_gb"),
  displaySizeIn: numeric("display_size_in", { precision: 4, scale: 2 }),
  displayResolution: text("display_resolution"),
  panelType: text("panel_type"),
  refreshRateHz: integer("refresh_rate_hz"),
  mainCamera: text("main_camera"),
  batteryMah: integer("battery_mah"),
  chargingWattageW: integer("charging_wattage_w"),
  os: text("os"),
  weightG: integer("weight_g"),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var headphoneSpecs = pgTable("headphone_specs", {
  configurationId: integer("configuration_id").primaryKey().references(() => catalogConfigurations.id, { onDelete: "cascade" }),
  formFactor: headphoneFormFactorEnum("form_factor"),
  noiseCancellation: text("noise_cancellation"),
  connectivity: text("connectivity"),
  audioCodecs: text("audio_codecs"),
  microphone: text("microphone"),
  batteryLifeHours: numeric("battery_life_hours", { precision: 4, scale: 1 }),
  weightG: integer("weight_g"),
  impedanceOhm: integer("impedance_ohm"),
  driverSizeMm: numeric("driver_size_mm", { precision: 4, scale: 1 }),
  specialFeatures: text("special_features"),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var keyboardSpecs = pgTable("keyboard_specs", {
  configurationId: integer("configuration_id").primaryKey().references(() => catalogConfigurations.id, { onDelete: "cascade" }),
  keyboardType: keyboardTypeEnum("keyboard_type"),
  layout: text("layout"),
  caseMaterial: text("case_material"),
  mountingStyle: text("mounting_style"),
  switchOption: text("switch_option"),
  hotSwap: boolean("hot_swap"),
  keycapMaterial: text("keycap_material"),
  connectivity: text("connectivity"),
  firmware: text("firmware"),
  batteryMah: integer("battery_mah"),
  weightG: integer("weight_g"),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var sources = pgTable("sources", {
  id: serial("id").primaryKey(),
  sourceName: text("source_name").notNull(),
  url: text("url").notNull().unique(),
  sourceType: sourceTypeEnum("source_type").notNull().default("manufacturer"),
  publisher: text("publisher"),
  lastCheckedAt: text("last_checked_at"),
  // YYYY-MM-DD
  createdAt: timestamp("created_at").defaultNow().notNull()
});
var specCitations = pgTable(
  "spec_citations",
  {
    id: serial("id").primaryKey(),
    entityType: entityTypeEnum("entity_type").notNull(),
    entityId: integer("entity_id").notNull(),
    fieldName: text("field_name").notNull(),
    sourceId: integer("source_id").notNull().references(() => sources.id, { onDelete: "restrict" }),
    verifiedAt: text("verified_at").notNull(),
    // YYYY-MM-DD
    note: text("note"),
    createdAt: timestamp("created_at").defaultNow().notNull()
  },
  (table) => [
    index("spec_citations_entity_idx").on(table.entityType, table.entityId),
    uniqueIndex("spec_citations_entity_field_source_uq").on(
      table.entityType,
      table.entityId,
      table.fieldName,
      table.sourceId
    )
  ]
);
var priceObservations = pgTable(
  "price_observations",
  {
    id: serial("id").primaryKey(),
    entityType: entityTypeEnum("entity_type").notNull(),
    entityId: integer("entity_id").notNull(),
    priceType: priceTypeEnum("price_type").notNull(),
    amountNumeric: numeric("amount_numeric", { precision: 14, scale: 2 }).notNull(),
    currency: text("currency").notNull(),
    // ISO 4217 (USD, VND, EUR...)
    marketCode: text("market_code").notNull().default("GLOBAL"),
    sourceId: integer("source_id").references(() => sources.id, { onDelete: "set null" }),
    observedAt: text("observed_at").notNull(),
    // YYYY-MM-DD
    createdAt: timestamp("created_at").defaultNow().notNull()
  },
  (table) => [
    index("price_observations_entity_idx").on(table.entityType, table.entityId),
    index("price_observations_market_idx").on(table.marketCode)
  ]
);
var changeHistory = pgTable(
  "change_history",
  {
    id: serial("id").primaryKey(),
    entityType: entityTypeEnum("entity_type").notNull(),
    entityId: integer("entity_id").notNull(),
    fieldName: text("field_name").notNull(),
    oldValue: text("old_value"),
    newValue: text("new_value"),
    reason: text("reason"),
    sourceId: integer("source_id").references(() => sources.id, { onDelete: "set null" }),
    changedBy: text("changed_by").notNull().default("system-migration"),
    changedAt: timestamp("changed_at").defaultNow().notNull()
  },
  (table) => [index("change_history_entity_idx").on(table.entityType, table.entityId)]
);
var brandsRelations = relations(brands, ({ many }) => ({
  series: many(productSeries),
  laptopConfigurations: many(laptopConfigurations)
}));
var productSeriesRelations = relations(productSeries, ({ one, many }) => ({
  brand: one(brands, { fields: [productSeries.brandId], references: [brands.id] }),
  laptopModels: many(laptopModels),
  catalogModels: many(catalogModels)
}));
var laptopModelsRelations = relations(laptopModels, ({ one, many }) => ({
  series: one(productSeries, { fields: [laptopModels.seriesId], references: [productSeries.id] }),
  configurations: many(laptopConfigurations)
}));
var laptopConfigurationsRelations = relations(laptopConfigurations, ({ one }) => ({
  model: one(laptopModels, { fields: [laptopConfigurations.modelId], references: [laptopModels.id] }),
  brand: one(brands, { fields: [laptopConfigurations.brandId], references: [brands.id] }),
  specs: one(laptopSpecs, {
    fields: [laptopConfigurations.id],
    references: [laptopSpecs.configurationId]
  })
}));
var specCitationsRelations = relations(specCitations, ({ one }) => ({
  source: one(sources, { fields: [specCitations.sourceId], references: [sources.id] })
}));

// src/db/index.ts
var createPool = () => {
  if (!global._postgresPool) {
    global._postgresPool = new Pool(buildPoolConfig());
    global._postgresPool.on("error", (err) => {
      console.error("Unexpected error on idle SQL pool client:", err);
    });
  }
  return global._postgresPool;
};
var closePool = async () => {
  if (global._postgresPool) {
    await global._postgresPool.end();
    global._postgresPool = void 0;
  }
};
var pool = createPool();
var db = drizzle(pool, { schema: schema_exports });

// src/db/catalogQueries.ts
var DB_GENERIC_ERROR = "Database query failed. Please try again later.";
async function upsertUserByFirebaseUid(uid, email) {
  try {
    const rows = await db.insert(users).values({ uid, email }).onConflictDoUpdate({
      target: users.uid,
      set: { email, updatedAt: /* @__PURE__ */ new Date() }
    }).returning({
      id: users.id,
      uid: users.uid,
      email: users.email,
      role: users.role
    });
    return rows[0];
  } catch (error) {
    console.error("Database user upsert failed:", error);
    throw new Error(DB_GENERIC_ERROR, { cause: error });
  }
}
async function listBrands(category) {
  try {
    if (category) {
      return await db.selectDistinct({
        id: brands.id,
        slug: brands.slug,
        name: brands.name,
        websiteUrl: brands.websiteUrl,
        country: brands.country,
        isActive: brands.isActive
      }).from(brands).innerJoin(productSeries, eq(productSeries.brandId, brands.id)).where(and(eq(brands.isActive, true), eq(productSeries.category, category))).orderBy(asc(brands.name));
    }
    return await db.select({
      id: brands.id,
      slug: brands.slug,
      name: brands.name,
      websiteUrl: brands.websiteUrl,
      country: brands.country,
      isActive: brands.isActive
    }).from(brands).where(eq(brands.isActive, true)).orderBy(asc(brands.name));
  } catch (error) {
    console.error("Failed to list brands:", error);
    throw new Error(DB_GENERIC_ERROR, { cause: error });
  }
}
async function listLaptops(params) {
  try {
    const conditions = [];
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
    if (params.minRamGb !== void 0) {
      conditions.push(gte(laptopSpecs.ramCapacityGb, params.minRamGb));
    }
    if (params.minStorageGb !== void 0) {
      conditions.push(gte(laptopSpecs.storageCapacityGb, params.minStorageGb));
    }
    if (params.minRefreshHz !== void 0) {
      conditions.push(gte(laptopSpecs.refreshRateHz, params.minRefreshHz));
    }
    if (params.maxWeightG !== void 0) {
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
        )
      );
    }
    const whereClause = conditions.length > 0 ? and(...conditions) : void 0;
    let orderByExprs;
    switch (params.sort) {
      case "name_desc":
        orderByExprs = [desc(laptopConfigurations.configLabel)];
        break;
      case "year_desc":
        orderByExprs = [
          sql`${laptopModels.releaseYear} DESC NULLS LAST`,
          asc(laptopConfigurations.configLabel)
        ];
        break;
      case "weight_asc":
        orderByExprs = [
          sql`${laptopSpecs.weightG} ASC NULLS LAST`,
          asc(laptopConfigurations.configLabel)
        ];
        break;
      case "ram_desc":
        orderByExprs = [
          sql`${laptopSpecs.ramCapacityGb} DESC NULLS LAST`,
          asc(laptopConfigurations.configLabel)
        ];
        break;
      case "updated_desc":
        orderByExprs = [desc(laptopConfigurations.updatedAt), asc(laptopConfigurations.configLabel)];
        break;
      case "name_asc":
      default:
        orderByExprs = [asc(laptopConfigurations.configLabel)];
        break;
    }
    const [countResult] = await db.select({ total: sql`count(*)::int` }).from(laptopConfigurations).innerJoin(laptopModels, eq(laptopConfigurations.modelId, laptopModels.id)).innerJoin(productSeries, eq(laptopModels.seriesId, productSeries.id)).innerJoin(brands, eq(laptopConfigurations.brandId, brands.id)).leftJoin(laptopSpecs, eq(laptopSpecs.configurationId, laptopConfigurations.id)).where(whereClause);
    const rows = await db.select({
      id: laptopConfigurations.id,
      slug: laptopConfigurations.slug,
      category: sql`'laptops'`,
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
        name: brands.name
      },
      series: {
        slug: productSeries.slug,
        name: productSeries.name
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
        officialPageUrl: laptopModels.officialPageUrl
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
        osVi: laptopSpecs.osVi
      }
    }).from(laptopConfigurations).innerJoin(laptopModels, eq(laptopConfigurations.modelId, laptopModels.id)).innerJoin(productSeries, eq(laptopModels.seriesId, productSeries.id)).innerJoin(brands, eq(laptopConfigurations.brandId, brands.id)).leftJoin(laptopSpecs, eq(laptopSpecs.configurationId, laptopConfigurations.id)).where(whereClause).orderBy(...orderByExprs).limit(params.limit).offset(params.offset);
    return {
      items: rows,
      total: countResult?.total ?? 0,
      limit: params.limit,
      offset: params.offset
    };
  } catch (error) {
    console.error("Failed to list laptops:", error);
    throw new Error(DB_GENERIC_ERROR, { cause: error });
  }
}
async function listCatalogProducts(params) {
  const category = params.category ?? "smartphones";
  try {
    const conditions = [eq(catalogConfigurations.category, category)];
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
        )
      );
    }
    const whereClause = and(...conditions);
    let orderByExprs;
    switch (params.sort) {
      case "name_desc":
        orderByExprs = [desc(catalogConfigurations.configLabel)];
        break;
      case "year_desc":
        orderByExprs = [
          sql`${catalogModels.releaseYear} DESC NULLS LAST`,
          asc(catalogConfigurations.configLabel)
        ];
        break;
      case "updated_desc":
        orderByExprs = [desc(catalogConfigurations.updatedAt), asc(catalogConfigurations.configLabel)];
        break;
      case "name_asc":
      default:
        orderByExprs = [asc(catalogConfigurations.configLabel)];
        break;
    }
    const [countResult] = await db.select({ total: sql`count(*)::int` }).from(catalogConfigurations).innerJoin(catalogModels, eq(catalogConfigurations.modelId, catalogModels.id)).innerJoin(productSeries, eq(catalogModels.seriesId, productSeries.id)).innerJoin(brands, eq(catalogConfigurations.brandId, brands.id)).where(whereClause);
    const rows = await db.select({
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
        officialPageUrl: catalogModels.officialPageUrl
      }
    }).from(catalogConfigurations).innerJoin(catalogModels, eq(catalogConfigurations.modelId, catalogModels.id)).innerJoin(productSeries, eq(catalogModels.seriesId, productSeries.id)).innerJoin(brands, eq(catalogConfigurations.brandId, brands.id)).where(whereClause).orderBy(...orderByExprs).limit(params.limit).offset(params.offset);
    return {
      items: rows,
      total: countResult?.total ?? 0,
      limit: params.limit,
      offset: params.offset
    };
  } catch (error) {
    console.error(`Failed to list ${category} products:`, error);
    throw new Error(DB_GENERIC_ERROR, { cause: error });
  }
}
async function getProductDetailBySlug(slug) {
  try {
    const [laptopRow] = await db.select({
      configuration: laptopConfigurations,
      model: laptopModels,
      series: productSeries,
      brand: brands,
      specs: laptopSpecs
    }).from(laptopConfigurations).innerJoin(laptopModels, eq(laptopConfigurations.modelId, laptopModels.id)).innerJoin(productSeries, eq(laptopModels.seriesId, productSeries.id)).innerJoin(brands, eq(laptopConfigurations.brandId, brands.id)).leftJoin(laptopSpecs, eq(laptopSpecs.configurationId, laptopConfigurations.id)).where(eq(laptopConfigurations.slug, slug)).limit(1);
    if (laptopRow) {
      const [citations2, prices, history] = await Promise.all([
        db.select({
          fieldName: specCitations.fieldName,
          verifiedAt: specCitations.verifiedAt,
          note: specCitations.note,
          sourceName: sources.sourceName,
          sourceUrl: sources.url,
          sourceType: sources.sourceType,
          publisher: sources.publisher
        }).from(specCitations).innerJoin(sources, eq(specCitations.sourceId, sources.id)).where(
          or(
            and(
              eq(specCitations.entityType, "laptop_configuration"),
              eq(specCitations.entityId, laptopRow.configuration.id)
            ),
            and(
              eq(specCitations.entityType, "laptop_model"),
              eq(specCitations.entityId, laptopRow.model.id)
            )
          )
        ),
        db.select().from(priceObservations).where(
          and(
            eq(priceObservations.entityType, "laptop_configuration"),
            eq(priceObservations.entityId, laptopRow.configuration.id)
          )
        ).orderBy(desc(priceObservations.observedAt)),
        db.select().from(changeHistory).where(
          and(
            eq(changeHistory.entityType, "laptop_configuration"),
            eq(changeHistory.entityId, laptopRow.configuration.id)
          )
        ).orderBy(desc(changeHistory.changedAt)).limit(20)
      ]);
      return {
        category: "laptops",
        configuration: laptopRow.configuration,
        model: laptopRow.model,
        series: laptopRow.series,
        brand: laptopRow.brand,
        specs: laptopRow.specs,
        citations: citations2,
        prices,
        history
      };
    }
    const [catalogRow] = await db.select({
      configuration: catalogConfigurations,
      model: catalogModels,
      series: productSeries,
      brand: brands
    }).from(catalogConfigurations).innerJoin(catalogModels, eq(catalogConfigurations.modelId, catalogModels.id)).innerJoin(productSeries, eq(catalogModels.seriesId, productSeries.id)).innerJoin(brands, eq(catalogConfigurations.brandId, brands.id)).where(eq(catalogConfigurations.slug, slug)).limit(1);
    if (!catalogRow) return null;
    let specsRow = null;
    if (catalogRow.configuration.category === "smartphones") {
      const [s] = await db.select().from(smartphoneSpecs).where(eq(smartphoneSpecs.configurationId, catalogRow.configuration.id)).limit(1);
      specsRow = s ?? null;
    } else if (catalogRow.configuration.category === "headphones") {
      const [h] = await db.select().from(headphoneSpecs).where(eq(headphoneSpecs.configurationId, catalogRow.configuration.id)).limit(1);
      specsRow = h ?? null;
    } else if (catalogRow.configuration.category === "keyboards") {
      const [k] = await db.select().from(keyboardSpecs).where(eq(keyboardSpecs.configurationId, catalogRow.configuration.id)).limit(1);
      specsRow = k ?? null;
    }
    const citations = await db.select({
      fieldName: specCitations.fieldName,
      verifiedAt: specCitations.verifiedAt,
      note: specCitations.note,
      sourceName: sources.sourceName,
      sourceUrl: sources.url,
      sourceType: sources.sourceType,
      publisher: sources.publisher
    }).from(specCitations).innerJoin(sources, eq(specCitations.sourceId, sources.id)).where(
      and(
        eq(specCitations.entityType, "catalog_configuration"),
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
      history: []
    };
  } catch (error) {
    console.error("Failed to fetch product detail:", error);
    throw new Error(DB_GENERIC_ERROR, { cause: error });
  }
}
async function listConfigurations(params) {
  try {
    if (!params.category || params.category === "laptops") {
      const conds2 = [];
      if (params.modelSlug) conds2.push(eq(laptopModels.slug, params.modelSlug));
      if (params.brand) conds2.push(eq(brands.slug, params.brand));
      if (params.sku) conds2.push(ilike(laptopConfigurations.sku, `%${params.sku}%`));
      if (params.market) conds2.push(eq(laptopConfigurations.marketCode, params.market.toUpperCase()));
      const whereClause = conds2.length > 0 ? and(...conds2) : void 0;
      const items2 = await db.select({
        id: laptopConfigurations.id,
        slug: laptopConfigurations.slug,
        category: sql`'laptops'`,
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
        lastVerifiedAt: laptopConfigurations.lastVerifiedAt
      }).from(laptopConfigurations).innerJoin(laptopModels, eq(laptopConfigurations.modelId, laptopModels.id)).innerJoin(brands, eq(laptopConfigurations.brandId, brands.id)).where(whereClause).orderBy(asc(laptopConfigurations.configLabel)).limit(params.limit).offset(params.offset);
      return { items: items2, limit: params.limit, offset: params.offset };
    }
    const conds = [eq(catalogConfigurations.category, params.category)];
    if (params.modelSlug) conds.push(eq(catalogModels.slug, params.modelSlug));
    if (params.brand) conds.push(eq(brands.slug, params.brand));
    if (params.sku) conds.push(ilike(catalogConfigurations.sku, `%${params.sku}%`));
    if (params.market) conds.push(eq(catalogConfigurations.marketCode, params.market.toUpperCase()));
    const items = await db.select({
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
      lastVerifiedAt: catalogConfigurations.lastVerifiedAt
    }).from(catalogConfigurations).innerJoin(catalogModels, eq(catalogConfigurations.modelId, catalogModels.id)).innerJoin(brands, eq(catalogConfigurations.brandId, brands.id)).where(and(...conds)).orderBy(asc(catalogConfigurations.configLabel)).limit(params.limit).offset(params.offset);
    return { items, limit: params.limit, offset: params.offset };
  } catch (error) {
    console.error("Failed to list configurations:", error);
    throw new Error(DB_GENERIC_ERROR, { cause: error });
  }
}
async function compareLaptopSlugs(slugs, lang = "en") {
  try {
    const rows = await db.select({
      configuration: laptopConfigurations,
      model: laptopModels,
      series: productSeries,
      brand: brands,
      specs: laptopSpecs
    }).from(laptopConfigurations).innerJoin(laptopModels, eq(laptopConfigurations.modelId, laptopModels.id)).innerJoin(productSeries, eq(laptopModels.seriesId, productSeries.id)).innerJoin(brands, eq(laptopConfigurations.brandId, brands.id)).leftJoin(laptopSpecs, eq(laptopSpecs.configurationId, laptopConfigurations.id)).where(inArray(laptopConfigurations.slug, slugs));
    const mapBySlug = new Map(rows.map((r) => [r.configuration.slug, r]));
    const ordered = slugs.map((slug) => mapBySlug.get(slug)).filter(Boolean);
    const missingSlugs = slugs.filter((slug) => !mapBySlug.has(slug));
    const configIds = ordered.map((r) => r.configuration.id);
    const modelIds = Array.from(new Set(ordered.map((r) => r.model.id)));
    const citationRows = configIds.length > 0 ? await db.select({
      entityType: specCitations.entityType,
      entityId: specCitations.entityId,
      fieldName: specCitations.fieldName,
      verifiedAt: specCitations.verifiedAt,
      note: specCitations.note,
      sourceId: sources.id,
      sourceName: sources.sourceName,
      sourceUrl: sources.url,
      sourceType: sources.sourceType,
      publisher: sources.publisher
    }).from(specCitations).innerJoin(sources, eq(specCitations.sourceId, sources.id)).where(
      or(
        and(
          eq(specCitations.entityType, "laptop_configuration"),
          inArray(specCitations.entityId, configIds)
        ),
        and(
          eq(specCitations.entityType, "laptop_model"),
          inArray(specCitations.entityId, modelIds)
        )
      )
    ) : [];
    const citationsByConfig = /* @__PURE__ */ new Map();
    const citationsByModel = /* @__PURE__ */ new Map();
    for (const c of citationRows) {
      if (c.entityType === "laptop_configuration") {
        const list = citationsByConfig.get(c.entityId) ?? [];
        list.push(c);
        citationsByConfig.set(c.entityId, list);
      } else if (c.entityType === "laptop_model") {
        const list = citationsByModel.get(c.entityId) ?? [];
        list.push(c);
        citationsByModel.set(c.entityId, list);
      }
    }
    const enrichedItems = ordered.map((row) => {
      const mergedCitations = [
        ...citationsByConfig.get(row.configuration.id) ?? [],
        ...citationsByModel.get(row.model.id) ?? []
      ];
      return {
        ...row,
        citations: mergedCitations
      };
    });
    const compareFieldDefs = lang === "vi" ? [
      { key: "processor", specCol: "cpuDisplayVi" },
      { key: "graphics", specCol: "gpuDisplayVi" },
      { key: "ram", specCol: "ramDisplayVi" },
      { key: "storage", specCol: "storageDisplayVi" },
      { key: "displaySize", specCol: "displaySizeVi" },
      { key: "resolution", specCol: "resolutionVi" },
      { key: "displayTech", specCol: "displayTechVi" },
      { key: "refreshRate", specCol: "refreshRateVi" },
      { key: "battery", specCol: "batteryVi" },
      { key: "weight", specCol: "weightVi" },
      { key: "connectivity", specCol: "connectivityVi" },
      { key: "os", specCol: "osVi" }
    ] : [
      { key: "processor", specCol: "cpuDisplayEn" },
      { key: "graphics", specCol: "gpuDisplayEn" },
      { key: "ram", specCol: "ramDisplayEn" },
      { key: "storage", specCol: "storageDisplayEn" },
      { key: "displaySize", specCol: "displaySizeEn" },
      { key: "resolution", specCol: "resolutionEn" },
      { key: "displayTech", specCol: "displayTechEn" },
      { key: "refreshRate", specCol: "refreshRateEn" },
      { key: "battery", specCol: "batteryEn" },
      { key: "weight", specCol: "weightEn" },
      { key: "connectivity", specCol: "connectivityEn" },
      { key: "os", specCol: "osEn" }
    ];
    const differences = compareFieldDefs.map(({ key, specCol }) => {
      const values = ordered.map((row) => row.specs?.[specCol] ?? null);
      const present = values.filter((v) => typeof v === "string" && v.trim().length > 0);
      const unique = new Set(present.map((v) => v.trim().toLowerCase()));
      let state;
      if (present.length === 0) state = "all_missing";
      else if (present.length < values.length) state = "partial_missing";
      else state = unique.size > 1 ? "different" : "identical";
      return { field: key, state, values };
    });
    return {
      lang,
      items: enrichedItems,
      differences,
      missingSlugs
    };
  } catch (error) {
    console.error("Failed to compare laptops:", error);
    throw new Error(DB_GENERIC_ERROR, { cause: error });
  }
}
async function createLaptopConfiguration(payload, actorEmail) {
  try {
    return await db.transaction(async (tx) => {
      await tx.insert(brands).values({
        slug: payload.brandSlug,
        name: payload.brandName ?? payload.brandSlug,
        isActive: true
      }).onConflictDoNothing({ target: brands.slug });
      const [brandRow] = await tx.select().from(brands).where(eq(brands.slug, payload.brandSlug)).limit(1);
      if (!brandRow) throw new Error("Brand resolution failed");
      const duplicate = await tx.select({ id: laptopConfigurations.id, slug: laptopConfigurations.slug }).from(laptopConfigurations).where(
        and(
          eq(laptopConfigurations.brandId, brandRow.id),
          eq(laptopConfigurations.modelNumber, payload.modelNumber),
          eq(laptopConfigurations.sku, payload.sku),
          eq(laptopConfigurations.marketCode, payload.marketCode)
        )
      ).limit(1);
      if (duplicate.length > 0) {
        throw new Error("DUPLICATE_SKU");
      }
      await tx.insert(productSeries).values({
        brandId: brandRow.id,
        category: "laptops",
        slug: payload.seriesSlug,
        name: payload.seriesName ?? payload.seriesSlug
      }).onConflictDoNothing({
        target: [productSeries.brandId, productSeries.category, productSeries.slug]
      });
      const [seriesRow] = await tx.select().from(productSeries).where(
        and(
          eq(productSeries.brandId, brandRow.id),
          eq(productSeries.category, "laptops"),
          eq(productSeries.slug, payload.seriesSlug)
        )
      ).limit(1);
      if (!seriesRow) throw new Error("Series resolution failed");
      if (seriesRow.brandId !== brandRow.id || seriesRow.category !== "laptops") {
        throw new Error("CONSISTENCY_CONFLICT");
      }
      await tx.insert(laptopModels).values({
        seriesId: seriesRow.id,
        slug: payload.modelSlug,
        modelName: payload.modelName,
        generation: payload.generation ?? null,
        releaseYear: payload.releaseYear ?? null,
        officialPageUrl: payload.officialSourceUrl ?? null,
        status: payload.verificationStatus === "discontinued" ? "discontinued" : "active"
      }).onConflictDoNothing({ target: laptopModels.slug });
      const [modelRow] = await tx.select().from(laptopModels).where(eq(laptopModels.slug, payload.modelSlug)).limit(1);
      if (!modelRow) throw new Error("Model resolution failed");
      if (modelRow.seriesId !== seriesRow.id) {
        throw new Error("CONSISTENCY_CONFLICT");
      }
      const [created] = await tx.insert(laptopConfigurations).values({
        modelId: modelRow.id,
        brandId: brandRow.id,
        slug: payload.configSlug,
        configLabel: payload.configLabel,
        modelNumber: payload.modelNumber,
        sku: payload.sku,
        marketCode: payload.marketCode,
        verificationStatus: payload.verificationStatus,
        missingFields: [
          "processor",
          "graphics",
          "ram",
          "storage",
          "displaySize",
          "resolution",
          "displayTech",
          "refreshRate",
          "battery",
          "weight",
          "connectivity",
          "os"
        ],
        lastVerifiedAt: payload.verifiedAt ?? null
      }).returning();
      await tx.insert(laptopSpecs).values({ configurationId: created.id });
      let citationRecord = null;
      if (payload.officialSourceUrl) {
        const verifiedDate = payload.verifiedAt ?? (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
        const sourceName = payload.officialSourceName?.trim() || `${brandRow.name} Official Specification`;
        await tx.insert(sources).values({
          sourceName,
          url: payload.officialSourceUrl,
          sourceType: "manufacturer",
          publisher: brandRow.name,
          lastCheckedAt: verifiedDate
        }).onConflictDoNothing({ target: sources.url });
        const [sourceRow] = await tx.select().from(sources).where(eq(sources.url, payload.officialSourceUrl)).limit(1);
        if (!sourceRow) throw new Error("Source resolution failed");
        await tx.insert(specCitations).values({
          entityType: "laptop_configuration",
          entityId: created.id,
          fieldName: "official_record",
          sourceId: sourceRow.id,
          verifiedAt: verifiedDate,
          note: "Created with official source via Admin API"
        }).onConflictDoNothing({
          target: [
            specCitations.entityType,
            specCitations.entityId,
            specCitations.fieldName,
            specCitations.sourceId
          ]
        });
        citationRecord = {
          sourceId: sourceRow.id,
          url: sourceRow.url,
          verifiedAt: verifiedDate
        };
      }
      await tx.insert(changeHistory).values({
        entityType: "laptop_configuration",
        entityId: created.id,
        fieldName: "record_created",
        oldValue: null,
        newValue: JSON.stringify({
          modelNumber: payload.modelNumber,
          sku: payload.sku,
          marketCode: payload.marketCode,
          sourceUrl: payload.officialSourceUrl ?? null
        }),
        sourceId: citationRecord?.sourceId ?? null,
        reason: "Created via Admin API",
        changedBy: actorEmail
      });
      return { configuration: created, citation: citationRecord };
    });
  } catch (error) {
    if (error instanceof Error && (error.message === "DUPLICATE_SKU" || error.message === "CONSISTENCY_CONFLICT")) {
      throw error;
    }
    const pgCode = typeof error === "object" && error !== null && "code" in error ? String(error.code) : "";
    if (pgCode === "23505") {
      throw new Error("DUPLICATE_SKU", { cause: error });
    }
    console.error("Failed to create laptop configuration:", error);
    throw new Error(DB_GENERIC_ERROR, { cause: error });
  }
}

// src/lib/firebase-admin.ts
import fs2 from "fs";
import path from "path";
import { cert, getApp, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
function resolveProjectId() {
  const fromEnv = process.env["FIREBASE_PROJECT_ID"]?.trim();
  if (fromEnv) return fromEnv;
  const candidatePaths = [
    path.resolve(process.cwd(), "firebase-applet-config.json"),
    path.resolve(import.meta.dirname, "../../firebase-applet-config.json"),
    path.resolve(import.meta.dirname, "../firebase-applet-config.json")
  ];
  for (const candidate of candidatePaths) {
    if (!fs2.existsSync(candidate)) continue;
    try {
      const raw = fs2.readFileSync(candidate, "utf8");
      const parsed = JSON.parse(raw);
      if (typeof parsed.projectId === "string" && parsed.projectId.trim().length > 0) {
        return parsed.projectId.trim();
      }
    } catch {
    }
  }
  return void 0;
}
function buildAdminOptions() {
  const projectId = resolveProjectId();
  const clientEmail = process.env["FIREBASE_CLIENT_EMAIL"]?.trim();
  const privateKeyRaw = process.env["FIREBASE_PRIVATE_KEY"];
  if (clientEmail && privateKeyRaw) {
    const privateKey = privateKeyRaw.replace(/\\n/g, "\n");
    return {
      projectId,
      credential: cert({
        projectId,
        clientEmail,
        privateKey
      })
    };
  }
  if (!projectId) {
    if (process.env["NODE_ENV"] === "production") {
      throw new Error("FIREBASE_PROJECT_ID must be configured in production.");
    }
    console.warn("Firebase Admin initialized without explicit projectId.");
  }
  return { projectId };
}
var adminApp = getApps().length ? getApp() : initializeApp(buildAdminOptions());
var adminAuth = getAuth(adminApp);

// src/middleware/auth.ts
var requireAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized: Missing token" });
    return;
  }
  const token = authHeader.slice("Bearer ".length).trim();
  if (!token) {
    res.status(401).json({ error: "Unauthorized: Empty token" });
    return;
  }
  try {
    req.user = await adminAuth.verifyIdToken(token);
    next();
  } catch (error) {
    console.error("Error verifying Firebase ID token:", error);
    res.status(401).json({ error: "Unauthorized: Invalid token" });
  }
};

// server.ts
dotenv.config();
var PORT = Number(process.env["PORT"] ?? 3e3);
var HOST = "0.0.0.0";
var isProduction = process.env["NODE_ENV"] === "production";
var categorySchema = z.enum(["laptops", "smartphones", "headphones", "keyboards"]);
var langSchema = z.enum(["en", "vi"]).default("en");
var verificationStatusSchema = z.enum([
  "verified",
  "partially_verified",
  "unverified",
  "discontinued"
]);
var sortSchema = z.enum([
  "name_asc",
  "name_desc",
  "year_desc",
  "weight_asc",
  "ram_desc",
  "updated_desc"
]);
var httpUrlSchema = z.string().trim().url().refine(
  (value) => {
    try {
      const parsed = new URL(value);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  },
  { message: "Source URL must use http or https protocol." }
);
var productsQuerySchema = z.object({
  category: categorySchema.optional(),
  brand: z.string().trim().max(80).optional(),
  series: z.string().trim().max(80).optional(),
  q: z.string().trim().max(120).optional(),
  status: verificationStatusSchema.optional(),
  market: z.string().trim().max(16).optional(),
  releaseYear: z.coerce.number().int().min(2e3).max(2100).optional(),
  minRamGb: z.coerce.number().int().min(1).max(1024).optional(),
  minStorageGb: z.coerce.number().int().min(16).max(32768).optional(),
  minRefreshHz: z.coerce.number().int().min(30).max(600).optional(),
  maxWeightG: z.coerce.number().int().min(100).max(1e4).optional(),
  sort: sortSchema.optional(),
  limit: z.coerce.number().int().min(1).max(100).default(24),
  offset: z.coerce.number().int().min(0).default(0)
});
var configsQuerySchema = z.object({
  modelSlug: z.string().trim().max(160).optional(),
  category: categorySchema.optional(),
  brand: z.string().trim().max(80).optional(),
  sku: z.string().trim().max(80).optional(),
  market: z.string().trim().max(16).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(24),
  offset: z.coerce.number().int().min(0).default(0)
});
var compareBodySchema = z.object({
  category: categorySchema,
  lang: langSchema,
  slugs: z.array(z.string().trim().min(1).max(160)).min(2, "Select at least 2 products to compare.").max(4, "You can compare up to 4 products at once.")
});
var createLaptopConfigSchema = z.object({
  brandSlug: z.string().trim().regex(/^[a-z0-9-]+$/).max(80),
  brandName: z.string().trim().min(1).max(120).optional(),
  seriesSlug: z.string().trim().regex(/^[a-z0-9-]+$/).max(80),
  seriesName: z.string().trim().min(1).max(120).optional(),
  modelSlug: z.string().trim().regex(/^[a-z0-9-]+$/).max(160),
  modelName: z.string().trim().min(1).max(200),
  generation: z.string().trim().max(120).optional(),
  releaseYear: z.number().int().min(2e3).max(2100).optional(),
  configSlug: z.string().trim().regex(/^[a-z0-9-]+$/).max(180),
  configLabel: z.string().trim().min(1).max(220),
  modelNumber: z.string().trim().min(1).max(120),
  sku: z.string().trim().max(120).default(""),
  marketCode: z.string().trim().min(2).max(16).default("GLOBAL"),
  verificationStatus: verificationStatusSchema.default("unverified"),
  officialSourceUrl: httpUrlSchema.optional(),
  officialSourceName: z.string().trim().min(1).max(160).optional(),
  verifiedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional()
}).superRefine((data, ctx) => {
  if ((data.verificationStatus === "verified" || data.verificationStatus === "partially_verified") && !data.officialSourceUrl) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["officialSourceUrl"],
      message: "officialSourceUrl is required when verificationStatus is verified or partially_verified."
    });
  }
  if (data.verificationStatus === "verified" && !data.verifiedAt) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["verifiedAt"],
      message: "verifiedAt (YYYY-MM-DD) is required when verificationStatus is verified."
    });
  }
});
function isAuthorizedAdminEmail(email) {
  if (!email) return false;
  const allowlistRaw = process.env["ADMIN_EMAILS"] ?? "";
  const allowlist = allowlistRaw.split(",").map((item) => item.trim().toLowerCase()).filter(Boolean);
  if (allowlist.length === 0) return false;
  return allowlist.includes(email.toLowerCase());
}
function getAllowedOrigins() {
  const configured = (process.env["ALLOWED_ORIGINS"] ?? "").split(",").map((origin) => origin.trim()).filter(Boolean);
  const allowlist = new Set(configured);
  const appUrl = process.env["APP_URL"]?.trim();
  if (appUrl && /^https?:\/\//i.test(appUrl)) {
    try {
      allowlist.add(new URL(appUrl).origin);
    } catch {
    }
  }
  if (!isProduction) {
    allowlist.add(`http://localhost:${PORT}`);
    allowlist.add(`http://127.0.0.1:${PORT}`);
  }
  return allowlist;
}
function sendDbError(res, error, fallback) {
  console.error(`[API_ERROR] ${fallback}`, error);
  res.status(500).json({ error: fallback });
}
function resolveDistDir() {
  const candidates = [
    path2.resolve(import.meta.dirname, "dist"),
    path2.resolve(import.meta.dirname, "..", "dist"),
    path2.resolve(process.cwd(), "dist")
  ];
  for (const dir of candidates) {
    if (fs3.existsSync(path2.join(dir, "index.html"))) {
      return dir;
    }
  }
  return path2.resolve(process.cwd(), "dist");
}
async function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1);
  app.use(
    helmet({
      crossOriginOpenerPolicy: { policy: "same-origin-allow-popups" },
      crossOriginResourcePolicy: { policy: "cross-origin" },
      contentSecurityPolicy: isProduction ? {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", "https://apis.google.com"],
          styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
          fontSrc: ["'self'", "data:", "https://fonts.gstatic.com"],
          imgSrc: ["'self'", "data:", "https:"],
          connectSrc: [
            "'self'",
            "https://identitytoolkit.googleapis.com",
            "https://securetoken.googleapis.com",
            "https://www.googleapis.com",
            "https://*.firebaseio.com",
            "https://*.firebaseapp.com"
          ],
          frameSrc: ["'self'", "https://*.firebaseapp.com", "https://accounts.google.com"],
          objectSrc: ["'none'"],
          baseUri: ["'self'"]
        }
      } : false
    })
  );
  const allowedOrigins = getAllowedOrigins();
  app.use(
    "/api",
    cors({
      origin: (origin, callback) => {
        if (!origin) {
          callback(null, true);
          return;
        }
        if (allowedOrigins.has(origin)) {
          callback(null, true);
          return;
        }
        const corsErr = new Error("CORS_ORIGIN_DENIED");
        callback(corsErr);
      },
      methods: ["GET", "POST", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
      credentials: false,
      maxAge: 600
    })
  );
  app.use(express.json({ limit: "256kb" }));
  const windowMs = Number(process.env["RATE_LIMIT_WINDOW_MS"] ?? 6e4);
  const readLimiter = rateLimit({
    windowMs,
    max: Number(process.env["RATE_LIMIT_MAX_READ"] ?? 120),
    standardHeaders: true,
    legacyHeaders: false,
    skip: (req) => req.path === "/health",
    message: { error: "Too many requests. Please try again shortly." }
  });
  const compareLimiter = rateLimit({
    windowMs,
    max: Number(process.env["RATE_LIMIT_MAX_COMPARE"] ?? 60),
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many comparison requests. Please try again shortly." }
  });
  const writeLimiter = rateLimit({
    windowMs: 15 * 6e4,
    max: Number(process.env["RATE_LIMIT_MAX_WRITE"] ?? 20),
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many write requests. Please try again later." }
  });
  app.use("/api", readLimiter);
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "kolper-api",
      categories: ["laptops", "smartphones", "headphones", "keyboards"]
    });
  });
  app.get("/api/brands", async (req, res) => {
    const parsedCat = categorySchema.safeParse(req.query["category"]);
    if (req.query["category"] !== void 0 && !parsedCat.success) {
      res.status(400).json({ error: "Invalid category. Allowed: laptops, smartphones, headphones, keyboards." });
      return;
    }
    try {
      const items = await listBrands(parsedCat.success ? parsedCat.data : void 0);
      res.json({ items, total: items.length });
    } catch (error) {
      sendDbError(res, error, "Failed to fetch brands.");
    }
  });
  app.get("/api/products", async (req, res) => {
    const parsed = productsQuerySchema.safeParse(req.query);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid query parameters.", details: parsed.error.flatten() });
      return;
    }
    const params = parsed.data;
    const category = params.category ?? "laptops";
    try {
      const data = category === "laptops" ? await listLaptops({ ...params, category }) : await listCatalogProducts({ ...params, category });
      res.json({ category, ...data });
    } catch (error) {
      sendDbError(res, error, "Failed to fetch products.");
    }
  });
  app.get("/api/products/:slug", async (req, res) => {
    const slug = String(req.params["slug"] ?? "").trim();
    if (!slug || slug.length > 180 || !/^[a-z0-9-]+$/i.test(slug)) {
      res.status(400).json({ error: "Invalid product slug." });
      return;
    }
    try {
      const detail = await getProductDetailBySlug(slug);
      if (!detail) {
        res.status(404).json({ error: "Product not found." });
        return;
      }
      res.json(detail);
    } catch (error) {
      sendDbError(res, error, "Failed to fetch product detail.");
    }
  });
  app.get("/api/configurations", async (req, res) => {
    const parsed = configsQuerySchema.safeParse(req.query);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid query parameters.", details: parsed.error.flatten() });
      return;
    }
    try {
      const result = await listConfigurations(parsed.data);
      res.json(result);
    } catch (error) {
      sendDbError(res, error, "Failed to fetch configurations.");
    }
  });
  app.post("/api/compare", compareLimiter, async (req, res) => {
    const parsed = compareBodySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid comparison request.", details: parsed.error.flatten() });
      return;
    }
    const { category, lang, slugs } = parsed.data;
    const uniqueSlugs = Array.from(new Set(slugs));
    if (uniqueSlugs.length !== slugs.length) {
      res.status(400).json({ error: "Duplicate product slugs are not allowed in comparison." });
      return;
    }
    try {
      if (category !== "laptops") {
        res.status(400).json({
          error: "Only laptop comparisons are populated in PostgreSQL during Phase A."
        });
        return;
      }
      const comparison = await compareLaptopSlugs(uniqueSlugs, lang);
      if (comparison.items.length < 2) {
        res.status(404).json({
          error: "At least 2 requested products must exist in the database.",
          missingSlugs: comparison.missingSlugs
        });
        return;
      }
      res.json({
        category,
        requestedCount: uniqueSlugs.length,
        matchedCount: comparison.items.length,
        maxCompareProducts: 4,
        ...comparison
      });
    } catch (error) {
      sendDbError(res, error, "Failed to compare products.");
    }
  });
  app.post(
    "/api/laptops/configurations",
    writeLimiter,
    requireAuth,
    async (req, res) => {
      const uid = req.user.uid;
      const email = req.user.email ?? "";
      try {
        const userRecord = await upsertUserByFirebaseUid(uid, email);
        const isAdmin = userRecord.role === "admin" || isAuthorizedAdminEmail(email);
        if (!isAdmin) {
          res.status(403).json({ error: "Forbidden: Admin access required." });
          return;
        }
        const parsed = createLaptopConfigSchema.safeParse(req.body);
        if (!parsed.success) {
          res.status(400).json({ error: "Invalid configuration payload.", details: parsed.error.flatten() });
          return;
        }
        const created = await createLaptopConfiguration(
          { ...parsed.data, marketCode: parsed.data.marketCode.toUpperCase() },
          email || uid
        );
        res.status(201).json(created);
      } catch (error) {
        if (error instanceof Error && error.message === "DUPLICATE_SKU") {
          res.status(409).json({
            error: "Duplicate configuration: brand + modelNumber + sku + marketCode already exists."
          });
          return;
        }
        if (error instanceof Error && error.message === "CONSISTENCY_CONFLICT") {
          res.status(409).json({
            error: "Consistency conflict: model, series, brand, and category must match."
          });
          return;
        }
        sendDbError(res, error, "Failed to create laptop configuration.");
      }
    }
  );
  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "API endpoint not found." });
  });
  app.use((err, _req, res, _next) => {
    if (err.message === "CORS_ORIGIN_DENIED") {
      res.status(403).json({ error: "Origin not allowed by CORS policy." });
      return;
    }
    if (err instanceof SyntaxError && "status" in err) {
      res.status(400).json({ error: "Malformed JSON request body." });
      return;
    }
    console.error("[UNHANDLED_ERROR]", err);
    res.status(500).json({ error: "Internal server error." });
  });
  if (isProduction) {
    const distDir = resolveDistDir();
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path2.join(distDir, "index.html"));
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  }
  const server = app.listen(PORT, HOST, () => {
    console.log(`Kolper server listening on http://${HOST}:${PORT}`);
  });
  const shutdown = (signal) => {
    console.log(`Received ${signal}, shutting down gracefully...`);
    server.close(async () => {
      await closePool();
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 1e4).unref();
  };
  process.once("SIGTERM", () => shutdown("SIGTERM"));
  process.once("SIGINT", () => shutdown("SIGINT"));
}
createApp().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
