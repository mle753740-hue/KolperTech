import fs from 'fs';
import path from 'path';
import { cert, getApp, getApps, initializeApp, type AppOptions } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

function resolveProjectId(): string | undefined {
  const fromEnv = process.env['FIREBASE_PROJECT_ID']?.trim();
  if (fromEnv) return fromEnv;

  const candidatePaths = [
    path.resolve(process.cwd(), 'firebase-applet-config.json'),
    path.resolve(import.meta.dirname, '../../firebase-applet-config.json'),
    path.resolve(import.meta.dirname, '../firebase-applet-config.json'),
  ];

  for (const candidate of candidatePaths) {
    if (!fs.existsSync(candidate)) continue;
    try {
      const raw = fs.readFileSync(candidate, 'utf8');
      const parsed = JSON.parse(raw) as { projectId?: unknown };
      if (typeof parsed.projectId === 'string' && parsed.projectId.trim().length > 0) {
        return parsed.projectId.trim();
      }
    } catch {
      // Bỏ qua file cấu hình lỗi định dạng và thử nguồn tiếp theo
    }
  }

  return undefined;
}

function buildAdminOptions(): AppOptions {
  const projectId = resolveProjectId();
  const clientEmail = process.env['FIREBASE_CLIENT_EMAIL']?.trim();
  const privateKeyRaw = process.env['FIREBASE_PRIVATE_KEY'];

  if (clientEmail && privateKeyRaw) {
    const privateKey = privateKeyRaw.replace(/\\n/g, '\n');
    return {
      projectId,
      credential: cert({
        projectId,
        clientEmail,
        privateKey,
      }),
    };
  }

  if (!projectId) {
    if (process.env['NODE_ENV'] === 'production') {
      throw new Error('FIREBASE_PROJECT_ID must be configured in production.');
    }
    console.warn('Firebase Admin initialized without explicit projectId.');
  }

  return { projectId };
}

const adminApp = getApps().length ? getApp() : initializeApp(buildAdminOptions());

export const adminAuth = getAuth(adminApp);
