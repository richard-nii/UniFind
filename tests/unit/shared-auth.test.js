'use strict';

const { createTokenService } = require('../../src/shared/auth/tokens');
const { createAuthMiddleware } = require('../../src/shared/auth/middleware');

const tokens = createTokenService({ secret: 'test-secret-that-is-at-least-32-characters', expiresIn: '1h' });
const { requireAuth, requireRole } = createAuthMiddleware(tokens);

function run(mw, req) {
  return new Promise((resolve) => mw(req, {}, (err) => resolve(err)));
}

describe('auth and role middleware', () => {
  test('requireAuth passes a valid token and sets req.user', async () => {
    const req = { cookies: { unifind_session: tokens.sign({ id: 'u1', role: 'student' }) } };
    await expect(run(requireAuth, req)).resolves.toBeUndefined();
    expect(req.user).toEqual({ id: 'u1', role: 'student' });
  });

  test('requireRole gives 403 for the wrong role', async () => {
    const err = await run(requireRole('admin'), { user: { id: 'u1', role: 'student' } });
    expect(err.status).toBe(403);
    expect(err.message).toBe('You do not have access to this page');
  });

  test('requireRole lets an allowed role through', async () => {
    await expect(run(requireRole('admin', 'agent'), { user: { id: 'u2', role: 'agent' } })).resolves.toBeUndefined();
  });
});
