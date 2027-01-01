'use strict';

const request = require('supertest');
const { createApp } = require('../../src/app');
const { createInMemoryUserRepository } = require('../helpers/inMemoryUserRepository');
const { testConfig } = require('../helpers/testConfig');

function makeApp() {
  return createApp({ config: testConfig(), userRepository: createInMemoryUserRepository() });
}

const student = { email: 'test.student@st.ug.edu.gh', password: 'secret123' };

describe('GET /health', () => {
  test('returns 200 without signing in', async () => {
    const res = await request(makeApp()).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('US-20 Register with a UG email', () => {
  test('creates an account for a valid UG email', async () => {
    const res = await request(makeApp()).post('/api/auth/register').send(student);
    expect(res.status).toBe(201);
    expect(res.body.message).toBe('Account created');
    expect(res.body.user).toEqual({ id: expect.any(String), email: student.email, role: 'student' });
    expect(JSON.stringify(res.body)).not.toContain('password');
  });

  test('rejects a non-UG email', async () => {
    const res = await request(makeApp())
      .post('/api/auth/register')
      .send({ email: 'someone@gmail.com', password: 'secret123' });
    expect(res.status).toBe(400);
    expect(res.body.error.message).toBe('Use your University of Ghana email address');
  });

  test('rejects missing fields', async () => {
    const res = await request(makeApp()).post('/api/auth/register').send({});
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('MISSING_FIELDS');
  });
});

describe('US-21 Sign in and sign out', () => {
  test('sign in sets an httpOnly cookie and /me returns the user', async () => {
    const agent = request.agent(makeApp());
    await agent.post('/api/auth/register').send(student).expect(201);

    const signIn = await agent.post('/api/auth/sign-in').send(student);
    expect(signIn.status).toBe(200);
    expect(signIn.headers['set-cookie'].join(';')).toMatch(/unifind_session=.+HttpOnly/i);

    const me = await agent.get('/api/auth/me');
    expect(me.status).toBe(200);
    expect(me.body.user.email).toBe(student.email);
  });

  test('wrong password gives 401 and the agreed message', async () => {
    const agent = request.agent(makeApp());
    await agent.post('/api/auth/register').send(student).expect(201);
    const res = await agent.post('/api/auth/sign-in').send({ ...student, password: 'wrong123' });
    expect(res.status).toBe(401);
    expect(res.body.error.message).toBe('Incorrect email or password');
  });

  test('after sign out, /me gives 401', async () => {
    const agent = request.agent(makeApp());
    await agent.post('/api/auth/register').send(student).expect(201);
    await agent.post('/api/auth/sign-in').send(student).expect(200);
    await agent.post('/api/auth/sign-out').expect(204);
    await agent.get('/api/auth/me').expect(401);
  });
});

describe('US-22 Protected routes', () => {
  test('/me gives 401 when signed out', async () => {
    const res = await request(makeApp()).get('/api/auth/me');
    expect(res.status).toBe(401);
  });

  test('a forged cookie gives 401', async () => {
    const res = await request(makeApp()).get('/api/auth/me').set('Cookie', 'unifind_session=not-a-real-token');
    expect(res.status).toBe(401);
  });
});

describe('Error handling', () => {
  test('unknown route gives a JSON 404', async () => {
    const res = await request(makeApp()).get('/api/nope');
    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('NOT_FOUND');
  });

  test('malformed JSON gives 400, not 500', async () => {
    const res = await request(makeApp())
      .post('/api/auth/sign-in')
      .set('Content-Type', 'application/json')
      .send('{bad json');
    expect(res.status).toBe(400);
  });
});
