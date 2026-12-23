import { subjects } from './subjects';
import { sets } from './sets';
import { references } from './references';
import { questions as q1 } from './questions';
import { questionsGG } from './questions-gg';
import { questionsGG2 } from './questions-gg2';
import { questionsProc } from './questions-proc';
import { questionsTort } from './questions-tort';
import type { ExamSet, Question, Subject } from '@/lib/types';

const questions = [...q1, ...questionsGG, ...questionsGG2, ...questionsProc, ...questionsTort];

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
export async function getReferences() {
  return references;
}
