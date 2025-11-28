const temperaturasCelsius = [38, 30, 34, 29, 40, 36, 34];

const conversao = (celsius) => {
    return (celsius * 9/5) + 32;
}

const temperaturasFahrenheit = temperaturasCelsius.map(conversao);

console.log('Temperaturas em Celsius:', temperaturasCelsius);
console.log('Temperaturas em Fahrenheit:', temperaturasFahrenheit);
