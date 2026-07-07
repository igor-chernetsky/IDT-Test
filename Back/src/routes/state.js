const express = require('express');
const { pool } = require('../db');

const router = express.Router();

function decodeStateName(raw) {
  return decodeURIComponent(raw.replace(/\+/g, ' '));
}

router.get('/:name', async (req, res) => {
  const stateName = decodeStateName(req.params.name);

  try {
    const stateResult = await pool.query(
      'SELECT state, population, counties, detail FROM states WHERE state = $1',
      [stateName]
    );

    if (stateResult.rows.length === 0) {
      res.status(404).json({ error: 'State not found' });
      return;
    }

    const countyResult = await pool.query(
      `SELECT c.name, c.population
       FROM counties c
       JOIN states s ON s.id = c.state_id
       WHERE s.state = $1
       ORDER BY c.name`,
      [stateName]
    );

    const state = stateResult.rows[0];

    res.json({
      state: state.state,
      population: state.population,
      counties: state.counties,
      detail: state.detail,
      countyList: countyResult.rows.map((row) => ({
        county: row.name,
        population: row.population,
      })),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch state' });
  }
});

module.exports = router;
