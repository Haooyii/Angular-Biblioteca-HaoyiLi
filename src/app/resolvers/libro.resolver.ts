import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { Libro, LibrosService } from '../libros.service';
import { inject } from '@angular/core';

export const libroResolver: ResolveFn<Libro | RedirectCommand> = (route) => {

  const servicio = inject(LibrosService);
  const router = inject(Router);

  const libro = servicio.obtenerPorId( Number(route.paramMap.get('id')));

  return libro ?? new RedirectCommand(router.parseUrl('/libros'));

};

export const libroTitulo: ResolveFn<string> = (route) => {
  const libro = inject(LibrosService).obtenerPorId(Number(route.paramMap.get('id')));
  return libro
  ? `${libro.titulo} · Biblioteca`
  : `Libro · Biblioteca`
}
