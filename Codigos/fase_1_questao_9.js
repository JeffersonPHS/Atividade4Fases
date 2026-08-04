const nums = [3, 6, 9, 12];

const filtrado = nums.filter(n => n > 6); //A variável filtrada vai exibir uma nova lista que foi estruturada pela função CallBack numa função Arrow que vai retornar os números maior do que 6


console.log(filtrado);// Vai exibir nova lista 9 e 12