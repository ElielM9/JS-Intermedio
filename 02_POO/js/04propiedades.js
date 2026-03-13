/* Propiedades en JavaScript */

class Gato {
  // Propiedad privada: No se puede acceder a ella desde fuera de la clase.
  #nombre;

  setNombre(nombre) {
    this.#nombre = nombre;
  }

  getNombre() {
    return this.#nombre;
  }
}

const gato = new Gato();

// Modificar la propiedad privada
gato.setNombre("Kiki");

// Acceder a la propiedad privada
console.log(gato.getNombre());
