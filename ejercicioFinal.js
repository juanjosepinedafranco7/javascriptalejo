const estudiantes = [
  { nombre: "Ana", nota: 4.5 },
  { nombre: "Luis", nota: 3.2 },
  { nombre: "Carlos", nota: 2.8 },
  { nombre: "Sofía", nota: 4.8 },
  { nombre: "María", nota: 3.9 }
];

const nombresEst = estudiantes.map(est => est.nombre);
console.log(nombresEst); // ["Ana", "Luis", "Carlos", "Sofía", "María"]

const aprobados = estudiantes.filter(est => est.nota >= 3.0);
console.log(aprobados); // [{nombre: "Ana", nota: 4.5}, {nombre: "Luis", nota: 3.2}, {nombre: "Sofía", nota: 4.8}, {nombre: "María", nota: 3.9}]

const excelente = estudiantes.find(est => est.nota >= 4.5);
console.log(excelente); // {nombre: "Ana", nota: 4.5}