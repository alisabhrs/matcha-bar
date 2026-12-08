# AGENTS.md: rules for my coding agent on matcha-bar

## Always

- Read PROPOSAL.md, PRD.md and DESIGN.md before changing code. Build one piece at a time.
- Plain HTML, CSS and JavaScript, plus the pinned Supabase client, and three.js 0.170.0 (pinned) only on `make.html`. No frameworks, no build step, no new libraries unless I ask.
- Every `fetch` sits inside `try/catch` and checks `response.ok` before reading the body.
- Use the colors, fonts and components in DESIGN.md. Munch Sweet only for one-word titles.
- Design every state in PROPOSAL.md: empty, in use, invalid, error, loading, long answer.
- Text that comes from `matcha.json`, storage or the model goes into the page with `textContent` (or escaped), never as raw HTML.
- Buttons are real `<button>`s, at least 44px tall. Check the page at 360px wide.

## Never

- Never put an API key in the repo. The OpenRouter key lives only in Vercel's environment variables as `OPENROUTER_API_KEY`. Only the Supabase URL and anon key go in `config.js`.
- Never let the AI show a powder that isn't in `matcha.json`. The function filters the ids before answering.
- Product photos only from the tea house's own site, for powders I picked (one exception I chose: Yamamasa Koyamaen's own site shows no product photos, so its photos come from Koyamaen Matcha, a shop that sells its tins; the cards link to Yamamasa's own site), kept small in `img/`, credited in README.md, and the card still links to the product page. A powder with no photo keeps the drawn tin. Never copy product descriptions: use my own notes.
- Never add a feature that isn't in PRD.md. Put new ideas on the PRD Later list first.

## Project rules learned the hard way

- Saved lists live only in the Supabase `saved` table. Every table has Row Level Security; never turn it off and never use the service_role key in the browser.
- Supabase calls go through the helpers in `app.js` and check `error`, inside try/catch.
- A new Supabase table also needs `grant select, insert, update, delete on <table> to authenticated;`. New projects no longer grant it, and RLS alone shows "Couldn't load your lists" (12/07). Never grant to `anon`.
- Don't put flat shapes on top of 3D models to fake contents: they never line up. (From the design phase.)
- The simulator's 3D models live in `models/` and stay compressed (WebP textures, quantized). Don't add a model over 2 MB.
