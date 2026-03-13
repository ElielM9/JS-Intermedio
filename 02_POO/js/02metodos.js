/* Métodos en JavaScript */

class Animal {
  constructor(nombre, patas) {
    this.nombre = nombre;
    this.patas = patas;
  }

  // Métodos
  sonido(sonido) {
    return `El ${this.nombre} ${sonido}`;
  }

  // Métodos estáticos: Los métodos estáticos pertenecen a la clase y se mandan llamr desde ella.
  static saludo(sonido) {
    return `${sonido}`;
  }
}

// Instanciar un animal
const perro = new Animal("Perro", 4);
const gato = new Animal(`Gato`, 4);

// Llamar al método
console.log(perro.sonido("ladra")); // EL Perro ladrar
console.log(gato.sonido("maulla")); // El Gato maulla

// Llamar al método estático
console.log(Animal.saludo(`ladra`));
