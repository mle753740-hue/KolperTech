import fs from 'fs';
import path from 'path';
import * as dotenv from 'dotenv';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { buildPoolConfig } from './config.ts';

dotenv.config();

function resolveMigrationsFolder(): string {
  const candidates = [
    path.resolve(process.cwd(), 'drizzle'),
    path.resolve(import.meta.dirname, '../drizzle'),
    path.resolve(import.meta.dirname, '../../drizzle'),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.existsSync(path.join(candidate, 'meta', '_journal.json'))) {
      return candidate;
    }
  }
  throw new Error('Could not locate Drizzle migrations folder (drizzle/meta/_journal.json).');
}

async function runMigrations() {
  const migrationsFolder = resolveMigrationsFolder();
  const adminUser = process.env['SQL_ADMIN_USER']?.trim();
  const adminPassword = process.env['SQL_ADMIN_PASSWORD'];

  const poolConfig = buildPoolConfig({
    ...(adminUser ? { user: adminUser } : {}),
    ...(adminPassword ? { password: adminPassword } : {}),
    max: 1,
  });

  const migrationPool = new Pool(poolConfig);
  const migrationDb = drizzle(migrationPool);

  try {
    console.log(`Applying versioned migrations from ${migrationsFolder}...`);
    await migrate(migrationDb, { migrationsFolder });
    console.log('Migrations applied successfully.');
  } finally {
    await migrationPool.end();
  }
}

runMigrations().catch((err) => {
  console.error('Database migration failed:', err);
  process.exit(1);
});
