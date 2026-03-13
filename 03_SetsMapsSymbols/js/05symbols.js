// Symbols: Permiten crear propiedades únicas.

const sym = Symbol();
const sym2 = Symbol();

// Validar si son iguales (No lo son)
if (sym === sym2) {
  console.log("Los símbolos son iguales");
} else {
  console.log("Los símbolos no son iguales");
}

// Definir una propiedad con un símbolo
const nombre = Symbol();
const apellido = Symbol();

const persona = {};

// Agregar nombre y apellido como llaves del objeto
persona[nombre] = "Juan";
persona[apellido] = "Perez";

console.log(persona);

// Obtener el nombre y apellido del objeto
console.log(persona[nombre]);
console.log(persona[apellido]);

// Las propiedades que utilizan symbol no son iterables
for (const key in persona) {
  console.log(key);
}

// Definir descripcion del symbol
const nombreCliente = Symbol(`Nombre del cliente`);
const cliente = {};

// Agregar descripcion al symbol
cliente[nombreCliente] = `Janeth`;

// Obtener descripcion del symbol
console.log(nombreCliente);

// Obtener el valor del cliente
console.log(cliente[nombreCliente]);
