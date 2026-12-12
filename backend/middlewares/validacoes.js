
function validarId(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      erro: "O ID deve ser um número inteiro positivo."
    });
  }

  next();
}

function validarUsuario(req, res, next) {
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({
      erro: "Nome, email e senha são obrigatórios."
    });
  }

  if (typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({
      erro: "Informe um email válido."
    });
  }

  next();
}

function validarLogin(req, res, next) {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({
      erro: "Email e senha são obrigatórios."
    });
  }

  next();
}

function validarDadosHortalica(req, res, next) {
  const { nome, preco, cicloDias, phIdeal } = req.body;

  if (
    typeof nome !== "string" ||
    !nome.trim() ||
    preco === undefined ||
    !Number.isFinite(Number(preco)) ||
    Number(preco) < 0 ||
    !phIdeal
  ) {
    return res.status(400).json({
      erro: "Informe nome, preço válido e pH ideal."
    });
  }

  next();
}

// Regra exclusiva do SiTa
function validarCicloCultivo(req, res, next) {
  const ciclo = Number(req.body.cicloDias);

  if (
    !Number.isInteger(ciclo) ||
    ciclo < 1 ||
    ciclo > 365
  ) {
    return res.status(400).json({
      erro: "O ciclo de cultivo deve estar entre 1 e 365 dias."
    });
  }

  next();
}

module.exports = {
  validarId,
  validarUsuario,
  validarLogin,
  validarDadosHortalica,
  validarCicloCultivo
};
