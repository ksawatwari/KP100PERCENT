'use client';
import { useEffect, useRef, useState } from 'react';

type Props = { dir?: 'left' | 'right' | 'up'; delay?: number; className?: string; children: React.ReactNode };

export default function Reveal({ dir = 'up', delay = 0, className = '', children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } },
      { threshold: 0.18 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-dir={dir} style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${shown ? 'is-in' : ''} ${className}`}>
      {children}
    </div>
  );
}
