'use strict';

// Reads settings once at start-up (C4 L3: Config, src/shared).
require('dotenv').config({ quiet: true });

function list(value, fallback) {
  return (value || fallback)
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
}

function loadConfig(env = process.env) {
  const nodeEnv = env.NODE_ENV || 'development';
  const jwtSecret = env.JWT_SECRET || (nodeEnv === 'production' ? '' : 'dev-only-secret-not-for-production-use');

  if (!jwtSecret || jwtSecret.length < 32) {
    throw new Error('JWT_SECRET must be set and at least 32 characters long');
  }

  return {
    nodeEnv,
    port: Number(env.PORT) || 4000,
    databaseUrl: env.DATABASE_URL || 'postgres://unifind:unifind@localhost:5432/unifind',
    jwtSecret,
    jwtExpiresIn: env.JWT_EXPIRES_IN || '8h',
    allowedEmailDomains: list(env.ALLOWED_EMAIL_DOMAINS, 'st.ug.edu.gh,ug.edu.gh'),
    webOrigin: env.WEB_ORIGIN || 'http://localhost:5173',
  };
}

module.exports = { loadConfig };
