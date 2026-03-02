// Crear una clase Estudiante que contenga los siguientes atributos:

// nombre (string)
// carnet (string)
// notaFinal (number)
// La clase debe incluir:

// Un constructor para inicializar los atributos.
// Un método mostrarInformacion() que imprima los datos del estudiante.
// Posteriormente, instanciar al menos dos objetos y ejecutar el método en cada uno para observar cómo funcionan de manera independiente.

// class Estudiante {
//     private nombre: string;
//     private readonly carnet: string;
//     public notaFinal: number;

//     constructor(nombre:string, carnet:string,notaFinal:number){
//         this.nombre = nombre;
//         this.carnet = carnet;
//         this.notaFinal = notaFinal;
//     }

//     mostrarInformacion(): void{
//         console.log(`Nombre: ${this.nombre} Carnet: ${this.carnet} Nota Final: ${this.notaFinal}`)
        
//     }

//     actualizarNota(nota: number): void{
//         if(nota < 0){
//             console.log("no se puede poner notas en negativos")
//         }else{
//             this.notaFinal = nota
//             console.log("Nota actualizada: ", nota)
//         }

       
//     }

//     // actulizarCarnet(carnet: string): void{
//     //     this.carnet = carnet
//     //     console.log(carnet)
//     // }

// }

// const estudiante1 = new Estudiante("Jose", "u20203054", 6);
// estudiante1.mostrarInformacion();
// estudiante1.actualizarNota(8)

// const estudiante2 = new Estudiante("Maria", "u20195678", 8);
// estudiante2.mostrarInformacion();
// estudiante2.actualizarNota(10)






//Ejercicio práctico en clase
// Enunciado:

// Crear una clase Producto que incluya:

// nombre (string)
// precio (number)
// cantidad (number)
// La clase debe tener:

// Un constructor que inicialice los atributos.
// Un método calcularTotal() que retorne el total (precio × cantidad).
// Un método mostrarDetalle() que imprima la información del producto.
// Instanciar al menos un objeto y ejecutar sus métodos.
class Producto{
    nombre: string;
    precio: number;
    cantidad: number;

    constructor(nombre:string, precio: number, cantidad: number){
        this.nombre = nombre,
        this.precio = precio,
        this.cantidad = cantidad
    }
    
    calcularTotal(): void{
        let totalPagar = Number(this.precio) * Number(this.cantidad)
        if(this.precio < 0){
            console.log("no se puede calcular el total porque hay precios negativos")
        }else {
            console.log("Total a pagar", totalPagar)
        }
       
        
    }

    actulizarPrecio(Nprecio: number): void{
            this.precio = Nprecio
            console.log("Precio actualizado: ",Nprecio)
            this.actualizarTotal()
    }

    actualizarTotal(): void{
        let total = Number(this.precio) * Number(this.cantidad)
        console.log("Total", total)
    }



    mostrarDetalle(){
        console.log("Nombre del producto: ", this.nombre)
        console.log("Precio: ", this.precio)
        console.log("Cantidad: ", this.cantidad)
    
    }

    evaluarPrecio(): void{
        
        if(this.precio < 0){
            console.log("los precios no pueden ser negativos")
        }else{
            
            console.log("el precio esta escrito correctamente")
        }

       
    }
}

const producto1 = new Producto("telefono", -400, 2)
producto1.mostrarDetalle();
producto1.calcularTotal();
producto1.evaluarPrecio();
producto1.actulizarPrecio(400);

const producto2 = new Producto("computadora", 600, 2)
producto2.mostrarDetalle();
producto2.calcularTotal();
producto2.evaluarPrecio();