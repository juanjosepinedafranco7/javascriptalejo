const productos = [
  { id: 1, nombre: "mouse", precio: 50000 },
  { id: 2, nombre: "teclado", precio: 150000 },
  { id: 3, nombre: "monitor", precio: 900000 }
];

const teclado = productos.find(producto => producto.nombre === "teclado");
console.log(teclado); // { id: 2, nombre: "teclado", precio: 150000 }

const caro = productos.find(producto => producto.precio > 100000);
console.log(caro); // { id: 2, nombre: "teclado", precio: 150000 }