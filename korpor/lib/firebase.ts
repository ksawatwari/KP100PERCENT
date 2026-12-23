import type { FirebaseApp } from 'firebase/app';

// ถ้ายังไม่ตั้งค่า env ของ Firebase ระบบล็อกอินจะปิดอยู่ และเว็บยังใช้งานได้ปกติ (เก็บข้อมูลในเครื่อง)
export const firebaseEnabled = Boolean(process.env.NEXT_PUBLIC_FIREBASE_API_KEY);

let app: Promise<FirebaseApp> | undefined;
function getFirebaseApp() {
  if (!app) {
    app = import('firebase/app').then(({ initializeApp, getApps, getApp }) =>
      getApps().length
        ? getApp()
        : initializeApp({
            apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
            authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
            projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
            appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
          })
    );
  }
  return app;
}
// โหลดโมดูล Firebase เมื่อต้องใช้เท่านั้น เพื่อให้หน้าเว็บเปิดเร็ว
export async function getAuthKit() {
  const [a, m] = await Promise.all([getFirebaseApp(), import('firebase/auth')]);
  return { auth: m.getAuth(a), m };
}
export async function getDbKit() {
  const [a, m] = await Promise.all([getFirebaseApp(), import('firebase/firestore')]);
  return { db: m.getFirestore(a), m };
}
