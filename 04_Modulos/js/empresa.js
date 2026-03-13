import { Cliente } from "./cliente.js";

export class Empresa extends Cliente {
  constructor(nombre, ahorro, categoria) {
    super(nombre, ahorro);
    this.categoria = categoria;
  }

  mostrarInfo() {
    return `Hola ${this.nombre}, estás ahorrando $${this.ahorro} y perteneces a la categoría ${this.categoria}`;
  }
}
