const mongoose = require('mongoose');

const TableSchema = new mongoose.Schema({
  name: String,
  schema: [String],          // array of column definitions
  sampleData: [mongoose.Schema.Types.Mixed] // array of row objects
}, { _id: false });

const AssignmentSchema = new mongoose.Schema({
  title: String,
  description: String,
  difficulty: { type: String, enum: ['Easy','Medium','Hard'], default: 'Easy' },
  tables: [TableSchema]
});

module.exports = mongoose.model('Assignment', AssignmentSchema);
