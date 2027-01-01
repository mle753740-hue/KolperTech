// src/db/migrate.ts
import fs2 from "fs";
import path from "path";
import * as dotenv from "dotenv";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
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

// src/db/migrate.ts
dotenv.config();
function resolveMigrationsFolder() {
  const candidates = [
    path.resolve(process.cwd(), "drizzle"),
    path.resolve(import.meta.dirname, "../drizzle"),
    path.resolve(import.meta.dirname, "../../drizzle")
  ];
  for (const candidate of candidates) {
    if (fs2.existsSync(candidate) && fs2.existsSync(path.join(candidate, "meta", "_journal.json"))) {
      return candidate;
    }
  }
  throw new Error("Could not locate Drizzle migrations folder (drizzle/meta/_journal.json).");
}
async function runMigrations() {
  const migrationsFolder = resolveMigrationsFolder();
  const adminUser = process.env["SQL_ADMIN_USER"]?.trim();
  const adminPassword = process.env["SQL_ADMIN_PASSWORD"];
  const poolConfig = buildPoolConfig({
    ...adminUser ? { user: adminUser } : {},
    ...adminPassword ? { password: adminPassword } : {},
    max: 1
  });
  const migrationPool = new Pool(poolConfig);
  const migrationDb = drizzle(migrationPool);
  try {
    console.log(`Applying versioned migrations from ${migrationsFolder}...`);
    await migrate(migrationDb, { migrationsFolder });
    console.log("Migrations applied successfully.");
  } finally {
    await migrationPool.end();
  }
}
runMigrations().catch((err) => {
  console.error("Database migration failed:", err);
  process.exit(1);
});
