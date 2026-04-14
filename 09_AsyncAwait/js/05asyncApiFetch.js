/* Async await con una API */

const API_URL = "https://jsonplaceholder.typicode.com/users";

document.addEventListener(
  "DOMContentLoaded",

  obtenerDatosAsync,
);

// Usando fetch
function obtenerDatos() {
  fetch(API_URL)
    .then((respuesta) => respuesta.json())
    .then((resultado) => console.log(resultado))
    .catch((error) => console.log(error));
}

// Usando Async/Await y Try/Catch
async function obtenerDatosAsync() {
  try {
    const respuesta = await fetch(API_URL);
    const resultado = await respuesta.json();
    console.log(resultado);
  } catch (error) {
    console.log(error);
  }
}
