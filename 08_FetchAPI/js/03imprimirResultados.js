// Consultar e imprimir datos de Fetch

const cargarJsonArray = document.querySelector(`#cargarJSONArray`);
cargarJsonArray.addEventListener(`click`, obtenerDatos);

function obtenerDatos() {
  const URL = `data/empleados.json`;

  fetch(URL)
    .then((respuesta) => respuesta.json())
    .then((datos) => imprimirDatos(datos));
}

function imprimirDatos(datos) {
  datos.forEach((empleado) => {
    const { id, nombre, empresa, trabajo } = empleado;

    console.log(
      `El empleado: ${nombre}, de la empresa ${empresa}, trabaja de ${trabajo} y su ID es ${id}`
    );
  });
}
