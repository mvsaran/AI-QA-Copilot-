/**
 * server.js
 * Entry point – starts the Express HTTP server.
 */

'use strict';

require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`\n🚀  AI QA Copilot server running on http://localhost:${PORT}`);
  console.log(`   Environment : ${process.env.NODE_ENV || 'development'}`);
  console.log(`   Model       : ${process.env.OPENAI_MODEL || 'gpt-4o'}\n`);
});
