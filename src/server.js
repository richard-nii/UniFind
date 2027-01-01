'use strict';

const { loadConfig } = require('./shared/config');
const { createDb } = require('./shared/db/pool');
const { createApp } = require('./app');

const config = loadConfig();
const db = createDb(config.databaseUrl);
const app = createApp({ config, db });

app.listen(config.port, () => {
  console.log(`UniFind API listening on http://localhost:${config.port}`);
});
