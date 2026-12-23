'use client';
import { useEffect, useState } from 'react';
import Reveal from './Reveal';
import { DONATE } from '@/lib/config';

export default function Donate() {
  const [open, setOpen] = useState(false);
  const [missing, setMissing] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(DONATE.promptpayId.replace(/-/g, ''));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section id="support" className="scroll-mt-20 bg-white px-4 py-24">
      <Reveal dir="up" className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand via-brand-deep to-[#3b0510] text-white shadow-glow">
        <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-white/15 blur-[110px]" />
        <div aria-hidden className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-black/40 blur-[120px]" />

        <div className="relative grid items-center gap-10 p-8 md:grid-cols-[1.2fr_.8fr] md:p-14">
          <div>
            <h2 className="bg-gradient-to-b from-white to-rose-200/80 bg-clip-text text-3xl font-bold leading-tight text-transparent md:text-5xl">
              ฟรีทุกข้อ ไม่มีกำแพงจ่ายเงิน
            </h2>
            <p className="mt-5 max-w-md font-light leading-relaxed text-white/70">
              เว็บนี้สร้างและเขียนข้อสอบโดยคนคนเดียว ถ้าชุดข้อสอบช่วยให้คุณเข้าใกล้เก้าอี้ราชการอีกก้าว
              เลี้ยงกาแฟสักแก้วเป็นกำลังใจได้เลย ตามกำลังศรัทธา ไม่โอนก็ไม่เป็นไร ทำข้อสอบต่อได้ทุกชุด
            </p>
          </div>

          <div className="flex flex-col items-center">
            {/* ภาพไม่มีกรอบ/พื้นหลัง วางบนการ์ดสีแดงโดยตรง ชายเสื้อไล่จางหายลงล่าง */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/donate-portrait.webp" alt="ภาพวาดชายหนุ่มผมสีแดง" width={830} height={800}
              className="h-72 w-auto drop-shadow-[0_18px_30px_rgba(0,0,0,.35)]"
              style={{ WebkitMaskImage: 'linear-gradient(to bottom, #000 70%, transparent)', maskImage: 'linear-gradient(to bottom, #000 70%, transparent)' }} />
            <button onClick={() => setOpen(true)}
              className="relative -mt-5 rounded-full bg-white px-10 py-3.5 text-lg font-semibold text-brand shadow-lift transition hover:-translate-y-1 hover:scale-[1.03] active:scale-100">
              เลี้ยงกาแฟ
            </button>
            <p className="mt-3 text-sm text-white/75">ตามกำลังศรัทธา</p>
          </div>
        </div>
      </Reveal>

      {open && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label="เลี้ยงกาแฟคนทำเว็บ">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center text-ink shadow-glow" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold">ขอบคุณที่เลี้ยงกาแฟนะ</h3>
            <p className="mt-1 text-sm text-black/55">สแกน QR แล้วใส่จำนวนตามกำลังศรัทธาในแอปธนาคาร</p>
            <div className="mx-auto mt-4 grid h-56 w-56 place-items-center rounded-2xl border border-black/10 bg-mist">
              {missing ? (
                <span className="p-4 text-sm text-black/50">วางรูป QR ไว้ที่<br />public/promptpay.png</span>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src="/promptpay.png" alt="QR PromptPay" className="h-full w-full rounded-2xl object-contain" onError={() => setMissing(true)} />
              )}
            </div>
            <p className="mt-4 text-sm font-medium">{DONATE.accountName}</p>
            <button onClick={copy} className="mt-1 text-sm text-brand underline-offset-4 hover:underline">
              {copied ? 'คัดลอกแล้ว' : `คัดลอกเลขพร้อมเพย์ ${DONATE.promptpayId}`}
            </button>
            <button onClick={() => setOpen(false)}
              className="mt-5 w-full rounded-full border border-black/10 py-2.5 text-sm font-medium transition hover:bg-mist">ปิด</button>
          </div>
        </div>
      )}
    </section>
  );
}
