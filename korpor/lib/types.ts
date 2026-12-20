/**
 * DATA SCHEMA — เขียนให้ map เข้ากับ Firestore ได้ตรงๆ
 *
 *  subjects/{subjectId}
 *  sets/{setId}                      (ชุดข้อสอบ)
 *  sets/{setId}/questions/{questionId}
 *  users/{uid}/attempts/{attemptId}  (ประวัติการทำข้อสอบ)
 */

export type ID = string;

export interface Subject {
  id: ID;
  name: string;
  description: string;
  glyph: string; // สัญลักษณ์สั้นๆ ใช้แสดงบนการ์ด
  order: number;
}

export interface Choice {
  id: ID; // 'a' | 'b' | 'c' | 'd'
  text: string;
}

export interface Question {
  id: ID;
  setId: ID;
  order: number; // ลำดับข้อในชุด (เริ่มที่ 1)
  text: string;
  choices: Choice[];
  answerId: ID; // อ้างอิง Choice.id
  explanation: string;
}

export type SetStatus = 'published' | 'draft';
export type Level = 'ง่าย' | 'ปานกลาง' | 'ยาก';

export interface ExamSet {
  id: ID;
  subjectId: ID;
  title: string;
  description: string;
  level: Level;
  durationMin: number;
  questionCount: number;
  status: SetStatus;
}

export interface Attempt {
  id: ID;
  uid: ID;
  setId: ID;
  answers: Record<ID, ID>; // questionId -> choiceId (ข้อที่ไม่ตอบจะไม่มี key)
  score: number;
  total: number;
  startedAt: number; // epoch ms
  submittedAt: number;
}
