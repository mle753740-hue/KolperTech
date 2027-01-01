import { relations } from 'drizzle-orm';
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
  uniqueIndex,
} from 'drizzle-orm/pg-core';

// ---------- ENUMS ----------

// 4 danh mục sản phẩm chính thức của Kolper Tech
export const productCategoryEnum = pgEnum('product_category', [
  'laptops',
  'smartphones',
  'headphones',
  'keyboards',
]);

export const modelLifecycleStatusEnum = pgEnum('model_lifecycle_status', [
  'active',
  'discontinued',
  'upcoming',
]);

export const verificationStatusEnum = pgEnum('verification_status', [
  'verified',
  'partially_verified',
  'unverified',
  'discontinued',
]);

export const sourceTypeEnum = pgEnum('source_type', [
  'manufacturer',
  'tech_doc',
  'database',
  'retailer',
  'lab_review',
]);

export const priceTypeEnum = pgEnum('price_type', ['launch', 'current']);

export const entityTypeEnum = pgEnum('catalog_entity_type', [
  'laptop_model',
  'laptop_configuration',
  'catalog_model',
  'catalog_configuration',
  'brand',
  'product_series',
]);

export const headphoneFormFactorEnum = pgEnum('headphone_form_factor', [
  'over_ear',
  'on_ear',
  'in_ear',
  'tws',
  'wired',
]);

export const keyboardTypeEnum = pgEnum('keyboard_type', [
  'mechanical',
  'membrane',
  'low_profile',
  'wireless',
  'wired',
  'gaming',
]);

// ---------- AUTH / USERS ----------

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID
  email: text('email').notNull(),
  role: text('role').notNull().default('reader'), // 'reader' | 'admin'
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// ---------- SHARED CATALOG TAXONOMY ----------

export const brands = pgTable(
  'brands',
  {
    id: serial('id').primaryKey(),
    slug: text('slug').notNull().unique(),
    name: text('name').notNull(),
    websiteUrl: text('website_url'),
    country: text('country'),
    isActive: boolean('is_active').notNull().default(true),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [index('brands_name_idx').on(table.name)]
);

export const productSeries = pgTable(
  'product_series',
  {
    id: serial('id').primaryKey(),
    brandId: integer('brand_id')
      .notNull()
      .references(() => brands.id, { onDelete: 'restrict' }),
    category: productCategoryEnum('category').notNull(),
    slug: text('slug').notNull(),
    name: text('name').notNull(),
    subcategory: text('subcategory'),
    descriptionEn: text('description_en'),
    descriptionVi: text('description_vi'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex('product_series_brand_cat_slug_uq').on(table.brandId, table.category, table.slug),
    index('product_series_category_idx').on(table.category),
  ]
);

// ---------- LAPTOPS (DEDICATED NORMALIZED SCHEMA) ----------

export const laptopModels = pgTable(
  'laptop_models',
  {
    id: serial('id').primaryKey(),
    seriesId: integer('series_id')
      .notNull()
      .references(() => productSeries.id, { onDelete: 'restrict' }),
    slug: text('slug').notNull().unique(),
    modelName: text('model_name').notNull(),
    generation: text('generation'),
    releaseYear: integer('release_year'),
    formFactor: text('form_factor'),
    officialPageUrl: text('official_page_url'),
    imageUrl: text('image_url'),
    imageAltEn: text('image_alt_en'),
    imageAltVi: text('image_alt_vi'),
    imageSourceName: text('image_source_name'),
    imageSourceUrl: text('image_source_url'),
    imageLicenseNoteEn: text('image_license_note_en'),
    imageLicenseNoteVi: text('image_license_note_vi'),
    imageVerifiedAt: text('image_verified_at'),
    status: modelLifecycleStatusEnum('status').notNull().default('active'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [
    index('laptop_models_series_idx').on(table.seriesId),
    index('laptop_models_release_year_idx').on(table.releaseYear),
  ]
);

export const laptopConfigurations = pgTable(
  'laptop_configurations',
  {
    id: serial('id').primaryKey(),
    modelId: integer('model_id')
      .notNull()
      .references(() => laptopModels.id, { onDelete: 'cascade' }),
    brandId: integer('brand_id')
      .notNull()
      .references(() => brands.id, { onDelete: 'restrict' }),
    slug: text('slug').notNull().unique(),
    configLabel: text('config_label').notNull(),
    modelNumber: text('model_number').notNull(),
    sku: text('sku').notNull().default(''),
    marketCode: text('market_code').notNull().default('GLOBAL'),
    verificationStatus: verificationStatusEnum('verification_status')
      .notNull()
      .default('unverified'),
    verificationNoteEn: text('verification_note_en'),
    verificationNoteVi: text('verification_note_vi'),
    skuStatusNoteEn: text('sku_status_note_en'),
    skuStatusNoteVi: text('sku_status_note_vi'),
    missingFields: jsonb('missing_fields').$type<string[]>().notNull().default([]),
    lastVerifiedAt: text('last_verified_at'), // YYYY-MM-DD
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [
    // Khóa duy nhất ngăn trùng lặp SKU / model number trong cùng hãng và thị trường
    uniqueIndex('laptop_configs_brand_model_sku_market_uq').on(
      table.brandId,
      table.modelNumber,
      table.sku,
      table.marketCode
    ),
    index('laptop_configs_model_idx').on(table.modelId),
    index('laptop_configs_status_idx').on(table.verificationStatus),
    index('laptop_configs_market_idx').on(table.marketCode),
  ]
);

export const laptopSpecs = pgTable(
  'laptop_specs',
  {
    configurationId: integer('configuration_id')
      .primaryKey()
      .references(() => laptopConfigurations.id, { onDelete: 'cascade' }),

    // B. Processor
    cpuManufacturer: text('cpu_manufacturer'),
    cpuModel: text('cpu_model'),
    cpuGeneration: text('cpu_generation'),
    cpuCores: integer('cpu_cores'),
    cpuThreads: integer('cpu_threads'),
    cpuBaseClockGhz: numeric('cpu_base_clock_ghz', { precision: 4, scale: 2 }),
    cpuBoostClockGhz: numeric('cpu_boost_clock_ghz', { precision: 4, scale: 2 }),
    cpuCacheMb: numeric('cpu_cache_mb', { precision: 6, scale: 2 }),
    cpuTdpW: integer('cpu_tdp_w'),
    cpuDisplayEn: text('cpu_display_en'),
    cpuDisplayVi: text('cpu_display_vi'),

    // C. Graphics
    gpuManufacturer: text('gpu_manufacturer'),
    gpuModel: text('gpu_model'),
    gpuType: text('gpu_type'), // 'integrated' | 'dedicated' | null
    gpuVramGb: integer('gpu_vram_gb'),
    gpuTgpW: integer('gpu_tgp_w'),
    gpuDisplayEn: text('gpu_display_en'),
    gpuDisplayVi: text('gpu_display_vi'),

    // D. Memory & Storage
    ramCapacityGb: integer('ram_capacity_gb'),
    ramType: text('ram_type'),
    ramSpeedMt: integer('ram_speed_mt'),
    ramUpgradeable: boolean('ram_upgradeable'),
    ramSlots: integer('ram_slots'),
    ramDisplayEn: text('ram_display_en'),
    ramDisplayVi: text('ram_display_vi'),
    storageCapacityGb: integer('storage_capacity_gb'),
    storageType: text('storage_type'),
    ssdInterface: text('ssd_interface'),
    storageSlots: integer('storage_slots'),
    storageDisplayEn: text('storage_display_en'),
    storageDisplayVi: text('storage_display_vi'),

    // E. Display
    displaySizeIn: numeric('display_size_in', { precision: 4, scale: 2 }),
    resolutionW: integer('resolution_w'),
    resolutionH: integer('resolution_h'),
    panelType: text('panel_type'),
    refreshRateHz: integer('refresh_rate_hz'),
    brightnessNits: integer('brightness_nits'),
    colorGamut: text('color_gamut'),
    aspectRatio: text('aspect_ratio'),
    touchscreen: boolean('touchscreen'),
    hdrSupport: text('hdr_support'),
    displaySizeEn: text('display_size_en'),
    displaySizeVi: text('display_size_vi'),
    resolutionEn: text('resolution_en'),
    resolutionVi: text('resolution_vi'),
    displayTechEn: text('display_tech_en'),
    displayTechVi: text('display_tech_vi'),
    refreshRateEn: text('refresh_rate_en'),
    refreshRateVi: text('refresh_rate_vi'),

    // F. Design & Build
    dimensionsMm: text('dimensions_mm'),
    weightG: integer('weight_g'),
    weightEn: text('weight_en'),
    weightVi: text('weight_vi'),
    chassisMaterial: text('chassis_material'),
    colorOptions: text('color_options'),
    keyboardLayout: text('keyboard_layout'),
    keyboardBacklight: boolean('keyboard_backlight'),
    webcam: text('webcam'),
    fingerprintSensor: boolean('fingerprint_sensor'),

    // G. Connectivity
    usbPorts: text('usb_ports'),
    thunderbolt: text('thunderbolt'),
    usbC: text('usb_c'),
    hdmi: text('hdmi'),
    displayPort: text('display_port'),
    audioJack: text('audio_jack'),
    wifiStandard: text('wifi_standard'),
    bluetoothVersion: text('bluetooth_version'),
    ethernet: text('ethernet'),
    sdCardReader: text('sd_card_reader'),
    connectivityEn: text('connectivity_en'),
    connectivityVi: text('connectivity_vi'),

    // H. Battery & Power
    batteryCapacityWh: numeric('battery_capacity_wh', { precision: 5, scale: 2 }),
    batteryType: text('battery_type'),
    chargerWattageW: integer('charger_wattage_w'),
    chargingTech: text('charging_tech'),
    testedBatteryLifeHours: numeric('tested_battery_life_hours', { precision: 4, scale: 1 }),
    batteryEn: text('battery_en'),
    batteryVi: text('battery_vi'),

    // I. Operating System
    osEn: text('os_en'),
    osVi: text('os_vi'),
    preinstalledSoftware: text('preinstalled_software'),
    supportedOs: text('supported_os'),

    // Editorial Metadata (strictly preserved from existing catalog; null if absent)
    summaryEn: text('summary_en'),
    summaryVi: text('summary_vi'),
    targetUserEn: text('target_user_en'),
    targetUserVi: text('target_user_vi'),
    editorialFocusEn: text('editorial_focus_en'),
    editorialFocusVi: text('editorial_focus_vi'),
    featuresJson: jsonb('features_json').$type<{ en: string; vi: string }[]>().default([]),
    advantagesJson: jsonb('advantages_json').$type<{ en: string; vi: string }[]>().default([]),
    limitationsJson: jsonb('limitations_json').$type<{ en: string; vi: string }[]>().default([]),

    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [
    index('laptop_specs_ram_idx').on(table.ramCapacityGb),
    index('laptop_specs_storage_idx').on(table.storageCapacityGb),
    index('laptop_specs_display_idx').on(table.displaySizeIn),
    index('laptop_specs_refresh_idx').on(table.refreshRateHz),
    index('laptop_specs_weight_idx').on(table.weightG),
  ]
);

// ---------- NON-LAPTOP CORE CATEGORIES (SEPARATE SPEC TABLES) ----------

export const catalogModels = pgTable(
  'catalog_models',
  {
    id: serial('id').primaryKey(),
    seriesId: integer('series_id')
      .notNull()
      .references(() => productSeries.id, { onDelete: 'restrict' }),
    category: productCategoryEnum('category').notNull(), // 'smartphones' | 'headphones' | 'keyboards'
    slug: text('slug').notNull().unique(),
    modelName: text('model_name').notNull(),
    generation: text('generation'),
    releaseYear: integer('release_year'),
    officialPageUrl: text('official_page_url'),
    imageUrl: text('image_url'),
    imageAltEn: text('image_alt_en'),
    imageAltVi: text('image_alt_vi'),
    status: modelLifecycleStatusEnum('status').notNull().default('active'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [index('catalog_models_cat_idx').on(table.category)]
);

export const catalogConfigurations = pgTable(
  'catalog_configurations',
  {
    id: serial('id').primaryKey(),
    modelId: integer('model_id')
      .notNull()
      .references(() => catalogModels.id, { onDelete: 'cascade' }),
    brandId: integer('brand_id')
      .notNull()
      .references(() => brands.id, { onDelete: 'restrict' }),
    category: productCategoryEnum('category').notNull(),
    slug: text('slug').notNull().unique(),
    configLabel: text('config_label').notNull(),
    modelNumber: text('model_number').notNull(),
    sku: text('sku').notNull().default(''),
    marketCode: text('market_code').notNull().default('GLOBAL'),
    verificationStatus: verificationStatusEnum('verification_status')
      .notNull()
      .default('unverified'),
    missingFields: jsonb('missing_fields').$type<string[]>().notNull().default([]),
    lastVerifiedAt: text('last_verified_at'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex('catalog_configs_brand_cat_model_sku_market_uq').on(
      table.brandId,
      table.category,
      table.modelNumber,
      table.sku,
      table.marketCode
    ),
    index('catalog_configs_cat_idx').on(table.category),
  ]
);

// Bảng thông số riêng cho Smartphones
export const smartphoneSpecs = pgTable('smartphone_specs', {
  configurationId: integer('configuration_id')
    .primaryKey()
    .references(() => catalogConfigurations.id, { onDelete: 'cascade' }),
  socChipset: text('soc_chipset'),
  ramGb: integer('ram_gb'),
  storageGb: integer('storage_gb'),
  displaySizeIn: numeric('display_size_in', { precision: 4, scale: 2 }),
  displayResolution: text('display_resolution'),
  panelType: text('panel_type'),
  refreshRateHz: integer('refresh_rate_hz'),
  mainCamera: text('main_camera'),
  batteryMah: integer('battery_mah'),
  chargingWattageW: integer('charging_wattage_w'),
  os: text('os'),
  weightG: integer('weight_g'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Bảng thông số riêng cho Headphones & Earbuds
export const headphoneSpecs = pgTable('headphone_specs', {
  configurationId: integer('configuration_id')
    .primaryKey()
    .references(() => catalogConfigurations.id, { onDelete: 'cascade' }),
  formFactor: headphoneFormFactorEnum('form_factor'),
  noiseCancellation: text('noise_cancellation'),
  connectivity: text('connectivity'),
  audioCodecs: text('audio_codecs'),
  microphone: text('microphone'),
  batteryLifeHours: numeric('battery_life_hours', { precision: 4, scale: 1 }),
  weightG: integer('weight_g'),
  impedanceOhm: integer('impedance_ohm'),
  driverSizeMm: numeric('driver_size_mm', { precision: 4, scale: 1 }),
  specialFeatures: text('special_features'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Bảng thông số riêng cho Keyboards
export const keyboardSpecs = pgTable('keyboard_specs', {
  configurationId: integer('configuration_id')
    .primaryKey()
    .references(() => catalogConfigurations.id, { onDelete: 'cascade' }),
  keyboardType: keyboardTypeEnum('keyboard_type'),
  layout: text('layout'),
  caseMaterial: text('case_material'),
  mountingStyle: text('mounting_style'),
  switchOption: text('switch_option'),
  hotSwap: boolean('hot_swap'),
  keycapMaterial: text('keycap_material'),
  connectivity: text('connectivity'),
  firmware: text('firmware'),
  batteryMah: integer('battery_mah'),
  weightG: integer('weight_g'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// ---------- SOURCES, CITATIONS, PRICING & AUDIT HISTORY ----------

export const sources = pgTable('sources', {
  id: serial('id').primaryKey(),
  sourceName: text('source_name').notNull(),
  url: text('url').notNull().unique(),
  sourceType: sourceTypeEnum('source_type').notNull().default('manufacturer'),
  publisher: text('publisher'),
  lastCheckedAt: text('last_checked_at'), // YYYY-MM-DD
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const specCitations = pgTable(
  'spec_citations',
  {
    id: serial('id').primaryKey(),
    entityType: entityTypeEnum('entity_type').notNull(),
    entityId: integer('entity_id').notNull(),
    fieldName: text('field_name').notNull(),
    sourceId: integer('source_id')
      .notNull()
      .references(() => sources.id, { onDelete: 'restrict' }),
    verifiedAt: text('verified_at').notNull(), // YYYY-MM-DD
    note: text('note'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [
    index('spec_citations_entity_idx').on(table.entityType, table.entityId),
    uniqueIndex('spec_citations_entity_field_source_uq').on(
      table.entityType,
      table.entityId,
      table.fieldName,
      table.sourceId
    ),
  ]
);

export const priceObservations = pgTable(
  'price_observations',
  {
    id: serial('id').primaryKey(),
    entityType: entityTypeEnum('entity_type').notNull(),
    entityId: integer('entity_id').notNull(),
    priceType: priceTypeEnum('price_type').notNull(),
    amountNumeric: numeric('amount_numeric', { precision: 14, scale: 2 }).notNull(),
    currency: text('currency').notNull(), // ISO 4217 (USD, VND, EUR...)
    marketCode: text('market_code').notNull().default('GLOBAL'),
    sourceId: integer('source_id').references(() => sources.id, { onDelete: 'set null' }),
    observedAt: text('observed_at').notNull(), // YYYY-MM-DD
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [
    index('price_observations_entity_idx').on(table.entityType, table.entityId),
    index('price_observations_market_idx').on(table.marketCode),
  ]
);

export const changeHistory = pgTable(
  'change_history',
  {
    id: serial('id').primaryKey(),
    entityType: entityTypeEnum('entity_type').notNull(),
    entityId: integer('entity_id').notNull(),
    fieldName: text('field_name').notNull(),
    oldValue: text('old_value'),
    newValue: text('new_value'),
    reason: text('reason'),
    sourceId: integer('source_id').references(() => sources.id, { onDelete: 'set null' }),
    changedBy: text('changed_by').notNull().default('system-migration'),
    changedAt: timestamp('changed_at').defaultNow().notNull(),
  },
  (table) => [index('change_history_entity_idx').on(table.entityType, table.entityId)]
);

// ---------- RELATIONS ----------

export const brandsRelations = relations(brands, ({ many }) => ({
  series: many(productSeries),
  laptopConfigurations: many(laptopConfigurations),
}));

export const productSeriesRelations = relations(productSeries, ({ one, many }) => ({
  brand: one(brands, { fields: [productSeries.brandId], references: [brands.id] }),
  laptopModels: many(laptopModels),
  catalogModels: many(catalogModels),
}));

export const laptopModelsRelations = relations(laptopModels, ({ one, many }) => ({
  series: one(productSeries, { fields: [laptopModels.seriesId], references: [productSeries.id] }),
  configurations: many(laptopConfigurations),
}));

export const laptopConfigurationsRelations = relations(laptopConfigurations, ({ one }) => ({
  model: one(laptopModels, { fields: [laptopConfigurations.modelId], references: [laptopModels.id] }),
  brand: one(brands, { fields: [laptopConfigurations.brandId], references: [brands.id] }),
  specs: one(laptopSpecs, {
    fields: [laptopConfigurations.id],
    references: [laptopSpecs.configurationId],
  }),
}));

export const specCitationsRelations = relations(specCitations, ({ one }) => ({
  source: one(sources, { fields: [specCitations.sourceId], references: [sources.id] }),
}));
