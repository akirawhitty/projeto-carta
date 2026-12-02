const cartas = [
  { nome: "Aether", regiao: "Viajante", elemento: "✨", atq: 82, vida: 90 },
  { nome: "Amber", regiao: "Mondstadt", elemento: "🏹", atq: 68, vida: 72 },
  { nome: "Diluc", regiao: "Mondstadt", elemento: "🔥", atq: 95, vida: 84 },
  { nome: "Jean", regiao: "Mondstadt", elemento: "🌪️", atq: 78, vida: 96 },
  { nome: "Keqing", regiao: "Liyue", elemento: "⚡", atq: 91, vida: 76 },
  { nome: "Xiao", regiao: "Liyue", elemento: "👹", atq: 98, vida: 70 },
  { nome: "Kamisato Ayaka", regiao: "Inazuma", elemento: "❄️", atq: 92, vida: 80 },
  { nome: "Raiden Shogun", regiao: "Inazuma", elemento: "⚡", atq: 99, vida: 88 }
];

let pontosJogador = 0;
let pontosComputador = 0;
let rodadaEmAndamento = false;

const areaCartas = document.getElementById("cartas");
const resultado = document.getElementById("resultado");
const detalhes = document.getElementById("detalhes");

function criarVisualCarta(carta) {
  return `
    <div class="emoji">${carta.elemento}</div>
    <h3>${carta.nome}</h3>
    <div class="regiao">${carta.regiao}</div>
    <div class="stats">
      <div class="stat">⚔ ATQ <b>${carta.atq}</b></div>
      <div class="stat">❤ VIDA <b>${carta.vida}</b></div>
    </div>
  `;
}

function mostrarCartas() {
  areaCartas.innerHTML = "";
  cartas.forEach((carta, indice) => {
    const botao = document.createElement("button");
    botao.className = "carta-escolha";
    botao.type = "button";
    botao.innerHTML = `
      <span class="emoji">${carta.elemento}</span>
      <strong>${carta.nome}</strong>
      <small>⚔ ${carta.atq} ATQ &nbsp; ❤ ${carta.vida} VIDA</small>
    `;
    botao.addEventListener("click", () => jogarRodada(indice));
    areaCartas.appendChild(botao);
  });
}

function jogarRodada(indice) {
  if (rodadaEmAndamento) return;
  rodadaEmAndamento = true;

  const cartaJogador = cartas[indice];
  const cartaComputador = cartas[Math.floor(Math.random() * cartas.length)];

  document.getElementById("cartaJogador").className = "carta";
  document.getElementById("cartaJogador").innerHTML = criarVisualCarta(cartaJogador);
  document.getElementById("cartaComputador").className = "carta";
  document.getElementById("cartaComputador").innerHTML = criarVisualCarta(cartaComputador);

  if (cartaJogador.atq > cartaComputador.atq ||
      (cartaJogador.atq === cartaComputador.atq && cartaJogador.vida > cartaComputador.vida)) {
    pontosJogador++;
    resultado.textContent = "Você venceu a rodada! 🎉";
    detalhes.textContent = `${cartaJogador.nome} venceu ${cartaComputador.nome}!`;
  } else if (cartaJogador.atq < cartaComputador.atq ||
             (cartaJogador.atq === cartaComputador.atq && cartaJogador.vida < cartaComputador.vida)) {
    pontosComputador++;
    resultado.textContent = "O computador venceu a rodada!";
    detalhes.textContent = `${cartaComputador.nome} venceu ${cartaJogador.nome}. Tente outra carta!`;
  } else {
    resultado.textContent = "Empate! 🤝";
    detalhes.textContent = "As duas cartas têm os mesmos atributos. Ninguém pontuou.";
  }

  document.getElementById("pontosJogador").textContent = pontosJogador;
  document.getElementById("pontosComputador").textContent = pontosComputador;

  setTimeout(() => { rodadaEmAndamento = false; }, 250);
}

document.getElementById("reiniciar").addEventListener("click", () => {
  pontosJogador = 0;
  pontosComputador = 0;
  document.getElementById("pontosJogador").textContent = "0";
  document.getElementById("pontosComputador").textContent = "0";
  document.getElementById("cartaJogador").className = "carta-vazia";
  document.getElementById("cartaJogador").textContent = "Escolha uma carta abaixo";
  document.getElementById("cartaComputador").className = "carta-vazia";
  document.getElementById("cartaComputador").textContent = "Aguardando duelo...";
  resultado.textContent = "Placar reiniciado!";
  detalhes.textContent = "Escolha um personagem para começar uma nova rodada.";
});

mostrarCartas();
