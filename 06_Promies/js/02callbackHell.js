// Callback hell: Es una situación donde se anidan varias funciones callback dentro de otras 

// Ejemplo de Callback Hell
const countries = [];

function newCountry(country, callback) {
  countries.push(country);
  console.log(`${country} agregado`);
  callback();
}

function showCountries() {
  console.log(countries);
}

function startCallbackHell() {
  setTimeout(() => {
    newCountry(`Australia`, showCountries);
    setTimeout(() => {
      newCountry(`Canada`, showCountries);
      setTimeout(() => {
        newCountry(`USA`, showCountries);
      }, 2000);
    }, 2000);
  }, 3000);
}

// Ejecutar la función startCallbackHell
startCallbackHell();
