'use strict';

const { createUgAuthAdapter } = require('../../../src/modules/identity/ugAuthAdapter');

describe('UG auth adapter', () => {
  const adapter = createUgAuthAdapter({ allowedDomains: ['st.ug.edu.gh', 'ug.edu.gh'] });

  test('accepts a student address and gives the student role', async () => {
    await expect(adapter.verifyEmail('test.student@st.ug.edu.gh')).resolves.toEqual({ valid: true, role: 'student' });
  });

  test('accepts a staff address and gives the staff role', async () => {
    await expect(adapter.verifyEmail('test.staff@ug.edu.gh')).resolves.toEqual({ valid: true, role: 'staff' });
  });

  test.each(['someone@gmail.com', 'fake@st.ug.edu.gh.evil.com', 'fake@notug.edu.gh', 'no-at-sign', '@st.ug.edu.gh'])(
    'rejects %s',
    async (email) => {
      await expect(adapter.verifyEmail(email)).resolves.toEqual({ valid: false });
    },
  );
});
