let frutas = ["Maçã", "Laranja", "Melancia"];
let i;

frutas.pop();//Remove o último valor
frutas.push("Limão");//Adiciona um valor
frutas.unshift("Melão");//adiciona um valor na 1º posição
frutas.shift();//remove o 1º valor
frutas.splice(2,1);
console.log(frutas);