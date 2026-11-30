import { Component, computed, inject, input } from '@angular/core';
import { Libro, LibrosService } from '../../libros.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-detalle',
  styleUrl: './detalle.css',
  templateUrl: './detalle.html',
})
export class Detalle {
  private servicio = inject(LibrosService);
  private router = inject(Router);

  id = input();
  libro = input.required<Libro>();

  siguiente(idActual:number){
    this.router.navigate(
      ['/libros', this.servicio.idSiguiente(idActual) ]
    );
  }

  miCuenta(){
    this.router.navigateByUrl('/mi-cuenta');
  }
}
