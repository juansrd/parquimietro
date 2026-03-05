class Parquimetro {
  constructor() {
    this.valorMinimo = 1.00;
    this.tabela = [
      { valor: 3.00, tempo: 120 },
      { valor: 1.75, tempo: 60 },
      { valor: 1.00, tempo: 30 }
    ];
  }

  calcular(valorInserido) {
    if (valorInserido < this.valorMinimo) {
      return {
        sucesso: false,
        mensagem: "Valor insuficiente. Mínimo: R$1,00"
      };
    }

    for (let item of this.tabela) {
      if (valorInserido >= item.valor) {
        return {
          sucesso: true,
          tempo: item.tempo,
          troco: (valorInserido - item.valor).toFixed(2)
        };
      }
    }
  }
}

const parquimetro = new Parquimetro();

document.getElementById("calcular").addEventListener("click", () => {
  const valor = parseFloat(document.getElementById("valor").value);
  const resultadoDiv = document.getElementById("resultado");

  if (isNaN(valor)) {
    resultadoDiv.innerHTML = "Digite um valor válido.";
    return;
  }

  const resultado = parquimetro.calcular(valor);

  if (!resultado.sucesso) {
    resultadoDiv.innerHTML = resultado.mensagem;
  } else {
    resultadoDiv.innerHTML = `
      Tempo: ${resultado.tempo} minutos <br>
      Troco: R$ ${resultado.troco}
    `;
  }
});