import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./home/home.page').then(m => m.HomePage),
  },
  {
    path: 'ingreso-avisos',
    loadComponent: () =>
      import('./paginas/ingreso-avisos/ingreso-avisos.page')
        .then(m => m.IngresoAvisosPage),
  }
];
