'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { loadHistory, mergeHistory, type AttemptRecord } from '@/lib/progress';
import { pullAttempts } from '@/lib/cloud';
import { useAuth } from './AuthProvider';

const fmt = (t: number) => new Date(t).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' });

export default function ResultsList() {
  const { enabled, user, signIn } = useAuth();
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
      <p className="mt-2 text-sm text-black/55">
        {user ? 'ประวัติซิงก์กับบัญชีของคุณแล้ว' : 'ประวัติเก็บไว้ในเบราว์เซอร์เครื่องนี้'}
        {enabled && !user && (
          <> {' '}<button onClick={() => signIn().catch(() => {})} className="text-brand underline-offset-4 hover:underline">เข้าสู่ระบบด้วย Google</button> เพื่อดูประวัติข้ามเครื่อง</>
        )}
      </p>

      {list.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-black/15 p-10 text-center">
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
