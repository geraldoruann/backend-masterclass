const express = require('express');

const app = express();

// permite receber JSON
app.use(express.json());

// importar rotas
const usersRoutes = require('./routes/users');

// usar rotas
app.use('/users', usersRoutes);

// rota principal
app.get('/', (req, res) => {
  res.send('API rodando com nodemon 🔥');
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
