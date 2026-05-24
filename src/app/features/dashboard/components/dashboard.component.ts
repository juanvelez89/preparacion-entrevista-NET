import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { StorageService } from '../../../core/services/storage.service';
import { UserProgress, SessionResult } from '../../../core/models/progress.model';

interface TopicStat {
  category: string;
  sessions: number;
  avgScore: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, RouterModule,
    MatCardModule, MatIconModule, MatButtonModule,
    MatDividerModule, MatChipsModule, MatProgressBarModule
  ],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h2 class="mat-headline-4">Dashboard</h2>
        <button mat-stroked-button color="warn" (click)="clearData()" *ngIf="progress.totalSessions > 0">
          <mat-icon>delete</mat-icon> Clear data
        </button>
      </div>

      <!-- Empty state -->
      <div class="empty-state" *ngIf="progress.totalSessions === 0">
        <mat-icon>bar_chart</mat-icon>
        <h3>No sessions yet</h3>
        <p>Complete a quiz to see your progress here.</p>
        <a mat-flat-button color="primary" routerLink="/questionnaire">Start a Quiz</a>
      </div>

      <!-- Stats when data exists -->
      <ng-container *ngIf="progress.totalSessions > 0">
        <!-- Summary cards -->
        <div class="summary-grid">
          <mat-card class="summary-card">
            <mat-icon class="summary-icon" style="color:#3f51b5">bolt</mat-icon>
            <div>
              <div class="summary-value">{{ progress.totalXP }}</div>
              <div class="summary-label">Total XP</div>
            </div>
          </mat-card>

          <mat-card class="summary-card">
            <mat-icon class="summary-icon" style="color:#ff4081">local_fire_department</mat-icon>
            <div>
              <div class="summary-value">{{ progress.streak }}</div>
              <div class="summary-label">Day Streak</div>
            </div>
          </mat-card>

          <mat-card class="summary-card">
            <mat-icon class="summary-icon" style="color:#43a047">quiz</mat-icon>
            <div>
              <div class="summary-value">{{ progress.totalSessions }}</div>
              <div class="summary-label">Sessions</div>
            </div>
          </mat-card>

          <mat-card class="summary-card">
            <mat-icon class="summary-icon" style="color:#fb8c00">percent</mat-icon>
            <div>
              <div class="summary-value">{{ globalAvgScore }}%</div>
              <div class="summary-label">Avg Score</div>
            </div>
          </mat-card>
        </div>

        <!-- Topic performance -->
        <h3 class="section-title">Performance by Topic</h3>
        <mat-card class="topics-card">
          <mat-card-content>
            <div *ngFor="let topic of topicStats" class="topic-row">
              <div class="topic-info">
                <span class="topic-name">{{ topic.category }}</span>
                <span class="topic-score" [class.score-high]="topic.avgScore >= 80"
                  [class.score-mid]="topic.avgScore >= 50 && topic.avgScore < 80"
                  [class.score-low]="topic.avgScore < 50">
                  {{ topic.avgScore }}%
                </span>
              </div>
              <mat-progress-bar
                mode="determinate"
                [value]="topic.avgScore"
                [color]="topic.avgScore >= 80 ? 'primary' : 'warn'">
              </mat-progress-bar>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Recent sessions -->
        <h3 class="section-title">Recent Sessions</h3>
        <div class="sessions-list">
          <mat-card *ngFor="let s of recentSessions" class="session-card">
            <mat-card-content>
              <div class="session-row">
                <div>
                  <strong>{{ s.category }}</strong> — {{ s.difficulty }}
                  <div class="session-date">{{ s.date | date:'MMM d, y, h:mm a' }}</div>
                </div>
                <div class="session-score-block">
                  <div class="session-score" [class.score-high]="s.score >= 80"
                    [class.score-mid]="s.score >= 50 && s.score < 80"
                    [class.score-low]="s.score < 50">
                    {{ s.score }}%
                  </div>
                  <div class="session-detail">{{ s.correctAnswers }}/{{ s.totalQuestions }} · {{ s.timeSpentSeconds }}s</div>
                </div>
              </div>
            </mat-card-content>
          </mat-card>
        </div>
      </ng-container>
    </div>
  `,
  styles: [`
    .page-container { max-width: 900px; margin: 0 auto; padding: 1.5rem 1rem; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }

    .empty-state {
      text-align: center;
      padding: 4rem 1rem;
      color: #999;
    }
    .empty-state mat-icon { font-size: 4rem; width: 4rem; height: 4rem; }

    .summary-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 1rem;
      margin-bottom: 2rem;
    }
    .summary-card {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
    }
    .summary-icon { font-size: 2rem; width: 2rem; height: 2rem; }
    .summary-value { font-size: 1.75rem; font-weight: 700; }
    .summary-label { font-size: 0.8rem; color: #666; }

    .section-title { margin: 1.5rem 0 0.75rem; font-size: 1.1rem; font-weight: 600; }

    .topics-card { margin-bottom: 1.5rem; }
    .topic-row { margin-bottom: 1rem; }
    .topic-info { display: flex; justify-content: space-between; margin-bottom: 0.25rem; }
    .topic-name { font-weight: 500; }

    .sessions-list { display: flex; flex-direction: column; gap: 0.75rem; }
    .session-card mat-card-content { padding: 1rem; }
    .session-row { display: flex; justify-content: space-between; align-items: flex-start; }
    .session-date { font-size: 0.8rem; color: #888; margin-top: 0.25rem; }
    .session-score-block { text-align: right; }
    .session-score { font-size: 1.5rem; font-weight: 700; }
    .session-detail { font-size: 0.8rem; color: #888; }

    .score-high { color: #2e7d32; }
    .score-mid  { color: #e65100; }
    .score-low  { color: #c62828; }
  `]
})
export class DashboardComponent implements OnInit {
  progress!: UserProgress;
  topicStats: TopicStat[] = [];
  recentSessions: SessionResult[] = [];
  globalAvgScore = 0;

  constructor(private storage: StorageService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.progress = this.storage.getProgress();
    this.recentSessions = this.progress.results.slice(0, 10);
    this.computeTopicStats();
    this.globalAvgScore = this.progress.results.length
      ? Math.round(this.progress.results.reduce((s, r) => s + r.score, 0) / this.progress.results.length)
      : 0;
  }

  computeTopicStats(): void {
    const map = new Map<string, number[]>();
    for (const r of this.progress.results) {
      if (!map.has(r.category)) map.set(r.category, []);
      map.get(r.category)!.push(r.score);
    }
    this.topicStats = [...map.entries()]
      .map(([category, scores]) => ({
        category,
        sessions: scores.length,
        avgScore: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
      }))
      .sort((a, b) => a.avgScore - b.avgScore);
  }

  clearData(): void {
    this.storage.clearProgress();
    this.loadData();
  }
}
