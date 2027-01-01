CREATE TYPE "public"."catalog_entity_type" AS ENUM('laptop_model', 'laptop_configuration', 'catalog_model', 'catalog_configuration', 'brand', 'product_series');--> statement-breakpoint
CREATE TYPE "public"."headphone_form_factor" AS ENUM('over_ear', 'on_ear', 'in_ear', 'tws', 'wired');--> statement-breakpoint
CREATE TYPE "public"."keyboard_type" AS ENUM('mechanical', 'membrane', 'low_profile', 'wireless', 'wired', 'gaming');--> statement-breakpoint
CREATE TYPE "public"."model_lifecycle_status" AS ENUM('active', 'discontinued', 'upcoming');--> statement-breakpoint
CREATE TYPE "public"."price_type" AS ENUM('launch', 'current');--> statement-breakpoint
CREATE TYPE "public"."product_category" AS ENUM('laptops', 'smartphones', 'headphones', 'keyboards');--> statement-breakpoint
CREATE TYPE "public"."source_type" AS ENUM('manufacturer', 'tech_doc', 'database', 'retailer', 'lab_review');--> statement-breakpoint
CREATE TYPE "public"."verification_status" AS ENUM('verified', 'partially_verified', 'unverified', 'discontinued');--> statement-breakpoint
CREATE TABLE "brands" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"website_url" text,
	"country" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "brands_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "catalog_configurations" (
	"id" serial PRIMARY KEY NOT NULL,
	"model_id" integer NOT NULL,
	"brand_id" integer NOT NULL,
	"category" "product_category" NOT NULL,
	"slug" text NOT NULL,
	"config_label" text NOT NULL,
	"model_number" text NOT NULL,
	"sku" text DEFAULT '' NOT NULL,
	"market_code" text DEFAULT 'GLOBAL' NOT NULL,
	"verification_status" "verification_status" DEFAULT 'unverified' NOT NULL,
	"missing_fields" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"last_verified_at" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "catalog_configurations_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "catalog_models" (
	"id" serial PRIMARY KEY NOT NULL,
	"series_id" integer NOT NULL,
	"category" "product_category" NOT NULL,
	"slug" text NOT NULL,
	"model_name" text NOT NULL,
	"generation" text,
	"release_year" integer,
	"official_page_url" text,
	"image_url" text,
	"image_alt_en" text,
	"image_alt_vi" text,
	"status" "model_lifecycle_status" DEFAULT 'active' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "catalog_models_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "change_history" (
	"id" serial PRIMARY KEY NOT NULL,
	"entity_type" "catalog_entity_type" NOT NULL,
	"entity_id" integer NOT NULL,
	"field_name" text NOT NULL,
	"old_value" text,
	"new_value" text,
	"reason" text,
	"source_id" integer,
	"changed_by" text DEFAULT 'system-migration' NOT NULL,
	"changed_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "headphone_specs" (
	"configuration_id" integer PRIMARY KEY NOT NULL,
	"form_factor" "headphone_form_factor",
	"noise_cancellation" text,
	"connectivity" text,
	"audio_codecs" text,
	"microphone" text,
	"battery_life_hours" numeric(4, 1),
	"weight_g" integer,
	"impedance_ohm" integer,
	"driver_size_mm" numeric(4, 1),
	"special_features" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "keyboard_specs" (
	"configuration_id" integer PRIMARY KEY NOT NULL,
	"keyboard_type" "keyboard_type",
	"layout" text,
	"case_material" text,
	"mounting_style" text,
	"switch_option" text,
	"hot_swap" boolean,
	"keycap_material" text,
	"connectivity" text,
	"firmware" text,
	"battery_mah" integer,
	"weight_g" integer,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "laptop_configurations" (
	"id" serial PRIMARY KEY NOT NULL,
	"model_id" integer NOT NULL,
	"brand_id" integer NOT NULL,
	"slug" text NOT NULL,
	"config_label" text NOT NULL,
	"model_number" text NOT NULL,
	"sku" text DEFAULT '' NOT NULL,
	"market_code" text DEFAULT 'GLOBAL' NOT NULL,
	"verification_status" "verification_status" DEFAULT 'unverified' NOT NULL,
	"verification_note_en" text,
	"verification_note_vi" text,
	"sku_status_note_en" text,
	"sku_status_note_vi" text,
	"missing_fields" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"last_verified_at" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "laptop_configurations_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "laptop_models" (
	"id" serial PRIMARY KEY NOT NULL,
	"series_id" integer NOT NULL,
	"slug" text NOT NULL,
	"model_name" text NOT NULL,
	"generation" text,
	"release_year" integer,
	"form_factor" text,
	"official_page_url" text,
	"image_url" text,
	"image_alt_en" text,
	"image_alt_vi" text,
	"image_source_name" text,
	"image_source_url" text,
	"image_license_note_en" text,
	"image_license_note_vi" text,
	"image_verified_at" text,
	"status" "model_lifecycle_status" DEFAULT 'active' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "laptop_models_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "laptop_specs" (
	"configuration_id" integer PRIMARY KEY NOT NULL,
	"cpu_manufacturer" text,
	"cpu_model" text,
	"cpu_generation" text,
	"cpu_cores" integer,
	"cpu_threads" integer,
	"cpu_base_clock_ghz" numeric(4, 2),
	"cpu_boost_clock_ghz" numeric(4, 2),
	"cpu_cache_mb" numeric(6, 2),
	"cpu_tdp_w" integer,
	"cpu_display_en" text,
	"cpu_display_vi" text,
	"gpu_manufacturer" text,
	"gpu_model" text,
	"gpu_type" text,
	"gpu_vram_gb" integer,
	"gpu_tgp_w" integer,
	"gpu_display_en" text,
	"gpu_display_vi" text,
	"ram_capacity_gb" integer,
	"ram_type" text,
	"ram_speed_mt" integer,
	"ram_upgradeable" boolean,
	"ram_slots" integer,
	"ram_display_en" text,
	"ram_display_vi" text,
	"storage_capacity_gb" integer,
	"storage_type" text,
	"ssd_interface" text,
	"storage_slots" integer,
	"storage_display_en" text,
	"storage_display_vi" text,
	"display_size_in" numeric(4, 2),
	"resolution_w" integer,
	"resolution_h" integer,
	"panel_type" text,
	"refresh_rate_hz" integer,
	"brightness_nits" integer,
	"color_gamut" text,
	"aspect_ratio" text,
	"touchscreen" boolean,
	"hdr_support" text,
	"display_size_en" text,
	"display_size_vi" text,
	"resolution_en" text,
	"resolution_vi" text,
	"display_tech_en" text,
	"display_tech_vi" text,
	"refresh_rate_en" text,
	"refresh_rate_vi" text,
	"dimensions_mm" text,
	"weight_g" integer,
	"weight_en" text,
	"weight_vi" text,
	"chassis_material" text,
	"color_options" text,
	"keyboard_layout" text,
	"keyboard_backlight" boolean,
	"webcam" text,
	"fingerprint_sensor" boolean,
	"usb_ports" text,
	"thunderbolt" text,
	"usb_c" text,
	"hdmi" text,
	"display_port" text,
	"audio_jack" text,
	"wifi_standard" text,
	"bluetooth_version" text,
	"ethernet" text,
	"sd_card_reader" text,
	"connectivity_en" text,
	"connectivity_vi" text,
	"battery_capacity_wh" numeric(5, 2),
	"battery_type" text,
	"charger_wattage_w" integer,
	"charging_tech" text,
	"tested_battery_life_hours" numeric(4, 1),
	"battery_en" text,
	"battery_vi" text,
	"os_en" text,
	"os_vi" text,
	"preinstalled_software" text,
	"supported_os" text,
	"summary_en" text,
	"summary_vi" text,
	"target_user_en" text,
	"target_user_vi" text,
	"editorial_focus_en" text,
	"editorial_focus_vi" text,
	"features_json" jsonb DEFAULT '[]'::jsonb,
	"advantages_json" jsonb DEFAULT '[]'::jsonb,
	"limitations_json" jsonb DEFAULT '[]'::jsonb,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "price_observations" (
	"id" serial PRIMARY KEY NOT NULL,
	"entity_type" "catalog_entity_type" NOT NULL,
	"entity_id" integer NOT NULL,
	"price_type" "price_type" NOT NULL,
	"amount_numeric" numeric(14, 2) NOT NULL,
	"currency" text NOT NULL,
	"market_code" text DEFAULT 'GLOBAL' NOT NULL,
	"source_id" integer,
	"observed_at" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_series" (
	"id" serial PRIMARY KEY NOT NULL,
	"brand_id" integer NOT NULL,
	"category" "product_category" NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"subcategory" text,
	"description_en" text,
	"description_vi" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "smartphone_specs" (
	"configuration_id" integer PRIMARY KEY NOT NULL,
	"soc_chipset" text,
	"ram_gb" integer,
	"storage_gb" integer,
	"display_size_in" numeric(4, 2),
	"display_resolution" text,
	"panel_type" text,
	"refresh_rate_hz" integer,
	"main_camera" text,
	"battery_mah" integer,
	"charging_wattage_w" integer,
	"os" text,
	"weight_g" integer,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sources" (
	"id" serial PRIMARY KEY NOT NULL,
	"source_name" text NOT NULL,
	"url" text NOT NULL,
	"source_type" "source_type" DEFAULT 'manufacturer' NOT NULL,
	"publisher" text,
	"last_checked_at" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "sources_url_unique" UNIQUE("url")
);
--> statement-breakpoint
CREATE TABLE "spec_citations" (
	"id" serial PRIMARY KEY NOT NULL,
	"entity_type" "catalog_entity_type" NOT NULL,
	"entity_id" integer NOT NULL,
	"field_name" text NOT NULL,
	"source_id" integer NOT NULL,
	"verified_at" text NOT NULL,
	"note" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"uid" text NOT NULL,
	"email" text NOT NULL,
	"role" text DEFAULT 'reader' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "users_uid_unique" UNIQUE("uid")
);
--> statement-breakpoint
ALTER TABLE "catalog_configurations" ADD CONSTRAINT "catalog_configurations_model_id_catalog_models_id_fk" FOREIGN KEY ("model_id") REFERENCES "public"."catalog_models"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "catalog_configurations" ADD CONSTRAINT "catalog_configurations_brand_id_brands_id_fk" FOREIGN KEY ("brand_id") REFERENCES "public"."brands"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "catalog_models" ADD CONSTRAINT "catalog_models_series_id_product_series_id_fk" FOREIGN KEY ("series_id") REFERENCES "public"."product_series"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "change_history" ADD CONSTRAINT "change_history_source_id_sources_id_fk" FOREIGN KEY ("source_id") REFERENCES "public"."sources"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "headphone_specs" ADD CONSTRAINT "headphone_specs_configuration_id_catalog_configurations_id_fk" FOREIGN KEY ("configuration_id") REFERENCES "public"."catalog_configurations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "keyboard_specs" ADD CONSTRAINT "keyboard_specs_configuration_id_catalog_configurations_id_fk" FOREIGN KEY ("configuration_id") REFERENCES "public"."catalog_configurations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "laptop_configurations" ADD CONSTRAINT "laptop_configurations_model_id_laptop_models_id_fk" FOREIGN KEY ("model_id") REFERENCES "public"."laptop_models"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "laptop_configurations" ADD CONSTRAINT "laptop_configurations_brand_id_brands_id_fk" FOREIGN KEY ("brand_id") REFERENCES "public"."brands"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "laptop_models" ADD CONSTRAINT "laptop_models_series_id_product_series_id_fk" FOREIGN KEY ("series_id") REFERENCES "public"."product_series"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "laptop_specs" ADD CONSTRAINT "laptop_specs_configuration_id_laptop_configurations_id_fk" FOREIGN KEY ("configuration_id") REFERENCES "public"."laptop_configurations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "price_observations" ADD CONSTRAINT "price_observations_source_id_sources_id_fk" FOREIGN KEY ("source_id") REFERENCES "public"."sources"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_series" ADD CONSTRAINT "product_series_brand_id_brands_id_fk" FOREIGN KEY ("brand_id") REFERENCES "public"."brands"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "smartphone_specs" ADD CONSTRAINT "smartphone_specs_configuration_id_catalog_configurations_id_fk" FOREIGN KEY ("configuration_id") REFERENCES "public"."catalog_configurations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "spec_citations" ADD CONSTRAINT "spec_citations_source_id_sources_id_fk" FOREIGN KEY ("source_id") REFERENCES "public"."sources"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "brands_name_idx" ON "brands" USING btree ("name");--> statement-breakpoint
CREATE UNIQUE INDEX "catalog_configs_brand_cat_model_sku_market_uq" ON "catalog_configurations" USING btree ("brand_id","category","model_number","sku","market_code");--> statement-breakpoint
CREATE INDEX "catalog_configs_cat_idx" ON "catalog_configurations" USING btree ("category");--> statement-breakpoint
CREATE INDEX "catalog_models_cat_idx" ON "catalog_models" USING btree ("category");--> statement-breakpoint
CREATE INDEX "change_history_entity_idx" ON "change_history" USING btree ("entity_type","entity_id");--> statement-breakpoint
CREATE UNIQUE INDEX "laptop_configs_brand_model_sku_market_uq" ON "laptop_configurations" USING btree ("brand_id","model_number","sku","market_code");--> statement-breakpoint
CREATE INDEX "laptop_configs_model_idx" ON "laptop_configurations" USING btree ("model_id");--> statement-breakpoint
CREATE INDEX "laptop_configs_status_idx" ON "laptop_configurations" USING btree ("verification_status");--> statement-breakpoint
CREATE INDEX "laptop_configs_market_idx" ON "laptop_configurations" USING btree ("market_code");--> statement-breakpoint
CREATE INDEX "laptop_models_series_idx" ON "laptop_models" USING btree ("series_id");--> statement-breakpoint
CREATE INDEX "laptop_models_release_year_idx" ON "laptop_models" USING btree ("release_year");--> statement-breakpoint
CREATE INDEX "laptop_specs_ram_idx" ON "laptop_specs" USING btree ("ram_capacity_gb");--> statement-breakpoint
CREATE INDEX "laptop_specs_storage_idx" ON "laptop_specs" USING btree ("storage_capacity_gb");--> statement-breakpoint
CREATE INDEX "laptop_specs_display_idx" ON "laptop_specs" USING btree ("display_size_in");--> statement-breakpoint
CREATE INDEX "laptop_specs_refresh_idx" ON "laptop_specs" USING btree ("refresh_rate_hz");--> statement-breakpoint
CREATE INDEX "laptop_specs_weight_idx" ON "laptop_specs" USING btree ("weight_g");--> statement-breakpoint
CREATE INDEX "price_observations_entity_idx" ON "price_observations" USING btree ("entity_type","entity_id");--> statement-breakpoint
CREATE INDEX "price_observations_market_idx" ON "price_observations" USING btree ("market_code");--> statement-breakpoint
CREATE UNIQUE INDEX "product_series_brand_cat_slug_uq" ON "product_series" USING btree ("brand_id","category","slug");--> statement-breakpoint
CREATE INDEX "product_series_category_idx" ON "product_series" USING btree ("category");--> statement-breakpoint
CREATE INDEX "spec_citations_entity_idx" ON "spec_citations" USING btree ("entity_type","entity_id");--> statement-breakpoint
CREATE UNIQUE INDEX "spec_citations_entity_field_source_uq" ON "spec_citations" USING btree ("entity_type","entity_id","field_name","source_id");