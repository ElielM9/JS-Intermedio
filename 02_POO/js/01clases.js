/* Clases */

class Persona {
  // Constructor de la clase Persona
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }
}

const Persona2 = class {
  // Constructor de la clase Persona2
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }
};

// Instancias
const alina = new Persona(`Alina`, 27);
const persona2 = new Persona2(`Persona 2`, 30);

// Output
console.log(alina);
