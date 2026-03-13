// Notification API

// Ejemplo: Preguntar al usuario si permite recibir notificaciones
const notificar = document.querySelector(`#notificar`);

notificar.addEventListener("click", () => {
  Notification.requestPermission().then((result) => {
    console.log(`El resultado es ${result}`);
  });
});

// Ejemplo: Mostrar notificacion
const verNotificacion = document.querySelector(`#verNotificacion`);

verNotificacion.addEventListener("click", () => {
  if (Notification.permission === `granted`) {
    const notificacion = new Notification(`Titulo de la notificacion`, {
      body: `Este es el cuerpo de la notificación`,
      icon: "img/logo.png", // Ruta al icono
    });
  }
});
