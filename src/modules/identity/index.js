'use strict';

// Public face of the Identity & Access module. Other modules import from
// here only, never from repository.js (ADR-002).

const { createUserRepository } = require('./repository');
const { createIdentityService } = require('./service');
const { createIdentityRouter } = require('./routes');
const { createUgAuthAdapter } = require('./ugAuthAdapter');

function createIdentityModule({ db, userRepository, config, tokenService, requireAuth }) {
  const repo = userRepository || createUserRepository(db);
  const ugAuthAdapter = createUgAuthAdapter({ allowedDomains: config.allowedEmailDomains });
  const identityService = createIdentityService({ userRepository: repo, ugAuthAdapter });
  const router = createIdentityRouter({ identityService, tokenService, requireAuth, config });

  return {
    router,
    getUserById: identityService.getUserById,
  };
}

module.exports = { createIdentityModule };
