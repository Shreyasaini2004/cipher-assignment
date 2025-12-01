const extractTableNames = (query) => {
  // naive table extraction: find words after FROM and JOIN (lowercased)
  const regex = /\bfrom\s+([a-zA-Z0-9_\."]+)|\bjoin\s+([a-zA-Z0-9_\."]+)/ig;
  const matches = [];
  let m;
  while ((m = regex.exec(query)) !== null) {
    const table = (m[1] || m[2] || '').replace(/["']/g, '').split('.')[0];
    if (table) matches.push(table.toLowerCase());
  }
  return [...new Set(matches)];
}

function validateSelectOnly(query) {
  const q = query.trim().toLowerCase();
  return q.startsWith('select');
}

function validateAgainstAssignmentTables(query, assignment) {
  const referenced = extractTableNames(query);
  const allowed = assignment.tables.map(t => t.name.toLowerCase());
  // allow queries with no table names (e.g., select 1)
  for (const r of referenced) {
    if (!allowed.includes(r)) {
      return { ok: false, reason: `Table "${r}" is not part of this assignment.` };
    }
  }
  return { ok: true };
}

module.exports = { validateSelectOnly, validateAgainstAssignmentTables, extractTableNames };
