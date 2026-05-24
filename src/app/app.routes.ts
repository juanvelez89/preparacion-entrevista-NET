import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/components/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'questionnaire',
    loadComponent: () =>
      import('./features/questionnaire/components/questionnaire.component').then(m => m.QuestionnaireComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/components/dashboard.component').then(m => m.DashboardComponent)
  },
  { path: '**', redirectTo: '' }
];
