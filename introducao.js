// DEBUGGAR CODIGO:
// console.log
// console.error
// console.warn
// console.table

// TIPOS PRIMITIVOS
// string
// number
// boolean
// [1, 2, 3, 4] = object
// {} = object 

lista = [1, 2, 3, 4];
console.log(typeof(1));
console.log(typeof(1.1));
console.log(typeof("1"));
console.log(typeof("um"));
console.log(typeof(true));
console.log(typeof(lista));

// Estruturas de Repetiçao
let nota = 7;
if (nota >= 7) {
    console.log("Aprovada");
} else if (nota >= 3){
    console.log("Pego exame")
}

// IF TERNARIO
statusDoAluno = nota >=7 ? "Aprovado" : nota >= 3 ? "Pegou exame" : "Reprovado";
console.log(statusDoAluno);

// SWITCH CASE