const { randomUUID } = require('crypto');
const db = require('../config/db');

// Converte a linha do banco (snake_case) para o formato usado na aplicação (camelCase)
function mapRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    password: row.password,
    createdAt: row.created_at,
  };
}

const User = {
  async findAll() {
    const { rows } = await db.query(
      'SELECT * FROM users ORDER BY created_at DESC'
    );
    return rows.map(mapRow);
  },

  async findById(id) {
    const { rows } = await db.query('SELECT * FROM users WHERE id = $1', [id]);
    return mapRow(rows[0]);
  },

  async findByEmail(email) {
    const { rows } = await db.query('SELECT * FROM users WHERE email = $1', [
      email,
    ]);
    return mapRow(rows[0]);
  },

  async create({ name, email, passwordHash }) {
    const id = randomUUID();
    const { rows } = await db.query(
      `INSERT INTO users (id, name, email, password)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [id, name, email, passwordHash]
    );
    return mapRow(rows[0]);
  },

  async update(id, data) {
    const fields = [];
    const values = [];
    let index = 1;

    if (data.name !== undefined) {
      fields.push(`name = $${index++}`);
      values.push(data.name);
    }
    if (data.email !== undefined) {
      fields.push(`email = $${index++}`);
      values.push(data.email);
    }

    if (fields.length === 0) {
      return this.findById(id);
    }

    values.push(id);
    const { rows } = await db.query(
      `UPDATE users SET ${fields.join(', ')} WHERE id = $${index} RETURNING *`,
      values
    );
    return mapRow(rows[0]);
  },

  async remove(id) {
    const { rowCount } = await db.query('DELETE FROM users WHERE id = $1', [
      id,
    ]);
    return rowCount > 0;
  },
};

module.exports = User;
