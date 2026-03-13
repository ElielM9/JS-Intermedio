// Maps: Son listas ordenadas en llave y valor, pueden ser cualquier tipo de dato.

const persona = new Map();

// Agregar elementos al Map
persona.set("nombre", "Juan");
persona.set("apellido", "Perez");
persona.set("edad", 30);

// Obtener el tamaño del map
persona.size;

// Comprobar si un valor existe
persona.has("apellido");

// Obtener un valor por su llave
persona.get("apellido");

// Eliminar un elemento del Map
persona.delete("apellido");

// Limpiar todo el map
persona.clear();

// Iniciar un map con valores
const personas = new Map([
  ["nombre", "Juan"],
  ["apellido", "Perez"],
  ["edad", 30],
]);

// Iterar un map 
personas.forEach(datos => {
    console.log(datos);
});