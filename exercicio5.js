const bases = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const quadrados = (unidade) => {
    return Math.pow(unidade, 3); 
}

const quadrados2 = bases.map(quadrados);

console.log(bases);
console.log(quadrados2);
