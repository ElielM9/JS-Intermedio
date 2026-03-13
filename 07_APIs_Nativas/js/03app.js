// Detectar si hay conexión a internet

window.addEventListener(`online`, actualizarEstado);

window.addEventListener(`offline`, actualizarEstado);

function actualizarEstado() {
  // Obtener el estado de la conexión a internet
  const estadoConexion = navigator.onLine
    ? `Conectado a internet`
    : `Desconectado de internet`;

  // Mostrar el estado de la conexión a internet en la consola
  console.log(estadoConexion);
}
