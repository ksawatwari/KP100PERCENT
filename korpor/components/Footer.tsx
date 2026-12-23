import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-8 text-sm text-black/50">
        <span>KorPor เว็บฝึกทำข้อสอบ ก.พ. ภาค ก — ข้อสอบเป็นแบบฝึกหัด ไม่ใช่ข้อสอบจริง และไม่เกี่ยวข้องกับสำนักงาน ก.พ.</span>
        <span className="flex gap-5">
          <Link href="/references" className="hover:text-brand">แหล่งอ้างอิง</Link>
          <Link href="/#support" className="font-medium text-brand hover:underline">เลี้ยงกาแฟคนทำเว็บ</Link>
        </span>
      </div>
    </footer>
  );
}
