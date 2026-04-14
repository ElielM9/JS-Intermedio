/* Async/Await en JS */

/* Qué es Async/Await?
 * Async/Await es una sintaxis que permite escribir código asíncrono de una manera legible y fácil de entender. Es una forma de manejar promesas de manera sencilla, evitando el uso excesivo de callbacks y mejorando la legibilidad del código.*/

//  Ejemplo
function obtenerDatos() {
  return new Promise((resolve, reject) => {
    const error = true; // Simulamos un error

    // Simulamos una operación asíncrona
    setTimeout(() => {
      if (!error) {
        resolve("Datos obtenidos correctamente");
      } else {
        reject("Error al obtener los datos");
      }
    }, 2000);
  });
}

// Usando Async/Await
async function mostrarDatos() {
  try {
    const response = await obtenerDatos(); // Esperamos a que se resuelva la promesa

    console.log(response); // Imprimimos la respuesta si todo salió bien
  } catch (error) {
    console.log(error); // Imprimimos el error si algo salió mal
  }
}

mostrarDatos();
