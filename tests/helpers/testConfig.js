'use strict';

const { loadConfig } = require('../../src/shared/config');

function testConfig() {
  return loadConfig({
    NODE_ENV: 'test',
    JWT_SECRET: 'test-secret-that-is-at-least-32-characters',
    ALLOWED_EMAIL_DOMAINS: 'st.ug.edu.gh,ug.edu.gh',
  });
}

module.exports = { testConfig };
