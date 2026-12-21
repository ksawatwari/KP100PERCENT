'use client';
import { useState } from 'react';
import Reveal from './Reveal';
import { DONATE } from '@/lib/config';

const tiers = [
  { amount: 29, label: 'ชานมเย็นหนึ่งแก้ว' },
  { amount: 59, label: 'กาแฟกับขนมปัง' },
  { amount: 99, label: 'มื้อเที่ยงของคนทำเว็บ' },
];

export default function Donate() {
  const [pick, setPick] = useState(1);
  const [missing, setMissing] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(DONATE.promptpayId.replace(/-/g, ''));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section id="support" className="scroll-mt-20 bg-white px-4 py-24">
      <Reveal dir="up" className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-ink text-white shadow-glow">
        <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand/50 blur-[110px]" />
        <div aria-hidden className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-brand-deep/70 blur-[120px]" />

        <div className="relative grid gap-10 p-8 md:grid-cols-[1.2fr_.8fr] md:p-14">
          <div>
            <h2 className="bg-gradient-to-b from-white to-rose-200/80 bg-clip-text text-3xl font-bold leading-tight text-transparent md:text-5xl">
              ฟรีทุกข้อ ไม่มีกำแพงจ่ายเงิน
            </h2>
            <p className="mt-5 max-w-md font-light leading-relaxed text-white/70">
              เว็บนี้สร้างและเขียนข้อสอบโดยคนคนเดียว ถ้าชุดข้อสอบช่วยให้คุณเข้าใกล้เก้าอี้ราชการอีกก้าว
              เลี้ยงกาแฟสักแก้วเป็นกำลังใจได้เลย ไม่โอนก็ไม่เป็นไร ทำข้อสอบต่อได้ทุกชุด
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {tiers.map((t, i) => (
                <button key={t.amount} onClick={() => setPick(i)} aria-pressed={pick === i}
                  className={`rounded-2xl border px-5 py-3 text-left transition ${
                    pick === i ? 'border-brand bg-brand/20 shadow-glow' : 'border-white/15 hover:border-white/40'}`}>
                  <span className="block text-xl font-bold">฿{t.amount}</span>
                  <span className="text-xs text-white/60">{t.label}</span>
                </button>
              ))}
            </div>
            <p className="mt-4 text-sm text-white/50">สแกน QR แล้วใส่ ฿{tiers[pick].amount} หรือจำนวนที่สะดวกในแอปธนาคาร</p>
          </div>

          <div className="justify-self-center text-center">
            <div className="rounded-3xl bg-white p-4 shadow-glow">
              {missing ? (
                <div className="grid h-52 w-52 place-items-center rounded-2xl bg-mist p-4 text-sm text-black/50">
                  วางรูป QR ไว้ที่<br />public/promptpay.png
                </div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src="/promptpay.png" alt="QR PromptPay" width={208} height={208}
                  className="h-52 w-52 rounded-2xl object-contain" onError={() => setMissing(true)} />
              )}
            </div>
            <p className="mt-4 text-sm text-white/70">{DONATE.accountName}</p>
            <button onClick={copy} className="mt-1 text-sm text-rose-200 underline-offset-4 hover:underline">
              {copied ? 'คัดลอกแล้ว' : `คัดลอกเลขพร้อมเพย์ ${DONATE.promptpayId}`}
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
