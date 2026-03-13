// Sets: Nos permiten crear listas de valores sin duplicados. Los sets son más rápidos que los arreglos u objetos al manejar grandes cantidades de datos.

const cart = new Set();

// Agregar elementos a los sets
cart.add(`Playera`);
cart.add(`Pantalón`);
cart.add(`Zapato`);
cart.add(`Playera`); // No se agrega un elemento que ya existe en el set

// Obtener el tamaño del set
console.log(cart.size);

// Verificar si un elemento existe en el set
console.log(cart.has(`Playera`)); // true
console.log(cart.has(`Zapato`)); // false

// Eliminar un elemento del set
console.log(cart.delete(`Playera`)); // true

// Iterar sobre los elementos del set
cart.forEach((product) => {
  console.log(product); // Playera, Pantalón, Zapato (los elementos se imprimen en orden aleatorio)
});

// Eliminar todos los elementos del set
cart.clear();

// Imprimir el set en consola
console.log(cart);


// Del siguiente arreglo eliminar los duplicados 
const array = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4];

// Conversión del arreglo a un set
const uniqueSet = new Set(array);
console.log(uniqueSet);