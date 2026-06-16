const prompt = require("prompt-sync")();

let numeros = [];
let pares = 0;
let i;

for (i=0; i<10; i++){
    numeros[i] = Number(prompt("Digite o "+(i+1)+"º Número: "));

    if(numeros[i] % 2 === 0){
        pares++;
    }
}

console.log("Quantidade de números pares: "+pares);