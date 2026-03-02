//  Crear una clase CuentaBancaria con los atributos titular y saldo. Implementar métodos para depositar, retirar y mostrar el saldo actual
class CuentaBancaria{
    titular: string;
    saldo: number;

    constructor(titular: string, saldo: number){
        this.saldo = saldo;
        this.titular = titular;
    }

    depositar(dinero: number){
        this.saldo += dinero
        console.log("Deposito realizado correctamente, su saldo actual es de: ", this.saldo)
    }

    retirar(dinero: number){
        if(dinero > this.saldo){
            console.log("No se puede hacer el retiro")
        }else{
            this.saldo -= dinero
            console.log("Retiro realizado correctamente, su saldo actual es de: ", this.saldo)
        }
    }

    mostrarSaldo(): void{
        console.log("Su saldo actual es de: ", this.saldo)
    }

}

const c = new CuentaBancaria("Mario123", 400)
c.depositar(300);
c.retirar(423);
c.mostrarSaldo();
