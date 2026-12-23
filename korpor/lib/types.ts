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
  maxScore: number; // คะแนนเต็มของวิชาใน ก.พ. e-Exam
  topics: Topic[]; // หมวดย่อยในวิชา
  pass: { standard: number; master: number }; // เกณฑ์ผ่าน % (ต่ำกว่าปริญญาตรี-ปริญญาตรี / ปริญญาโท)
  tip: string; // คำแนะนำสั้นๆ แสดงหน้าฝึกทำข้อสอบ
}

export interface Topic {
  id: ID;
  name: string;
}

/** แหล่งอ้างอิงของข้อสอบ (บังคับใส่สำหรับข้อที่มาจากกฎหมาย) */
export interface Source {
  title: string; // เช่น "พ.ร.บ.วิธีปฏิบัติราชการทางปกครอง พ.ศ. 2539"
  section?: string; // เช่น "มาตรา 21"
  url?: string;
}

export type QuestionStatus = 'draft' | 'reviewed'; // draft = ยังไม่ตรวจเฉลย

export interface Choice {
  id: ID; // 'a' | 'b' | 'c' | 'd'
  text: string;
}

export interface Question {
  id: ID;
  setId: ID;
  order: number; // ลำดับข้อในชุด (เริ่มที่ 1)
  topicId: ID; // อ้างอิง Subject.topics[].id
  level: Level;
  status: QuestionStatus;
  source?: Source;
  text: string;
  choices: Choice[];
  answerId: ID; // อ้างอิง Choice.id
  explanation: string;
}

export type SetStatus = 'published' | 'draft';
export type Level = 'ง่าย' | 'ปานกลาง' | 'ยาก' | 'ฝันร้าย';

export interface ExamSet {
  id: ID;
  subjectId: ID;
  title: string;
  description: string;
  level: Level;
  durationMin: number;
  questionCount: number;
  status: SetStatus;
  referenceIds?: ID[]; // อ้างอิง Reference.id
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

/** แหล่งอ้างอิงที่ใช้ออกข้อสอบ แสดงที่หน้า /references */
export interface Reference {
  id: ID;
  short: string; // ชื่อย่อ
  title: string;
  kind: 'กฎหมาย' | 'ข้อมูลการสอบ';
  detail: string; // ฉบับที่ใช้ เล่ม/ตอน/วันที่
  publisher: string;
  note?: string;
  url?: string; // หน้าแรกของเว็บต้นทาง
  unit?: 'มาตรา' | 'ข้อ'; // หน่วยของบทบัญญัติ (ค่าเริ่มต้น มาตรา)
  amends?: ID; // ถ้าเป็นฉบับแก้ไข ให้ใส่ id ของฉบับหลัก
  gazette?: { volume?: string; part?: string; date: string; pages?: string }; // ราชกิจจานุเบกษา
}
