const express = require('express');
const app = express();

// Rota inicial
app.get('/', (req, res) => {
  res.send('Bem-vindo ao nosso site!');
});

// Rota sobre
app.get('/sobre', (req, res) => {
  res.send('Somos uma empresa especializada em tecnologia.');
});

// Rota de contato
app.get('/contato', (req, res) => {
  res.send('Email: contato@empresa.com');
});

// Rota de serviços
app.get('/servicos', (req, res) => {
  res.send('Desenvolvimento Web, Suporte Técnico e Consultoria.');
});

// Inicializa o servidor na porta 3000
app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
