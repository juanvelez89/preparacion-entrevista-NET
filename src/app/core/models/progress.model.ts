export interface SessionResult {
  id: string;
  date: string;
  category: string;
  difficulty: string;
  totalQuestions: number;
  correctAnswers: number;
  score: number; // percentage 0-100
  timeSpentSeconds: number;
}

export interface UserProgress {
  totalSessions: number;
  totalXP: number;
  streak: number;
  lastSessionDate: string | null;
  results: SessionResult[];
}
