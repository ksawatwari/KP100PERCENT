'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import type { ExamSet, Question } from '@/lib/types';
import { references } from '@/lib/data/references';
import { buildFootnote } from '@/lib/citation';
import { clearProgress, loadProgress, recordAttempt, saveProgress, type ExamProgress, type Mode } from '@/lib/progress';
import * as cloud from '@/lib/cloud';
import { useAuth } from './AuthProvider';
import Footnote from './Footnote';
import ConfirmDialog from './ConfirmDialog';

const TH = ['ก', 'ข', 'ค', 'ง', 'จ'];
const mmss = (s: number) => `${String(Math.floor(Math.max(s, 0) / 60)).padStart(2, '0')}:${String(Math.max(s, 0) % 60).padStart(2, '0')}`;

export default function ExamRoom({ set, questions }: { set: ExamSet; questions: Question[] }) {
  const { user } = useAuth();
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<Mode | null>(null);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [left, setLeft] = useState(set.durationMin * 60);
  const [confirm, setConfirm] = useState<'submit' | 'restart' | null>(null);
  const startedAt = useRef(Date.now());
  const recorded = useRef(false);

  const apply = useCallback((p: ExamProgress) => {
    setMode(p.mode);
    setI(Math.min(Math.max(p.i, 0), questions.length - 1));
    setAnswers(p.answers || {});
    setLeft(p.left);
    setSubmitted(p.submitted);
    startedAt.current = p.startedAt;
    recorded.current = p.recorded;
  }, [questions.length]);

  // กู้คืนจากเครื่อง (ทำงานแม้ปิดแท็บหรือกดไปหน้าอื่นแล้วกลับมา)
  useEffect(() => {
    const p = loadProgress(set.id);
    if (p) apply(p);
    setReady(true);
  }, [set.id, apply]);

  // เวลานับเฉพาะตอนอยู่ในหน้านี้ ออกไปแล้วเวลาหยุด และเหลือเท่าเดิมเมื่อกลับมา
  useEffect(() => {
    if (!ready || submitted || mode !== 'timed') return;
    const t = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [ready, submitted, mode]);
  useEffect(() => { if (mode === 'timed' && left <= 0 && !submitted) setSubmitted(true); }, [left, submitted, mode]);

  const q = questions[i];
  const answeredCount = Object.keys(answers).length;
  const unanswered = questions.length - answeredCount;
  const score = useMemo(() => questions.filter((x) => answers[x.id] === x.answerId).length, [answers, questions]);
  const footnote = useMemo(() => buildFootnote(q, set, references), [q, set]);

  const snapshot = useCallback((): ExamProgress => ({
    setId: set.id, mode: mode ?? 'normal', i, answers, left, submitted,
    recorded: recorded.current, startedAt: startedAt.current, updatedAt: Date.now(),
  }), [set.id, mode, i, answers, left, submitted]);

  // บันทึกลงเครื่องทุกครั้งที่มีการเปลี่ยนแปลง
  useEffect(() => { if (ready && mode) saveProgress(snapshot()); }, [ready, mode, snapshot]);

  // ล็อกอินแล้ว: ดึงจากคลาวด์ (ถ้าใหม่กว่า) และส่งขึ้นคลาวด์แบบหน่วงเวลา
  useEffect(() => {
    if (!user || !ready) return;
    let dead = false;
    cloud.pullProgress(user.uid, set.id).then((r) => {
      const local = loadProgress(set.id);
      if (!dead && r && (!local || r.updatedAt > local.updatedAt)) apply(r);
    }).catch(() => {});
    return () => { dead = true; };
  }, [user, ready, set.id, apply]);
  useEffect(() => {
    if (!user || !ready || !mode) return;
    const t = setTimeout(() => cloud.pushProgress(user.uid, snapshot()).catch(() => {}), 1500);
    return () => clearTimeout(t);
  }, [user, ready, mode, i, answers, submitted]); // eslint-disable-line react-hooks/exhaustive-deps

  // ส่งข้อสอบแล้ว: บันทึกลงประวัติ (ครั้งเดียว)
  useEffect(() => {
    if (!submitted || recorded.current || !mode) return;
    recorded.current = true;
    const a = { id: `${set.id}-${Date.now()}`, setId: set.id, title: set.title, mode, answers, score, total: questions.length, startedAt: startedAt.current, submittedAt: Date.now() };
    recordAttempt(a);
    saveProgress({ ...snapshot(), recorded: true });
    if (user) cloud.pushAttempt(user.uid, a).catch(() => {});
  }, [submitted]); // eslint-disable-line react-hooks/exhaustive-deps

  const pick = (cid: string) => {
    if (submitted) return;
    setAnswers((a) => { const n = { ...a }; if (n[q.id] === cid) delete n[q.id]; else n[q.id] = cid; return n; });
  };
  const clear = () => setAnswers((a) => { const n = { ...a }; delete n[q.id]; return n; });
  const doSubmit = () => { setConfirm(null); setSubmitted(true); };
  const doRestart = () => {
    setConfirm(null);
    clearProgress(set.id);
    if (user) cloud.deleteProgress(user.uid, set.id).catch(() => {});
    recorded.current = false; startedAt.current = Date.now();
    setMode(null); setI(0); setAnswers({}); setSubmitted(false); setLeft(set.durationMin * 60);
  };
  const restart = () => (submitted ? doRestart() : setConfirm('restart'));
  useEffect(() => { if (submitted) setConfirm(null); }, [submitted]);

  if (!ready) return <div className="min-h-[60vh] bg-mist" />;

  if (!mode) {
    const used = references.filter((r) => set.referenceIds?.includes(r.id));
    const options = [
      { m: 'normal' as const, title: 'โหมดปกติ', body: 'ไม่จับเวลา ทำช้าๆ อ่านเฉลยและทำความเข้าใจได้เต็มที่' },
      { m: 'timed' as const, title: `โหมดจับเวลา ${set.durationMin} นาที`, body: 'เหมือนสนามจริง หมดเวลาแล้วระบบส่งคำตอบให้อัตโนมัติ ออกจากหน้านี้เวลาจะหยุดนับ' },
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
              <button key={o.m} onClick={() => { startedAt.current = Date.now(); setLeft(set.durationMin * 60); setMode(o.m); }}
                className="rounded-3xl border-2 border-transparent bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-brand hover:shadow-lift">
                <span className="text-lg font-semibold">{o.title}</span>
                <span className="mt-2 block text-sm text-black/55">{o.body}</span>
              </button>
            ))}
          </div>
          <p className="mt-6 text-sm text-black/45">ระบบจดจำข้อที่ทำค้างและคำตอบไว้ให้ ออกจากหน้านี้แล้วกลับมาทำต่อได้</p>
          {used.length > 0 && (
            <p className="mt-4 text-sm text-black/50">
              อ้างอิงจาก {used.map((r) => r.short).join(' และ ')}{' '}
              <a href="/references" target="_blank" rel="noopener" className="text-brand underline-offset-4 hover:underline">ดูแหล่งอ้างอิงทั้งหมด</a>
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
            <Link href="/practice" className="text-sm text-black/50 hover:text-brand">← กลับไปเลือกชุดข้อสอบ (ความคืบหน้าถูกจดไว้)</Link>
            <h1 className="text-xl font-bold md:text-2xl">{set.title}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={restart} className="text-sm text-black/40 hover:text-brand">{submitted ? 'ทำชุดนี้ใหม่' : 'เริ่มใหม่'}</button>
            <div className={`rounded-full px-4 py-2 text-sm font-semibold tabular-nums ${
              mode === 'timed' && left < 60 && !submitted ? 'bg-brand text-white' : 'bg-white text-ink shadow-sm'}`}>
              {mode === 'timed' ? `เหลือเวลา ${mmss(left)}` : 'โหมดปกติ ไม่จับเวลา'}
            </div>
          </div>
        </div>

        {submitted && (
          <div className="mb-5 rounded-2xl bg-ink p-5 text-white shadow-glow">
            <p className="text-sm text-white/60">ผลการทำข้อสอบ</p>
            <p className="text-3xl font-bold">{score} / {questions.length} คะแนน</p>
            <p className="mt-1 text-sm text-white/60">เลื่อนดูเฉลยและคำอธิบายได้ในแต่ละข้อ ตัวเลขเล็กท้ายคำอธิบายคือเชิงอรรถอ้างอิงตัวบท</p>
            <a href="/#support" target="_blank" rel="noopener" className="mt-3 inline-block text-sm text-rose-200 underline-offset-4 hover:underline">
              ถ้าชุดนี้ช่วยได้ เลี้ยงกาแฟคนทำเว็บสักแก้ว
            </a>
          </div>
        )}

        <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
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
              <p className="relative mt-5 rounded-2xl bg-mist p-4 text-sm leading-relaxed text-black/70">
                <b className="text-ink">เฉลย:</b> {q.explanation}
                {footnote && <Footnote lines={footnote} />}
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
              <button onClick={() => setConfirm('submit')}
                className="mt-6 w-full rounded-full bg-gradient-to-r from-brand to-brand-deep py-3 font-semibold text-white shadow-lift transition hover:-translate-y-0.5">
                ส่งคำตอบ
              </button>
            )}
          </aside>
        </div>
      </div>
      <ConfirmDialog open={confirm === 'submit'} title="ส่งคำตอบเลยไหม?" confirmLabel="ส่งคำตอบ" cancelLabel="กลับไปตรวจอีกครั้ง"
        onConfirm={doSubmit} onCancel={() => setConfirm(null)}>
        <p>ตอบแล้ว <b className="text-ink">{answeredCount}</b> จาก {questions.length} ข้อ</p>
        {unanswered > 0 && <p className="mt-1 font-medium text-brand">ยังไม่ได้ตอบ {unanswered} ข้อ</p>}
        {mode === 'timed' && <p className="mt-1">เหลือเวลา {mmss(left)}</p>}
        <p className="mt-3 text-xs text-black/45">เมื่อส่งแล้วจะแก้คำตอบไม่ได้</p>
      </ConfirmDialog>
      <ConfirmDialog open={confirm === 'restart'} tone="danger" title="เริ่มใหม่ทั้งหมด?" confirmLabel="เริ่มใหม่" cancelLabel="ยกเลิก"
        onConfirm={doRestart} onCancel={() => setConfirm(null)}>
        <p>คำตอบและเวลาที่ทำไว้ในชุดนี้จะถูกล้าง</p>
      </ConfirmDialog>
    </div>
  );
}
