import { defineConfig } from 'drizzle-kit';
import * as dotenv from 'dotenv';

dotenv.config();

const isOfflineGenerate = process.argv.some((arg) => arg === 'generate');

const sqlHost = process.env['SQL_HOST'];
const sqlDbName = process.env['SQL_DB_NAME'];
const user = process.env['SQL_ADMIN_USER'];
const password = process.env['SQL_ADMIN_PASSWORD'];
const databaseUrl = process.env['DATABASE_URL'];
const isTcp = Boolean(sqlHost && !sqlHost.startsWith('/'));

function resolveDbCredentials() {
  if (databaseUrl) {
    return { url: databaseUrl };
  }

  if (!sqlHost || !sqlDbName || !user || !password) {
    if (isOfflineGenerate) {
      // Cho phép chạy `npm run db:generate` offline không cần credentials database thật
      return undefined;
    }
    throw new Error(
      'Database credentials required: set DATABASE_URL or SQL_HOST, SQL_DB_NAME, SQL_ADMIN_USER, SQL_ADMIN_PASSWORD.'
    );
  }

  const sslMode = process.env['SQL_SSL_MODE']?.trim().toLowerCase();
  const ssl = isTcp
    ? sslMode === 'disable' && process.env['NODE_ENV'] !== 'production'
      ? false
      : { rejectUnauthorized: sslMode !== 'require' }
    : false;

  return {
    host: sqlHost,
    ...(process.env['SQL_PORT'] ? { port: Number(process.env['SQL_PORT']) } : {}),
    user,
    password,
    database: sqlDbName,
    ssl,
  };
}

const dbCredentials = resolveDbCredentials();

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  schemaFilter: ['public'],
  ...(dbCredentials ? { dbCredentials } : {}),
  verbose: true,
});
