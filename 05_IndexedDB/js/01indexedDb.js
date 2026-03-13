/* IndexedD
 * Es una API que nos permite almacenar datos estructurados.
 * Permite almacenar todos los tipos de datos que soporta JS.
 * No tiene limites, pero si intentas almacenar algo de 50mb o más pedirá permisos.
 * Lo soportan todos los navegadores.
 * Son datos visibles en el navegador, no se recomienda almacenar información sensible
 */

// Crear base de datos
let DB;
document.addEventListener(`DOMContentLoaded`, () => {
  crmDB();

  setTimeout(() => {
    createClient();
  }, 3000);
});

function crmDB() {
  // Crear base de datos
  let crmDB = window.indexedDB.open(`crm`, 1.0);

  // Si hay uln error
  crmDB.onerror = function () {
    console.error(`Error al abrir la base de datos:`, this.error);
  };

  // Si la base de datos se crea correctamente
  crmDB.onsuccess = function () {
    console.log(`Base de datos creada`);

    DB = crmDB.result;
  };

  // Configuracion de la base de datos
  crmDB.onupgradeneeded = function (e) {
    // console.log(`Este método solo se ejecuta una vez`);

    // Crear tablas
    const db = e.target.result;

    const objectStore = db.createObjectStore(`crm`, {
      keyPath: `crm`,
      autoIncrement: true,
    });

    // Crear las columnas de la tabla
    objectStore.createIndex(`name`, `name`, { unique: false });
    objectStore.createIndex(`email`, `email`, { unique: true });
    objectStore.createIndex(`phone`, `phone`, { unique: false });

    console.log(`Columnas creadasz`);
  };
}


// Insertar datos en la base de datos
function createClient() {
  // Crear transacción para agregar un nuevo cliente a la base de datos
  let transaction = DB.transaction(`crm`, `readwrite`);

  // Si la transacción se completa correctamente
  transaction.oncomplete = function () {
    console.log(`Transacción completada`);
  };

  // Si hay un error en la transacción
  transaction.onerror = function () {
    console.error(`Error en la transacción:`, this.error);
  };

  // Obtener referencia a la tabla de clientes para realizar las operaciones
  const objectStore = transaction.objectStore(`crm`);

  // Crear un nuevo cliente y agregarlo a la base de datos
  const newClient = {
    name: `John Doe`,
    email: `johndoe@example.com`,
    phone: `1234567890`,
  };

  // Agregar el cliente a la base de datos con add() y obtener la petición
  const peticion = objectStore.add(newClient);

  console.log(peticion);
}
