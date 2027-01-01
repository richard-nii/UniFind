'use strict';

// HTTP entry and error handling (C4 L3, src/shared).
// Errors leave the API as { error: { code, message } } and never leak stack traces.

class AppError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const badRequest = (code, message) => new AppError(400, code, message);
const unauthorised = (message = 'Sign in to continue') => new AppError(401, 'UNAUTHENTICATED', message);
const forbidden = (message = 'You do not have access to this page') => new AppError(403, 'FORBIDDEN', message);
const conflict = (code, message) => new AppError(409, code, message);

function notFoundHandler(req, res) {
  res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Not found' } });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.status).json({ error: { code: err.code, message: err.message } });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: { code: 'INVALID_JSON', message: 'Request body is not valid JSON' } });
  }
  if (process.env.NODE_ENV !== 'test') {
    console.error(err);
  }
  return res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Something went wrong' } });
}

module.exports = { AppError, badRequest, unauthorised, forbidden, conflict, notFoundHandler, errorHandler };
