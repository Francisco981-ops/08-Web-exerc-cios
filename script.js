function escrever(msg) {
  document.getElementById("saida").textContent += msg + "\n";
}

function limpar() {
  document.getElementById("saida").textContent = "";
}

// ================= VETOR =================

function lerVetor() {
  let vetor = [];
  for (let i = 0; i < 10; i++) {
    let num = parseInt(prompt(`Digite o número ${i}:`));
    vetor.push(num);
  }
  return vetor;
}

function imprimirNormal(v) {
  escrever("Vetor normal: " + v.join(", "));
}

function imprimirReverso(v) {
  escrever("Vetor reverso: " + v.slice().reverse().join(", "));
}

function posicoesImpares(v) {
  let resultado = [];
  for (let i = 1; i < v.length; i += 2) {
    resultado.push(v[i]);
  }
  escrever("Posições ímpares: " + resultado.join(", "));
}

function somaPares(v) {
  let soma = 0;
  for (let i = 0; i < v.length; i += 2) {
    soma += v[i];
  }
  return soma;
}

function maiorValor(v) {
  return Math.max(...v);
}

function executarVetor() {
  limpar();
  let v = lerVetor();

  imprimirNormal(v);
  imprimirReverso(v);
  posicoesImpares(v);

  escrever("Soma posições pares: " + somaPares(v));
  escrever("Maior valor: " + maiorValor(v));
}

// ================= MATRIZ =================

function lerMatriz() {
  let m = [];
  for (let i = 0; i < 5; i++) {
    m[i] = [];
    for (let j = 0; j < 5; j++) {
      m[i][j] = parseInt(prompt(`Digite [${i}][${j}]:`));
    }
  }
  return m;
}

function imprimirMatriz(m) {
  escrever("Matriz:");
  m.forEach(linha => escrever(linha.join(" ")));
}

function diagonalPrincipal(m) {
  let d = [];
  for (let i = 0; i < 5; i++) {
    d.push(m[i][i]);
  }
  escrever("Diagonal principal: " + d.join(", "));
}

function diagonalSecundaria(m) {
  let d = [];
  for (let i = 0; i < 5; i++) {
    d.push(m[i][4 - i]);
  }
  escrever("Diagonal secundária: " + d.join(", "));
}

function linhasImpares(m) {
  escrever("Linhas ímpares:");
  for (let i = 1; i < 5; i += 2) {
    escrever(m[i].join(", "));
  }
}

function colunasPares(m) {
  escrever("Colunas pares:");
  for (let j = 0; j < 5; j += 2) {
    let col = [];
    for (let i = 0; i < 5; i++) {
      col.push(m[i][j]);
    }
    escrever(col.join(", "));
  }
}

function linhasParesColunasImpares(m) {
  escrever("Linhas pares e colunas ímpares:");
  for (let i = 0; i < 5; i += 2) {
    let linha = [];
    for (let j = 1; j < 5; j += 2) {
      linha.push(m[i][j]);
    }
    escrever(linha.join(", "));
  }
}

function executarMatriz() {
  limpar();
  let m = lerMatriz();

  imprimirMatriz(m);
  diagonalPrincipal(m);
  diagonalSecundaria(m);
  linhasImpares(m);
  colunasPares(m);
  linhasParesColunasImpares(m);
}