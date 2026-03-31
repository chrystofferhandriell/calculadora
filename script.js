const display = document.getElementById("display");

// cria área de histórico se não existir
let history = document.getElementById("history");
if (!history) {
  display.parentNode.insertBefore(history, display);
}

let valorAtual = "0";
let valorAnterior = null;
let operador = null;
let historicoOperacoes = [];

// atualizar display e histórico parcial
function atualizarDisplay() {
  display.textContent = valorAtual;

  if (valorAnterior && operador) {
    history.textContent = `${valorAnterior} ${operador}`;
  }
}

// clique nos números
document.querySelectorAll(".num").forEach(btn => {
  btn.addEventListener("click", () => {
    const num = btn.id;

    if (valorAtual === "0") {
      valorAtual = num;
    } else {
      valorAtual += num;
    }

    atualizarDisplay();
    animarBotao(btn);
  });
});

// operações
document.querySelectorAll(".op").forEach(btn => {
  btn.addEventListener("click", () => {
    const ops = {
      add: "+",
      sub: "-",
      mul: "*",
      div: "/"
    };

    if (valorAnterior !== null) {
      calcular();
    }

    operador = ops[btn.id];
    valorAnterior = valorAtual;
    valorAtual = "0";

    history.textContent = `${valorAnterior} ${operador}`;
    animarBotao(btn);
  });
});

// calcular
function calcular() {
  const a = parseFloat(valorAnterior);
  const b = parseFloat(valorAtual);
  let resultado;

  if (operador === "+") resultado = a + b;
  if (operador === "-") resultado = a - b;
  if (operador === "*") resultado = a * b;

  if (operador === "/") {
    if (b === 0) {
      valorAtual = "Erro";
      history.textContent = "";
      atualizarDisplay();
      return;
    }
    resultado = a / b;
  }

  // mostra cálculo completo
  history.textContent = `${valorAnterior} ${operador} ${valorAtual} =`;

  // salva histórico
  historicoOperacoes.push(`${valorAnterior} ${operador} ${valorAtual} = ${resultado}`);

  valorAtual = String(resultado);
  valorAnterior = null;
  operador = null;

  atualizarDisplay();
}

// botão =
document.getElementById("equals").addEventListener("click", calcular);

// limpar
document.getElementById("clear").addEventListener("click", () => {
  valorAtual = "0";
  valorAnterior = null;
  operador = null;
  history.textContent = "";
  atualizarDisplay();
});

// animação simples
function animarBotao(btn) {
  btn.style.transform = "scale(0.9)";
  setTimeout(() => {
    btn.style.transform = "scale(1)";
  }, 100);
}

// =======================
// ⌨️ SUPORTE AO TECLADO
// =======================
document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key)) {
    inserirNumero(e.key);
  }

  if (["+", "-", "*", "/"].includes(e.key)) {
    selecionarOperador(e.key);
  }

  if (e.key === "Enter") calcular();
  if (e.key === "Backspace") apagar();
  if (e.key.toLowerCase() === "c") limparTudo();
});

function inserirNumero(num) {
  if (valorAtual === "0") {
    valorAtual = num;
  } else {
    valorAtual += num;
  }
  atualizarDisplay();
}

function selecionarOperador(op) {
  if (valorAnterior !== null) calcular();

  operador = op;
  valorAnterior = valorAtual;
  valorAtual = "0";

  history.textContent = `${valorAnterior} ${operador}`;
}

function limparTudo() {
  valorAtual = "0";
  valorAnterior = null;
  operador = null;
  history.textContent = "";
  atualizarDisplay();
}

function apagar() {
  valorAtual = valorAtual.slice(0, -1) || "0";
  atualizarDisplay();
}

// =======================
// 📜 HISTÓRICO NO CONSOLE
// =======================
function mostrarHistorico() {
  console.log("Histórico:");
  historicoOperacoes.forEach(op => console.log(op));
}

// inicialização
atualizarDisplay();