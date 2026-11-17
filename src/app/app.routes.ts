import { Routes } from '@angular/router';
import { Autores } from './pages/autores/autores';
import { Inicio } from './pages/inicio/inicio';
import { Libros } from './pages/libros/libros';
import { NoEncontrado } from './pages/no-encontrado/no-encontrado';
import { Detalle } from './pages/detalle/detalle';
import { MiCuenta } from './pages/mi-cuenta/mi-cuenta/mi-cuenta';
import { Perfil } from './pages/mi-cuenta/perfil/perfil';
import { Prestamos } from './pages/mi-cuenta/prestamos/prestamos';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: Inicio },
  { path: 'libros', component: Libros },
  { path: 'libros/:id', component: Detalle },
  { path: 'autores', component: Autores },
  {
    path: 'mi-cuenta',
    component: MiCuenta,
    children: [
      { path: '', redirectTo: 'perfil', pathMatch: 'full' },
      { path: 'perfil', component: Perfil },
      { path: 'prestamos', component: Prestamos },
    ],
  },
  { path: '**', component: NoEncontrado }
];
