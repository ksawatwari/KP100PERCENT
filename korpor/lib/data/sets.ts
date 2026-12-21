import type { ExamSet } from '@/lib/types';

export const sets: ExamSet[] = [
  { id: 'analysis-01', subjectId: 'analysis', title: 'คิดวิเคราะห์ ชุดที่ 1', description: 'ภาษา อนุกรม ร้อยละ อัตราส่วน และตรรกะเบื้องต้น', level: 'ง่าย', durationMin: 20, questionCount: 20, status: 'published' },
  { id: 'civil-01', subjectId: 'civil', title: 'ความรู้และลักษณะข้าราชการที่ดี ชุดที่ 1', description: 'จากตัวบทกฎหมายและระเบียบจริง พร้อมอ้างอิงมาตรา', level: 'ปานกลาง', durationMin: 20, questionCount: 0, status: 'draft' },
  { id: 'english-01', subjectId: 'english', title: 'ภาษาอังกฤษ ชุดที่ 1', description: 'Communication และ Reading', level: 'ปานกลาง', durationMin: 20, questionCount: 0, status: 'draft' },
];
