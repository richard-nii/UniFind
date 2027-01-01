'use strict';

// SQL for the Identity module's own tables only (ADR-002).

function toUser(row) {
  if (!row) return null;
  return {
    id: row.id,
    email: row.email,
    passwordHash: row.password_hash,
    role: row.role,
    createdAt: row.created_at,
  };
}

function createUserRepository(db) {
  return {
    async findByEmail(email) {
      const { rows } = await db.query(
        'SELECT id, email, password_hash, role, created_at FROM identity_users WHERE email = $1',
        [email],
      );
      return toUser(rows[0]);
    },
    async findById(id) {
      const { rows } = await db.query(
        'SELECT id, email, password_hash, role, created_at FROM identity_users WHERE id = $1',
        [id],
      );
      return toUser(rows[0]);
    },
    async create({ email, passwordHash, role }) {
      const { rows } = await db.query(
        `INSERT INTO identity_users (email, password_hash, role)
         VALUES ($1, $2, $3)
         RETURNING id, email, password_hash, role, created_at`,
        [email, passwordHash, role],
      );
      return toUser(rows[0]);
    },
  };
}

module.exports = { createUserRepository };
