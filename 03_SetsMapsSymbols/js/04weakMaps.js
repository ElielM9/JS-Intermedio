// WeakMaps: Se usan para mentener datos privados

const producto = {
  nombre: "Laptop",
  id: 10,
};

// Inicializar un WeakMap
const weakMap = new WeakMap();

// Agregar un objeto al WeakMap
weakMap.set(producto, "Disponible");

// Ver si existe un valor en el weakmap
console.log(weakMap.has(producto));

// Eliminar valores del weakmap
weakMap.delete(producto);
