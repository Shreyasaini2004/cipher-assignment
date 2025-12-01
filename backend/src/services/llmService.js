const OpenAI = require('openai');
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function getHint({ assignment, userQuery }) {
  // Prompt engineering: ask for hints only, not code.
  const prompt = `
You are an SQL tutor. Provide a concise hint for the student. 
Do NOT provide the final SQL query or full solution.
Context:
Assignment Title: ${assignment.title}
Assignment Description: ${assignment.description}

Tables:
${assignment.tables.map(t => `- ${t.name}: ${t.schema.join(', ')}`).join('\n')}

Student Query:
${userQuery}

Provide:
1) A short conceptual hint about which SQL clauses or operations to use.
2) One tip about how to fix typical mistakes for this kind of question.
3) Do not include any SQL code or the complete solution.
Keep it brief (2-4 sentences).
`;

  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini', // use available model; replace if unavailable
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 180,
    temperature: 0.4
  });

  // adapt to response structure
  const text = response.choices?.[0]?.message?.content || response.choices?.[0]?.text || '';
  return text.trim();
}

module.exports = { getHint };
