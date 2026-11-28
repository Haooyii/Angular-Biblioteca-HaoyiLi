import { Component, computed, inject, input } from '@angular/core';
import { LibrosService } from '../../libros.service';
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
  libro = computed( () => this.servicio.obtenerPorId(Number(this.id())) );

  siguiente(idActual:number){
    this.router.navigate(
      ['/libros', this.servicio.idSiguiente(idActual) ]
    );
  }

  miCuenta(){
    this.router.navigateByUrl('/mi-cuenta');
  }
}
