import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule, MatIconModule],
  template: `
    <mat-toolbar color="primary" class="app-toolbar">
      <a routerLink="/" class="brand">
        <mat-icon>code</mat-icon>
        <span>.NET Interview Prep</span>
      </a>
      <span class="spacer"></span>
      <a mat-button routerLink="/questionnaire" routerLinkActive="active-link">
        <mat-icon>quiz</mat-icon> Practice
      </a>
      <a mat-button routerLink="/dashboard" routerLinkActive="active-link">
        <mat-icon>bar_chart</mat-icon> Dashboard
      </a>
    </mat-toolbar>

    <main class="app-content">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .app-toolbar {
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: white;
      text-decoration: none;
      font-weight: 600;
      font-size: 1.1rem;
    }
    .spacer { flex: 1; }
    .app-content {
      min-height: calc(100vh - 64px);
      background: #f5f5f5;
      padding: 1rem 0;
    }
    .active-link {
      background: rgba(255,255,255,0.15);
      border-radius: 4px;
    }
    a[mat-button] {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      color: white;
    }
  `]
})
export class App {}
