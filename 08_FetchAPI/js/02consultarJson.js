// Consultar un JSON
const cargarJsonBtn = document.querySelector(`#cargarJSON`);
cargarJsonBtn.addEventListener(`click`, obtenerDatos);

function obtenerDatos() {
  const URL = `data/empleado.json`;

  fetch(URL)
    .then((respuesta) => respuesta.json())
    .then((resultado) => mostrarDatos(resultado));
}

function mostrarDatos(datos) {
  const { empresa, id, nombre, trabajo } = datos;

  console.log(`ID: ${id}`);
  console.log(`Nombre: ${nombre}`);
  console.log(`Trabajo: ${trabajo}`);
  console.log(`Empresa: ${empresa.nombre}`);
}
