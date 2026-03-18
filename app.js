// Ponto de entrada da aplicação
const express = require('express');
const db = require('./db/connection');
const contatosRouter = require('./routes/contatos');

const app = express();
const PORT = 3000;

// Middleware para interpretar JSON no body das requisições
app.use(express.json());

// Rotas
app.use('/contatos', contatosRouter);

// Sincroniza os models com o banco e inicia o servidor
db.sync()
  .then(() => {
    console.log('Banco de dados sincronizado.');
    app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Erro ao conectar ao banco de dados:', err);
  });
