import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatRadioModule } from '@angular/material/radio';
import { MatInputModule } from '@angular/material/input';
import { MatDividerModule } from '@angular/material/divider';
import { QuestionService } from '../../../core/services/question.service';
import { StorageService } from '../../../core/services/storage.service';
import { Question, Category, Difficulty } from '../../../core/models/question.model';
import { SessionResult } from '../../../core/models/progress.model';

type Phase = 'setup' | 'quiz' | 'review';

@Component({
  selector: 'app-questionnaire',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatCardModule, MatButtonModule, MatSelectModule, MatFormFieldModule,
    MatProgressBarModule, MatIconModule, MatChipsModule, MatRadioModule,
    MatInputModule, MatDividerModule
  ],
  template: `
    <!-- ── SETUP PHASE ── -->
    <div class="page-container" *ngIf="phase === 'setup'">
      <h2 class="mat-headline-4 page-title">Configure Your Quiz</h2>

      <mat-card class="setup-card">
        <mat-card-content>
          <div class="setup-fields">
            <mat-form-field appearance="outline">
              <mat-label>Category</mat-label>
              <mat-select [(ngModel)]="selectedCategory">
                <mat-option [value]="undefined">All Categories</mat-option>
                <mat-option *ngFor="let cat of categories" [value]="cat">{{ cat }}</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Difficulty</mat-label>
              <mat-select [(ngModel)]="selectedDifficulty">
                <mat-option [value]="undefined">All Levels</mat-option>
                <mat-option *ngFor="let d of difficulties" [value]="d">{{ d }}</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Number of questions</mat-label>
              <mat-select [(ngModel)]="questionCount">
                <mat-option [value]="5">5</mat-option>
                <mat-option [value]="10">10</mat-option>
                <mat-option [value]="15">15</mat-option>
                <mat-option [value]="20">20</mat-option>
              </mat-select>
            </mat-form-field>
          </div>

          <p class="available-count">
            <mat-icon>info</mat-icon>
            {{ availableCount }} questions available with current filters
          </p>
        </mat-card-content>

        <mat-card-actions align="end">
          <button mat-flat-button color="primary" [disabled]="availableCount === 0" (click)="startQuiz()">
            <mat-icon>play_arrow</mat-icon> Start Quiz
          </button>
        </mat-card-actions>
      </mat-card>
    </div>

    <!-- ── QUIZ PHASE ── -->
    <div class="page-container" *ngIf="phase === 'quiz'">
      <div class="quiz-header">
        <span class="question-counter">Question {{ currentIndex + 1 }} of {{ questions.length }}</span>
        <span class="timer" [class.timer-warn]="elapsed > 30">
          <mat-icon>timer</mat-icon> {{ elapsed }}s
        </span>
      </div>

      <mat-progress-bar mode="determinate" [value]="progress"></mat-progress-bar>

      <mat-card class="question-card" *ngIf="currentQuestion">
        <mat-card-header>
          <div class="question-meta">
            <mat-chip [class]="'chip-' + currentQuestion.difficulty.toLowerCase()">
              {{ currentQuestion.difficulty }}
            </mat-chip>
            <mat-chip>{{ currentQuestion.category }}</mat-chip>
          </div>
        </mat-card-header>

        <mat-card-content>
          <p class="question-text">{{ currentQuestion.question }}</p>

          <!-- Multiple choice -->
          <mat-radio-group
            *ngIf="currentQuestion.type === 'multiple-choice'"
            [(ngModel)]="selectedOption"
            class="options-group">
            <mat-radio-button
              *ngFor="let opt of currentQuestion.options"
              [value]="opt.id"
              class="option-button">
              {{ opt.text }}
            </mat-radio-button>
          </mat-radio-group>

          <!-- Open question -->
          <mat-form-field
            *ngIf="currentQuestion.type === 'open-question'"
            appearance="outline"
            class="open-field">
            <mat-label>Your answer</mat-label>
            <textarea matInput [(ngModel)]="openAnswer" rows="5" placeholder="Type your answer in English..."></textarea>
          </mat-form-field>
        </mat-card-content>

        <mat-card-actions align="end">
          <button mat-stroked-button (click)="skip()">Skip</button>
          <button mat-flat-button color="primary" (click)="submitAnswer()">
            {{ isLastQuestion ? 'Finish' : 'Next' }}
          </button>
        </mat-card-actions>
      </mat-card>
    </div>

    <!-- ── REVIEW PHASE ── -->
    <div class="page-container" *ngIf="phase === 'review'">
      <div class="score-banner" [class.score-high]="scorePercent >= 80" [class.score-mid]="scorePercent >= 50 && scorePercent < 80" [class.score-low]="scorePercent < 50">
        <mat-icon class="score-icon">{{ scorePercent >= 80 ? 'emoji_events' : scorePercent >= 50 ? 'thumb_up' : 'school' }}</mat-icon>
        <h2>{{ scorePercent }}%</h2>
        <p>{{ correctCount }} / {{ questions.length }} correct</p>
      </div>

      <div class="review-list">
        <mat-card *ngFor="let item of reviewItems; let i = index" class="review-card">
          <mat-card-header>
            <mat-icon mat-card-avatar [class]="item.isCorrect ? 'icon-correct' : 'icon-wrong'">
              {{ item.isCorrect ? 'check_circle' : 'cancel' }}
            </mat-icon>
            <mat-card-title>Q{{ i + 1 }}: {{ item.question.category }}</mat-card-title>
            <mat-card-subtitle>{{ item.question.difficulty }}</mat-card-subtitle>
          </mat-card-header>

          <mat-card-content>
            <p class="review-question">{{ item.question.question }}</p>
            <mat-divider></mat-divider>

            <div *ngIf="!item.isCorrect" class="your-answer">
              <strong>Your answer:</strong>
              <span class="answer-wrong"> {{ item.userAnswer || '(skipped)' }}</span>
            </div>

            <div class="correct-answer">
              <strong>Correct answer:</strong>
              <span class="answer-correct"> {{ item.question.answer }}</span>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <div class="review-actions">
        <button mat-stroked-button (click)="goHome()">
          <mat-icon>home</mat-icon> Home
        </button>
        <button mat-flat-button color="primary" (click)="restart()">
          <mat-icon>refresh</mat-icon> New Quiz
        </button>
      </div>
    </div>
  `,
  styles: [`
    .page-container { max-width: 760px; margin: 0 auto; padding: 1.5rem 1rem; }
    .page-title { margin-bottom: 1.5rem; }
    .setup-card { padding: 0.5rem; }
    .setup-fields { display: flex; flex-direction: column; gap: 1rem; }
    .available-count { display: flex; align-items: center; gap: 0.5rem; color: #666; margin-top: 0.5rem; }

    .quiz-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; }
    .timer { display: flex; align-items: center; gap: 0.25rem; font-weight: 500; }
    .timer-warn { color: #e53935; }

    .question-card { margin-top: 1.5rem; }
    .question-meta { display: flex; gap: 0.5rem; margin-bottom: 0.5rem; }
    .question-text { font-size: 1.1rem; line-height: 1.6; margin: 1rem 0; }

    .options-group { display: flex; flex-direction: column; gap: 0.75rem; margin-top: 1rem; }
    .option-button { white-space: normal; line-height: 1.4; }
    .open-field { width: 100%; margin-top: 1rem; }

    .chip-beginner     { background: #e8f5e9 !important; color: #2e7d32 !important; }
    .chip-intermediate { background: #fff3e0 !important; color: #e65100 !important; }
    .chip-advanced     { background: #fce4ec !important; color: #c62828 !important; }

    .score-banner {
      text-align: center;
      padding: 2rem;
      border-radius: 12px;
      margin-bottom: 2rem;
    }
    .score-high  { background: #e8f5e9; color: #1b5e20; }
    .score-mid   { background: #fff8e1; color: #e65100; }
    .score-low   { background: #ffebee; color: #b71c1c; }
    .score-icon  { font-size: 3rem; width: 3rem; height: 3rem; }
    .score-banner h2 { font-size: 3rem; margin: 0.5rem 0; }

    .review-list { display: flex; flex-direction: column; gap: 1rem; }
    .review-card mat-divider { margin: 0.75rem 0; }
    .review-question { font-weight: 500; margin-bottom: 0.75rem; }
    .your-answer, .correct-answer { margin: 0.5rem 0; font-size: 0.95rem; }
    .answer-wrong   { color: #e53935; }
    .answer-correct { color: #43a047; }
    .icon-correct { color: #43a047; }
    .icon-wrong   { color: #e53935; }

    .review-actions {
      display: flex;
      justify-content: center;
      gap: 1rem;
      margin-top: 2rem;
    }
  `]
})
export class QuestionnaireComponent implements OnInit, OnDestroy {
  phase: Phase = 'setup';
  categories: Category[] = [];
  difficulties: Difficulty[] = [];
  selectedCategory?: Category;
  selectedDifficulty?: Difficulty;
  questionCount = 10;

  questions: Question[] = [];
  currentIndex = 0;
  selectedOption = '';
  openAnswer = '';
  elapsed = 0;
  private timer?: ReturnType<typeof setInterval>;
  private startTime = 0;
  private totalElapsed = 0;

  reviewItems: { question: Question; userAnswer: string; isCorrect: boolean }[] = [];
  correctCount = 0;

  constructor(
    private questionService: QuestionService,
    private storage: StorageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.categories = this.questionService.getCategories();
    this.difficulties = this.questionService.getDifficulties();
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  get availableCount(): number {
    return this.questionService.getFiltered(this.selectedCategory, this.selectedDifficulty).length;
  }

  get currentQuestion(): Question | null {
    return this.questions[this.currentIndex] ?? null;
  }

  get progress(): number {
    return ((this.currentIndex) / this.questions.length) * 100;
  }

  get isLastQuestion(): boolean {
    return this.currentIndex === this.questions.length - 1;
  }

  get scorePercent(): number {
    return Math.round((this.correctCount / this.questions.length) * 100);
  }

  startQuiz(): void {
    const pool = this.questionService.getFiltered(this.selectedCategory, this.selectedDifficulty);
    this.questions = this.questionService.shuffle(pool).slice(0, this.questionCount);
    this.currentIndex = 0;
    this.reviewItems = [];
    this.correctCount = 0;
    this.totalElapsed = 0;
    this.phase = 'quiz';
    this.resetQuestionState();
    this.startTimer();
  }

  submitAnswer(): void {
    const q = this.currentQuestion!;
    let userAnswer = '';
    let isCorrect = false;

    if (q.type === 'multiple-choice') {
      userAnswer = q.options?.find(o => o.id === this.selectedOption)?.text ?? '(skipped)';
      isCorrect = this.selectedOption === q.correctOptionId;
    } else {
      userAnswer = this.openAnswer.trim();
      isCorrect = userAnswer.length > 20; // open questions: credit for attempting
    }

    if (isCorrect) this.correctCount++;
    this.reviewItems.push({ question: q, userAnswer, isCorrect });

    if (this.isLastQuestion) {
      this.finishQuiz();
    } else {
      this.currentIndex++;
      this.resetQuestionState();
    }
  }

  skip(): void {
    const q = this.currentQuestion!;
    this.reviewItems.push({ question: q, userAnswer: '(skipped)', isCorrect: false });
    if (this.isLastQuestion) {
      this.finishQuiz();
    } else {
      this.currentIndex++;
      this.resetQuestionState();
    }
  }

  private finishQuiz(): void {
    this.clearTimer();
    const result: SessionResult = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      category: this.selectedCategory ?? 'Mixed',
      difficulty: this.selectedDifficulty ?? 'Mixed',
      totalQuestions: this.questions.length,
      correctAnswers: this.correctCount,
      score: this.scorePercent,
      timeSpentSeconds: this.totalElapsed
    };
    this.storage.saveResult(result);
    this.phase = 'review';
  }

  restart(): void {
    this.phase = 'setup';
    this.selectedCategory = undefined;
    this.selectedDifficulty = undefined;
  }

  goHome(): void {
    this.router.navigate(['/']);
  }

  private startTimer(): void {
    this.elapsed = 0;
    this.startTime = Date.now();
    this.timer = setInterval(() => {
      this.elapsed = Math.floor((Date.now() - this.startTime) / 1000);
      this.totalElapsed++;
    }, 1000);
  }

  private clearTimer(): void {
    if (this.timer) clearInterval(this.timer);
  }

  private resetQuestionState(): void {
    this.selectedOption = '';
    this.openAnswer = '';
    this.elapsed = 0;
    this.startTime = Date.now();
  }
}
