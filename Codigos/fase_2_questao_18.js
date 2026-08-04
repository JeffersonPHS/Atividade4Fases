const lista = [4, 8, 12, 16];//lista de numero


const r = lista.splice(1, 2);
//Vai pegar os index da lista passando no parente e o resto dos elementos vai ser cortado

console.log(lista, r);//Vai exibir duas listas com index cortado e os índices que não foram cortados