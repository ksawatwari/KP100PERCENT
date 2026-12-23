import type { ExamSet, Question, Reference } from '@/lib/types';

/** ราชกิจจานุเบกษา เล่ม 120 ตอนที่ 100 ก (8 ตุลาคม 2546), หน้า 1-16 */
export function formatGazette(g: NonNullable<Reference['gazette']>) {
  if (!g.volume) return `ลงวันที่ ${g.date}`;
  return `ราชกิจจานุเบกษา เล่ม ${g.volume}${g.part ? ` ตอนที่ ${g.part}` : ''} (${g.date})${g.pages ? `, หน้า ${g.pages}` : ''}`;
}

const cite = (r: Reference, sec?: string) =>
  `${r.title}${sec ? ` ${sec}` : ''}${r.gazette ? `, ${formatGazette(r.gazette)}` : ''}.`;

/**
 * สร้างเชิงอรรถรูปแบบ: ชื่อกฎหมาย มาตรา/ข้อ, ราชกิจจานุเบกษา เล่ม ตอนที่ (วันที่), หน้า
 * บรรทัดถัดไป (ถ้ามี) = ฉบับที่แก้ไขเพิ่มเติม
 */
export function buildFootnote(q: Question, set: ExamSet, refs: Reference[]): string[] | null {
  const section = q.source?.section;
  if (!section) return null;
  const pool = refs.filter((r) => set.referenceIds?.includes(r.id) && !r.amends);
  const unit = section.startsWith('ข้อ') ? 'ข้อ' : 'มาตรา';
  const primary = pool.find((r) => (r.unit ?? 'มาตรา') === unit) ?? pool[0];
  if (!primary) return null;
  const amend = (no: string, yr: string) =>
    refs.find((r) => r.amends === primary.id && r.title.includes(`(ฉบับที่ ${no}) พ.ศ. ${yr}`));

  // "มาตรา 9 ของฉบับที่ 2 พ.ศ. 2562" = อ้างตัวบทของฉบับแก้ไขเอง
  const own = section.match(/^(.*?)\s*ของฉบับที่\s*(\d+)\s*พ\.ศ\.\s*(\d{4})/);
  if (own) {
    const am = amend(own[2], own[3]);
    if (am) return [cite(am, own[1])];
  }
  const note = section.match(/\((แก้ไข|เพิ่ม)[^)]*?ฉบับที่\s*(\d+)\s*พ\.ศ\.\s*(\d{4})\)/);
  const main = section.replace(/\s*\((แก้ไข|เพิ่ม)[^)]*\)/, '').trim();
  const am = note ? amend(note[2], note[3]) : undefined;
  if (note && am && note[1] === 'เพิ่ม') {
    // บทที่เพิ่มภายหลัง: อ้างฉบับที่เพิ่มเป็นหลัก
    return [`${primary.title} ${main}, ซึ่งเพิ่มเติมโดย ${cite(am)}`];
  }
  const lines = [cite(primary, main)];
  if (am) lines.push(`แก้ไขเพิ่มเติมโดย ${cite(am)}`);
  return lines;
}
