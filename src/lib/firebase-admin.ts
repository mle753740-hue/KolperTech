import { initializeApp, getApps, getApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import firebaseConfig from '../../firebase-applet-config.json';

const adminApp = getApps().length
  ? getApp()
  : initializeApp({
      // Đọc trực tiếp projectId từ firebase-applet-config.json bằng static import (tương thích ESM)
      projectId: firebaseConfig.projectId,
    });

export const adminAuth = getAuth(adminApp);
