
const express = require("express");
const fs = require("fs");
const path = require("path");

const verificarArquivo = require("../middlewares/verificarArquivo");

const {
  validarId,
  validarDadosHortalica,
  validarCicloCultivo
} = require("../middlewares/validacoes");

const router = express.Router();

const caminhoArquivo = path.join(
  __dirname,
  "..",
  "data",
  "hortalicas.json"
);

function lerHortalicas() {
  return JSON.parse(fs.readFileSync(caminhoArquivo, "utf8"));
}

function salvarHortalicas(hortalicas) {
  fs.writeFileSync(
    caminhoArquivo,
    JSON.stringify(hortalicas, null, 2)
  );
}

// GET: listar todas as hortaliças
router.get(
  "/",
  verificarArquivo("hortalicas.json"),
  (req, res) => {
    res.status(200).json(lerHortalicas());
  }
);

// GET: consultar uma hortaliça pelo ID
router.get(
  "/:id",
  verificarArquivo("hortalicas.json"),
  validarId,
  (req, res) => {
    const hortalicas = lerHortalicas();

    const hortalica = hortalicas.find(
      item => item.id === Number(req.params.id)
    );

    if (!hortalica) {
      return res.status(404).json({
        erro: "Hortaliça não encontrada."
      });
    }

    res.status(200).json(hortalica);
  }
);

// POST: cadastrar uma hortaliça
router.post(
  "/",
  verificarArquivo("hortalicas.json"),
  validarDadosHortalica,
  validarCicloCultivo,
  (req, res) => {
    const hortalicas = lerHortalicas();

    const novaHortalica = {
      id: hortalicas.length
        ? Math.max(...hortalicas.map(item => item.id)) + 1
        : 1,
      nome: req.body.nome.trim(),
      preco: Number(req.body.preco),
      cicloDias: Number(req.body.cicloDias),
      phIdeal: req.body.phIdeal
    };

    hortalicas.push(novaHortalica);
    salvarHortalicas(hortalicas);

    res.status(201).json(novaHortalica);
  }
);

// PUT: atualizar uma hortaliça
router.put(
  "/:id",
  verificarArquivo("hortalicas.json"),
  validarId,
  validarDadosHortalica,
  validarCicloCultivo,
  (req, res) => {
    const hortalicas = lerHortalicas();

    const indice = hortalicas.findIndex(
      item => item.id === Number(req.params.id)
    );

    if (indice === -1) {
      return res.status(404).json({
        erro: "Hortaliça não encontrada."
      });
    }

    hortalicas[indice] = {
      id: Number(req.params.id),
      nome: req.body.nome.trim(),
      preco: Number(req.body.preco),
      cicloDias: Number(req.body.cicloDias),
      phIdeal: req.body.phIdeal
    };

    salvarHortalicas(hortalicas);

    res.status(200).json(hortalicas[indice]);
  }
);

// DELETE: excluir uma hortaliça
router.delete(
  "/:id",
  verificarArquivo("hortalicas.json"),
  validarId,
  (req, res) => {
    const hortalicas = lerHortalicas();

    const indice = hortalicas.findIndex(
      item => item.id === Number(req.params.id)
    );

    if (indice === -1) {
      return res.status(404).json({
        erro: "Hortaliça não encontrada."
      });
    }

    hortalicas.splice(indice, 1);
    salvarHortalicas(hortalicas);

    res.status(204).send();
  }
);

module.exports = router;
