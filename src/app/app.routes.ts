import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { NoEncontrado } from './pages/no-encontrado/no-encontrado';
import { authGuard } from './guards/auth-guard';
import { libroResolver, libroTitulo } from './resolvers/libro.resolver';

export const routes: Routes = [
  { path: '',
    redirectTo: 'inicio',
    pathMatch: 'full'
  },
  {
    path: 'inicio',
    title: 'Inicio · Biblioteca',
    component: Inicio
  },
  {
    path: 'libros',
    title: 'Libros · Biblioteca',
    loadComponent: () => import('./pages/libros/libros').then( m => m.Libros )
  },
  {
    path: 'libros/:id',
    title: libroTitulo,
    resolve: {libro:libroResolver},
    loadComponent: () => import('./pages/detalle/detalle').then( m => m.Detalle )
  },
  {
    path: 'autores',
    title: 'Autores · Biblioteca',
    loadComponent: () => import('./pages/autores/autores').then( m => m.Autores )
  },
  {
    path: 'mi-cuenta',
    title: 'Mi Cuenta · Biblioteca',
    loadChildren: () => import('./pages/mi-cuenta/mi-cuenta/mi-cuenta.routes').then( m => m.MiCuentaRoutes )
  },
  {
    path: 'admin',
    title: 'Panel Admin · Biblioteca',
    canActivate: [authGuard],
    loadChildren: () => import('./pages/admin/admin-routes').then( m => m.AdminRoutes )
  },
  {path: 'login',
    title: 'Iniciar Sesión · Biblioteca',
    loadComponent: () => import('./pages/login/login').then( m => m.Login )

  },
  { path: '**',
    title: 'No Encontrado · Biblioteca',
    component: NoEncontrado
  }
];
