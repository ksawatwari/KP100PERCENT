'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { loadHistory, mergeHistory, type AttemptRecord } from '@/lib/progress';
import { pullAttempts } from '@/lib/cloud';
import { useAuth } from './AuthProvider';

const fmt = (t: number) => new Date(t).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' });

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export default function ResultsList() {
  const { enabled, user, signIn, signOut } = useAuth();
  const [list, setList] = useState<AttemptRecord[] | null>(null);

  useEffect(() => { setList(loadHistory()); }, []);
  useEffect(() => {
    if (!user) return;
    pullAttempts(user.uid).then((remote) => setList((cur) => mergeHistory(cur ?? [], remote))).catch(() => {});
  }, [user]);

  if (!list) return null;
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="text-3xl font-bold md:text-4xl">ผลของฉัน</h1>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-black/5 bg-white p-5 shadow-sm">
        <div className="min-w-0">
          <p className="font-semibold">{user ? `สวัสดี ${user.name ?? ''}` : 'เก็บประวัติไว้ดูได้ทุกเครื่อง'}</p>
          <p className="text-sm text-black/50">
            {user ? 'ประวัติซิงก์กับบัญชีของคุณแล้ว' : 'ตอนนี้ประวัติเก็บไว้ในเบราว์เซอร์เครื่องนี้ ไม่ต้องล็อกอินก็ใช้งานได้ปกติ'}
          </p>
        </div>
        {user ? (
          <button onClick={() => signOut()} className="rounded-full border border-black/10 px-5 py-2.5 text-sm font-medium transition hover:bg-mist">ออกจากระบบ</button>
        ) : (
          <button onClick={() => enabled && signIn().catch(() => {})} disabled={!enabled}
            aria-disabled={!enabled}
            className={`inline-flex items-center gap-3 rounded-full border border-black/15 bg-white py-2.5 pl-4 pr-5 text-sm font-medium shadow-sm transition ${
              enabled ? 'hover:-translate-y-0.5 hover:shadow-lift' : 'cursor-not-allowed opacity-60'}`}>
            <GoogleG />
            เข้าสู่ระบบด้วย Google
            {!enabled && <span className="rounded-full bg-mist px-2 py-0.5 text-xs text-black/50">เร็วๆ นี้</span>}
          </button>
        )}
      </div>

      {list.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-black/15 p-10 text-center">
          <p className="font-semibold">ยังไม่มีประวัติการทำข้อสอบ</p>
          <Link href="/practice" className="mt-5 inline-block rounded-full bg-ink px-7 py-3 font-semibold text-white transition hover:bg-black">ไปทำข้อสอบ</Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-3">
          {list.map((a) => (
            <li key={a.id} className="flex items-center justify-between gap-4 rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
              <div className="min-w-0">
                <p className="truncate font-semibold">{a.title}</p>
                <p className="text-sm text-black/50">{fmt(a.submittedAt)} {a.mode === 'timed' ? 'โหมดจับเวลา' : 'โหมดปกติ'}</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-brand">{a.score}/{a.total}</p>
                <p className="text-xs text-black/45">{Math.round((a.score / a.total) * 100)}%</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
