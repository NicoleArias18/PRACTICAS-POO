"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//  Crear una clase Vehiculo con los atributos marca, modelo y año. Implementar un método que muestre la información completa del vehículo.
class Vehiculo {
    constructor(marca, modelo, año) {
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    }
    MostrarInfo() {
        console.log("Modelo: ", this.modelo);
        console.log("Marca: ", this.marca);
        console.log("Año: ", this.año);
    }
}
const carro1 = new Vehiculo("Suzuki", "Suzuki Swift", 2022);
carro1.MostrarInfo();
//# sourceMappingURL=index4.js.map