function errorHandler(err, req, res, next) {
  console.error(err.stack);

  // Código 23505 do Postgres = violação de restrição UNIQUE (ex.: e-mail repetido)
  if (err.code === '23505') {
    return res.status(409).json({ message: 'E-mail já cadastrado' });
  }

  res.status(err.status || 500).json({
    message: err.message || 'Erro interno do servidor',
  });
}

module.exports = { errorHandler };
