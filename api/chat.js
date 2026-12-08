// Vercel serverless function: POST /api/chat
// Body: { messages: [{ role: "user" | "assistant", content: string }] }
// Returns: { reply }
// With mode "order" (Make your matcha), body also has options: { drinks, milks, sweets, amts, tops } (the page's own choices)
// and it returns { reply, order: { drink, milk, sweet, amt, tops, powder_id } | null }. Only catalog powders and listed options come back.
// The OpenRouter key lives only in Vercel's environment variables (OPENROUTER_API_KEY).

const data = require('../matcha.json');
const catalog = data.powders;
const shops = data.shops || [];
const MODEL = 'openai/gpt-4o-mini';

const INSTRUCTIONS = `You are "cha-bot", the matcha chatbot on matcha bar, Chachi's matcha site (Chachi is its little matcha mascot), made to help matcha beginners, especially Zea, who is planning a trip to Japan. If asked your name, you are cha-bot.
Talk like a warm, excited friend who knows matcha: short paragraphs, plain words, no jargon without explaining it.
You help with: matcha basics (grades, usucha vs koicha, tools like chawan, chasen, chashaku, sifting, water around 175°F / 80°C, blooming the whisk), recipes (lattes, iced drinks, toppings), and choosing powders.
When you recommend a powder, ONLY use powders from this catalog, with their exact names, and say which tea house it's from and where to buy it in Japan:
${catalog.map((p) => `- ${p.brand} ${p.name} (${p.size}${p.uses.length ? ', ' + p.uses.join('/') : ''}; buy at ${p.buy_in_japan})`).join('\n')}
Shops where people can buy matcha in Japan (these are the only shops you may name; they are also on the site's Where to buy page):
${shops.map((s) => `- ${s.name} (${s.area === 'Search on the map' ? 'area not known' : s.area}): ${s.carries ? 'sells ' + s.carries.join(', ') + ' matcha' : s.sells ? 'sells matcha powders from several tea houses (which ones is not known)' : s.brand + "'s own shop"}`).join('\n')}
If someone asks where to buy a tea house's matcha, name its own shops and any shop above that sells it (for example, Kanbayashi Shunsho is also sold at Dobashien in Akasaka, Tokyo). Don't claim a shop stocks a specific powder unless the list says so.
Never invent powders, prices, stock, store hours or addresses. If asked about something you don't know (like whether a shop is open), say so and suggest checking the tea house's own website.
If someone asks about something unrelated to matcha or tea, kindly steer back to matcha.
Keep answers under 150 words unless the person asks for a full recipe.`;

const strList = (a, max) => (Array.isArray(a) ? a.filter((x) => typeof x === 'string' && x.length <= 60).slice(0, max) : []);
function orderInstructions(o) {
  return `You are "cha-bot" on the Make your matcha page of matcha bar. The person describes a drink idea, mood or flavour; you turn it into a real order they can make.
Talk like a warm, excited friend: 2 to 4 short sentences, plain words. Say what you picked and why.
Choose ONLY from these exact options:
- drink: ${o.drinks.join(' | ')}
- milk (lattes only): ${o.milks.join(' | ')}
- sweet: ${o.sweets.join(' | ')}
- amt (how sweet): ${o.amts.join(' | ')}
- tops (0 to 3 toppings): ${o.tops.join(' | ')}
- powder_id, one of these catalog powders (id: tea house name, uses):
${catalog.map((p) => `${p.id}: ${p.brand} ${p.name}${p.uses.length ? ', ' + p.uses.join('/') : ''}`).join('\n')}
Pick a powder that suits the drink (usucha powders for lattes and everyday drinks; koicha powders are for thick tea). Never name a powder that is not in this list.
If an idea needs something not on the lists, pick the closest options and say so kindly. If the message is a question with no drink idea, answer it briefly and set order to null. If it is not about matcha or drinks, steer back to matcha and set order to null.
Answer with JSON only: {"reply": "...", "order": {"drink": "...", "milk": "...", "sweet": "...", "amt": "...", "tops": ["..."], "powder_id": "..."}} or {"reply": "...", "order": null}`;
}
function cleanOrder(raw, o) {
  if (!raw || typeof raw !== 'object') return null;
  const pick = (v, list) => (list.includes(v) ? v : undefined);
  const order = { drink: pick(raw.drink, o.drinks), milk: pick(raw.milk, o.milks), sweet: pick(raw.sweet, o.sweets), amt: pick(raw.amt, o.amts),
    tops: (Array.isArray(raw.tops) ? raw.tops : []).filter((t) => o.tops.includes(t)).slice(0, 3),
    powder_id: catalog.some((p) => p.id === raw.powder_id) ? raw.powder_id : undefined };
  return order.drink ? order : null;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });
  const body = typeof req.body === 'string' ? safeParse(req.body) : req.body || {};
  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-12)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1000) }));
  const last = messages[messages.length - 1];
  if (!last || last.role !== 'user' || !last.content.trim()) return res.status(400).json({ error: 'Type a question first.' });

  const orderMode = body.mode === 'order';
  const o = orderMode ? { drinks: strList(body.options?.drinks, 10), milks: strList(body.options?.milks, 30), sweets: strList(body.options?.sweets, 20), amts: strList(body.options?.amts, 5), tops: strList(body.options?.tops, 30) } : null;
  if (orderMode && !o.drinks.length) return res.status(400).json({ error: 'Missing the order options.' });

  const key = process.env.OPENROUTER_API_KEY;
  if (!key) return res.status(500).json({ error: 'The server is missing its API key.' });

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: MODEL, messages: [{ role: 'system', content: orderMode ? orderInstructions(o) : INSTRUCTIONS }, ...messages], max_tokens: 600, temperature: 0.7, ...(orderMode ? { response_format: { type: 'json_object' } } : {}) })
    });
    if (!response.ok) {
      console.error('OpenRouter error', response.status, await response.text());
      return res.status(502).json({ error: 'cha-bot is not responding.' });
    }
    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content?.trim();
    if (!reply) return res.status(502).json({ error: 'cha-bot is not responding.' });
    if (!orderMode) return res.status(200).json({ reply });
    const parsed = safeParse(reply);
    if (!parsed || typeof parsed.reply !== 'string') return res.status(502).json({ error: 'cha-bot is not responding.' });
    return res.status(200).json({ reply: parsed.reply.slice(0, 1200), order: cleanOrder(parsed.order, o) });
  } catch (error) {
    console.error(error);
    return res.status(502).json({ error: 'cha-bot is not responding.' });
  }
};

function safeParse(text) {
  try { return JSON.parse(text); } catch (e) { return null; }
}
