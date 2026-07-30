import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  {
    path: 'auth',
    children: [
      { path: 'sign-in', loadComponent: () => import('./auth/sign-in.component').then((m) => m.SignInComponent) },
      { path: 'otp', loadComponent: () => import('./auth/otp.component').then((m) => m.OtpComponent) },
      { path: '', pathMatch: 'full', redirectTo: 'sign-in' },
    ],
  },
  {
    path: '',
    loadComponent: () => import('./layout/shell.component').then((m) => m.ShellComponent),
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent) },
      { path: 'plans', loadComponent: () => import('./features/plans/plans-list.component').then((m) => m.PlansListComponent) },
      { path: 'plans/new', loadComponent: () => import('./features/plans/plan-edit.component').then((m) => m.PlanEditComponent) },
      { path: 'plans/:id', loadComponent: () => import('./features/plans/plan-edit.component').then((m) => m.PlanEditComponent) },
      { path: 'products', loadComponent: () => import('./features/products/products-list.component').then((m) => m.ProductsListComponent) },
      { path: 'delivery-slots', loadComponent: () => import('./features/delivery-slots/delivery-slots.component').then((m) => m.DeliverySlotsComponent) },
      { path: 'orders', loadComponent: () => import('./features/orders/orders-list.component').then((m) => m.OrdersListComponent) },
      { path: 'orders/:id', loadComponent: () => import('./features/orders/order-detail.component').then((m) => m.OrderDetailComponent) },
      { path: 'reports', loadComponent: () => import('./features/reports/reports.component').then((m) => m.ReportsComponent) },
      { path: 'users', loadComponent: () => import('./features/users/users-list.component').then((m) => m.UsersListComponent) },
      { path: 'code-lists', loadComponent: () => import('./features/code-lists/code-lists.component').then((m) => m.CodeListsComponent) },
      { path: 'settings', loadComponent: () => import('./features/settings/settings.component').then((m) => m.SettingsComponent) },
    ],
  },
  { path: '**', redirectTo: '' },
];
