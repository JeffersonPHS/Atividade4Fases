const valores = [5, 8, 12, 8, 3];//lista de numeros


const a = valores.find(v => v === 8);//Vai pegar a primeira ocorrência do elemento

const b = valores.filter(v => v === 8);//Vai filtrar o elemento Se tiver vai exibir

const c = valores.some(v => v === 8);//Vai verificar se na lista tem a condição específica


console.log(a, b, c) // Vai exibir Equipe 8 [8,8] e True