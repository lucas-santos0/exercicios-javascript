const experiencia = [22, 1, 17, 14, 10, 7, 25, 4, 15, 30, 5, 12];
let junior = 0;
let iniciantes = 0;
let seniors = 0;

const classificando = (anos) => {
    if (anos < 10) {	
        return 'Iniciante';
    } else if (anos >= 10 && anos < 20) {
        return 'Junior';
    } else {
        return 'Senior';
    }
}

const classificacao = experiencia.map(classificando);

classificacao.forEach(categoria => {
    if (categoria === 'Iniciante') {
        iniciantes++;
    } else if (categoria === 'Junior') {
        junior++;
    } else {
        seniors++;
    }
});

console.log('Iniciantes:', iniciantes);
console.log('Junior:', junior);
console.log('Seniors:', seniors);
