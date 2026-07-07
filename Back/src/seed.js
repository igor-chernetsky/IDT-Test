require('dotenv').config();

const fs = require('fs');
const path = require('path');
const { pool } = require('./db');

const STATES_FILE = path.join(__dirname, '../data/usa-states/USA-states.json');
const COUNTIES_DIR = path.join(__dirname, '../data/states');

async function createTables() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS states (
      id SERIAL PRIMARY KEY,
      state VARCHAR(100) NOT NULL UNIQUE,
      population INTEGER NOT NULL,
      counties INTEGER NOT NULL,
      detail TEXT NOT NULL
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS counties (
      id SERIAL PRIMARY KEY,
      state_id INTEGER NOT NULL REFERENCES states(id) ON DELETE CASCADE,
      name VARCHAR(200) NOT NULL,
      population INTEGER NOT NULL,
      UNIQUE (state_id, name)
    )
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_counties_state_id ON counties(state_id)
  `);
}

async function seedStates() {
  const port = process.env.PORT || 3000;
  const raw = fs.readFileSync(STATES_FILE, 'utf8');
  const states = JSON.parse(raw);

  for (const row of states) {
    const detail = row.detail.replace('nnn', String(port));

    await pool.query(
      `INSERT INTO states (state, population, counties, detail)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (state) DO UPDATE SET
         population = EXCLUDED.population,
         counties = EXCLUDED.counties,
         detail = EXCLUDED.detail`,
      [row.state, row.population, row.counties, detail]
    );
  }
}

async function seedCounties() {
  const files = fs.readdirSync(COUNTIES_DIR).filter((f) => f.endsWith('.json'));

  for (const file of files) {
    const stateName = path.basename(file, '.json');
    const { rows } = await pool.query('SELECT id FROM states WHERE state = $1', [stateName]);

    if (rows.length === 0) {
      console.warn(`No state found for county file: ${file}`);
      continue;
    }

    const stateId = rows[0].id;
    const counties = JSON.parse(fs.readFileSync(path.join(COUNTIES_DIR, file), 'utf8'));

    for (const county of counties) {
      await pool.query(
        `INSERT INTO counties (state_id, name, population)
         VALUES ($1, $2, $3)
         ON CONFLICT (state_id, name) DO UPDATE SET
           population = EXCLUDED.population`,
        [stateId, county.county, county.population]
      );
    }
  }
}

async function run() {
  try {
    await createTables();
    await seedStates();
    await seedCounties();
    console.log('Database seeded successfully.');
  } finally {
    await pool.end();
  }
}

if (require.main === module) {
  run().catch((err) => {
    console.error('Seed failed:', err.message);
    process.exit(1);
  });
}

module.exports = { createTables, seedStates, seedCounties };
