const prompt = require("prompt-sync")();

let produtos = [];
let i;

for(i=0; i<5; i++) {
    produtos.push(prompt("Digite o "+(i+1)+"º produto: "));
}

console.log("Produtos: "+produtos)

produtos.pop();

console.log("-----Removendo ultimo produto-----")

console.log(produtos);