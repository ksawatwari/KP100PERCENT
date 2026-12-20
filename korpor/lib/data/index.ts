import { subjects } from './subjects';
import { sets } from './sets';
import { questions } from './questions';
import type { ExamSet, Question, Subject } from '@/lib/types';

export async function getSubjects(): Promise<Subject[]> {
  return [...subjects].sort((a, b) => a.order - b.order);
}
export async function getSets(): Promise<ExamSet[]> {
  return sets;
}
export async function getSet(id: string): Promise<ExamSet | undefined> {
  return sets.find((s) => s.id === id);
}
export async function getQuestionsBySet(setId: string): Promise<Question[]> {
  return questions.filter((q) => q.setId === setId).sort((a, b) => a.order - b.order);
}
