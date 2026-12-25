'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import AuthButton from './AuthButton';
import StartDialog from './StartDialog';

const tabs = [
  { href: '/', label: 'หน้าแรก' },
  { href: '/practice', label: 'ฝึกทำข้อสอบ' },
  { href: '/results', label: 'ผลของฉัน' },
];

export default function Navbar() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [startOpen, setStartOpen] = useState(false);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  const active = (h: string) => (h === '/' ? path === '/' : path.startsWith(h));

  return (
    <header className={`sticky top-0 z-50 border-b border-black/5 backdrop-blur-xl transition-all duration-300 ${
      scrolled ? 'bg-white/90 shadow-[0_10px_30px_-14px_rgba(0,0,0,.3)]' : 'bg-white/60'}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-deep text-sm text-white shadow-lift">K</span>
          KorPor
        </Link>

        <nav className="flex items-center gap-1 rounded-full bg-mist p-1 text-sm font-medium">
          {tabs.map((t) => (
            <Link key={t.href} href={t.href}
              className={`rounded-full px-3 py-1.5 transition-colors sm:px-4 ${
                active(t.href) ? 'bg-ink text-white shadow' : 'text-black/60 hover:text-ink'}`}>
              {t.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <AuthButton />
          <button onClick={() => setStartOpen(true)}
            className="hidden rounded-full bg-gradient-to-r from-brand to-brand-deep px-5 py-2 text-sm font-semibold text-white shadow-lift transition hover:-translate-y-0.5 sm:block">
            เริ่มฝึก
          </button>
        </div>
        <StartDialog open={startOpen} onClose={() => setStartOpen(false)} />
      </div>
    </header>
  );
}
