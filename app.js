const divisao = require("./calculadora/divisao");
const multiplicar = require("./calculadora/multiplica");
const somar = require("./calculadora/soma");
const subtrair = require("./calculadora/subtrai");

const operacoes=require("./calculadora/operacoes")

console.log(somar(34,30));
console.log(subtrair(34,30));
console.log(multiplicar(34,30));
console.log(divisao(34,30));

console.log(operacoes.soma(7,3))
console.log(operacoes.subtrair(7,3))
console.log(operacoes.multiplicar(7,3))
console.log(operacoes.divisao(7,3))