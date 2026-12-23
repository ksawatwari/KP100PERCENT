// เก็บความคืบหน้าในเบราว์เซอร์ (localStorage) ทำงานได้โดยไม่ต้องล็อกอิน
export type Mode = 'normal' | 'timed';

export interface ExamProgress {
  setId: string;
  mode: Mode;
  i: number; // ข้อที่เปิดค้างอยู่ (เริ่มที่ 0)
  answers: Record<string, string>; // questionId -> choiceId
  left: number; // เวลาที่เหลือ (วินาที) ใช้เฉพาะโหมดจับเวลา เวลาหยุดนับเมื่อออกจากหน้า
  submitted: boolean;
  recorded: boolean; // บันทึกลงประวัติแล้วหรือยัง
  startedAt: number;
  updatedAt: number;
}

export interface AttemptRecord {
  id: string;
  setId: string;
  title: string;
  mode: Mode;
  answers: Record<string, string>;
  score: number;
  total: number;
  startedAt: number;
  submittedAt: number;
}

const P = 'kp:progress:';
const H = 'kp:history';
const store = () => { try { return window.localStorage; } catch { return null; } };

export function loadProgress(setId: string): ExamProgress | null {
  try { const v = store()?.getItem(P + setId); return v ? (JSON.parse(v) as ExamProgress) : null; } catch { return null; }
}
export function saveProgress(p: ExamProgress) {
  try { store()?.setItem(P + p.setId, JSON.stringify(p)); } catch {}
}
export function clearProgress(setId: string) {
  try { store()?.removeItem(P + setId); } catch {}
}
/** ข้อสอบที่ทำค้างอยู่ (ยังไม่ส่ง) เรียงตามที่เพิ่งทำล่าสุด */
export function listUnfinished(): ExamProgress[] {
  const s = store(); const out: ExamProgress[] = [];
  if (!s) return out;
  for (let k = 0; k < s.length; k++) {
    const key = s.key(k);
    if (!key?.startsWith(P)) continue;
    try { const p = JSON.parse(s.getItem(key) || 'null') as ExamProgress | null; if (p && !p.submitted) out.push(p); } catch {}
  }
  return out.sort((a, b) => b.updatedAt - a.updatedAt);
}
export function loadHistory(): AttemptRecord[] {
  try { return JSON.parse(store()?.getItem(H) || '[]') as AttemptRecord[]; } catch { return []; }
}
export function recordAttempt(a: AttemptRecord) {
  try { store()?.setItem(H, JSON.stringify([a, ...loadHistory().filter((x) => x.id !== a.id)].slice(0, 100))); } catch {}
}
export function mergeHistory(a: AttemptRecord[], b: AttemptRecord[]) {
  const m = new Map<string, AttemptRecord>();
  [...a, ...b].forEach((x) => m.set(x.id, x));
  return [...m.values()].sort((x, y) => y.submittedAt - x.submittedAt);
}
