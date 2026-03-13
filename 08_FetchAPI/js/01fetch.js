// Fetch API:

const cargarTextoBtn = document.querySelector(`#cargarTxt`);
cargarTextoBtn.addEventListener("click", obtenerDatos);

function obtenerDatos() {
  const URL = `data/datos.txt`;

  fetch(URL)
    .then((respuesta) => {
      console.log(respuesta);
      console.log(respuesta.status);
      console.log(respuesta.statusText);
      console.log(respuesta.url);
      console.log(respuesta.type);

      return respuesta.text();
    })
    .then((datos) => {
      console.log(datos);
    })
    .catch((error) => {
      console.error("Error:", error);
    });
}
