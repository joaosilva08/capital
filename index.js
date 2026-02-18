const http = require("http");
const porta = 3000;
const express = require("express");
const morgan = require("morgan");
const app = express();

app.use(morgan("dev"));
// rotas da aplicação
app.get("/", (req, res) => {
  res.send("rota raiz");
});

  

app.get("/sp", (req, res) => {
  res.send("rota sao paulo");
});

app.get("/rj", (req, res) => {
  res.send("rota rio de janeiro");
});

app.use((req, res) => {
  res.status(404).send("Página não encontrada!");
});

app.listen(porta, () => {
  console.log("Servidor rodando");
  console.log("Endereco: http://localhost:" + porta);
}); 
  