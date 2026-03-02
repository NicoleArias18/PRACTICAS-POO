// Crear una clase Empleado con los atributos nombre, salarioBase y horasTrabajadas. Implementar un método que calcule el salario total considerando que cada hora trabajada se paga a una tarifa fija.
class Empleado{
    nombre:string;
    salarioBase:number;
    horasTrabajadas:number;

    constructor(nombre:string, salarioBase:number, horasTrabajadas:number){
        this.nombre = nombre;
        this.horasTrabajadas = horasTrabajadas;
        this.salarioBase = salarioBase
    }

    calculo(): void{
    let tarifa = 5 //tarifa fija 

    let salarioTotal = this.salarioBase + (this.horasTrabajadas * tarifa)
    console.log("su salario total es de: $", salarioTotal) 

    }
}

const E = new Empleado("jose", 200, 3)
E.calculo()



