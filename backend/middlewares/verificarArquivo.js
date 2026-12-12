
const fs = require("fs");
const path = require("path");

function verificarArquivo(nomeArquivo) {
  return (req, res, next) => {
    const caminho = path.join(
      __dirname,
      "..",
      "data",
      nomeArquivo
    );

    if (!fs.existsSync(caminho)) {
      return res.status(500).json({
        erro: `O arquivo ${nomeArquivo} não foi encontrado.`
      });
    }

    next();
  };
}

module.exports = verificarArquivo;
