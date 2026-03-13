// Consultar datos desde una API

const cargarApi = document.querySelector(`#cargarAPI`);
cargarApi.addEventListener(`click`, obtenerDatos);

function obtenerDatos() {
  const URL = `https://picsum.photos/list`;

  fetch(URL)
    .then((respuesta) => respuesta.json())
    .then((datos) => imprimirDatos(datos));
}

function imprimirDatos(datos) {
  datos.forEach((dato) => {
    const { id, author, author_url } = dato;

    console.log(`ID: ${id}`);
    console.log(`Autor: ${author}`);
    console.log(`URL: ${author_url}`);
    console.log(`---`);
  });
}
