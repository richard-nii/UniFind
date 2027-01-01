'use strict';

// Business rules for Identity & Access (FR-1.1 to FR-1.3, NFR-04).

const bcrypt = require('bcryptjs');
const { badRequest, conflict, unauthorised } = require('../../shared/http/errors');
const { checkCredentialsShape, checkPasswordRules } = require('./validation');

const BCRYPT_ROUNDS = 12;

// A real bcrypt hash, so a sign-in for an unknown email takes as long as
// one with a wrong password and does not reveal which emails exist.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password-1', BCRYPT_ROUNDS);

function publicUser(user) {
  return { id: user.id, email: user.email, role: user.role };
}

function createIdentityService({ userRepository, ugAuthAdapter, rounds = BCRYPT_ROUNDS }) {
  async function register(body) {
    const { email, password } = checkCredentialsShape(body);

    const check = await ugAuthAdapter.verifyEmail(email);
    if (!check.valid) {
      throw badRequest('NOT_UG_EMAIL', 'Use your University of Ghana email address');
    }
    checkPasswordRules(password);

    if (await userRepository.findByEmail(email)) {
      throw conflict('EMAIL_TAKEN', 'An account with this email address already exists');
    }

    const passwordHash = await bcrypt.hash(password, rounds);
    const user = await userRepository.create({ email, passwordHash, role: check.role });
    return publicUser(user);
  }

  async function signIn(body) {
    const { email, password } = checkCredentialsShape(body);
    const user = await userRepository.findByEmail(email);
    const matches = await bcrypt.compare(password, user ? user.passwordHash : DUMMY_HASH);
    if (!user || !matches) {
      throw unauthorised('Incorrect email or password');
    }
    return publicUser(user);
  }

  // Public function other modules may call (ADR-002), e.g. the auth middleware
  // or Chain of Custody looking up a user.
  async function getUserById(id) {
    const user = await userRepository.findById(id);
    return user ? publicUser(user) : null;
  }

  return { register, signIn, getUserById };
}

module.exports = { createIdentityService, publicUser };
