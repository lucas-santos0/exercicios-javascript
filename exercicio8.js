let notas = [];

function lerNotas() {
    let numeroNotas = parseInt(prompt("Digite o número de alunos que vamos calcular as médias:"));

    for(let i = 1; i <= numeroNotas; i++) {
        let nota1 = parseFloat(prompt(`Digite a primeira nota para o aluno ${i}:`));
        let nota2 = parseFloat(prompt(`Digite a segunda nota para o aluno ${i}:`));

        notas.push(nota1);
        notas.push(nota2);
    }
}

function media(){
    function somarNotas(acumulador, notaAtual) {
        return acumulador + notaAtual;
    }
    
    const soma = notas.reduce(somarNotas);
    const media = soma / notas.length;
    return media;
}

lerNotas();

console.log("Média:", media());

