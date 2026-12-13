
const express = require("express");
const cors = require("cors");

const hortalicasRoutes = require("./routes/hortalicas");
const usuariosRoutes = require("./routes/usuarios");

const app = express();
const PORT = 3000;

// Middlewares globais
app.use(cors());
app.use(express.json());

// Log global das requisições
app.use((req, res, next) => {
  const horario = new Date().toLocaleString("pt-BR");

  console.log(
  `[SiTa - Grupo: Victor Luciano Marques Bezerra e Kaio Vinicius da Silva Santana] ${horario} | ${req.method} | ${req.originalUrl}`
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

// Conexão das rotas
app.use("/hortalicas", hortalicasRoutes);
app.use("/", usuariosRoutes);

// Inicialização
app.listen(PORT, () => {
  console.log(`Servidor SiTa rodando na porta ${PORT}`);
});
