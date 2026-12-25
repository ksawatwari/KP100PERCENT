'use client';
import { useEffect, useRef } from 'react';

interface Props {
  open: boolean;
  title: string;
  children?: React.ReactNode;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
  tone?: 'primary' | 'danger';
}

export default function ConfirmDialog({ open, title, children, confirmLabel, cancelLabel, onConfirm, onCancel, tone = 'primary' }: Props) {
  const cancelBtn = useRef<HTMLButtonElement>(null);
  const cancel = useRef(onCancel);
  cancel.current = onCancel;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') cancel.current(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    cancelBtn.current?.focus(); // โฟกัสที่ปุ่มปลอดภัย กด Enter พลาดจะไม่ส่งโดยไม่ตั้งใจ
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;
  const danger = tone === 'danger';
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-black/55 p-4 backdrop-blur-sm" onClick={onCancel}
      role="dialog" aria-modal="true" aria-label={title}>
      <div className="pop-in w-full max-w-sm rounded-3xl bg-white p-6 text-ink shadow-glow" onClick={(e) => e.stopPropagation()}>
        <div className={`mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full ${danger ? 'bg-brand-soft text-brand' : 'bg-ink text-white'}`}>
          {danger ? (
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4 20-7z" /></svg>
          )}
        </div>
        <h3 className="text-center text-xl font-bold">{title}</h3>
        <div className="mt-3 text-center text-sm leading-relaxed text-black/65">{children}</div>
        <div className="mt-6 grid gap-2">
          <button onClick={onConfirm}
            className={`rounded-full py-3 font-semibold text-white shadow-lift transition hover:-translate-y-0.5 ${danger ? 'bg-brand' : 'bg-gradient-to-r from-brand to-brand-deep'}`}>
            {confirmLabel}
          </button>
          <button ref={cancelBtn} onClick={onCancel} className="rounded-full border border-black/10 py-3 text-sm font-medium transition hover:bg-mist">
            {cancelLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
