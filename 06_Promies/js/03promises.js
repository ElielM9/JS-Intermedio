// Promesas: Son una manera de manejar operaciones asincronas. Son objetos que representan un valor que puede estar disponible ahora, el el futuro o nunca.

// Ejemplo
const addDiscount = new Promise((resolve, reject) => {
  const discount = true;

  if (discount) {
    resolve("Descuento aplicado");
  } else {
    reject("No se pudo aplicar el descuento");
  }
});

// Hay tres posibles valores en las promesas:
/*
 * Fullfilled = El promise se cumplió con exito
 * Reject = El promise no se cumplió
 * Pending = Aún no se ha completado ni ha fallado.
 */

// Utilizando then y catch para manejar las promesas
addDiscount
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
