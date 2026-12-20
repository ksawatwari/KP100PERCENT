import { notFound } from 'next/navigation';
import ExamRoom from '@/components/ExamRoom';
import { getQuestionsBySet, getSet, getSets } from '@/lib/data';

// สร้างหน้าสำเร็จรูปตอน build → เปิดเร็วมาก
export async function generateStaticParams() {
  const sets = await getSets();
  return sets.filter((s) => s.status === 'published').map((s) => ({ setId: s.id }));
}
export const dynamicParams = false;

export default async function ExamPage({ params }: { params: { setId: string } }) {
  const set = await getSet(params.setId);
  if (!set) notFound();
  const questions = await getQuestionsBySet(set.id);
  return <ExamRoom set={set} questions={questions} />;
}
