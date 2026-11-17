import { Service } from "@angular/core";

interface Libro {
  id: number,
  titulo: string,
  autor: string,
  genero: string
}

@Service()
export class LibrosService{

  private readonly libros: Libro[] = [
    { id: 1, titulo: 'El Quijote', autor: 'Miguel de Cervantes', genero: 'novela' },
    { id: 2, titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', genero: 'realismo' },
    { id: 3, titulo: '1984', autor: 'George Orwell', genero: 'distopia' },
    { id: 4, titulo: 'Matar a un ruiseñor', autor: 'Harper Lee', genero: 'novela' },
    { id: 5, titulo: 'El gran Gatsby', autor: 'F. Scott Fitzgerald', genero: 'novela' }
  ];

  obtenerTodos(genero?:string):Libro[]{
    return genero
    ? this.libros.filter((l) => l.genero === genero)
    : this.libros;
  }

  obtenerPorId(id:number):Libro | undefined{
    return this.libros.find((l) => l.id === id);
  }

  idSiguiente(idActual:number){
    const indice = this.libros.findIndex((l) => l.id === idActual);
    return this.libros[(indice + 1) % this.libros.length].id;
  }
}

