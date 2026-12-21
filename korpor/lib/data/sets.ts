import type { ExamSet } from '@/lib/types';

export const sets: ExamSet[] = [
  { id: 'analysis-01', subjectId: 'analysis', title: 'คิดวิเคราะห์ ชุดที่ 1', description: 'ภาษา อนุกรม ร้อยละ อัตราส่วน และตรรกะเบื้องต้น', level: 'ง่าย', durationMin: 20, questionCount: 20, status: 'published' },
  { id: 'civil-gg-01', referenceIds: ['gg-2546', 'gg-2562'], subjectId: 'civil', title: 'บริหารกิจการบ้านเมืองที่ดี ชุดที่ 1', description: 'จาก พ.ร.ฎ.หลักเกณฑ์และวิธีการบริหารกิจการบ้านเมืองที่ดี พ.ศ. 2546 พร้อมอ้างอิงมาตรา', level: 'ปานกลาง', durationMin: 30, questionCount: 30, status: 'published' },
  { id: 'civil-gg-02', referenceIds: ['gg-2546', 'gg-2562'], subjectId: 'civil', title: 'บริหารกิจการบ้านเมืองที่ดี ชุดที่ 2', description: 'เจาะรายละเอียด ตัวเลือกใกล้เคียง และจุดที่ถูกแก้ไขโดยฉบับที่ 2', level: 'ยาก', durationMin: 15, questionCount: 12, status: 'published' },
  { id: 'civil-gg-03', referenceIds: ['gg-2546', 'gg-2562'], subjectId: 'civil', title: 'บริหารกิจการบ้านเมืองที่ดี ชุดที่ 3', description: 'ชุดฝันร้าย: คำว่า อาจ/ต้อง ลำดับเวลา และการจับคู่อำนาจหน้าที่', level: 'ฝันร้าย', durationMin: 12, questionCount: 8, status: 'published' },
  { id: 'civil-proc-01', subjectId: 'civil', referenceIds: ['proc-2539'], title: 'วิธีปฏิบัติราชการทางปกครอง ชุดที่ 1', description: 'คำสั่งทางปกครอง เจ้าหน้าที่ คู่กรณี การพิจารณา และการอุทธรณ์เบื้องต้น', level: 'ปานกลาง', durationMin: 25, questionCount: 20, status: 'published' },
  { id: 'civil-proc-02', subjectId: 'civil', referenceIds: ['proc-2539'], title: 'วิธีปฏิบัติราชการทางปกครอง ชุดที่ 2', description: 'ข้อยกเว้น เงื่อนไข และการเพิกถอนคำสั่ง เจาะรายละเอียด', level: 'ยาก', durationMin: 15, questionCount: 11, status: 'published' },
  { id: 'civil-proc-03', subjectId: 'civil', referenceIds: ['proc-2539'], title: 'วิธีปฏิบัติราชการทางปกครอง ชุดที่ 3', description: 'ชุดฝันร้าย: ตัวเลขและระยะเวลา การแจ้ง การบังคับ และมาตราที่ถูกยกเลิก', level: 'ฝันร้าย', durationMin: 12, questionCount: 9, status: 'published' },
  { id: 'english-01', subjectId: 'english', title: 'ภาษาอังกฤษ ชุดที่ 1', description: 'Communication และ Reading', level: 'ปานกลาง', durationMin: 20, questionCount: 0, status: 'draft' },
];
