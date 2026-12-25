'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { ExamSet, Level, Reference, Subject } from '@/lib/types';

const badge: Record<Level, string> = {
  'ง่าย': 'bg-emerald-50 text-emerald-700',
  'ปานกลาง': 'bg-amber-50 text-amber-700',
  'ยาก': 'bg-brand-soft text-brand',
  'ฝันร้าย': 'bg-ink text-white',
};
const order: Record<Level, number> = { 'ง่าย': 0, 'ปานกลาง': 1, 'ยาก': 2, 'ฝันร้าย': 3 };

export default function SubjectAccordion({ subjects, sets, refs }: { subjects: Subject[]; sets: ExamSet[]; refs: Reference[] }) {
  const [open, setOpen] = useState<Record<string, boolean>>({});

  // เปิดการ์ดตาม #วิชา ในลิงก์ หรือตามที่ป๊อบอัพ "เริ่มฝึก" สั่งมา
  useEffect(() => {
    const openFrom = (id: string) => {
      if (!subjects.some((s) => s.id === id)) return;
      setOpen((o) => ({ ...o, [id]: true }));
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    };
    const fromHash = () => openFrom(decodeURIComponent(window.location.hash.slice(1)));
    const onEvt = (e: Event) => openFrom((e as CustomEvent<string>).detail);
    const t = setTimeout(fromHash, 80);
    window.addEventListener('hashchange', fromHash);
    window.addEventListener('kp:open-subject', onEvt);
    return () => { clearTimeout(t); window.removeEventListener('hashchange', fromHash); window.removeEventListener('kp:open-subject', onEvt); };
  }, [subjects]);

  return (
    <div className="mt-8 space-y-4">
      {subjects.map((s) => {
        const list = sets.filter((x) => x.subjectId === s.id).sort((a, b) => order[a.level] - order[b.level]);
        const live = list.filter((x) => x.status === 'published');
        const qCount = live.reduce((n, x) => n + x.questionCount, 0);
        const isOpen = !!open[s.id];
        const pts = (p: number) => Math.round((s.maxScore * p) / 100);

        return (
          <section key={s.id} id={s.id} className="scroll-mt-24">
            <div className={`rounded-3xl border bg-white transition-shadow duration-300 ${isOpen ? 'border-brand/30 shadow-lift' : 'border-black/5 shadow-sm hover:shadow-lift'}`}>
              <button onClick={() => setOpen((o) => ({ ...o, [s.id]: !o[s.id] }))} aria-expanded={isOpen} aria-controls={`panel-${s.id}`}
                className="flex w-full items-center gap-4 rounded-3xl p-5 text-left md:p-6">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-deep text-2xl font-bold text-white">{s.glyph}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-bold leading-snug md:text-xl">{s.name}</span>
                  <span className="mt-0.5 block text-sm text-black/50">{s.description}</span>
                  <span className="mt-3 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full bg-mist px-3 py-1 text-black/65">เต็ม {s.maxScore} คะแนน</span>
                    <span className="rounded-full bg-mist px-3 py-1 text-black/65">ผ่าน {s.pass.standard}%</span>
                    <span className={`rounded-full px-3 py-1 ${live.length ? 'bg-brand-soft text-brand' : 'bg-mist text-black/45'}`}>
                      {live.length ? `${live.length} ชุด ${qCount} ข้อ` : 'เร็วๆ นี้'}
                    </span>
                  </span>
                </span>
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full bg-mist transition-transform duration-300 ${isOpen ? 'rotate-180 bg-ink text-white' : ''}`}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                </span>
              </button>

              <div id={`panel-${s.id}`}
                className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out ${isOpen ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <div className="px-5 pb-6 md:px-6">
                    <div className="rounded-2xl bg-mist p-4 text-sm leading-relaxed text-black/65">
                      <p>{s.tip}</p>
                      <p className="mt-2 text-xs text-black/50">
                        เกณฑ์ผ่านในสนามสอบจริง ปริญญาตรีลงมา {s.pass.standard}% ({pts(s.pass.standard)}/{s.maxScore} คะแนน)
                        ปริญญาโท {s.pass.master}% ({pts(s.pass.master)}/{s.maxScore} คะแนน)
                      </p>
                    </div>

                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      {list.map((x) => {
                        const ready = x.status === 'published';
                        const used = refs.filter((r) => x.referenceIds?.includes(r.id));
                        const body = (
                          <>
                            <span className={`rounded-full px-3 py-1 text-xs font-medium ${badge[x.level]}`}>ระดับ{x.level}</span>
                            <h3 className="mt-3 font-semibold leading-snug">{x.title}</h3>
                            <p className="mt-1 text-sm text-black/55">{x.description}</p>
                            <p className="mt-3 text-sm text-black/50">{ready ? `${x.questionCount} ข้อ แนะนำ ${x.durationMin} นาที` : 'เร็วๆ นี้'}</p>
                            {used.length > 0 && <p className="mt-1 text-xs text-black/40">อ้างอิง: {used.map((r) => r.short).join(', ')}</p>}
                          </>
                        );
                        return ready ? (
                          <Link key={x.id} href={`/practice/${x.id}`}
                            className="block rounded-2xl border border-black/5 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift">{body}</Link>
                        ) : (
                          <div key={x.id} className="rounded-2xl border border-dashed border-black/15 bg-mist/60 p-5 opacity-70">{body}</div>
                        );
                      })}
                      {list.length === 0 && <p className="text-sm text-black/45">กำลังเตรียมชุดข้อสอบวิชานี้</p>}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
