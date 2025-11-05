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

// 3. OBJETOS {}
// Objetos são coleções de propriedades organizadas em pares CHAVE:VALOR

let aluno = {
  nome: "Giovana Lucia", // chave: nome | valor: "Giovana Lucia"
  idade: 18, // chave: idade | valor: 18
  entregouDesafio: true, // chave: entregouDesafio | valor: true
  comidaFavorita: "sushi", // chave: comidaFavorita | valor: "sushi"
};

// Podemos acessar valores específicos:
console.log(aluno.nome); // Mostra "Giovana Lucia"
console.log(aluno.idade); // Mostra 18

// Alterar um valor existente:
aluno.idade = 19;
console.log(aluno);

// Adicionar uma nova propriedade:
aluno.cidade = "Campinas";
console.log(aluno);

// Remover uma propriedade com DELETE:
delete aluno.idade;
console.log(aluno);

//  4. ARRAY DE OBJETOS

let alunosVnw = [
  {
    nome: "Lays Silva",
    email: "lays123@gmail.com",
  },
  {
    nome: "Bruno Martis",
    email: "bruno123@gmail.com",
  },
  {
    nome: "Angelo Gabriel",
    email: "angelo123@gmail.com",
  },
];

console.log(alunosVnw);

// 5. FUNÇÕES
// Funções são blocos de código que executam uma tarefa específica.
// Elas ajudam a reutilizar código e deixar o programa mais organizado.

function nomeDaFuncao() {
  // Aqui dentro vai o código da tarefa que a função deve executar.
}

// Exemplo de função simples:
function boasVindas() {
  console.log("Seja bem-vindo!!");
}

// boasVindas(); // Chamando a função

// FUNÇÃO COM PARÂMETRO (ARROW FUNCTION)
// Podemos passar informações para a função através de PARÂMETROS.

const nome = (meuNome) => {
  console.log("Olá, " + meuNome);
};

// Chamando a função e passando diferentes valores:
nome("Izabela");
nome("Lucas");