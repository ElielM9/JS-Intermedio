// Herencia en prototypes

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
const oddie = new Animal(`Oddie`, 4);

// Llamar al método agregado al prototype
console.log(oddie);
oddie.mostrarPatas();

// Función constructora de gatos (Gato)
function Gato(nombre, patas, raza) {
  Animal.call(this, nombre, patas);
  this.raza = raza;
}

// Heredar de Animal
Gato.prototype = Object.create(Animal.prototype);

// Cambiar el constructor
Gato.prototype.constructor = Animal;

// Instanciar
const kimi = new Gato(`Kimi`, 4, `Persa`);
console.log(kimi);

// Llamar al método agregado al prototype de Animal
kimi.mostrarPatas();
