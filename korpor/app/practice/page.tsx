import SubjectAccordion from '@/components/SubjectAccordion';
import { getReferences, getSets, getSubjects } from '@/lib/data';

export const metadata = { title: 'ฝึกทำข้อสอบ — KorPor' };

export default async function PracticePage() {
  const [sets, subjects, refs] = await Promise.all([getSets(), getSubjects(), getReferences()]);
  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <h1 className="text-3xl font-bold md:text-4xl">ฝึกทำข้อสอบ</h1>
      <p className="mt-2 text-black/55">เลือกวิชา กดลูกศรเพื่อดูชุดข้อสอบทั้งหมด แล้วเลือกโหมดปกติหรือจับเวลาในห้องสอบ</p>
      <SubjectAccordion subjects={subjects} sets={sets} refs={refs} />
      <p className="mt-10 text-sm text-black/50">
        จำนวนข้อและน้ำหนักคะแนนต่อข้อของข้อสอบจริง ให้ตรวจจากประกาศรับสมัครสอบของ ก.พ. ในปีที่สอบ{' '}
        <a href="/references" className="text-brand underline-offset-4 hover:underline">ดูแหล่งอ้างอิง</a>
      </p>
    </div>
  );
}
