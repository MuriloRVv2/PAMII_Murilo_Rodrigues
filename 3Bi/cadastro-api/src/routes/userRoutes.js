const { Router } = require('express');
const { body } = require('express-validator');
const {
  listUsers,
  getUser,
  updateUser,
  deleteUser,
} = require('../controllers/userController');
const { authMiddleware } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

const router = Router();

// Todas as rotas abaixo exigem token JWT válido
router.use(authMiddleware);

router.get('/', listUsers);
router.get('/:id', getUser);

router.put(
  '/:id',
  [
    body('name').optional().trim().notEmpty(),
    body('email').optional().isEmail(),
  ],
  validate,
  updateUser
);

router.delete('/:id', deleteUser);

module.exports = router;
