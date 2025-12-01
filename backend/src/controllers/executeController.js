const Assignment = require('../models/Assignment');
const { validateSelectOnly, validateAgainstAssignmentTables } = require('../utils/sanitization');
const { runQuery } = require('../services/sqlService');

async function executeQuery(req, res) {
  try {
    const { assignmentId, query } = req.body;
    if (!assignmentId || !query) return res.status(400).json({ error: 'assignmentId and query required' });

    const assignment = await Assignment.findById(assignmentId).lean();
    if (!assignment) return res.status(404).json({ error: 'Assignment not found' });

    if (!validateSelectOnly(query)) return res.status(400).json({ error: 'Only SELECT queries are allowed.' });

    const check = validateAgainstAssignmentTables(query, assignment);
    if (!check.ok) return res.status(400).json({ error: check.reason });

    const result = await runQuery(query);
    return res.json({ rows: result.rows });
  } catch (err) {
    console.error('[execute] error', err);
    res.status(500).json({ error: err.message });
  }
}

module.exports = { executeQuery };
