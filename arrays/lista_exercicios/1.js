const prompt = require("prompt-sync")();

let numeros = [];
let positivos = 0;
let i;

for (i=0; i<6; i++){
    numeros.push = Number(prompt("Digite o "+(i+1)+"º número: "));
    
    if(numeros.push>0){
        positivos++;
    }
}

console.log("Quantidade de números positivos:" +positivos);