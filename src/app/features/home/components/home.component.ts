import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { StorageService } from '../../../core/services/storage.service';
import { UserProgress } from '../../../core/models/progress.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule, MatIconModule, MatChipsModule],
  template: `
    <div class="home-container">
      <div class="hero">
        <h1 class="mat-headline-2">.NET Interview Prep</h1>
        <p class="mat-body-1 subtitle">Master .NET concepts and ace your next technical interview</p>

        <div class="stats-row" *ngIf="progress.totalSessions > 0">
          <span class="stat">
            <mat-icon>bolt</mat-icon> {{ progress.totalXP }} XP
          </span>
          <span class="stat">
            <mat-icon>local_fire_department</mat-icon> {{ progress.streak }} day streak
          </span>
          <span class="stat">
            <mat-icon>quiz</mat-icon> {{ progress.totalSessions }} sessions
          </span>
        </div>
      </div>

      <div class="cards-grid">
        <mat-card class="feature-card" (click)="goTo('/questionnaire')">
          <mat-card-header>
            <mat-icon mat-card-avatar class="icon-primary">quiz</mat-icon>
            <mat-card-title>Practice Quiz</mat-card-title>
            <mat-card-subtitle>Multiple choice & open questions</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <p>Filter by category and difficulty. Test your knowledge across 13 .NET topics.</p>
            <div class="chip-row">
              <mat-chip>C#</mat-chip>
              <mat-chip>.NET Core</mat-chip>
              <mat-chip>EF Core</mat-chip>
              <mat-chip>+10 more</mat-chip>
            </div>
          </mat-card-content>
          <mat-card-actions>
            <button mat-flat-button color="primary">Start Practice</button>
          </mat-card-actions>
        </mat-card>

        <mat-card class="feature-card" (click)="goTo('/dashboard')">
          <mat-card-header>
            <mat-icon mat-card-avatar class="icon-accent">bar_chart</mat-icon>
            <mat-card-title>Dashboard</mat-card-title>
            <mat-card-subtitle>Track your progress</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <p>Review your score history, identify weak topics, and monitor your improvement over time.</p>
          </mat-card-content>
          <mat-card-actions>
            <button mat-stroked-button color="accent">View Dashboard</button>
          </mat-card-actions>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .home-container {
      max-width: 900px;
      margin: 0 auto;
      padding: 2rem 1rem;
    }
    .hero {
      text-align: center;
      margin-bottom: 2.5rem;
    }
    .subtitle {
      color: #666;
      margin-bottom: 1.5rem;
    }
    .stats-row {
      display: flex;
      justify-content: center;
      gap: 1.5rem;
      flex-wrap: wrap;
      margin-top: 1rem;
    }
    .stat {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      font-weight: 500;
      font-size: 1rem;
    }
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }
    .feature-card {
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .feature-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 24px rgba(0,0,0,0.12);
    }
    .icon-primary { color: #3f51b5; }
    .icon-accent  { color: #ff4081; }
    .chip-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 0.75rem;
    }
    mat-card-actions { padding: 0 16px 16px; }
  `]
})
export class HomeComponent {
  progress: UserProgress;

  constructor(private router: Router, private storage: StorageService) {
    this.progress = this.storage.getProgress();
  }

  goTo(path: string): void {
    this.router.navigate([path]);
  }
}
