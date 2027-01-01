import fs from 'fs';
import type { PoolConfig } from 'pg';

export type SslMode = 'disable' | 'require' | 'verify-full';

function readCaCert(rawValue?: string): string | undefined {
  const trimmed = rawValue?.trim();
  if (!trimmed) return undefined;
  if (trimmed.includes('BEGIN CERTIFICATE')) {
    return trimmed.replace(/\\n/g, '\n');
  }
  if (fs.existsSync(trimmed)) {
    return fs.readFileSync(trimmed, 'utf8');
  }
  throw new Error('SQL_SSL_CA does not contain a PEM certificate or valid file path.');
}

function isUnixSocketHost(host?: string): boolean {
  if (!host) return false;
  return host.startsWith('/');
}

function resolveSslConfig(isTcpConnection: boolean): PoolConfig['ssl'] {
  if (!isTcpConnection) {
    return false;
  }

  const isProd = process.env['NODE_ENV'] === 'production';
  const rawMode = process.env['SQL_SSL_MODE']?.trim().toLowerCase() as SslMode | undefined;
  const caCert = readCaCert(process.env['SQL_SSL_CA']);

  const sslMode: SslMode = rawMode
    ? rawMode
    : caCert
      ? 'verify-full'
      : isProd
        ? 'verify-full'
        : 'disable';

  if (sslMode !== 'disable' && sslMode !== 'require' && sslMode !== 'verify-full') {
    throw new Error('Invalid SQL_SSL_MODE. Allowed values: disable, require, verify-full.');
  }

  if (isProd && sslMode === 'disable') {
    throw new Error('Unencrypted TCP PostgreSQL connections are disallowed in production.');
  }

  if (sslMode === 'disable') {
    return false;
  }

  if (sslMode === 'verify-full') {
    return caCert ? { ca: caCert, rejectUnauthorized: true } : { rejectUnauthorized: true };
  }

  if (caCert) {
    return { ca: caCert, rejectUnauthorized: true };
  }

  console.warn(
    'SQL_SSL_MODE=require is active without SQL_SSL_CA. Configure SQL_SSL_CA and SQL_SSL_MODE=verify-full for full certificate verification.'
  );
  return { rejectUnauthorized: false };
}

export function buildPoolConfig(overrides?: {
  user?: string;
  password?: string;
  max?: number;
}): PoolConfig {
  const connectionString = process.env['DATABASE_URL']?.trim();
  const maxConnections = overrides?.max ?? Number(process.env['SQL_POOL_MAX'] ?? 10);

  if (connectionString && !overrides?.user && !overrides?.password) {
    let isTcp = true;
    try {
      const parsed = new URL(connectionString);
      const socketHost = parsed.searchParams.get('host');
      if (socketHost && isUnixSocketHost(socketHost)) {
        isTcp = false;
      }
    } catch {
      // Để node-postgres xử lý lỗi định dạng URI nếu có
    }

    return {
      connectionString,
      ssl: resolveSslConfig(isTcp),
      max: maxConnections,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 15000,
    };
  }

  const host = process.env['SQL_HOST'];
  const port = process.env['SQL_PORT'] ? Number(process.env['SQL_PORT']) : undefined;
  const user = overrides?.user ?? process.env['SQL_USER'];
  const password = overrides?.password ?? process.env['SQL_PASSWORD'];
  const database = process.env['SQL_DB_NAME'];
  const isTcp = !isUnixSocketHost(host);

  return {
    host,
    ...(port && Number.isFinite(port) ? { port } : {}),
    user,
    password,
    database,
    ssl: resolveSslConfig(isTcp),
    max: maxConnections,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 15000,
  };
}
