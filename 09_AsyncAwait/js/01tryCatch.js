/* Try Catch en JS */

/* Qué es un try catch?
 * Es una estructura de control que permite manejar errores (Exception) en el código, sirve para que cuando ocurra un error, el programa no muera y se pueda manejar de manera adecuada */
/* try: intenta ejecutar un bloque de código */
/* catch: si ocurre un error, se ejecuta un bloque de código para manejar el error */
/* finally: se ejecuta siempre, sin importar si ocurre un error o no */

// Ejemplo sin try catch
console.log("Inicio del programa");
let resultado1 = 10 / 0;

mostrarResultado(resultado1); // Esto generará un error porque la funcion no está definida

console.log("Fin del programa");

// Ejemplo con try catch
console.log("Inicio del programa");
let resultado2 = 10 / 0;

try {
  mostrarResultado(resultado2);
} catch (error) {
  console.error("Ocurrió un error: " + error.message); // Aquí se va a manejar el error. 
}

console.log("Fin del programa");
