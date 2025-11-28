let retangulo = document.getElementById('retangulo')
let triangulo = document.getElementById('triangulo')
let trapezio = document.getElementById('trapezio')
let circulo = document.getElementById('circulo')

let Ok = document.getElementById('Ok')

function retanguloarea(numb1, numb2) {
    return numb1 * numb2;
}

function trianguloarea(numb1, numb2) {
    return (numb1 * numb2) / 2;
}

function trapezioarea(numb1, numb2, numb3) {
    return ((numb1 + numb2) * numb3) / 2;
}

function circuloarea(numb1) {
    return Math.PI * Math.pow(numb1, 2);
}

Ok.onclick = () => {
    let resposta;
    let numb1 = parseFloat(prompt('Digite o primeiro número da área'));
    let numb2, numb3;

    if (retangulo.checked) {
        numb2 = parseFloat(prompt('Digite o segundo número da área'));
        resposta = retanguloarea(numb1, numb2);
    } else if (triangulo.checked) {
        numb2 = parseFloat(prompt('Digite o segundo número da área'));
        resposta = trianguloarea(numb1, numb2);
    } else if (trapezio.checked) {
        numb2 = parseFloat(prompt('Digite o segundo número da área'));
        numb3 = parseFloat(prompt('Digite o terceiro número da área'));
        resposta = trapezioarea(numb1, numb2, numb3);
    } else if (circulo.checked) {
        resposta = circuloarea(numb1);
    }

    resultado.innerHTML = `A Área é ${resposta}`;
}
