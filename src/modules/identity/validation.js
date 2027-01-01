'use strict';

const { badRequest } = require('../../shared/http/errors');

// Password rules: not yet written in the SRS or M1. Provisional rule,
// recorded as a debt item until the group agrees one.
const PASSWORD_MIN_LENGTH = 8;

function normaliseEmail(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

function checkCredentialsShape(body) {
  const email = normaliseEmail(body && body.email);
  const password = body && typeof body.password === 'string' ? body.password : '';
  if (!email || !password) {
    throw badRequest('MISSING_FIELDS', 'Email address and password are required');
  }
  return { email, password };
}

function checkPasswordRules(password) {
  const ok = password.length >= PASSWORD_MIN_LENGTH && /[A-Za-z]/.test(password) && /\d/.test(password);
  if (!ok) {
    throw badRequest(
      'WEAK_PASSWORD',
      `Password must be at least ${PASSWORD_MIN_LENGTH} characters and include a letter and a number`,
    );
  }
}

module.exports = { normaliseEmail, checkCredentialsShape, checkPasswordRules, PASSWORD_MIN_LENGTH };
