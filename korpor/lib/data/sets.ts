import type { ExamSet } from '@/lib/types';

export const sets: ExamSet[] = [
  { id: 'reasoning-01', subjectId: 'reasoning', title: 'เชิงตัวเลขและเหตุผล ชุดที่ 1', description: 'อนุกรม ร้อยละ อัตราส่วน และตรรกะเบื้องต้น', level: 'ง่าย', durationMin: 10, questionCount: 6, status: 'published' },
  { id: 'thai-01', subjectId: 'thai', title: 'ภาษาไทย ชุดที่ 1', description: 'จับใจความและเรียงประโยค', level: 'ปานกลาง', durationMin: 20, questionCount: 0, status: 'draft' },
  { id: 'english-01', subjectId: 'english', title: 'ภาษาอังกฤษ ชุดที่ 1', description: 'Vocabulary และ Grammar', level: 'ปานกลาง', durationMin: 20, questionCount: 0, status: 'draft' },
];
