import { Routes } from '@angular/router';
import { DashboardComponent } from './layouts/dashboard/dashboard.component';

export const routes: Routes = [
  // Halaman publik (Tanpa Sidebar/Navbar Dashboard)
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home', // Sekarang /home akan menggunakan layout dashboard
    loadComponent: () => import('./home/home.page').then(m => m.HomePage)
  },
  { 
    path: 'login', 
    loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage) 
  },
  { 
    path: 'register', 
    loadComponent: () => import('./pages/register/register.page').then(m => m.RegisterPage) 
  },
  {
    path: 'forgot-password',
    loadComponent: () =>
      import('./pages/forgot-password/forgot-password.page')
        .then(m => m.ForgotPasswordPage)
  },

  // Halaman Terproteksi (Menggunakan Layout Dashboard)
  {
    path: '',
    component: DashboardComponent, // Layout dengan Sidebar & Header
    // canActivate: [AuthGuard],   // Semua anak otomatis terproteksi
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard.page').then(m => m.DashboardPage)
      },
      {
        path: 'quiz',
        loadComponent: () => import('./pages/quiz/quiz.page').then(m => m.QuizPage)
      },
      {
        path: 'progress',
        loadComponent: () => import('./pages/progress/progress.page').then(m => m.ProgressPage)
      }
    ]
  },
  {
    path: 'profile',
    loadComponent: () => import('./pages/profile/profile.page').then( m => m.ProfilePage)
  },
  {
    path: 'forgot-password',
    loadComponent: () => import('./pages/forgot-password/forgot-password.page').then( m => m.ForgotPasswordPage)
  },
  {
    path: 'listening',
    loadComponent: () => import('./pages/listening/listening.page').then( m => m.ListeningPage)
  }
];