const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
  res.render("index");
});

app.get("/calcular", (req, res) => {
  const num1 = Number(req.query.num1);
  const num2 = Number(req.query.num2);
  const operacao = req.query.operacao;

  const resposta = {
    num1: num1,
    num2: num2,
    operacao: operacao,
    simbolo: "",
    resultado: null,
    erro: null
  };

  if (Number.isNaN(num1) || Number.isNaN(num2)) {
    resposta.erro = "Digite dois números válidos.";
  } else if (operacao === "somar") {
    resposta.simbolo = "+";
    resposta.resultado = num1 + num2;
  } else if (operacao === "subtrair") {
    resposta.simbolo = "-";
    resposta.resultado = num1 - num2;
  } else if (operacao === "multiplicar") {
    resposta.simbolo = "*";
    resposta.resultado = num1 * num2;
  } else if (operacao === "dividir") {
    resposta.simbolo = "/";
    if (num2 === 0) {
      resposta.erro = "Não é possível dividir por zero.";
    } else {
      resposta.resultado = num1 / num2;
    }
  } else {
    resposta.erro = "Operação inválida.";
  }

  res.render("resultado", { dados: resposta });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});