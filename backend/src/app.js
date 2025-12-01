require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const connectMongo = require('./config/mongo');
const { initPool } = require('./config/pg');

const assignmentsRoutes = require('./routes/assignments');
const executeRoutes = require('./routes/execute');
const hintRoutes = require('./routes/hints');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/assignments', assignmentsRoutes);
app.use('/api/execute', executeRoutes);
app.use('/api/hints', hintRoutes);

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    await connectMongo(process.env.MONGO_URI);
    initPool({
      host: process.env.PG_HOST,
      port: process.env.PG_PORT,
      database: process.env.PG_DATABASE,
      user: process.env.PG_USER,
      password: process.env.PG_PASSWORD
    });

    app.listen(PORT, () => {
      console.log(`Server listening on ${PORT}`);
    });
  } catch (err) {
    console.error('Startup error', err);
    process.exit(1);
  }
}

start();
