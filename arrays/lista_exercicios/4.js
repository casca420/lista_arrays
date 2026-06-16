const prompt = require("prompt-sync")();

let nomes = [];
let i;

for(i=0; i<5; i++) {
    nomes.push(prompt("Digite o "+(i+1)+"º nome: "));
}

let novoNome = prompt("Digite mais um nome: ");

nomes.push(novoNome);

console.log(nomes);