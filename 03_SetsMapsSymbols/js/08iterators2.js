// Nuevos iteradores
const ciudades = [`Londres`, `Berlin`, `Sarajevo`];
const ordenesCompra = new Set([12, 23, 33]);

const datos = new Map();
datos.set(`nombre`, `Alina`);
datos.set(`Profesion`, `Abogada`);

// Iterador entries: Retorna llave y valor
for (let entry of ciudades.entries()) {
  console.log(entry);
}

for (let entry of ordenesCompra.entries()) {
  console.log(entry);
}

for (let entry of datos.entries()) {
  console.log(entry);
}

// Iterador values: Retorna solo los valores
for (let value of ciudades.values()) {
  console.log(value);
}

for (let value of ordenesCompra.values()) {
  console.log(value);
}

for (let value of datos.values()) {
  console.log(value);
}

// Iterador keys: Retorna solo las llaves
for (let key of ciudades.keys()) {
  console.log(key);
}

for (let key of ordenesCompra.keys()) {
  console.log(key);
}

for (let key of datos.keys()) {
  console.log(key);
}

// Default
for (let ciudad of ciudades) {
  console.log(ciudad);
}

for (let orden of ordenesCompra) {
  console.log(orden);
}

for (let dato of datos) {
  console.log(dato);
}
