-- Identity & Access: users (FR-1.1 to FR-1.3, NFR-04).
-- Provisional until ADR-003 (Ileme) fixes the schema conventions.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS identity_users (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL DEFAULT 'student'
                CHECK (role IN ('student', 'staff', 'agent', 'admin')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT identity_users_email_lowercase CHECK (email = lower(email))
);
