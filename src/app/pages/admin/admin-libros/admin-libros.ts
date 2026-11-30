import { Component, inject } from '@angular/core';
import { LibrosService } from '../../../libros.service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-admin-libros',
  styleUrl: './admin-libros.css',
  templateUrl: './admin-libros.html',
})
export class AdminLibros {
  protected servicio = inject(LibrosService);
}
