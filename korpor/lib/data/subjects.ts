import type { Subject } from '@/lib/types';

// โครงสร้างตามหลักสูตร ก.พ. e-Exam ปัจจุบัน (คะแนนเต็ม 200)
export const subjects: Subject[] = [
  {
    id: 'analysis', name: 'ความสามารถในการคิดวิเคราะห์', glyph: '∑', order: 1, maxScore: 100,
    description: 'เชิงภาษา เชิงนามธรรม และเชิงปริมาณ',
    topics: [{ id: 'language', name: 'เชิงภาษา' }, { id: 'abstract', name: 'เชิงนามธรรม' }, { id: 'quant', name: 'เชิงปริมาณ' }],
  },
  {
    id: 'english', name: 'ภาษาอังกฤษ', glyph: 'A', order: 2, maxScore: 50,
    description: 'การสื่อสาร การอ่าน และการเขียนเบื้องต้น',
    topics: [{ id: 'communication', name: 'Communication' }, { id: 'reading', name: 'Reading' }, { id: 'writing', name: 'Writing' }],
  },
  {
    id: 'civil', name: 'ความรู้และลักษณะการเป็นข้าราชการที่ดี', glyph: '§', order: 3, maxScore: 50,
    description: 'กฎหมายบริหารราชการ วิธีปฏิบัติราชการ และจริยธรรม',
    topics: [
      { id: 'administration', name: 'ระเบียบบริหารราชการแผ่นดิน' },
      { id: 'good-governance', name: 'การบริหารกิจการบ้านเมืองที่ดี' },
      { id: 'procedure', name: 'วิธีปฏิบัติราชการทางปกครอง' },
      { id: 'liability', name: 'หน้าที่และความรับผิด' },
      { id: 'ethics', name: 'เจตคติและจริยธรรม' },
    ],
  },
];
