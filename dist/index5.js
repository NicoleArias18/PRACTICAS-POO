"use strict";
// Crear una clase Libro con los atributos titulo, autor y numeroPaginas. Instanciar al menos dos objetos y mostrar la información de cada uno utilizando un método.
Object.defineProperty(exports, "__esModule", { value: true });
class Libro {
    constructor(titulo, autor, numeroPaginas) {
        this.titulo = titulo;
        this.autor = autor;
        this.numeroPaginas = numeroPaginas;
    }
    mostrarInfo() {
        console.log("Titulo: ", this.titulo);
        console.log("Autor: ", this.autor);
        console.log("Numero de Paginas", this.numeroPaginas);
    }
}
const libro1 = new Libro("Cien años de soledad", "Gabriel Garcia Marquez", 496);
libro1.mostrarInfo();
const libro2 = new Libro("1984", "George Orwell", 328);
libro2.mostrarInfo();
//# sourceMappingURL=index5.js.map