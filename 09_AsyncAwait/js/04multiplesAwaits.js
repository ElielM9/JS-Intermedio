/* Manejar múltiples awaits */

function descargarClientes() {
  return new Promise((resolve) => {
    console.log(`Descargando clientes...`);

    setTimeout(() => {
      resolve(`Los clientes fueron descargados`);
    }, 3000);
  });
}

function descargarPedidos() {
  return new Promise((resolve) => {
    console.log(`Descargando pedidos...`);

    setTimeout(() => {
      resolve(`Los pedidos fueron descargados`);
    }, 2000);
  });
}

// Ejemplo de múltiples awaits
const app = async () => {
  try {
    const response = await Promise.all([
      descargarClientes(),
      descargarPedidos(),
    ]);

    console.log(response[0]);
    console.log(response[1]);
  } catch (error) {
    console.log(error);
  }
};

app();
