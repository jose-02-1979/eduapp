import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./pages/login/login.page').then((m) => m.LoginPage) },
  { path: 'register', loadComponent: () => import('./pages/register/register.page').then((m) => m.RegisterPage) },
  {
    path: 'home',
    loadComponent: () => import('./pages/tabs/tabs/tabs.page').then((m) => m.TabsPage),
    children: [
      { path: 'inicio', loadComponent: () => import('./pages/tabs/home/home.page').then((m) => m.HomePage) },
      { path: 'lecciones', loadComponent: () => import('./pages/tabs/lessons/lessons.page').then((m) => m.LessonsPage) },
      { path: 'personalizar', loadComponent: () => import('./pages/tabs/settings/settings.page').then((m) => m.SettingsPage) },
      { path: 'historial', loadComponent: () => import('./pages/tabs/history/history.page').then((m) => m.HistoryPage) },
      { path: '', redirectTo: 'inicio', pathMatch: 'full' },
    ],
  },
  { path: '', redirectTo: 'register', pathMatch: 'full' },
];