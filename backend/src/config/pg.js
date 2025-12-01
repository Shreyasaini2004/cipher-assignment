const { Pool } = require('pg');

let pool = null;

function initPool(config) {
  pool = new Pool(config);
  pool.on('connect', () => console.log('[pg] connected'));
  return pool;
}

function getPool() {
  if (!pool) throw new Error('PG pool not initialized');
  return pool;
}

module.exports = { initPool, getPool };
