'use strict';

// UG auth adapter: anti-corruption layer around the UG email /
// authentication service (C4 L3). The real method is still to be
// confirmed (SRS 5.3), so for now it checks the email domain only.
// When the method is confirmed, only this file should change.

function createUgAuthAdapter({ allowedDomains }) {
  const domains = allowedDomains.map((d) => d.toLowerCase());

  return {
    // Returns { valid, role } where role is the default role for that domain.
    async verifyEmail(email) {
      const at = email.lastIndexOf('@');
      if (at < 1) {
        return { valid: false };
      }
      const domain = email.slice(at + 1);
      if (!domains.includes(domain)) {
        return { valid: false };
      }
      return { valid: true, role: domain.startsWith('st.') ? 'student' : 'staff' };
    },
  };
}

module.exports = { createUgAuthAdapter };
