const arr = [1, 2, 3, 4, 5];//lista de numero


const resultado = arr.filter(n => n % 2 === 1).map(n => n * 3).reduce((acc, v) => acc + v, 10);
//Pega os ímpares depois multiplica por três e soma

console.log(resultado);//vai exibir 37