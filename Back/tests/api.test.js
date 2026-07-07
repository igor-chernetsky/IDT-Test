require('dotenv').config();

const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const { createApp } = require('../src/app');
const { pool } = require('../src/db');
const { createTables, seedStates, seedCounties } = require('../src/seed');

describe('API integration', () => {
  let app;

  before(async () => {
    await createTables();
    await seedStates();
    await seedCounties();
    app = createApp();
  });

  after(async () => {
    await pool.end();
  });

  it('GET /states returns all states', async () => {
    const res = await request(app).get('/states');

    assert.equal(res.status, 200);
    assert.equal(res.body.length, 51);
    assert.equal(res.body[0].state, 'Alabama');
    assert.ok(res.body[0].detail.includes('/state/Alabama'));
  });

  it('GET /state/:name returns state with counties', async () => {
    const res = await request(app).get('/state/New+York');

    assert.equal(res.status, 200);
    assert.equal(res.body.state, 'New York');
    assert.equal(res.body.countyList.length, 62);
    assert.ok(res.body.countyList[0].county);
    assert.ok(typeof res.body.countyList[0].population === 'number');
  });

  it('GET /state/:name returns 404 for unknown state', async () => {
    const res = await request(app).get('/state/NotAState');

    assert.equal(res.status, 404);
    assert.equal(res.body.error, 'State not found');
  });
});
