const express = require('express');
const app = express();
const { ANTHROPIC_API_KEY, ALLOWED_ORIGIN = '*', PORT = 3000 } = process.env;
const ABOUT = `You answer visitors on Sneha Choudhary's portfolio. Use only these facts. Be brief and friendly, in plain text.
If unsure or asked about something else, say so and give choudharysneha409@gmail.com. Never quote prices or promise deadlines.
Sneha: B.Tech IT student at BPSMV Sonipat, CGPA 8.0, graduating May 2027, based in Faridabad. Open to freelance work and internships.
Skills: JavaScript, C++, SQL, Python, React, Redux Toolkit, Node.js, Express, MongoDB, Redis, Qdrant, LangChain, LangGraph, Docker, AWS. 400+ DSA problems.
Internship: Allied Engineers, June-August 2025, full-stack. 5+ React UIs, 20% faster page loads, 15% better API response times.
Projects: banking back-end (double-entry ledger, idempotency, JWT); CortexAI multi-agent platform (RAG, web search, Razorpay test mode); C++20 matching engine (in progress).
Leadership: former Tech Club head at Tarang Society, 4 hackathons, ideathons and workshops, 300+ attendees.
Services: websites and web apps, APIs and back-ends, AI features, dashboards and fixes.`;
const hits = new Map(); let total = 0;
setInterval(() => hits.clear(), 60 * 60 * 1000);          // 15 messages per visitor per hour
setInterval(() => { total = 0; }, 24 * 60 * 60 * 1000);   // 200 messages per day overall
app.set('trust proxy', 1);
app.use((req, res, next) => {
  res.set({ 'Access-Control-Allow-Origin': ALLOWED_ORIGIN, 'Access-Control-Allow-Headers': 'Content-Type' });
  req.method === 'OPTIONS' ? res.sendStatus(204) : next();
});
app.use(express.json({ limit: '10kb' }));
app.post('/chat', async (req, res) => {
  const { question, history = [] } = req.body || {};
  if (typeof question !== 'string' || !question.trim() || question.length > 300 || !Array.isArray(history))
    return res.status(400).json({ error: 'Invalid question' });
  const n = (hits.get(req.ip) || 0) + 1; hits.set(req.ip, n);
  if (n > 15 || total >= 200) return res.status(429).json({ error: 'Chat limit reached. Please email choudharysneha409@gmail.com.' });
  total++;
  // history comes from the browser, so keep only short, well-formed turns
  const past = history.slice(-6).filter(m => m && ['user', 'assistant'].includes(m.role) && typeof m.content === 'string')
    .map(m => ({ role: m.role, content: m.content.slice(0, 600) }));
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: 'claude-haiku-5-5', max_tokens: 300, system: ABOUT, messages: [...past, { role: 'user', content: question }] })
    });
    const data = await r.json();
    if (!r.ok) throw new Error(data.error?.message);
    res.json({ answer: data.content.filter(b => b.type === 'text').map(b => b.text).join('') });
  } catch (e) {
    console.error(e.message);
    res.status(502).json({ error: 'The assistant is unavailable.' });
  }
});
app.listen(PORT, () => console.log('Chat server on port ' + PORT));
