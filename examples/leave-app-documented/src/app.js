const express = require('express');
const { authenticate } = require('./middleware/auth');
const leaves = require('./routes/leaves');
const balances = require('./routes/balances');

function createApp() {
  const app = express();
  app.use(express.json());

  app.get('/health', (req, res) => res.json({ ok: true }));

  app.use('/api/v1/leaves', authenticate, leaves);
  app.use('/api/v1/balances', authenticate, balances);

  app.use((err, req, res, next) => {
    const status = err.status || 500;
    if (status === 500) console.error(err);
    res.status(status).json({ error: err.code || 'INTERNAL', message: err.message });
  });

  return app;
}

module.exports = { createApp };
