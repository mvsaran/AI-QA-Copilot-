/**
 * app.js
 * Express application setup – middleware, routes, and error handling.
 */

'use strict';

const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const copilotRoutes = require('./routes/copilot.routes');
const { notFound, errorHandler } = require('./utils/errorMiddleware');

const app = express();

// ──────────────────────────────────────────────
// Security / CORS
// ──────────────────────────────────────────────
const allowedOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(
  cors({
    origin: allowedOrigin,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  })
);

// ──────────────────────────────────────────────
// Body parsing
// ──────────────────────────────────────────────
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

// ──────────────────────────────────────────────
// Rate limiting
// ──────────────────────────────────────────────
const apiLimiter = rateLimit({
  windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 min
  max: Number(process.env.RATE_LIMIT_MAX_REQUESTS) || 50,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many requests – please wait before trying again.',
  },
});

app.use('/api/', apiLimiter);

// ──────────────────────────────────────────────
// Health check
// ──────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ──────────────────────────────────────────────
// API routes
// ──────────────────────────────────────────────
app.use('/api/copilot', copilotRoutes);

// ──────────────────────────────────────────────
// Error handling
// ──────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

module.exports = app;
