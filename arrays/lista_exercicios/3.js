const prompt = require("prompt-sync")();

let filmes = [];
let i;

for (i=0; i<5; i++){
    filmes.push(prompt("Digite o "+(i+1)+"º Filme: "));
}

console.log("----------------------------")
console.log("Primeiro filme:", filmes[0]);
console.log("Último filme:", filmes[filmes.length - 1]);
console.log("Quantidade de filmes:", filmes.length);