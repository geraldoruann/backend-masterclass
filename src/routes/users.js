const express = require('express');
const router = express.Router();

// banco fake em memória
const users = [];

// GET /users
router.get('/', (req, res) => {
  return res.json({
    message: 'Lista de usuários',
    users
  });
});

// POST /users
router.post('/', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: 'Nome e email são obrigatórios'
    });
  }

  const newUser = { name, email };
  users.push(newUser);

  return res.status(201).json({
    message: 'Usuário criado com sucesso',
    user: newUser
  });
});
// PUT /users
router.put('/', (req, res) => {
  const { email, name } = req.body;

  // validação
  if (!email || !name) {
    return res.status(400).json({
      error: 'Email e nome são obrigatórios'
    });
  }

  // encontrar usuário
  const userIndex = users.findIndex(user => user.email === email);

  if (userIndex === -1) {
    return res.status(404).json({
      error: 'Usuário não encontrado'
    });
  }

  // atualizar nome
  users[userIndex].name = name;

  return res.json({
    message: 'Usuário atualizado com sucesso',
    user: users[userIndex]
  });
});

// DELETE /users
router.delete('/', (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      error: 'Email é obrigatório'
    });
  }

  const userIndex = users.findIndex(user => user.email === email);

  if (userIndex === -1) {
    return res.status(404).json({
      error: 'Usuário não encontrado'
    });
  }

  users.splice(userIndex, 1);

  return res.json({
    message: 'Usuário removido com sucesso'
  });
});

module.exports = router;
