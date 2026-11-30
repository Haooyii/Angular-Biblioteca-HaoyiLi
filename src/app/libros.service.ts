import { Service, Signal, signal } from "@angular/core";

export interface Libro {
  id: number,
  titulo: string,
  autor: string,
  genero: string
}

@Service()
export class LibrosService{

  private readonly _libros = signal([
    { id: 1, titulo: 'El Quijote', autor: 'Miguel de Cervantes', genero: 'Novela' },
    { id: 2, titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', genero: 'Realismo Mágico' },
    { id: 3, titulo: '1984', autor: 'George Orwell', genero: 'Distopía' },
    { id: 4, titulo: 'Matar a un ruiseñor', autor: 'Harper Lee', genero: 'Novela' },
    { id: 5, titulo: 'El gran Gatsby', autor: 'F. Scott Fitzgerald', genero: 'Novela' }
  ]);

  readonly libros = this._libros.asReadonly();

  obtenerTodos(genero?:string):Libro[]{
    const lista = this._libros();
    return genero
    ? lista.filter((l) => l.genero === genero)
    : lista;
  }

  obtenerPorId(id:number):Libro | undefined{
    return this._libros().find((l) => l.id === id);
  }

  idSiguiente(idActual:number){
    const lista = this._libros();
    const indice = lista.findIndex((l) => l.id === idActual);
    return lista[(indice + 1) % lista.length].id;
  }

  actualizarTitulo(id:number, titulo:string){
    this._libros.update((lista) => lista.map((l) => l.id === id ? {...l,titulo} : l));
  }
}

