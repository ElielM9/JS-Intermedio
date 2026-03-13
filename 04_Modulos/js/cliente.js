export const nombreCliente = `Celeste`;
export const ahorro = 200;

// Exportar funciones
export function showInfo(nombreCliente, ahorro) {
  return `Hola ${nombreCliente}, estás ahorrando $${ahorro}`;
}

export function tieneSaldo(ahorro) {
  if (ahorro > 0) {
    console.log(`Tu saldo es de ${ahorro}`);
  } else {
    console.log(`No tienes saldo disponible`);
  }
}

// Exportar clases
export class Cliente {
  constructor(nombre, ahorro) {
    this.nombre = nombre;
    this.ahorro = ahorro;
  }

  mostrarInfo() {
    return `Hola ${this.nombre}, estás ahorrando $${this.ahorro}`;
  }
}

// Export default: Solo puede haber un export default y se importa por fuera de las llaves. 
export default function nuevaFuncion() {
  console.log(`Este es un export default`);
}
