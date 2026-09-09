const User = require('../models/User');

async function listUsers(req, res, next) {
  try {
    const users = await User.findAll();
    res.json(users.map(({ password, ...u }) => u));
  } catch (err) {
    next(err);
  }
}

async function getUser(req, res, next) {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });
    const { password, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
  } catch (err) {
    next(err);
  }
}

async function updateUser(req, res, next) {
  try {
    const { name, email } = req.body;
    const user = await User.update(req.params.id, { name, email });
    if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });
    const { password, ...userWithoutPassword } = user;
    res.json({ message: 'Usuário atualizado com sucesso', user: userWithoutPassword });
  } catch (err) {
    next(err);
  }
}

async function deleteUser(req, res, next) {
  try {
    const removed = await User.remove(req.params.id);
    if (!removed) return res.status(404).json({ message: 'Usuário não encontrado' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = { listUsers, getUser, updateUser, deleteUser };
