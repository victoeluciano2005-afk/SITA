
const express = require("express");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const {
  validarUsuario,
  validarLogin
} = require("../middlewares/validacoes");

const router = express.Router();

const caminhoArquivo = path.join(
  __dirname,
  "..",
  "data",
  "usuarios.json"
);

function lerUsuarios() {
  return JSON.parse(fs.readFileSync(caminhoArquivo, "utf8"));
}

function salvarUsuarios(usuarios) {
  fs.writeFileSync(
    caminhoArquivo,
    JSON.stringify(usuarios, null, 2)
  );
}

// Gera hash da senha
function gerarHash(senha) {
  const salt = crypto.randomBytes(16).toString("hex");

  const hash = crypto.scryptSync(
    senha,
    salt,
    64
  ).toString("hex");

  return `${salt}:${hash}`;
}

// Confere a senha com o hash armazenado
function conferirSenha(senha, senhaArmazenada) {
  const partes = senhaArmazenada.split(":");

  if (partes.length !== 2) {
    return false;
  }

  const [salt, hashOriginal] = partes;

  const hashTentativa = crypto.scryptSync(
    senha,
    salt,
    64
  );

  const hashSalvo = Buffer.from(hashOriginal, "hex");

  return hashSalvo.length === hashTentativa.length &&
    crypto.timingSafeEqual(hashSalvo, hashTentativa);
}

// Cadastro de usuários
router.post("/usuarios", validarUsuario, (req, res) => {
  const usuarios = lerUsuarios();

  const email = req.body.email.trim().toLowerCase();

  const existente = usuarios.find(
    usuario => usuario.email === email
  );

  if (existente) {
    return res.status(409).json({
      erro: "Este email já está cadastrado."
    });
  }

  const novoUsuario = {
    id: usuarios.length
      ? Math.max(...usuarios.map(usuario => usuario.id)) + 1
      : 1,
    nome: req.body.nome.trim(),
    email,
    senha: gerarHash(req.body.senha)
  };

  usuarios.push(novoUsuario);
  salvarUsuarios(usuarios);

  res.status(201).json({
    mensagem: "Usuário cadastrado com sucesso.",
    usuario: {
      id: novoUsuario.id,
      nome: novoUsuario.nome,
      email: novoUsuario.email
    }
  });
});

// Login de usuários
router.post("/login", validarLogin, (req, res) => {
  const usuarios = lerUsuarios();

  const email = req.body.email.trim().toLowerCase();

  const usuario = usuarios.find(
    item => item.email === email
  );

  if (!usuario || !conferirSenha(req.body.senha, usuario.senha)) {
    return res.status(401).json({
      erro: "Email ou senha incorretos."
    });
  }

  res.status(200).json({
    mensagem: "Login realizado com sucesso.",
    usuario: {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email
    }
  });
});

module.exports = router;
