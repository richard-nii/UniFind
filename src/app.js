'use strict';

// Builds the Express app. server.js starts it; tests call createApp()
// with an in-memory repository so they need no database.

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const { createTokenService } = require('./shared/auth/tokens');
const { createAuthMiddleware } = require('./shared/auth/middleware');
const { notFoundHandler, errorHandler } = require('./shared/http/errors');
const { createIdentityModule } = require('./modules/identity');

function createApp({ config, db, userRepository } = {}) {
  const app = express();
  const tokenService = createTokenService({ secret: config.jwtSecret, expiresIn: config.jwtExpiresIn });
  const { requireAuth, requireRole } = createAuthMiddleware(tokenService);

  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors({ origin: config.webOrigin, credentials: true }));
  app.use(express.json({ limit: '100kb' }));
  app.use(cookieParser());

  // Needed again in M4 (container health check). Public.
  app.get('/health', async (req, res) => {
    let database = 'not configured';
    if (db) {
      try {
        await db.ping();
        database = 'ok';
      } catch {
        database = 'unreachable';
      }
    }
    const healthy = database !== 'unreachable';
    res.status(healthy ? 200 : 503).json({ status: healthy ? 'ok' : 'degraded', database });
  });

  const identity = createIdentityModule({ db, userRepository, config, tokenService, requireAuth });
  app.use('/api/auth', identity.router);

  app.use(notFoundHandler);
  app.use(errorHandler);

  // Exposed for other modules' routers as they are added.
  app.locals.auth = { requireAuth, requireRole };
  return app;
}

module.exports = { createApp };
