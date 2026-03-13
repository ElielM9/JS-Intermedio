// Generators: Son funciones que retornan un iterador.

function* createGenerator() {
  yield 1;
  yield 2;
  yield 3;
}

const iterador = createGenerator();

console.log(iterador);
console.log(iterador.next());
console.log(iterador.next().value);
console.log(iterador.next().value);
console.log(iterador.next());
console.log(iterador);

// Generador para carrito de compras
function* createCart(cart) {
  for (let i = 0; i < cart.length; i++) {
    yield cart[i];
  }
}

const cart = [
  { id: 1, name: "Playera", price: 150 },
  { id: 2, name: "Zapato", price: 100 },
  { id: 3, name: "Pantalón", price: 120 },
];

const cartIterador = createCart(cart);

console.log(cartIterador.next());
console.log(cartIterador.next());
console.log(cartIterador.next());
console.log(cartIterador.next());
