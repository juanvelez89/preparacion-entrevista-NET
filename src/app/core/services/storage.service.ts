import { Injectable } from '@angular/core';
import { UserProgress, SessionResult } from '../models/progress.model';

const STORAGE_KEY = 'interview_prep_progress';

const DEFAULT_PROGRESS: UserProgress = {
  totalSessions: 0,
  totalXP: 0,
  streak: 0,
  lastSessionDate: null,
  results: []
};

@Injectable({ providedIn: 'root' })
export class StorageService {

  getProgress(): UserProgress {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : { ...DEFAULT_PROGRESS };
    } catch {
      return { ...DEFAULT_PROGRESS };
    }
  }

  saveResult(result: SessionResult): void {
    const progress = this.getProgress();
    progress.results.unshift(result);
    progress.totalSessions += 1;
    progress.totalXP += this.calculateXP(result);
    progress.streak = this.calculateStreak(progress);
    progress.lastSessionDate = result.date;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }

  clearProgress(): void {
    localStorage.removeItem(STORAGE_KEY);
  }

  private calculateXP(result: SessionResult): number {
    const base = result.correctAnswers * 10;
    const bonus = result.score >= 80 ? 20 : 0;
    return base + bonus;
  }

  private calculateStreak(progress: UserProgress): number {
    if (!progress.lastSessionDate) return 1;
    const last = new Date(progress.lastSessionDate);
    const today = new Date();
    const diffDays = Math.floor((today.getTime() - last.getTime()) / 86400000);
    if (diffDays <= 1) return progress.streak + 1;
    return 1;
  }
}
