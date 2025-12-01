const Assignment = require('../models/Assignment');
const { getHint } = require('../services/llmService');

async function hint(req, res) {
  try {
    const { assignmentId, userQuery } = req.body;
    if (!assignmentId) return res.status(400).json({ error: 'assignmentId required' });
    const assignment = await Assignment.findById(assignmentId).lean();
    if (!assignment) return res.status(404).json({ error: 'Assignment not found' });

    const hintText = await getHint({ assignment, userQuery: userQuery || '' });
    res.json({ hint: hintText });
  } catch (err) {
    console.error('[hint] error', err);
    res.status(500).json({ error: err.message });
  }
}

module.exports = { hint };
