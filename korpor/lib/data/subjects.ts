import type { Subject } from '@/lib/types';

export const subjects: Subject[] = [
  { id: 'reasoning', name: 'เชิงตัวเลขและเหตุผล', description: 'อนุกรม โจทย์คณิตศาสตร์ และการสรุปความจากเงื่อนไข', glyph: '∑', order: 1 },
  { id: 'thai', name: 'ภาษาไทย', description: 'การอ่านจับใจความ เรียงประโยค และใช้ภาษา', glyph: 'ก', order: 2 },
  { id: 'english', name: 'ภาษาอังกฤษ', description: 'Vocabulary, Grammar และ Reading', glyph: 'A', order: 3 },
  { id: 'civil', name: 'ความรู้และลักษณะข้าราชการที่ดี', description: 'กฎหมาย ระเบียบ และจริยธรรมของข้าราชการ', glyph: '§', order: 4 },
];
