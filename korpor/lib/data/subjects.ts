import type { Subject } from '@/lib/types';

// โครงสร้างตามหลักสูตร ก.พ. e-Exam ปัจจุบัน (คะแนนเต็ม 200)
export const subjects: Subject[] = [
  {
    id: 'analysis', name: 'ความสามารถในการคิดวิเคราะห์', glyph: '∑', order: 1, maxScore: 100,
    description: 'เชิงภาษา เชิงนามธรรม และเชิงปริมาณ', pass: { standard: 60, master: 65 },
    tip: 'วิชาคะแนนเยอะสุด ฝึกอนุกรม ร้อยละ และตรรกะให้คล่อง ข้อไหนติดให้ข้ามไปก่อนแล้วกลับมาแก้ได้จากแถบเลขข้อ',
    topics: [{ id: 'language', name: 'เชิงภาษา' }, { id: 'abstract', name: 'เชิงนามธรรม' }, { id: 'quant', name: 'เชิงปริมาณ' }],
  },
  {
    id: 'english', name: 'ภาษาอังกฤษ', glyph: 'A', order: 2, maxScore: 50,
    description: 'การสื่อสาร การอ่าน และการเขียนเบื้องต้น', pass: { standard: 50, master: 50 },
    tip: 'เกณฑ์ผ่านต่ำสุดในสามวิชา แต่ต้องผ่านทุกวิชา ตกวิชาเดียวถือว่าไม่ผ่านทั้งหมด จึงไม่ควรปล่อยวิชานี้',
    topics: [{ id: 'communication', name: 'Communication' }, { id: 'reading', name: 'Reading' }, { id: 'writing', name: 'Writing' }],
  },
  {
    id: 'civil', name: 'ความรู้และลักษณะการเป็นข้าราชการที่ดี', glyph: '§', order: 3, maxScore: 50,
    description: 'กฎหมายบริหารราชการ วิธีปฏิบัติราชการ และจริยธรรม', pass: { standard: 60, master: 60 },
    tip: 'เกณฑ์ 60% เท่าวิชาคิดวิเคราะห์ เน้นจำมาตรา ตัวเลขวัน และผู้มีอำนาจ ทำชุดง่ายก่อนแล้วไล่ขึ้นไปถึงชุดฝันร้าย',
    topics: [
      { id: 'administration', name: 'ระเบียบบริหารราชการแผ่นดิน' },
      { id: 'good-governance', name: 'การบริหารกิจการบ้านเมืองที่ดี' },
      { id: 'procedure', name: 'วิธีปฏิบัติราชการทางปกครอง' },
      { id: 'liability', name: 'หน้าที่และความรับผิด' },
      { id: 'ethics', name: 'เจตคติและจริยธรรม' },
    ],
  },
];
