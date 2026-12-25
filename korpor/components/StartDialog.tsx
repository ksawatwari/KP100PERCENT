'use client';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { usePathname, useRouter } from 'next/navigation';
import { subjects } from '@/lib/data/subjects';

/** ป๊อบอัพ "จะเริ่มจากวิชาไหนก่อนดีนะ" เลือกแล้วไปที่หน้าฝึกทำข้อสอบและเปิดการ์ดวิชานั้น */
export default function StartDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const path = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, onClose]);

  if (!open) return null;

  const go = (id: string) => {
    onClose();
    router.push(`/practice#${id}`);
    // ถ้าอยู่หน้าฝึกทำข้อสอบอยู่แล้ว ให้สั่งเปิดการ์ดโดยตรง
    if (path === '/practice') setTimeout(() => window.dispatchEvent(new CustomEvent('kp:open-subject', { detail: id })), 60);
  };

  return createPortal(
    <div className="fixed inset-0 z-[80] grid place-items-center bg-black/55 p-4 backdrop-blur-sm" onClick={onClose}
      role="dialog" aria-modal="true" aria-label="เลือกวิชาที่จะเริ่มฝึก">
      <div className="pop-in relative w-full max-w-md overflow-hidden rounded-[2rem] bg-white p-8 text-center shadow-glow" onClick={(e) => e.stopPropagation()}>
        <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-brand/20 blur-3xl" />
        <button onClick={onClose} aria-label="ปิด"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-black/45 transition hover:bg-mist hover:text-ink">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>

        <h2 className="relative text-2xl font-bold">จะเริ่มจากวิชาไหนก่อนดีนะ</h2>
        <p className="relative mt-1 text-sm text-black/50">เลือกวิชา แล้วเลือกระดับความยากได้ในหน้าถัดไป</p>

        <div className="relative mt-7 flex flex-col items-center gap-3">
          {subjects.map((s) => (
            <button key={s.id} onClick={() => go(s.id)}
              className="group inline-flex max-w-full items-center gap-3 rounded-full border border-black/10 bg-white py-2 pl-2 pr-6 text-left font-medium transition hover:-translate-y-0.5 hover:border-brand hover:shadow-lift">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-deep text-sm font-bold text-white">{s.glyph}</span>
              <span>{s.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}
