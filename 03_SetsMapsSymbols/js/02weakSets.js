// WeakSets: Solo pueden almacenar objetos, no otro tipo de valoress y a su vez no son iterables.

const clientes = new WeakSet();

// Objeto cliente 
const cliente1 = { nombre: "Juan" };
const cliente2 = { nombre: "Maria" };

// Agregar objetos cliente al WeakSet
clientes.add(cliente1);
clientes.add(cliente2);

// Revisar si existe un valor 
clientes.has(cliente1)

// Eliminar un objeto del WeakSet
clientes.delete(cliente1);