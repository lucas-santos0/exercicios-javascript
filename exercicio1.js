const temperaturasMAX = [38, 30, 34, 29, 40, 36, 34];

function organizar(primeiro, segundo) {
    return primeiro - segundo;
}

temperaturasMAX.shift();
temperaturasMAX.pop();

function somar(primeiro, segundo) {
    return primeiro + segundo;
}

const soma = temperaturasMAX.reduce(somar);
const media = soma / temperaturasMAX.length;

const temperaturasAcimaDaMedia = temperaturasMAX.filter(temp => temp > media);

console.log(media);
console.log(temperaturasAcimaDaMedia);
