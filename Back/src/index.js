require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { pool } = require('./db');
const { createTables, seedStates, seedCounties } = require('./seed');
const statesRouter = require('./routes/states');
const stateRouter = require('./routes/state');

const PORT = process.env.PORT || 3000;

async function start() {
  await createTables();
  await seedStates();
  await seedCounties();

  const app = express();

  app.use(cors());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/states', statesRouter);
  app.use('/state', stateRouter);

  app.listen(PORT, () => {
    console.log(`API listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err.message);
  pool.end();
  process.exit(1);
});
