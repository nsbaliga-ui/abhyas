import { BookA, BookOpen, FlaskConical, Landmark, Languages, NotebookText } from 'lucide-react';
import type { SubjectId } from '../types';

/** Subjects: always in the bar at the top. */
export const SUBJECT_TABS: { id: SubjectId; to: string; label: string; icon: typeof BookOpen }[] = [
  { id: 'maths', to: '/maths', label: 'Maths', icon: BookOpen },
  { id: 'science', to: '/science', label: 'Science', icon: FlaskConical },
  { id: 'ss', to: '/ss', label: 'Social', icon: Landmark },
  { id: 'english', to: '/english', label: 'English', icon: NotebookText },
  { id: 'marathi', to: '/marathi', label: 'मराठी', icon: Languages },
  { id: 'hindi', to: '/hindi', label: 'हिंदी', icon: BookA },
];
