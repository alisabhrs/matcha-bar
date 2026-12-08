// Vercel serverless function: POST /api/recommend
// Body: { style: "Usucha" | "Koicha" | "Latte" | "Iced", addins: string[] }
// Returns: { combo, why, picks: [catalog ids] }
// The OpenRouter key lives only in Vercel's environment variables (OPENROUTER_API_KEY).

const catalog = require('../matcha.json').powders;

const STYLES = ['Usucha', 'Koicha', 'Latte', 'Iced'];
const ADDINS = ['Oat milk', 'Whole milk', 'Almond milk', 'Honey', 'Vanilla', 'Strawberry', 'Hojicha'];
const MODEL = 'openai/gpt-4o-mini';

const INSTRUCTIONS = `You are Chachi, the little matcha mascot of matcha bar and a friendly matcha fan helping a beginner named Zea, who is planning a trip to Japan.
Given how she wants to drink her matcha, you:
1. Give the drink a short, cute name (2 to 4 words, lowercase).
2. Explain in 2 to 3 warm, simple sentences what makes a good powder for this drink, written as Chachi ("I'd...").
3. Pick 1 or 2 powders ONLY from the catalog below, using their exact "id". Prefer powders marked for koicha for Koicha, and for usucha for Usucha.
   For lattes and iced drinks, prefer bolder, more affordable powders, since milk and add-ins soften the taste.
Never invent a powder, brand, price or store. Never mention prices.
Answer with JSON only: {"combo": "...", "why": "...", "picks": ["id", "id"]}`;

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });

  const body = typeof req.body === 'string' ? safeParse(req.body) : req.body || {};
  const style = body.style;
  const addins = Array.isArray(body.addins) ? body.addins.filter((a) => ADDINS.includes(a)) : [];
  if (!STYLES.includes(style)) return res.status(400).json({ error: 'Pick a style first.' });

  const key = process.env.OPENROUTER_API_KEY;
  if (!key) return res.status(500).json({ error: 'The server is missing its API key.' });

  const list = catalog.map((p) => ({ id: p.id, brand: p.brand, name: p.name, uses: p.uses, label: p.brand_label }));
  const userMessage = `Style: ${style}\nAdd-ins: ${addins.length ? addins.join(', ') : 'none'}\n\nCatalog:\n${JSON.stringify(list)}`;

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: 'system', content: INSTRUCTIONS }, { role: 'user', content: userMessage }],
        response_format: { type: 'json_object' },
        max_tokens: 400,
        temperature: 0.7
      })
    });
    if (!response.ok) {
      console.error('OpenRouter error', response.status, await response.text());
      return res.status(502).json({ error: 'The recommender is not responding.' });
    }
    const data = await response.json();
    const answer = safeParse(data.choices?.[0]?.message?.content) || {};
    // Keep only ids that really exist in the catalog, at most 2.
    const ids = new Set(catalog.map((p) => p.id));
    const picks = (Array.isArray(answer.picks) ? answer.picks : []).filter((id) => ids.has(id)).slice(0, 2);
    return res.status(200).json({ combo: String(answer.combo || 'your matcha').slice(0, 60), why: String(answer.why || '').slice(0, 1200), picks });
  } catch (error) {
    console.error(error);
    return res.status(502).json({ error: 'The recommender is not responding.' });
  }
};

function safeParse(text) {
  try { return JSON.parse(text); } catch (e) { return null; }
}
