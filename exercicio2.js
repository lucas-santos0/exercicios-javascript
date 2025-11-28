const idades = [20, 33, 28, 16, 40, 41, 17, 19, 22, 18];

const Nascimento = idades.map(idade => 2024 - idade);

Nascimento.forEach(ano => {
    console.log(ano);
});
