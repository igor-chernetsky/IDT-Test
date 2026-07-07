require('dotenv').config();

const { pool } = require('./db');
const { createTables, seedStates, seedCounties } = require('./seed');
const { createApp } = require('./app');

const PORT = process.env.PORT || 3000;

async function start() {
  await createTables();
  await seedStates();
  await seedCounties();

  const app = createApp();

  app.listen(PORT, () => {
    console.log(`API listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err.message);
  pool.end();
  process.exit(1);
});
