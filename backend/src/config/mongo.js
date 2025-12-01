const mongoose = require('mongoose');

async function connectMongo(uri) {
  await mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });
  console.log('[mongo] connected');
}

module.exports = connectMongo;
