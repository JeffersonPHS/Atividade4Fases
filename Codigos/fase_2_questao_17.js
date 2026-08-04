const arr = [10, 15, 22, 34, 45, 60];//lista de numero


const processado = arr.filter(n => n % 3 === 0).map(n => ({ original: n, metade: n / 2
//Pega múltiplo 3 do elemento transforma em objeto e divide pela metade e soma os elementos
    
})).reduce((acc, obj) => acc + obj.metade, 0);
console.log(processado);//Vai exibir a lista tratado dentro da variável