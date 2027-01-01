'use strict';

// Runs every .sql file in db/migrations in name order. Simple on purpose;
// replace with a migration tool once the team picks one.

const fs = require('node:fs');
const path = require('node:path');
const { loadConfig } = require('../src/shared/config');
const { createDb } = require('../src/shared/db/pool');

async function main() {
  const db = createDb(loadConfig().databaseUrl);
  const dir = path.join(__dirname, 'migrations');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.sql')).sort();
  try {
    for (const file of files) {
      await db.query(fs.readFileSync(path.join(dir, file), 'utf8'));
      console.log(`applied ${file}`);
    }
  } finally {
    await db.close();
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
