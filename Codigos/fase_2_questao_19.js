const pessoas = 
[ 
  { nome: 'Ana', cidade: 'SP' },
  { nome: 'Lucas', cidade: 'RJ' }, 
  { nome: 'Bruna', cidade: 'SP' }, 
  { nome: 'Caio', cidade: 'MG' } 

]; // lista de objetos

let agrupar= pessoas.objet.groupby(pessoas, pessoa => pessoa.cidade); 
//a variável agrupar fazem um agrupamento dos objetos nome cidade 

Console.log(agrupar);