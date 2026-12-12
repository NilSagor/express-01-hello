const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const { Pool } = require('pg')
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

app.get('/', (req, res) => {
  res.send('Hello from Express + Postgres scaffold');
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});

app.get('/db-test', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ok: true, time: result.rows[0].now });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message});
  }
});