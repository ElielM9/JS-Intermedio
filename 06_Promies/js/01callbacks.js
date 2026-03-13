// Callbacks: Son funciones que se envían como argumentos o otras funciones y son ejecutadas despúes de que la función principal termine.

// Ejemplo:
const countries = [`Alemania`, `Argentina`, `Serbia`];

function newCountry(country, callback) {
  setTimeout(() => {
    countries.push(country);

    // Llama a la función callback después de añadir un país
    callback();
  }, 2000);
}

// Función que muestra los países en un array con un delay de 1 segundo
function showCountries() {
  setTimeout(() => {
    countries.forEach((country) => {
      console.log(country);
    });
  }, 1000);
}

// Ejecutar la función newCountry con un país y una función callback para mostrar los países después de 2 segundos
newCountry(`Brasil`, showCountries);
