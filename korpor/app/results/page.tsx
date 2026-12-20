import Link from 'next/link';

export const metadata = { title: 'ผลของฉัน — KorPor' };

export default function ResultsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">ยังไม่มีประวัติการทำข้อสอบ</h1>
      <p className="mt-3 text-black/55">เมื่อเชื่อม Firebase แล้ว ผลสอบแต่ละครั้งจะมาแสดงที่หน้านี้</p>
      <Link href="/practice" className="mt-8 inline-block rounded-full bg-ink px-7 py-3 font-semibold text-white transition hover:bg-black">
        ไปทำข้อสอบ
      </Link>
    </div>
  );
}
