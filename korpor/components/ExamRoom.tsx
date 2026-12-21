'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { ExamSet, Question } from '@/lib/types';
import { references } from '@/lib/data/references';

const TH = ['ก', 'ข', 'ค', 'ง', 'จ'];
const mmss = (s: number) => `${String(Math.floor(Math.max(s, 0) / 60)).padStart(2, '0')}:${String(Math.max(s, 0) % 60).padStart(2, '0')}`;

export default function ExamRoom({ set, questions }: { set: ExamSet; questions: Question[] }) {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [mode, setMode] = useState<'normal' | 'timed' | null>(null);
  const [left, setLeft] = useState(set.durationMin * 60);

  useEffect(() => {
    if (submitted || mode !== 'timed') return;
    const t = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [submitted, mode]);
  useEffect(() => { if (mode === 'timed' && left <= 0 && !submitted) setSubmitted(true); }, [left, submitted, mode]);

  const q = questions[i];
  const answeredCount = Object.keys(answers).length;
  const score = useMemo(() => questions.filter((x) => answers[x.id] === x.answerId).length, [answers, questions]);

  // กดช้อยส์เดิมซ้ำ = เอาคำตอบออก
  const pick = (cid: string) => {
    if (submitted) return;
    setAnswers((a) => { const n = { ...a }; if (n[q.id] === cid) delete n[q.id]; else n[q.id] = cid; return n; });
  };
  const clear = () => setAnswers((a) => { const n = { ...a }; delete n[q.id]; return n; });
  const submit = () => {
    if (window.confirm(`ตอบแล้ว ${answeredCount}/${questions.length} ข้อ ต้องการส่งคำตอบหรือไม่`)) setSubmitted(true);
  };

  if (!mode) {
    const used = references.filter((r) => set.referenceIds?.includes(r.id));
    const options = [
      { m: 'normal' as const, title: 'โหมดปกติ', body: 'ไม่จับเวลา ทำช้าๆ อ่านเฉลยและทำความเข้าใจได้เต็มที่', go: () => setMode('normal') },
      { m: 'timed' as const, title: `โหมดจับเวลา ${set.durationMin} นาที`, body: 'เหมือนสนามจริง หมดเวลาแล้วระบบส่งคำตอบให้อัตโนมัติ', go: () => { setLeft(set.durationMin * 60); setMode('timed'); } },
    ];
    return (
      <div className="bg-mist">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <Link href="/practice" className="text-sm text-black/50 hover:text-brand">← กลับไปเลือกชุดข้อสอบ</Link>
          <h1 className="mt-2 text-3xl font-bold">{set.title}</h1>
          <p className="mt-2 text-black/60">{set.description}</p>
          <p className="mt-1 text-sm text-black/50">{questions.length} ข้อ ระดับ{set.level}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {options.map((o) => (
              <button key={o.m} onClick={o.go}
                className="rounded-3xl border-2 border-transparent bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-brand hover:shadow-lift">
                <span className="text-lg font-semibold">{o.title}</span>
                <span className="mt-2 block text-sm text-black/55">{o.body}</span>
              </button>
            ))}
          </div>
          {used.length > 0 && (
            <p className="mt-8 text-sm text-black/50">
              อ้างอิงจาก {used.map((r) => r.short).join(' และ ')} <Link href="/references" className="text-brand underline-offset-4 hover:underline">ดูแหล่งอ้างอิงทั้งหมด</Link>
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-mist">
      <div className="mx-auto max-w-6xl px-4 py-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link href="/practice" className="text-sm text-black/50 hover:text-brand">← กลับไปเลือกชุดข้อสอบ</Link>
            <h1 className="text-xl font-bold md:text-2xl">{set.title}</h1>
          </div>
          <div className={`rounded-full px-4 py-2 text-sm font-semibold tabular-nums ${
            mode === 'timed' && left < 60 && !submitted ? 'bg-brand text-white' : 'bg-white text-ink shadow-sm'}`}>
            {mode === 'timed' ? `เหลือเวลา ${mmss(left)}` : 'โหมดปกติ ไม่จับเวลา'}
          </div>
        </div>

        {submitted && (
          <div className="mb-5 rounded-2xl bg-ink p-5 text-white shadow-glow">
            <p className="text-sm text-white/60">ผลการทำข้อสอบ</p>
            <p className="text-3xl font-bold">{score} / {questions.length} คะแนน</p>
            <p className="mt-1 text-sm text-white/60">เลื่อนดูเฉลยและคำอธิบายได้ในแต่ละข้อ</p>
            <Link href="/#support" className="mt-3 inline-block text-sm text-rose-200 underline-offset-4 hover:underline">
              ถ้าชุดนี้ช่วยได้ เลี้ยงข้าวคนทำเว็บสักมื้อ
            </Link>
          </div>
        )}

        <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
          {/* โจทย์ + ช้อยส์ */}
          <section className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
            <p className="text-sm font-medium text-brand">ข้อที่ {i + 1} จาก {questions.length}</p>
            <h2 className="mt-2 text-xl font-semibold leading-relaxed md:text-2xl">{q.text}</h2>

            <div className="mt-6 space-y-3">
              {q.choices.map((c, idx) => {
                const chosen = answers[q.id] === c.id;
                const isRight = submitted && c.id === q.answerId;
                const isWrong = submitted && chosen && c.id !== q.answerId;
                return (
                  <button key={c.id} onClick={() => pick(c.id)} disabled={submitted}
                    className={`flex w-full items-center gap-4 rounded-2xl border-2 px-4 py-3.5 text-left transition ${
                      isRight ? 'border-emerald-600 bg-emerald-50'
                      : isWrong ? 'border-brand bg-brand-soft'
                      : chosen ? 'border-brand bg-brand-soft shadow-lift'
                      : 'border-black/10 hover:border-brand/50 hover:bg-mist'}`}>
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-semibold ${
                      chosen ? 'bg-brand text-white' : 'bg-mist text-black/60'}`}>{TH[idx]}</span>
                    <span>{c.text}</span>
                  </button>
                );
              })}
            </div>

            {submitted && (
              <p className="mt-5 rounded-2xl bg-mist p-4 text-sm leading-relaxed text-black/70">
                <b className="text-ink">เฉลย:</b> {q.explanation}
                {q.source && (
                  <span className="mt-2 block text-xs text-black/45">
                    อ้างอิง: {q.source.title}{q.source.section ? ` ${q.source.section}` : ''}
                  </span>
                )}
              </p>
            )}

            <div className="mt-7 flex items-center justify-between">
              <button onClick={() => setI((v) => Math.max(v - 1, 0))} disabled={i === 0}
                className="rounded-full border border-black/10 px-5 py-2 text-sm font-medium transition hover:bg-mist disabled:opacity-30">
                ข้อก่อนหน้า
              </button>
              {!submitted && (
                <button onClick={clear} disabled={!answers[q.id]}
                  className="text-sm text-black/50 underline-offset-4 hover:text-brand hover:underline disabled:opacity-30">
                  ล้างคำตอบข้อนี้
                </button>
              )}
              <button onClick={() => setI((v) => Math.min(v + 1, questions.length - 1))} disabled={i === questions.length - 1}
                className="rounded-full bg-ink px-5 py-2 text-sm font-medium text-white transition hover:bg-black disabled:opacity-30">
                ข้อถัดไป
              </button>
            </div>
          </section>

          {/* แถบข้อสอบด้านข้าง */}
          <aside className="h-fit rounded-3xl bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <div className="mb-4 flex items-baseline justify-between">
              <h3 className="font-semibold">รายการข้อสอบ</h3>
              <span className="text-sm text-black/50">ตอบแล้ว {answeredCount}/{questions.length}</span>
            </div>
            <div className="grid grid-cols-5 gap-2.5">
              {questions.map((x, idx) => {
                const done = !!answers[x.id];
                return (
                  <button key={x.id} onClick={() => setI(idx)} aria-label={`ไปข้อ ${idx + 1}`}
                    className={`grid h-10 w-10 place-items-center rounded-full text-sm font-medium transition hover:scale-110 ${
                      done ? 'bg-brand text-white shadow-lift' : 'border border-black/15 text-black/60 hover:border-brand'
                    } ${idx === i ? 'ring-2 ring-ink ring-offset-2' : ''}`}>
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <div className="mt-5 flex gap-4 text-xs text-black/50">
              <span className="flex items-center gap-1.5"><i className="h-3 w-3 rounded-full bg-brand" />ตอบแล้ว</span>
              <span className="flex items-center gap-1.5"><i className="h-3 w-3 rounded-full border border-black/25" />ยังไม่ตอบ</span>
            </div>
            {!submitted && (
              <button onClick={submit}
                className="mt-6 w-full rounded-full bg-gradient-to-r from-brand to-brand-deep py-3 font-semibold text-white shadow-lift transition hover:-translate-y-0.5">
                ส่งคำตอบ
              </button>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
