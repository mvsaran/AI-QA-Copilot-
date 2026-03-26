/**
 * utils/errorMiddleware.js
 * Express 404 and global error handler middleware.
 */

'use strict';

/**
 * 404 handler – catches unmatched routes.
 */
const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.status = 404;
  next(error);
};

/**
 * Global error handler.
 * Returns consistent JSON error shapes regardless of error origin.
 */
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const status = err.status || err.statusCode || 500;

  // Mask internal server details in production
  const isProd = process.env.NODE_ENV === 'production';
  const message = isProd && status === 500
    ? 'An unexpected error occurred. Please try again.'
    : err.message || 'Unknown error';

  console.error(`[ERROR] ${req.method} ${req.path} – ${status}: ${err.message}`);
  if (!isProd && err.stack) {
    console.error(err.stack);
  }

  res.status(status).json({
    success: false,
    error: message,
    ...((!isProd && err.details) ? { details: err.details } : {}),
  });
};

module.exports = { notFound, errorHandler };
