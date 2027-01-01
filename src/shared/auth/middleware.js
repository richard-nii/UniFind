'use strict';

// Auth and role middleware (C4 L3, src/shared; FR-1.4, NFR-05).
// 401 when signed out, 403 when the role is not allowed.
// Public routes (register, sign in, /health) simply do not use requireAuth.
// Record ownership checks stay in each module's service.

const { COOKIE_NAME } = require('./tokens');
const { unauthorised, forbidden } = require('../http/errors');

function createAuthMiddleware(tokenService) {
  function requireAuth(req, res, next) {
    const token = req.cookies && req.cookies[COOKIE_NAME];
    const user = token ? tokenService.verify(token) : null;
    if (!user) {
      return next(unauthorised());
    }
    req.user = user;
    return next();
  }

  function requireRole(...roles) {
    return (req, res, next) => {
      if (!req.user) {
        return next(unauthorised());
      }
      if (!roles.includes(req.user.role)) {
        return next(forbidden());
      }
      return next();
    };
  }

  return { requireAuth, requireRole };
}

module.exports = { createAuthMiddleware };
