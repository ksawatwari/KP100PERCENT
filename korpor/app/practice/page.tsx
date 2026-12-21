import Link from 'next/link';
import { getReferences, getSets, getSubjects } from '@/lib/data';
import type { Level } from '@/lib/types';

export const metadata = { title: 'ฝึกทำข้อสอบ — KorPor' };

const badge: Record<Level, string> = {
  'ง่าย': 'bg-emerald-50 text-emerald-700',
  'ปานกลาง': 'bg-amber-50 text-amber-700',
  'ยาก': 'bg-brand-soft text-brand',
  'ฝันร้าย': 'bg-ink text-white',
};

export default async function PracticePage() {
  const [sets, subjects, refs] = await Promise.all([getSets(), getSubjects(), getReferences()]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-3xl font-bold md:text-4xl">ฝึกทำข้อสอบ</h1>
      <p className="mt-2 text-black/55">เลือกวิชา แล้วเลือกชุดข้อสอบ จากนั้นเลือกได้ว่าจะทำแบบปกติหรือจับเวลา</p>

      <nav className="sticky top-16 z-30 -mx-4 mt-6 flex gap-2 overflow-x-auto bg-white/85 px-4 py-3 backdrop-blur">
        {subjects.map((s) => (
          <a key={s.id} href={`#${s.id}`}
            className="shrink-0 rounded-full border border-black/10 px-4 py-1.5 text-sm font-medium transition hover:border-brand hover:text-brand">
            {s.name}
          </a>
        ))}
      </nav>

      {subjects.map((s) => {
        const list = sets.filter((x) => x.subjectId === s.id);
        const pts = (p: number) => Math.round((s.maxScore * p) / 100);
        return (
          <section key={s.id} id={s.id} className="scroll-mt-32 pt-12">
            <div className="rounded-3xl bg-ink p-6 text-white md:p-8">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-deep text-xl font-bold">{s.glyph}</span>
                <div>
                  <h2 className="text-xl font-bold md:text-2xl">{s.name}</h2>
                  <p className="text-sm text-white/60">{s.description}</p>
                </div>
              </div>
              <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
                <div className="rounded-2xl bg-white/10 p-4">
                  <dt className="text-white/60">คะแนนเต็ม</dt>
                  <dd className="mt-1 text-lg font-semibold">{s.maxScore} คะแนน</dd>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <dt className="text-white/60">เกณฑ์ผ่าน ต่ำกว่าปริญญาตรีและปริญญาตรี</dt>
                  <dd className="mt-1 text-lg font-semibold">{s.pass.standard}% หรือ {pts(s.pass.standard)} คะแนน</dd>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <dt className="text-white/60">เกณฑ์ผ่าน ปริญญาโท</dt>
                  <dd className="mt-1 text-lg font-semibold">{s.pass.master}% หรือ {pts(s.pass.master)} คะแนน</dd>
                </div>
              </dl>
              <p className="mt-5 text-sm leading-relaxed text-white/75">{s.tip}</p>
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {list.map((x) => {
                const ready = x.status === 'published';
                const used = refs.filter((r) => x.referenceIds?.includes(r.id));
                const body = (
                  <>
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${badge[x.level]}`}>ระดับ{x.level}</span>
                    <h3 className="mt-4 text-lg font-semibold">{x.title}</h3>
                    <p className="mt-1 text-sm text-black/55">{x.description}</p>
                    <p className="mt-4 text-sm text-black/50">{ready ? `${x.questionCount} ข้อ แนะนำ ${x.durationMin} นาที` : 'เร็วๆ นี้'}</p>
                    {used.length > 0 && <p className="mt-2 text-xs text-black/40">อ้างอิง: {used.map((r) => r.short).join(', ')}</p>}
                  </>
                );
                return ready ? (
                  <Link key={x.id} href={`/practice/${x.id}`}
                    className="block rounded-3xl border border-black/5 bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">{body}</Link>
                ) : (
                  <div key={x.id} className="rounded-3xl border border-dashed border-black/15 bg-mist/60 p-6 opacity-70">{body}</div>
                );
              })}
              {list.length === 0 && <p className="text-sm text-black/45">กำลังเตรียมชุดข้อสอบวิชานี้</p>}
            </div>
          </section>
        );
      })}

      <p className="mt-14 text-sm text-black/50">
        จำนวนข้อและน้ำหนักคะแนนต่อข้อของข้อสอบจริง ให้ตรวจจากประกาศรับสมัครสอบของ ก.พ. ในปีที่สอบ{' '}
        <Link href="/references" className="text-brand underline-offset-4 hover:underline">ดูแหล่งอ้างอิง</Link>
      </p>
    </div>
  );
}
