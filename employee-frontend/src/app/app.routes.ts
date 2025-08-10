import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./features/auth/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./features/auth/register.component').then(m => m.RegisterComponent) },

  { path: 'admin', loadComponent: () => import('./features/admin/admin-dashboard.component').then(m => m.AdminDashboardComponent) },
  { path: 'manager', loadComponent: () => import('./features/manager/manager-dashboard.component').then(m => m.ManagerDashboardComponent) },
  { path: 'employee/:id', loadComponent: () => import('./features/employee/employee-dashboard.component').then(m => m.EmployeeDashboardComponent) },

  { path: '**', redirectTo: 'login' }
];
