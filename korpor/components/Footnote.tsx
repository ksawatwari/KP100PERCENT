'use client';
import { useEffect, useRef, useState } from 'react';

/** เชิงอรรถ: เอาเมาส์ชี้หรือกดตัวเลขเพื่อดูแหล่งอ้างอิง (ป๊อปอัพอิงตำแหน่งกับกล่องแม่ที่เป็น relative) */
export default function Footnote({ lines, n = 1 }: { lines: string[]; n?: number }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent | TouchEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', away); document.addEventListener('touchstart', away); document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', away); document.removeEventListener('touchstart', away); document.removeEventListener('keydown', esc); };
  }, [open]);

  return (
    <span ref={box} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={`เชิงอรรถ ${n}`}
        className="mx-0.5 align-super text-[0.7em] font-bold text-brand hover:underline">{n}</button>
      {open && (
        <span role="tooltip" className="absolute bottom-full left-3 z-30 mb-2 block w-[min(22rem,92%)] rounded-xl bg-ink px-3.5 py-2.5 text-xs font-normal leading-relaxed text-white shadow-lift">
          {lines.map((l, k) => (
            <span key={k} className={`block ${k ? 'mt-1.5 text-white/70' : ''}`}>{k === 0 ? `${n} ` : ''}{l}</span>
          ))}
        </span>
      )}
    </span>
  );
}
