import nuevaFuncion, {
  nombreCliente,
  ahorro,
  showInfo,
  tieneSaldo,
  Cliente,
} from "./cliente.js";
import { Empresa } from "./empresa.js";

console.log(`Hola, ${nombreCliente}!`); // Output: Hola, Celeste!
console.log(`Tu ahorro es de $${ahorro}.`); // Output: Tu ahorro es de $200.

console.log(showInfo(nombreCliente, ahorro));

tieneSaldo(ahorro); // Output: Tu saldo es de 200

const cliente = new Cliente(nombreCliente, ahorro);
console.log(cliente.mostrarInfo()); // Output: Hola Celeste, estás ahorrando $200

const empresa = new Empresa(`Empresa`, 100000, `Educación`);
console.log(empresa.mostrarInfo());


// Test export default
nuevaFuncion(); // Output: Este es un export default