'use strict';

const express = require('express');
const { COOKIE_NAME } = require('../../shared/auth/tokens');
const { unauthorised } = require('../../shared/http/errors');

function cookieOptions(config) {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.nodeEnv === 'production',
    path: '/',
  };
}

function createIdentityRouter({ identityService, tokenService, requireAuth, config }) {
  const router = express.Router();

  // US-20: register with a UG email (public route)
  router.post('/register', async (req, res) => {
    const user = await identityService.register(req.body);
    res.status(201).json({ message: 'Account created', user });
  });

  // US-21: sign in (public route)
  router.post('/sign-in', async (req, res) => {
    const user = await identityService.signIn(req.body);
    res.cookie(COOKIE_NAME, tokenService.sign(user), cookieOptions(config));
    res.status(200).json({ user });
  });

  // US-21: sign out
  router.post('/sign-out', (req, res) => {
    res.clearCookie(COOKIE_NAME, cookieOptions(config));
    res.status(204).end();
  });

  // Who is signed in (used by the web app after sign-in and on reload)
  router.get('/me', requireAuth, async (req, res) => {
    const user = await identityService.getUserById(req.user.id);
    if (!user) {
      throw unauthorised();
    }
    res.json({ user });
  });

  return router;
}

module.exports = { createIdentityRouter };
