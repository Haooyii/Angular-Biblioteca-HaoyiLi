import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { LibrosService } from '../../../libros.service';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-editar-libro',
  styleUrl: './editar-libro.css',
  templateUrl: './editar-libro.html',
})
export class EditarLibro {
  private servicio = inject(LibrosService);

  id = input.required<string>();

  original = computed(() => this.servicio.obtenerPorId(Number(this.id())));

  titulo = linkedSignal(() => this.original()?.titulo ?? '');

  haySinGuardar(): boolean{
    return this.original()?.titulo !== this.titulo();
  }

  guardar() {
    this.servicio.actualizarTitulo( Number(this.id()), this.titulo());
  }

}
