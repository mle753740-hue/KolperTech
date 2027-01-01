import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { buildPoolConfig } from './config.ts';
import * as schema from './schema.ts';

declare global {
  var _postgresPool: Pool | undefined;
}

export { buildPoolConfig };

export const createPool = () => {
  if (!global._postgresPool) {
    global._postgresPool = new Pool(buildPoolConfig());

    global._postgresPool.on('error', (err) => {
      console.error('Unexpected error on idle SQL pool client:', err);
    });
  }
  return global._postgresPool;
};

export const closePool = async () => {
  if (global._postgresPool) {
    await global._postgresPool.end();
    global._postgresPool = undefined;
  }
};

const pool = createPool();
export const db = drizzle(pool, { schema });
export { pool };
