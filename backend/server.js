
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middlewares globais
app.use(cors());
app.use(express.json());

// Log de todas as requisições
app.use((req, res, next) => {
  const horario = new Date().toLocaleString("pt-BR");

  console.log(
    `[SiTa] ${horario} | ${req.method} | ${req.originalUrl}`
  );

  next();
});

// Rota inicial
app.get("/", (req, res) => {
  res.status(200).json({
    projeto: "SiTa",
    mensagem: "Servidor do SiTa funcionando!",
    status: "online"
  });
});

// Inicialização do servidor
app.listen(PORT, () => {
  console.log(`Servidor SiTa rodando na porta ${PORT}`);
});
