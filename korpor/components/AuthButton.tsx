'use client';
import { useState } from 'react';
import { useAuth } from './AuthProvider';

export default function AuthButton() {
  const { enabled, ready, user, signIn, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  if (!enabled || !ready) return null;

  if (!user) {
    return (
      <button onClick={() => signIn().catch(() => {})}
        className="rounded-full border border-black/10 px-3.5 py-1.5 text-sm font-medium transition hover:border-brand hover:text-brand">
        เข้าสู่ระบบ
      </button>
    );
  }
  return (
    <div className="relative">
      <button onClick={() => setOpen((v) => !v)} aria-label="บัญชีของฉัน"
        className="grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-ink text-sm font-semibold text-white">
        {user.photo
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={user.photo} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
          : (user.name || 'U').slice(0, 1)}
      </button>
      {open && (
        <div className="absolute right-0 top-11 z-50 w-48 rounded-2xl border border-black/5 bg-white p-3 text-sm shadow-lift">
          <p className="truncate font-medium">{user.name}</p>
          <button onClick={() => { setOpen(false); signOut(); }} className="mt-2 text-black/55 hover:text-brand">ออกจากระบบ</button>
        </div>
      )}
    </div>
  );
}
