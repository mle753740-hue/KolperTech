import cors from 'cors';
import * as dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import { rateLimit } from 'express-rate-limit';
import fs from 'fs';
import helmet from 'helmet';
import path from 'path';
import { z } from 'zod';
import {
  compareLaptopSlugs,
  createLaptopConfiguration,
  getProductDetailBySlug,
  listBrands,
  listCatalogProducts,
  listConfigurations,
  listLaptops,
  upsertUserByFirebaseUid,
  type OfficialProductCategory,
} from './src/db/catalogQueries.ts';
import { closePool } from './src/db/index.ts';
import { requireAuth, type AuthRequest } from './src/middleware/auth.ts';

dotenv.config();

const PORT = Number(process.env['PORT'] ?? 3000);
const HOST = '0.0.0.0';
const isProduction = process.env['NODE_ENV'] === 'production';

const categorySchema = z.enum(['laptops', 'smartphones', 'headphones', 'keyboards']);
const langSchema = z.enum(['en', 'vi']).default('en');
const verificationStatusSchema = z.enum([
  'verified',
  'partially_verified',
  'unverified',
  'discontinued',
]);
const sortSchema = z.enum([
  'name_asc',
  'name_desc',
  'year_desc',
  'weight_asc',
  'ram_desc',
  'updated_desc',
]);

const httpUrlSchema = z
  .string()
  .trim()
  .url()
  .refine(
    (value) => {
      try {
        const parsed = new URL(value);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:';
      } catch {
        return false;
      }
    },
    { message: 'Source URL must use http or https protocol.' }
  );

const productsQuerySchema = z.object({
  category: categorySchema.optional(),
  brand: z.string().trim().max(80).optional(),
  series: z.string().trim().max(80).optional(),
  q: z.string().trim().max(120).optional(),
  status: verificationStatusSchema.optional(),
  market: z.string().trim().max(16).optional(),
  releaseYear: z.coerce.number().int().min(2000).max(2100).optional(),
  minRamGb: z.coerce.number().int().min(1).max(1024).optional(),
  minStorageGb: z.coerce.number().int().min(16).max(32768).optional(),
  minRefreshHz: z.coerce.number().int().min(30).max(600).optional(),
  maxWeightG: z.coerce.number().int().min(100).max(10000).optional(),
  sort: sortSchema.optional(),
  limit: z.coerce.number().int().min(1).max(100).default(24),
  offset: z.coerce.number().int().min(0).default(0),
});

const configsQuerySchema = z.object({
  modelSlug: z.string().trim().max(160).optional(),
  category: categorySchema.optional(),
  brand: z.string().trim().max(80).optional(),
  sku: z.string().trim().max(80).optional(),
  market: z.string().trim().max(16).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(24),
  offset: z.coerce.number().int().min(0).default(0),
});

const compareBodySchema = z.object({
  category: categorySchema,
  lang: langSchema,
  slugs: z
    .array(z.string().trim().min(1).max(160))
    .min(2, 'Select at least 2 products to compare.')
    .max(4, 'You can compare up to 4 products at once.'),
});

const createLaptopConfigSchema = z
  .object({
    brandSlug: z.string().trim().regex(/^[a-z0-9-]+$/).max(80),
    brandName: z.string().trim().min(1).max(120).optional(),
    seriesSlug: z.string().trim().regex(/^[a-z0-9-]+$/).max(80),
    seriesName: z.string().trim().min(1).max(120).optional(),
    modelSlug: z.string().trim().regex(/^[a-z0-9-]+$/).max(160),
    modelName: z.string().trim().min(1).max(200),
    generation: z.string().trim().max(120).optional(),
    releaseYear: z.number().int().min(2000).max(2100).optional(),
    configSlug: z.string().trim().regex(/^[a-z0-9-]+$/).max(180),
    configLabel: z.string().trim().min(1).max(220),
    modelNumber: z.string().trim().min(1).max(120),
    sku: z.string().trim().max(120).default(''),
    marketCode: z.string().trim().min(2).max(16).default('GLOBAL'),
    verificationStatus: verificationStatusSchema.default('unverified'),
    officialSourceUrl: httpUrlSchema.optional(),
    officialSourceName: z.string().trim().min(1).max(160).optional(),
    verifiedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  })
  .superRefine((data, ctx) => {
    if (
      (data.verificationStatus === 'verified' ||
        data.verificationStatus === 'partially_verified') &&
      !data.officialSourceUrl
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['officialSourceUrl'],
        message: 'officialSourceUrl is required when verificationStatus is verified or partially_verified.',
      });
    }
    if (data.verificationStatus === 'verified' && !data.verifiedAt) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['verifiedAt'],
        message: 'verifiedAt (YYYY-MM-DD) is required when verificationStatus is verified.',
      });
    }
  });

function isAuthorizedAdminEmail(email?: string): boolean {
  if (!email) return false;
  const allowlistRaw = process.env['ADMIN_EMAILS'] ?? '';
  const allowlist = allowlistRaw
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
  if (allowlist.length === 0) return false;
  return allowlist.includes(email.toLowerCase());
}

function getAllowedOrigins(): Set<string> {
  const configured = (process.env['ALLOWED_ORIGINS'] ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  const allowlist = new Set<string>(configured);

  const appUrl = process.env['APP_URL']?.trim();
  if (appUrl && /^https?:\/\//i.test(appUrl)) {
    try {
      allowlist.add(new URL(appUrl).origin);
    } catch {
      // Bỏ qua APP_URL không hợp lệ
    }
  }

  if (!isProduction) {
    allowlist.add(`http://localhost:${PORT}`);
    allowlist.add(`http://127.0.0.1:${PORT}`);
  }

  return allowlist;
}

function sendDbError(res: Response, error: unknown, fallback: string) {
  console.error(`[API_ERROR] ${fallback}`, error);
  res.status(500).json({ error: fallback });
}

function resolveDistDir(): string {
  const candidates = [
    path.resolve(import.meta.dirname, 'dist'),
    path.resolve(import.meta.dirname, '..', 'dist'),
    path.resolve(process.cwd(), 'dist'),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, 'index.html'))) {
      return dir;
    }
  }
  return path.resolve(process.cwd(), 'dist');
}

async function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security headers (tương thích Google Fonts, ảnh sản phẩm HTTPS và Firebase Auth popup)
  app.use(
    helmet({
      crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' },
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      contentSecurityPolicy: isProduction
        ? {
            directives: {
              defaultSrc: ["'self'"],
              scriptSrc: ["'self'", 'https://apis.google.com'],
              styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
              fontSrc: ["'self'", 'data:', 'https://fonts.gstatic.com'],
              imgSrc: ["'self'", 'data:', 'https:'],
              connectSrc: [
                "'self'",
                'https://identitytoolkit.googleapis.com',
                'https://securetoken.googleapis.com',
                'https://www.googleapis.com',
                'https://*.firebaseio.com',
                'https://*.firebaseapp.com',
              ],
              frameSrc: ["'self'", 'https://*.firebaseapp.com', 'https://accounts.google.com'],
              objectSrc: ["'none'"],
              baseUri: ["'self'"],
            },
          }
        : false,
    })
  );

  // CORS allowlist nghiêm ngặt — không dùng wildcard cho API
  const allowedOrigins = getAllowedOrigins();
  app.use(
    '/api',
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
        const corsErr = new Error('CORS_ORIGIN_DENIED');
        callback(corsErr);
      },
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      credentials: false,
      maxAge: 600,
    })
  );

  app.use(express.json({ limit: '256kb' }));

  // Rate limiting cho API đọc, so sánh và ghi quản trị (bỏ qua /api/health)
  const windowMs = Number(process.env['RATE_LIMIT_WINDOW_MS'] ?? 60_000);
  const readLimiter = rateLimit({
    windowMs,
    max: Number(process.env['RATE_LIMIT_MAX_READ'] ?? 120),
    standardHeaders: true,
    legacyHeaders: false,
    skip: (req) => req.path === '/health',
    message: { error: 'Too many requests. Please try again shortly.' },
  });

  const compareLimiter = rateLimit({
    windowMs,
    max: Number(process.env['RATE_LIMIT_MAX_COMPARE'] ?? 60),
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many comparison requests. Please try again shortly.' },
  });

  const writeLimiter = rateLimit({
    windowMs: 15 * 60_000,
    max: Number(process.env['RATE_LIMIT_MAX_WRITE'] ?? 20),
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many write requests. Please try again later.' },
  });

  app.use('/api', readLimiter);

  // ---------- PUBLIC READ API ----------

  // Health check nhẹ, không query DB khi boot
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      service: 'kolper-api',
      categories: ['laptops', 'smartphones', 'headphones', 'keyboards'],
    });
  });

  app.get('/api/brands', async (req: Request, res: Response) => {
    const parsedCat = categorySchema.safeParse(req.query['category']);
    if (req.query['category'] !== undefined && !parsedCat.success) {
      res
        .status(400)
        .json({ error: 'Invalid category. Allowed: laptops, smartphones, headphones, keyboards.' });
      return;
    }
    try {
      const items = await listBrands(parsedCat.success ? parsedCat.data : undefined);
      res.json({ items, total: items.length });
    } catch (error) {
      sendDbError(res, error, 'Failed to fetch brands.');
    }
  });

  app.get('/api/products', async (req: Request, res: Response) => {
    const parsed = productsQuerySchema.safeParse(req.query);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid query parameters.', details: parsed.error.flatten() });
      return;
    }

    const params = parsed.data;
    const category: OfficialProductCategory = params.category ?? 'laptops';
    try {
      const data =
        category === 'laptops'
          ? await listLaptops({ ...params, category })
          : await listCatalogProducts({ ...params, category });
      res.json({ category, ...data });
    } catch (error) {
      sendDbError(res, error, 'Failed to fetch products.');
    }
  });

  app.get('/api/products/:slug', async (req: Request, res: Response) => {
    const slug = String(req.params['slug'] ?? '').trim();
    if (!slug || slug.length > 180 || !/^[a-z0-9-]+$/i.test(slug)) {
      res.status(400).json({ error: 'Invalid product slug.' });
      return;
    }
    try {
      const detail = await getProductDetailBySlug(slug);
      if (!detail) {
        res.status(404).json({ error: 'Product not found.' });
        return;
      }
      res.json(detail);
    } catch (error) {
      sendDbError(res, error, 'Failed to fetch product detail.');
    }
  });

  app.get('/api/configurations', async (req: Request, res: Response) => {
    const parsed = configsQuerySchema.safeParse(req.query);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid query parameters.', details: parsed.error.flatten() });
      return;
    }
    try {
      const result = await listConfigurations(parsed.data);
      res.json(result);
    } catch (error) {
      sendDbError(res, error, 'Failed to fetch configurations.');
    }
  });

  app.post('/api/compare', compareLimiter, async (req: Request, res: Response) => {
    const parsed = compareBodySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid comparison request.', details: parsed.error.flatten() });
      return;
    }
    const { category, lang, slugs } = parsed.data;
    const uniqueSlugs = Array.from(new Set(slugs));
    if (uniqueSlugs.length !== slugs.length) {
      res.status(400).json({ error: 'Duplicate product slugs are not allowed in comparison.' });
      return;
    }

    try {
      if (category !== 'laptops') {
        res.status(400).json({
          error: 'Only laptop comparisons are populated in PostgreSQL during Phase A.',
        });
        return;
      }

      const comparison = await compareLaptopSlugs(uniqueSlugs, lang);
      if (comparison.items.length < 2) {
        res.status(404).json({
          error: 'At least 2 requested products must exist in the database.',
          missingSlugs: comparison.missingSlugs,
        });
        return;
      }
      res.json({
        category,
        requestedCount: uniqueSlugs.length,
        matchedCount: comparison.items.length,
        maxCompareProducts: 4,
        ...comparison,
      });
    } catch (error) {
      sendDbError(res, error, 'Failed to compare products.');
    }
  });

  // ---------- PROTECTED WRITE API (ADMIN ONLY) ----------

  app.post(
    '/api/laptops/configurations',
    writeLimiter,
    requireAuth,
    async (req: AuthRequest, res: Response) => {
      const uid = req.user!.uid;
      const email = req.user!.email ?? '';

      try {
        const userRecord = await upsertUserByFirebaseUid(uid, email);
        const isAdmin = userRecord.role === 'admin' || isAuthorizedAdminEmail(email);
        if (!isAdmin) {
          res.status(403).json({ error: 'Forbidden: Admin access required.' });
          return;
        }

        const parsed = createLaptopConfigSchema.safeParse(req.body);
        if (!parsed.success) {
          res
            .status(400)
            .json({ error: 'Invalid configuration payload.', details: parsed.error.flatten() });
          return;
        }

        const created = await createLaptopConfiguration(
          { ...parsed.data, marketCode: parsed.data.marketCode.toUpperCase() },
          email || uid
        );
        res.status(201).json(created);
      } catch (error) {
        if (error instanceof Error && error.message === 'DUPLICATE_SKU') {
          res.status(409).json({
            error: 'Duplicate configuration: brand + modelNumber + sku + marketCode already exists.',
          });
          return;
        }
        if (error instanceof Error && error.message === 'CONSISTENCY_CONFLICT') {
          res.status(409).json({
            error: 'Consistency conflict: model, series, brand, and category must match.',
          });
          return;
        }
        sendDbError(res, error, 'Failed to create laptop configuration.');
      }
    }
  );

  // Chặn mọi route /api/* không tồn tại trả về JSON 404 thay vì index.html
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  // Error handler cho JSON sai cú pháp, CORS bị từ chối và lỗi không xác định
  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    if (err.message === 'CORS_ORIGIN_DENIED') {
      res.status(403).json({ error: 'Origin not allowed by CORS policy.' });
      return;
    }
    if (err instanceof SyntaxError && 'status' in err) {
      res.status(400).json({ error: 'Malformed JSON request body.' });
      return;
    }
    console.error('[UNHANDLED_ERROR]', err);
    res.status(500).json({ error: 'Internal server error.' });
  });

  // ---------- FRONTEND (VITE MIDDLEWARE IN DEV / STATIC DIST IN PROD) ----------

  if (isProduction) {
    const distDir = resolveDistDir();
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    // Dynamic import để production Node.js không bao giờ tải Vite
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const server = app.listen(PORT, HOST, () => {
    console.log(`Kolper server listening on http://${HOST}:${PORT}`);
  });

  const shutdown = (signal: string) => {
    console.log(`Received ${signal}, shutting down gracefully...`);
    server.close(async () => {
      await closePool();
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10_000).unref();
  };

  process.once('SIGTERM', () => shutdown('SIGTERM'));
  process.once('SIGINT', () => shutdown('SIGINT'));
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
