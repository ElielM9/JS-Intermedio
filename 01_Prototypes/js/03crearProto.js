// Crear prototypes

// Función constructora de animales (Animal)
function Animal(nombre, patas) {
  this.nombre = nombre;
  this.patas = patas;
}

// Agregar un método al prototype
Animal.prototype.mostrarPatas = function () {
  console.log(`${this.nombre} muestra sus ${this.patas} patas`);
};

// Crear una instancia
const perro = new Animal(`Oddie`, 4);

// Llamar al método agregado al prototype
perro.mostrarPatas();

console.log(perro);
