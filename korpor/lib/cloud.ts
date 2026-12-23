import { getDbKit } from '@/lib/firebase';
import type { AttemptRecord, ExamProgress } from '@/lib/progress';

/**
 * โครงสร้าง Firestore
 *   users/{uid}/progress/{setId}    ความคืบหน้าข้อสอบที่ทำค้าง (ทับด้วยฉบับล่าสุด)
 *   users/{uid}/attempts/{id}       ประวัติการส่งข้อสอบ (เพิ่มอย่างเดียว)
 * กฎความปลอดภัยอยู่ที่ firestore.rules (ผู้ใช้เข้าถึงได้เฉพาะข้อมูลของตัวเอง)
 */
export async function pushProgress(uid: string, p: ExamProgress) {
  const { db, m } = await getDbKit();
  await m.setDoc(m.doc(db, 'users', uid, 'progress', p.setId), p);
}
export async function pullProgress(uid: string, setId: string) {
  const { db, m } = await getDbKit();
  const s = await m.getDoc(m.doc(db, 'users', uid, 'progress', setId));
  return s.exists() ? (s.data() as ExamProgress) : null;
}
export async function deleteProgress(uid: string, setId: string) {
  const { db, m } = await getDbKit();
  await m.deleteDoc(m.doc(db, 'users', uid, 'progress', setId));
}
export async function pushAttempt(uid: string, a: AttemptRecord) {
  const { db, m } = await getDbKit();
  await m.setDoc(m.doc(db, 'users', uid, 'attempts', a.id), a);
}
export async function pullAttempts(uid: string) {
  const { db, m } = await getDbKit();
  const q = m.query(m.collection(db, 'users', uid, 'attempts'), m.orderBy('submittedAt', 'desc'), m.limit(50));
  return (await m.getDocs(q)).docs.map((d) => d.data() as AttemptRecord);
}
