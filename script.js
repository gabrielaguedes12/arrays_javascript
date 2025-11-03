// 1. VARIÁVEIS - Espaços na memória para guardar dados
let vendedor = "Lucas Brito"; // Variável que armazena um texto (string)

// 2. ARRAY - É uma lista organizada que guarda múltiplos valores
// Cada item tem uma POSIÇÃO (chamada de ÍNDICE) começando do ZERO
let compras = [
  "Rx 7600xt", // Índice 0
  "Mac M1 Pro", // Índice 1
  "PS5 Pro", // Índice 2
  "Lava e Seca", // Índice 3
  "Iphone 17 Pro Max", // Índice 4
  "Passagem Aerea", // Índice 5
  "Moto Mt-09", // Índice 6
];

// Para acessar um item específico do array, usamos colchetes [] com o número da posição
// console.log(compras[3]); // Isso mostraria "Lava e Seca" no console

// MÉTODOS PARA MANIPULAR ARRAYS

// PUSH - Adiciona um novo item NO FINAL do array
// compras.push("Avião");
// console.log(compras);

// UNSHIFT - Adiciona um novo item NO COMEÇO do array
// compras.unshift("Show do Betinho Carlos");
// console.log(compras);

// POP - Remove o ÚLTIMO item do array
// compras.pop();
// console.log(compras);

// SHIFT - Remove o PRIMEIRO item do array
// compras.shift();
// console.log(compras);

// LENGTH - Mostra quantos itens tem no array (o TAMANHO)
// console.log(compras.length); // 7

// SPLICE pode: REMOVER, ADICIONAR ou SUBSTITUIR itens
// Sintaxe: array.splice(posiçãoInicial, quantosRemover, itemParaAdicionar)

console.log("Array ANTES do splice:", compras);

// Vamos usar o SPLICE para remover 1 item na posição 3
// Isso significa: na posição 3, remova 1 item
compras.splice(3, 1); // Remove "Lava e Seca"

console.log("Array DEPOIS do splice:", compras); // Agora o array tem 6 itens

//Objetos{}

let aluno ={
    nome : "Geovanna Mariana",
    idade:18,
    desafioEntregue: true,
    comidaFavorita: "Sushi",
    
}