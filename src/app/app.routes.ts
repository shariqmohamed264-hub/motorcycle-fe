import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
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
