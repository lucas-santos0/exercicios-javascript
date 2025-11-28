const numeros = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5 ];

const positivos = numeros.filter((num) => num > 0 );
const negativos = numeros.filter((num) => num < 0 );
const nulo = numeros.filter((num) => num === 0 );

console.log(positivos);
console.log(negativos);
console.log(nulo);
