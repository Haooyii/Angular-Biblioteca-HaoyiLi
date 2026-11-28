import { Component, computed, inject, input } from '@angular/core';
import { LibrosService } from '../../libros.service';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-libros',
  styleUrl: './libros.css',
  templateUrl: './libros.html',
})
export class Libros {
  private servicio = inject(LibrosService);
  genero = input<string>();
  lista = computed( () => this.servicio.obtenerTodos( this.genero() ) );

}
