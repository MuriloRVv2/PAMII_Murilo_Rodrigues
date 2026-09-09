const { Pool } = require('pg');

// Se DATABASE_URL estiver definida (comum em serviços gerenciados de Postgres),
// usamos ela. Caso contrário, montamos a conexão a partir das variáveis PG*.
const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.PGSSL === 'true' ? { rejectUnauthorized: false } : false,
    })
  : new Pool({
      host: process.env.PGHOST || 'localhost',
      port: Number(process.env.PGPORT) || 5432,
      user: process.env.PGUSER || 'postgres',
      password: process.env.PGPASSWORD || 'postgres',
      database: process.env.PGDATABASE || 'cadastro_api',
      ssl: process.env.PGSSL === 'true' ? { rejectUnauthorized: false } : false,
    });

pool.on('error', (err) => {
  console.error('Erro inesperado no pool do Postgres:', err);
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};
