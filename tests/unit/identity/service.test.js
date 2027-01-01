'use strict';

const { createIdentityService } = require('../../../src/modules/identity/service');
const { createUgAuthAdapter } = require('../../../src/modules/identity/ugAuthAdapter');
const { createInMemoryUserRepository } = require('../../helpers/inMemoryUserRepository');

function setup() {
  const userRepository = createInMemoryUserRepository();
  const ugAuthAdapter = createUgAuthAdapter({ allowedDomains: ['st.ug.edu.gh', 'ug.edu.gh'] });
  const service = createIdentityService({ userRepository, ugAuthAdapter, rounds: 4 });
  return { service, userRepository };
}

describe('Identity service', () => {
  test('stores a salted hash, never the plain password (NFR-04)', async () => {
    const { service, userRepository } = setup();
    await service.register({ email: 'test.student@st.ug.edu.gh', password: 'secret123' });
    const [stored] = userRepository.all();
    expect(stored.passwordHash).not.toContain('secret123');
    expect(stored.passwordHash).toMatch(/^\$2[aby]\$/);
  });

  test('normalises the email to lower case', async () => {
    const { service } = setup();
    const user = await service.register({ email: '  Test.Student@ST.UG.EDU.GH ', password: 'secret123' });
    expect(user.email).toBe('test.student@st.ug.edu.gh');
  });

  test('rejects a non-UG email (US-20)', async () => {
    const { service, userRepository } = setup();
    await expect(service.register({ email: 'someone@gmail.com', password: 'secret123' })).rejects.toMatchObject({
      status: 400,
      message: 'Use your University of Ghana email address',
    });
    expect(userRepository.all()).toHaveLength(0);
  });

  test('rejects a weak password', async () => {
    const { service } = setup();
    await expect(service.register({ email: 'test.student@st.ug.edu.gh', password: 'short' })).rejects.toMatchObject({
      status: 400,
      code: 'WEAK_PASSWORD',
    });
  });

  test('rejects a second account with the same email', async () => {
    const { service } = setup();
    await service.register({ email: 'test.student@st.ug.edu.gh', password: 'secret123' });
    await expect(service.register({ email: 'test.student@st.ug.edu.gh', password: 'secret123' })).rejects.toMatchObject({
      status: 409,
    });
  });

  test('signs in with the right password and refuses a wrong one (US-21)', async () => {
    const { service } = setup();
    await service.register({ email: 'test.student@st.ug.edu.gh', password: 'secret123' });
    await expect(service.signIn({ email: 'test.student@st.ug.edu.gh', password: 'secret123' })).resolves.toMatchObject({
      email: 'test.student@st.ug.edu.gh',
      role: 'student',
    });
    await expect(service.signIn({ email: 'test.student@st.ug.edu.gh', password: 'wrong123' })).rejects.toMatchObject({
      status: 401,
      message: 'Incorrect email or password',
    });
  });

  test('gives the same answer for an unknown email as for a wrong password', async () => {
    const { service } = setup();
    await expect(service.signIn({ email: 'nobody@st.ug.edu.gh', password: 'secret123' })).rejects.toMatchObject({
      status: 401,
      message: 'Incorrect email or password',
    });
  });
});
