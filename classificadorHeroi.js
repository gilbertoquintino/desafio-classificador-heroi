// Desafio DIO - Classificador de nível de Herói
// Formação Lógica de Programação
// Conceitos usados: variáveis, operadores, laços de repetição e estruturas de decisão

// Função que recebe o XP e devolve o nível do herói (estrutura de decisão)
function classificarNivel(xp) {
  let nivel;

  if (xp <= 1000) {
    nivel = "Ferro";
  } else if (xp >= 1001 && xp <= 2000) {
    nivel = "Bronze";
  } else if (xp >= 2001 && xp <= 5000) {
    nivel = "Prata";
  } else if (xp >= 5001 && xp <= 7000) {
    nivel = "Ouro";
  } else if (xp >= 7001 && xp <= 8000) {
    nivel = "Platina";
  } else if (xp >= 8001 && xp <= 9000) {
    nivel = "Ascendente";
  } else if (xp >= 9001 && xp <= 10000) {
    nivel = "Imortal";
  } else {
    nivel = "Radiante"; // xp >= 10001
  }

  return nivel;
}

// Variáveis com o nome e o XP de cada herói
let herois = [
  { nome: "Arthas", xp: 850 },
  { nome: "Lyra", xp: 1500 },
  { nome: "Thorin", xp: 4200 },
  { nome: "Selene", xp: 6000 },
  { nome: "Kael", xp: 7800 },
  { nome: "Nyx", xp: 8500 },
  { nome: "Ragnar", xp: 9999 },
  { nome: "Aurora", xp: 12000 },
];

// Laço de repetição: classifica e exibe cada herói da lista
for (let i = 0; i < herois.length; i++) {
  let nome = herois[i].nome;
  let xp = herois[i].xp;
  let nivel = classificarNivel(xp);

  console.log(`O Herói de nome ${nome} está no nível de ${nivel}`);
}
