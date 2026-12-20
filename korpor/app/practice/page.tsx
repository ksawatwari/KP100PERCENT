import Link from 'next/link';
import { getSets, getSubjects } from '@/lib/data';

export const metadata = { title: 'ฝึกทำข้อสอบ — KorPor' };

export default async function PracticePage() {
  const [sets, subjects] = await Promise.all([getSets(), getSubjects()]);
  const name = (id: string) => subjects.find((s) => s.id === id)?.name ?? '';

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-3xl font-bold md:text-4xl">ฝึกทำข้อสอบ</h1>
      <p className="mt-2 text-black/55">เลือกชุดข้อสอบที่ต้องการ แล้วเข้าห้องสอบจำลองได้ทันที</p>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {sets.map((s) => {
          const ready = s.status === 'published';
          const body = (
            <>
              <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-brand">{name(s.subjectId)}</span>
              <h2 className="mt-4 text-lg font-semibold">{s.title}</h2>
              <p className="mt-1 text-sm text-black/55">{s.description}</p>
              <div className="mt-5 flex gap-4 text-sm text-black/50">
                <span>{ready ? `${s.questionCount} ข้อ` : 'เร็วๆ นี้'}</span>
                <span>{s.durationMin} นาที</span>
                <span>ระดับ{s.level}</span>
              </div>
            </>
          );
          return ready ? (
            <Link key={s.id} href={`/practice/${s.id}`}
              className="block rounded-3xl border border-black/5 bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
              {body}
            </Link>
          ) : (
            <div key={s.id} className="rounded-3xl border border-dashed border-black/15 bg-mist/60 p-6 opacity-70">{body}</div>
          );
        })}
      </div>
    </div>
  );
}
