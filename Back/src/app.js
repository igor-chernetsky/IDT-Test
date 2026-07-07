const express = require('express');
const cors = require('cors');
const statesRouter = require('./routes/states');
const stateRouter = require('./routes/state');

function createApp() {
  const app = express();

  app.use(cors());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/states', statesRouter);
  app.use('/state', stateRouter);

  return app;
}

module.exports = { createApp };
