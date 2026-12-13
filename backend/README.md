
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

## Middlewares por rota

### Hortaliças
- GET /hortalicas: verificarArquivo.
- GET /hortalicas/:id: verificarArquivo e validarId.
- POST /hortalicas: verificarArquivo, validarDadosHortalica e validarCicloCultivo.
- PUT /hortalicas/:id: verificarArquivo, validarId, validarDadosHortalica e validarCicloCultivo.
- DELETE /hortalicas/:id: verificarArquivo e validarId.

### Usuários
- POST /usuarios: validarUsuario.
- POST /login: validarLogin.

### Middlewares globais
- CORS: permite requisições de diferentes origens.
- JSON: interpreta dados enviados em JSON.
- Log global: registra horário, método e rota acessada.

## Executar o projeto

Entre na pasta backend e execute:

npm install

npm start

O servidor será iniciado na porta 3000.

## Integrantes

- Victor Luciano Marques Bezerra 
- Kaio Vinicius Da Silva Santana 
