'use strict';

const jwt = require('jsonwebtoken');

const COOKIE_NAME = 'unifind_session';

function createTokenService({ secret, expiresIn }) {
  return {
    sign(user) {
      return jwt.sign({ sub: user.id, role: user.role }, secret, { expiresIn });
    },
    verify(token) {
      try {
        const payload = jwt.verify(token, secret);
        return { id: payload.sub, role: payload.role };
      } catch {
        return null;
      }
    },
  };
}

module.exports = { createTokenService, COOKIE_NAME };
