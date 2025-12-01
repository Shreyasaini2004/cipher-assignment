require('dotenv').config();
const mongoose = require('mongoose');
const { initPool } = require('../config/pg');
const Assignment = require('../models/Assignment');

async function main() {
  // connect
  await mongoose.connect(process.env.MONGO_URI);
  const pool = initPool({
    host: process.env.PG_HOST,
    port: process.env.PG_PORT,
    database: process.env.PG_DATABASE,
    user: process.env.PG_USER,
    password: process.env.PG_PASSWORD
  });

  // example assignment
  const assignmentsData = [
    {
      title: "Top scoring students",
      description: "Return students with score >= 80 and name sorted ascending.",
      difficulty: "Easy",
      tables: [
        {
          name: "students",
          schema: ["id SERIAL PRIMARY KEY", "name VARCHAR(100)", "score INT"],
          sampleData: [
            { name: "Amit", score: 92 },
            { name: "Rahul", score: 85 },
            { name: "Sneha", score: 78 },
            { name: "Priya", score: 88 }
          ]
        }
      ]
    },
    {
      title: "Orders summary by customer",
      description: "Aggregate total order value by customer and order descending.",
      difficulty: "Medium",
      tables: [
        {
          name: "customers",
          schema: ["id SERIAL PRIMARY KEY", "name VARCHAR(100)"],
          sampleData: [
            { name: "Alice" }, { name: "Bob" }, { name: "Carol" }
          ]
        },
        {
          name: "orders",
          schema: ["id SERIAL PRIMARY KEY", "customer_id INT", "amount INT"],
          sampleData: [
            { customer_id: 1, amount: 100 },
            { customer_id: 1, amount: 70 },
            { customer_id: 2, amount: 250 },
            { customer_id: 3, amount: 30 }
          ]
        }
      ]
    }
  ];

  // clear existing assignments
  await Assignment.deleteMany({});
  // insert into Mongo
  for (const a of assignmentsData) {
    const created = await Assignment.create(a);
    console.log('Inserted assignment', created.title);

    // for each table, drop if exists and create then insert sample data into Postgres
    for (const table of a.tables) {
      const client = await pool.connect();
      try {
        await client.query(`DROP TABLE IF EXISTS ${table.name} CASCADE`);
        await client.query(`CREATE TABLE ${table.name} (${table.schema.join(', ')})`);
        console.log(`Created table ${table.name}`);
        // build insert statement
        for (const row of table.sampleData) {
          const cols = Object.keys(row);
          const vals = Object.values(row);
          const placeholders = vals.map((_, i) => `$${i+1}`).join(',');
          const query = `INSERT INTO ${table.name} (${cols.join(',')}) VALUES (${placeholders})`;
          await client.query(query, vals);
        }
        console.log(`Inserted sample rows into ${table.name}`);
      } finally {
        client.release();
      }
    }
  }

  console.log('Seeding done');
  process.exit(0);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
