'use strict';

// Data-access layer (C4 L3, src/shared): connection pool, parameterised
// queries and transactions. Modules only touch their own tables through it.

const { Pool } = require('pg');

function createDb(connectionString) {
  const pool = new Pool({ connectionString });

  return {
    query(text, params) {
      return pool.query(text, params);
    },
    async withTransaction(work) {
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        const result = await work(client);
        await client.query('COMMIT');
        return result;
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      } finally {
        client.release();
      }
    },
    async ping() {
      await pool.query('SELECT 1');
    },
    close() {
      return pool.end();
    },
  };
}

module.exports = { createDb };
