// Leave empty for built-in answers. After deploying the server, set e.g. 'https://your-app.onrender.com/chat'
const API_URL = '';
const FAQ = [
  [/skill|stack|tech|language/i, 'I work with JavaScript, React, Node.js, Express, MongoDB, C++, SQL, LangChain, LangGraph, Docker and AWS.'],
  [/project|built|work/i, 'My main projects are a banking back-end with a double-entry ledger, CortexAI (a multi-agent AI platform) and a C++20 matching engine in progress.'],
  [/service|freelance|hire|offer|website/i, 'I build websites and web apps, APIs and back-ends, AI features and dashboards. Use the contact form to tell me about your project.'],
  [/experience|intern/i, 'I was a full-stack developer intern at Allied Engineers from June to August 2025.'],
  [/stud|college|education|cgpa/i, 'I’m studying B.Tech IT at BPSMV, Sonipat, with a CGPA of 8.0, graduating in May 2027.'],
  [/contact|email|reach|price|cost|rate/i, 'Please email choudharysneha409@gmail.com and I’ll discuss details with you.']
];
document.body.insertAdjacentHTML('beforeend', `
<button id="chat-open" class="btn" aria-expanded="false">Ask about Sneha</button>
<div id="chat-box" hidden>
  <div id="chat-log" aria-live="polite"></div>
  <div id="chat-chips"><button>Skills</button><button>Projects</button><button>Services</button><button>Contact</button></div>
  <form id="chat-form"><input maxlength="300" placeholder="Type a question" aria-label="Type a question" required><button class="btn">Send</button></form>
</div>`);
const $ = id => document.getElementById(id);
const history = [];
let busy = false;
function bubble(text, who) {
  const p = document.createElement('p');
  p.className = who; p.textContent = text;
  $('chat-log').append(p); p.scrollIntoView({ block: 'nearest' });
  return p;
}
const local = q => (FAQ.find(([re]) => re.test(q)) || [null, 'I don’t have an answer for that. Please email choudharysneha409@gmail.com.'])[1];
async function ask(q) {
  if (busy) return;
  busy = true;
  bubble(q, 'me');
  const reply = bubble('Typing…', 'bot');
  let answer = local(q);
  if (API_URL) {
    try {
      const r = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q, history: history.slice(-6) }), signal: AbortSignal.timeout(60000) });
      const data = await r.json();
      if (r.ok) { answer = data.answer; history.push({ role: 'user', content: q }, { role: 'assistant', content: answer }); }
      else if (r.status === 429) answer = data.error;
    } catch { /* server asleep or offline: keep the built-in answer */ }
  }
  reply.textContent = answer; busy = false;
}
$('chat-open').onclick = () => {
  const box = $('chat-box');
  box.hidden = !box.hidden;
  $('chat-open').setAttribute('aria-expanded', !box.hidden);
  if (!box.hidden && !$('chat-log').children.length) bubble('Hi! Ask me about Sneha’s skills, projects or services.', 'bot');
};
$('chat-chips').onclick = e => { if (e.target.tagName === 'BUTTON') ask(e.target.textContent); };
$('chat-form').onsubmit = e => { e.preventDefault(); const i = e.target.querySelector('input'); if (busy) return; ask(i.value.trim()); i.value = ''; };
