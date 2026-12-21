import Link from 'next/link';
import Hero from '@/components/Hero';
import Reveal from '@/components/Reveal';
import Donate from '@/components/Donate';
import { getSubjects } from '@/lib/data';

const features = [
  { dir: 'left' as const, title: 'ห้องสอบหน้าตาเหมือน e-Exam', body: 'โจทย์และช้อยส์อยู่ฝั่งซ้าย รายการข้ออยู่ฝั่งขวา จับเวลาเหมือนสอบจริง ทำให้คุ้นมือก่อนวันสอบ' },
  { dir: 'right' as const, title: 'ข้อไหนทำแล้ว วงกลมเป็นสีแดง', body: 'กดเลขข้อเพื่อย้อนกลับไปแก้ได้ทุกเมื่อ หรือเอาคำตอบออก วงกลมก็กลับเป็นสีปกติทันที' },
  { dir: 'left' as const, title: 'ส่งแล้วได้เฉลยพร้อมคำอธิบาย', body: 'ดูคะแนนและเหตุผลของแต่ละข้อ เพื่อรู้ว่าพลาดเพราะอะไร' },
];

export default async function Home() {
  const subjects = await getSubjects();
  return (
    <>
      <Hero />

      <section id="features" className="mx-auto max-w-6xl space-y-20 px-4 py-24">
        {features.map((f) => (
          <Reveal key={f.title} dir={f.dir}
            className={`max-w-xl ${f.dir === 'right' ? 'ml-auto text-right' : ''}`}>
            <h2 className="text-3xl font-bold md:text-4xl">{f.title}</h2>
            <p className="mt-4 text-lg font-light text-black/60">{f.body}</p>
          </Reveal>
        ))}
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal><h2 className="text-3xl font-bold md:text-4xl">วิชาในภาค ก</h2></Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((s, i) => (
              <Reveal key={s.id} delay={i * 90}>
                <Link href="/practice"
                  className="group block h-full rounded-3xl border border-black/5 bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-deep text-xl font-bold text-white">{s.glyph}</span>
                  <h3 className="mt-5 font-semibold">{s.name}</h3>
                  <p className="mt-2 text-sm text-black/55">{s.description}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Donate />

      <section className="bg-ink py-24 text-center text-white">
        <Reveal>
          <h2 className="text-3xl font-bold md:text-5xl">พร้อมแล้ว เริ่มจากชุดแรกได้เลย</h2>
          <Link href="/practice"
            className="mt-8 inline-block rounded-full bg-gradient-to-r from-brand to-brand-deep px-8 py-3 font-semibold shadow-glow transition hover:-translate-y-0.5">
            เลือกชุดข้อสอบ
          </Link>
        </Reveal>
      </section>
    </>
  );
}
