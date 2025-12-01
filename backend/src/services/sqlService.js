const { getPool } = require('../config/pg');

async function runQuery(query) {
  const pool = getPool();
  const client = await pool.connect();
  try {
    // run in a transaction to isolate and roll back any accidental changes
    await client.query('BEGIN');
    // NOTE: We already validate queries to be SELECT only. Still using tx ensures safety.
    const res = await client.query(query);
    await client.query('ROLLBACK'); // rollback to be safe
    return { rows: res.rows, fields: res.fields };
  } catch (err) {
    try { await client.query('ROLLBACK'); } catch(e){ }
    throw err;
  } finally {
    client.release();
  }
}

module.exports = { runQuery };
