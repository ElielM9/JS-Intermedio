// De callback hell a promesas

const countries = [];

// Función que agrega un país al array de países y luego muestra el array
const newCountry = (country) =>
  new Promise((resolve) => {
    setTimeout(() => {
      countries.push(country);
      resolve(`${country} añadido`);
    }, 3000);
  });

newCountry(`Alemania`)
  .then((result) => {
    console.log(result);
    return newCountry(`Canadá`);
  })
  .then((result) => {
    console.log(result);
    return newCountry(`Estados Unidos`);
  })
  .then((result) => {
    console.log(result);
  });
