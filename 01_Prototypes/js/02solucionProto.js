// Problemas que solucionan los prototypes

function Animal(nombre, patas) {
  this.nombre = nombre;
  this.patas = patas;
}

const perro = new Animal(`Oddie`, 4);

function formatAnimal(Animal) {
  const { nombre, patas } = Animal;

  return `${nombre} tiene ${patas} patas`;
}

console.log(formatAnimal(perro)); // Oddie tiene 4 patas
