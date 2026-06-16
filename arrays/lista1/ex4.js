let numeros = [10,20,30,40,50];
let soma=0;
let media;
let i;

for(i = 0; i<numeros.length; i++){
    console.log("-------")
    soma = numeros[i]+soma;
    console.log(soma);
}
media = soma/numeros.length

console.log("Resultado final: ",soma);
console.log("Media total: ",media);