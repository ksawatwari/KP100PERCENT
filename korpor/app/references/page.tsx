import { getReferences, getSets } from '@/lib/data';
import { formatGazette } from '@/lib/citation';

export const metadata = { title: 'แหล่งอ้างอิง — KorPor' };

export default async function ReferencesPage() {
  const [refs, sets] = await Promise.all([getReferences(), getSets()]);
  const kinds = ['กฎหมาย', 'ข้อมูลการสอบ'] as const;

  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="text-3xl font-bold md:text-4xl">แหล่งอ้างอิง</h1>
      <p className="mt-3 leading-relaxed text-black/60">
        โจทย์ทุกข้อเขียนขึ้นเองจากตัวบทด้านล่าง และระบุมาตราไว้ใต้เฉลย ข้อสอบในเว็บนี้ไม่ใช่ข้อสอบจริงของ ก.พ.
        หากพบข้อผิดพลาด ขอให้ตรวจกับตัวบทฉบับทางการอีกครั้งก่อนยึดเป็นคำตอบ
      </p>

      {kinds.map((k) => (
        <section key={k} className="mt-10">
          <h2 className="text-xl font-semibold">{k}</h2>
          <ul className="mt-4 space-y-4">
            {refs.filter((r) => r.kind === k).map((r) => {
              const usedIn = sets.filter((s) => s.referenceIds?.includes(r.id));
              return (
                <li key={r.id} className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm">
                  <p className="font-semibold leading-relaxed">{r.title}</p>
                  <p className="mt-2 text-sm text-black/60">{r.detail}</p>
                  {r.gazette && <p className="text-sm text-black/60">{formatGazette(r.gazette)}</p>}
                  <p className="text-sm text-black/60">ผู้จัดพิมพ์: {r.publisher}</p>
                  {r.note && <p className="mt-2 text-sm text-black/50">{r.note}</p>}
                  {usedIn.length > 0 && <p className="mt-2 text-sm text-black/50">ใช้ในชุด: {usedIn.map((s) => s.title).join(', ')}</p>}
                  {r.url && <a href={r.url} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-brand underline-offset-4 hover:underline">ไปที่เว็บต้นทาง</a>}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
