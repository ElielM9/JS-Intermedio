/* Herencia en JavaScript */

class Gato {
  constructor(nombre, patas) {
    this.nombre = nombre;
    this.patas = patas;
  }

  informacion() {
    return `El gato ${this.nombre} tiene ${this.patas} patas`;
  }

  static emitirSonido( sonido) {
    return `El Gato ${sonido}`;
  }
}

class Perro extends Gato {
  constructor(nombre, patas, raza) {
    super(nombre, patas);
    this.raza = raza;
  }

  // Reescribir metodos
  informacion() {
    return `El perro ${this.nombre} es de raza ${this.raza} y tiene ${this.patas} patas`;
  }
}

// Instanciar un perro
const perro = new Perro(`Flash`, 4, `Dobermann`);
console.log(perro);
console.log(perro.informacion());
