// Prototypes en JS

/* ¿Qué son los prototypes?
 * Los prototipos son una forma en que los objetos pueden heredar atributos y métodos de otros objetos
 * Toda función en JS tiene la propiedad “Prototype”,la cuál es un objeto para implementar herencia.
 * Estos se crean automáticamente cuando se crea una función constructora.
 * Proporcionan una forma de compartir código y una manera eficiente de heredar atributos y métodos de un objeto padre.
 */

// Función constructora
function Animal(nombre, patas) {
  this.nombre = nombre;
  this.patas = patas;
}


// Creamos una instancia del objeto.
const perro = new Animal(`Oddie`, 4);

console.log(perro);
