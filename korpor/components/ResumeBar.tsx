'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { listUnfinished, type ExamProgress } from '@/lib/progress';
import { sets } from '@/lib/data/sets';
import { questions } from '@/lib/data/questions';
import { questionsGG } from '@/lib/data/questions-gg';
import { questionsGG2 } from '@/lib/data/questions-gg2';
import { questionsProc } from '@/lib/data/questions-proc';
import { questionsTort } from '@/lib/data/questions-tort';

const all = [...questions, ...questionsGG, ...questionsGG2, ...questionsProc, ...questionsTort];

/** แถบ "ทำต่อ" ที่ลอยอยู่ทุกหน้า เมื่อมีข้อสอบที่ทำค้างไว้ */
export default function ResumeBar() {
  const path = usePathname();
  const [items, setItems] = useState<ExamProgress[]>([]);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const read = () => setItems(listUnfinished());
    read();
    window.addEventListener('storage', read);
    return () => window.removeEventListener('storage', read);
  }, [path]);

  const p = items.find((x) => path !== `/practice/${x.setId}`);
  if (!p || hidden) return null;
  const set = sets.find((s) => s.id === p.setId);
  if (!set) return null;
  const total = all.filter((q) => q.setId === p.setId).length;

  return (
    <div className="fixed bottom-4 left-1/2 z-40 flex w-[min(30rem,calc(100%-1.5rem))] -translate-x-1/2 items-center gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-sm text-white shadow-glow">
      <span className="min-w-0 flex-1 truncate">
        ทำค้างอยู่: {set.title} (ตอบแล้ว {Object.keys(p.answers).length}/{total})
      </span>
      <Link href={`/practice/${p.setId}`} className="shrink-0 rounded-full bg-brand px-4 py-1.5 font-semibold transition hover:bg-brand-deep">ทำต่อ</Link>
      <button onClick={() => setHidden(true)} aria-label="ซ่อนแถบ" className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white/60 hover:text-white">×</button>
    </div>
  );
}
