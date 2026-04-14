/* Async/Await como función de expresión */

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

// Usando Async/Await como función de expresión
const mostrarDatos = async () => {
  try {
    const response = await obtenerDatos(); // Esperamos a que se resuelva la promesa

    console.log(response); // Imprimimos la respuesta si todo salió bien
  } catch (error) {
    console.log(error); // Imprimimos el error si algo salió mal
  }
}

mostrarDatos(); // Llamamos a la función de expresión async
