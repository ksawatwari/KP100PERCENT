'use client';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

// ตัวอย่างวงกลมข้อสอบ: ข้อที่ตอบแล้ว = สีแดง
const answered = new Set([1, 2, 3, 5, 6, 9, 10, 12, 15, 16]);

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => ref.current?.style.setProperty('--sy', String(Math.min(window.scrollY, 900))));
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section ref={ref}
      className="relative isolate overflow-hidden bg-ink text-white"
      style={{ minHeight: 'calc(100svh - 64px)' }}>
      {/* แสง */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-[-10%] h-[560px] w-[560px] rounded-full bg-brand/40 blur-[130px]"
          style={{ transform: 'translate3d(0,calc(var(--sy,0)*0.25px),0)' }} />
        <div className="absolute -right-32 bottom-[-20%] h-[520px] w-[520px] rounded-full bg-brand-deep/60 blur-[140px]"
          style={{ transform: 'translate3d(0,calc(var(--sy,0)*-0.2px),0)' }} />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_60%,#09090B)]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 lg:grid-cols-[1.1fr_.9fr] lg:py-0"
        style={{ minHeight: 'calc(100svh - 64px)' }}>
        <div>
          <h1 className="bg-gradient-to-b from-white to-rose-200/80 bg-clip-text text-5xl font-bold leading-[1.15] text-transparent md:text-7xl">
            ซ้อมสอบ ก.พ.<br />ให้เหมือนสนามจริง
          </h1>
          <p className="mt-6 max-w-md text-lg font-light text-white/65">
            ห้องสอบจำลองหน้าตาเหมือน e-Exam ทำข้อไหนแล้วเห็นทันที กลับไปแก้ได้ทุกข้อ
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/practice"
              className="rounded-full bg-gradient-to-r from-brand to-brand-deep px-7 py-3 font-semibold shadow-glow transition hover:-translate-y-0.5">
              เริ่มทำข้อสอบ
            </Link>
            <Link href="#features"
              className="rounded-full border border-white/20 px-7 py-3 font-medium text-white/80 transition hover:bg-white/10">
              ดูว่าทำอะไรได้บ้าง
            </Link>
          </div>
        </div>

        {/* ห้องสอบจำลอง: ชิ้นเด่นของหน้า */}
        <div style={{ transform: 'translate3d(0,calc(var(--sy,0)*-0.1px),0)' }} className="justify-self-center">
          <div className="animate-float rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-glow backdrop-blur-md">
            <div className="mb-4 flex items-center justify-between text-sm text-white/60">
              <span>ตอบแล้ว {answered.size}/20</span>
              <span>09:42</span>
            </div>
            <div className="grid grid-cols-5 gap-3">
              {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                <span key={n}
                  className={`grid h-11 w-11 place-items-center rounded-full text-sm font-medium ${
                    answered.has(n) ? 'bg-brand text-white shadow-[0_0_18px_rgba(200,16,46,.7)]'
                    : n === 4 ? 'border-2 border-white text-white' : 'border border-white/25 text-white/60'}`}>
                  {n}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
