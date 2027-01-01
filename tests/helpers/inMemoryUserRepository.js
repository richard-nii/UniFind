'use strict';

const { randomUUID } = require('node:crypto');

// Same interface as src/modules/identity/repository.js, kept in memory.
function createInMemoryUserRepository() {
  const users = new Map();
  return {
    async findByEmail(email) {
      return [...users.values()].find((u) => u.email === email) || null;
    },
    async findById(id) {
      return users.get(id) || null;
    },
    async create({ email, passwordHash, role }) {
      const user = { id: randomUUID(), email, passwordHash, role, createdAt: new Date() };
      users.set(user.id, user);
      return user;
    },
    all() {
      return [...users.values()];
    },
  };
}

module.exports = { createInMemoryUserRepository };
