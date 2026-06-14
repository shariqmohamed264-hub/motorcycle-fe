import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [

  {
    path: '',
    loadComponent: () =>
      import('./features/auth/auth')
        .then(m => m.Auth)
  },

  {
    path: '',
    loadComponent: () =>
      import('./layouts/main-layout/main-layout')
        .then(m => m.MainLayout),

    canActivate: [authGuard, roleGuard],

    data: {
      roles: ['Admin', 'User']
    },

    children: [

      {
        path: 'home',
        loadComponent: () =>
          import('./features/home/home')
            .then(m => m.Home)
      },

      {
        path: 'motorcycles',
        loadComponent: () =>
          import('./features/motorcycles/motorcycle-list/motorcycle-list')
            .then(m => m.MotorcycleList)
      },

      {
        path: 'motorcycles/details',
        loadComponent: () =>
          import('./features/motorcycles/motorcycle-details/motorcycle-details')
            .then(m => m.MotorcycleDetails)
      }

    ]
  }

];