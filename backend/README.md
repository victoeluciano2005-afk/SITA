
# SiTa - Backend

## Descrição
API de gerenciamento de informações sobre hortaliças,
desenvolvida para o projeto SiTa (Sistema de Horta).

## Tecnologias
- Node.js
- Express
- CORS
- Arquivos JSON para armazenamento dos dados

## Estrutura
- server.js: servidor principal.
- routes/hortalicas.js: rotas de hortaliças.
- routes/usuarios.js: cadastro e login.
- middlewares/validacoes.js: validações.
- middlewares/verificarArquivo.js: verificação dos arquivos.
- data/hortalicas.json: dados das hortaliças.
- data/usuarios.json: dados dos usuários.

## Rotas

### Hortaliças
- GET /hortalicas
- GET /hortalicas/:id
- POST /hortalicas
- PUT /hortalicas/:id
- DELETE /hortalicas/:id

### Usuários
- POST /usuarios
- POST /login

## Middlewares
- validarId
- validarUsuario
- validarLogin
- validarDadosHortalica
- validarCicloCultivo
- verificarArquivo
- CORS, JSON e log global.

## Executar o projeto

Entre na pasta backend e execute:

npm install

npm start

O servidor será iniciado na porta 3000.

## Integrantes
Adicionar os nomes completos dos integrantes do grupo.
