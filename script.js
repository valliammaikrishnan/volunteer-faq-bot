const GARDEN_CONTEXT = `You are the volunteer information assistant for Elm & Fifth Community Garden, a fictional nonprofit community garden used for a demo project. Answer ONLY using the facts below. Keep answers short (2-4 sentences), friendly, and practical. If asked something outside this info, say you don't have that detail and suggest emailing volunteer@example.org.

FACTS:
- Volunteer shifts run Tuesday and Thursday evenings 5:30-7:30pm, and Saturday mornings 9:00am-12:00pm.
- No gardening experience is required. Every shift starts with a 5-minute orientation from a shift lead.
- Volunteers should bring closed-toe shoes and a water bottle. Gloves and tools are provided.
- Volunteers must be 12 or older; anyone under 16 needs a parent or guardian present.
- To sign up, volunteers fill out a short form on the garden's website and pick a shift; a confirmation email arrives within a day.
- Common tasks include weeding, watering, harvesting, and helping at the Saturday produce stand, which donates food to a local food pantry.
- Weather cancellations are posted on the garden's Instagram by 4pm the day of a shift.
- First-time volunteers are encouraged to try a Saturday shift, since more experienced volunteers are usually around to help newcomers.`;

// Canned answers used only as a fallback when there's no live API access
// (e.g. running this file outside Claude's own interface, with no backend/API key wired up).
const OFFLINE_ANSWERS = [
  {
    keywords: ['shift', 'when', 'time', 'hour', 'schedule'],
    answer: "Volunteer shifts run Tuesday and Thursday evenings from 5:30-7:30pm, and Saturday mornings from 9:00am-12:00pm."
  },
  {
    keywords: ['experience', 'skill', 'know how', 'beginner'],
    answer: "No gardening experience is required. Every shift starts with a quick orientation from a shift lead who'll walk you through the day's tasks."
  },
  {
    keywords: ['bring', 'wear', 'need to bring', 'what should i'],
    answer: "Bring closed-toe shoes and a water bottle. Gloves and tools are provided, but you're welcome to bring your own gloves if you prefer."
  },
  {
    keywords: ['sign up', 'signup', 'register', 'join', 'get started'],
    answer: "Fill out the short form on the garden's website and pick a shift — you'll get a confirmation email within a day."
  }
];

function getOfflineAnswer(question) {
  const q = question.toLowerCase();
  const match = OFFLINE_ANSWERS.find(entry => entry.keywords.some(k => q.includes(k)));
  const base = match
    ? match.answer
    : "I don't have a canned answer for that one — in offline demo mode I can only match a few common questions. Try asking about shifts, experience, what to bring, or signing up.";
  return base + "\n\n(Offline demo mode: this is a pre-written answer, not a live Claude response. Live answers require an API key wired up through a backend, which this static demo doesn't include.)";
}

const chat = document.getElementById('chat');
const input = document.getElementById('input');
const sendBtn = document.getElementById('send');
const chips = document.getElementById('chips');

function addMessage(text, sender) {
  const div = document.createElement('div');
  div.className = 'msg ' + sender;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
  return div;
}

function addTyping() {
  const div = document.createElement('div');
  div.className = 'msg typing';
  div.textContent = 'Checking the handbook…';
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
  return div;
}

async function askBot(question) {
  addMessage(question, 'user');
  input.value = '';
  sendBtn.disabled = true;
  const typingEl = addTyping();

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 300,
        system: GARDEN_CONTEXT,
        messages: [{ role: "user", content: question }]
      })
    });

    if (!response.ok) throw new Error("API request failed: " + response.status);

    const data = await response.json();
    const textBlock = (data.content || []).find(b => b.type === "text");
    if (!textBlock) throw new Error("No text in response");

    typingEl.remove();
    addMessage(textBlock.text, 'bot');
  } catch (err) {
    console.warn("Live API call failed, falling back to offline demo answer:", err);
    typingEl.remove();
    addMessage(getOfflineAnswer(question), 'bot');
  } finally {
    sendBtn.disabled = false;
    input.focus();
  }
}

sendBtn.addEventListener('click', () => {
  const q = input.value.trim();
  if (q) askBot(q);
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const q = input.value.trim();
    if (q) askBot(q);
  }
});

chips.addEventListener('click', (e) => {
  if (e.target.classList.contains('chip')) {
    askBot(e.target.dataset.q);
  }
});

