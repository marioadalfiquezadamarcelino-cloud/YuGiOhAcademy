
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { GestionarCartas } from './pages/gestionar-cartas/gestionar-cartas';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },

  // Páginas públicas con carga diferida
  {
    path: 'inicio',
    loadComponent: () =>
      import('./pages/inicio/inicio').then(m => m.Inicio)
  },
  {
    path: 'catalogo',
    loadComponent: () =>
      import('./pages/catalogo/catalogo').then(m => m.Catalogo)
  },
  {
    path: 'carta/:id',
    loadComponent: () =>
      import('./pages/detalle-carta/detalle-carta').then(m => m.DetalleCarta)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.Login)
  },
  {
    path: 'registro',
    loadComponent: () =>
      import('./pages/registro/registro').then(m => m.Registro)
  },
  {
    path: 'guias',
    loadComponent: () =>
      import('./pages/guias/guias').then(m => m.Guias)
  },
  {
    path: 'estrategias',
    loadComponent: () =>
      import('./pages/estrategias/estrategias').then(m => m.Estrategias)
  },
  {
    path: 'ayuda',
    loadComponent: () =>
      import('./pages/ayuda/ayuda').then(m => m.Ayuda)
  },

  // Página privada
  {
    path: 'perfil',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/perfil/perfil').then(m => m.Perfil)
  },
  
  {
  path: 'gestionar-cartas',
  component: GestionarCartas
},

// Página privada: informe de cartas
{
  path: 'informes/cartas',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./componentes/informe-cartas/informe-cartas')
      .then(m => m.InformeCartasComponent)
},

  { path: '**', redirectTo: 'inicio' }




];
