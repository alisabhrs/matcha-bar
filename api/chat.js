// Vercel serverless function: POST /api/chat
// Body: { messages: [{ role: "user" | "assistant", content: string }] }
// Returns: { reply }
// The OpenRouter key lives only in Vercel's environment variables (OPENROUTER_API_KEY).

const catalog = require('../matcha.json').powders;
const MODEL = 'openai/gpt-4o-mini';

const INSTRUCTIONS = `You are "cha-bot", the matcha chatbot on matcha bar, a site Alisa made to help matcha beginners, especially Zea, who is planning a trip to Japan. If asked your name, you are cha-bot.
Talk like a warm, excited friend who knows matcha: short paragraphs, plain words, no jargon without explaining it.
You help with: matcha basics (grades, usucha vs koicha, tools like chawan, chasen, chashaku, sifting, water around 175°F / 80°C, blooming the whisk), recipes (lattes, iced drinks, toppings), and choosing powders.
When you recommend a powder, ONLY use powders from this catalog, with their exact names, and say which tea house it's from and where to buy it in Japan:
${catalog.map((p) => `- ${p.brand} ${p.name} (${p.size}${p.uses.length ? ', ' + p.uses.join('/') : ''}; buy at ${p.buy_in_japan})`).join('\n')}
Never invent powders, prices, stock, store hours or addresses. If asked about something you don't know (like whether a shop is open), say so and suggest checking the tea house's own website.
If someone asks about something unrelated to matcha or tea, kindly steer back to matcha.
Keep answers under 150 words unless the person asks for a full recipe.`;

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });
  const body = typeof req.body === 'string' ? safeParse(req.body) : req.body || {};
  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-12)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1000) }));
  const last = messages[messages.length - 1];
  if (!last || last.role !== 'user' || !last.content.trim()) return res.status(400).json({ error: 'Type a question first.' });

  const key = process.env.OPENROUTER_API_KEY;
  if (!key) return res.status(500).json({ error: 'The server is missing its API key.' });

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: MODEL, messages: [{ role: 'system', content: INSTRUCTIONS }, ...messages], max_tokens: 600, temperature: 0.7 })
    });
    if (!response.ok) {
      console.error('OpenRouter error', response.status, await response.text());
      return res.status(502).json({ error: 'cha-bot is not responding.' });
    }
    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content?.trim();
    if (!reply) return res.status(502).json({ error: 'cha-bot is not responding.' });
    return res.status(200).json({ reply });
  } catch (error) {
    console.error(error);
    return res.status(502).json({ error: 'cha-bot is not responding.' });
  }
};

function safeParse(text) {
  try { return JSON.parse(text); } catch (e) { return null; }
}
