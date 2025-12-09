function sumar(a, b) {
  return a + b;
}

function restar(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function operar(a, b, callback) {
  return callback(a, b);
}

console.log(operar(5, 3, sumar));     // 8
console.log(operar(5, 3, restar));    // 2
console.log(operar(5, 3, multiplicar)); // 15