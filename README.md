# matcha bar

A matcha site for beginners planning a trip to Japan. Browse powders from four Kyoto and Uji tea houses, get powder picks for how you drink matcha, ask the "Ask cha-bot" chatbot anything, and keep a watchlist, pantry and shelf saved to your account.

**Live link:** https://matcha-bar.vercel.app

## Who it is for

**Zea**, who just got into matcha and has a trip to Japan coming up. She needs to learn the basics, find powders that suit how she drinks matcha, and keep a list of what to buy in Kyoto and Uji. Anyone else can use it too, with no sign-up.

## How to use it

1. **Catalog** (home page): filter by tea house or by use. Tap **♡ Want to try** or **I own this** on any powder.
2. **Ask cha-bot:** ask any matcha question, or tap a suggested one.
3. **Make your matcha:** pick a style (usucha, koicha, latte, iced) and any add-ins, then tap **Get my picks**. You get a name for your drink, why it works, and one or two powders from the catalog.
4. **Sign in** to save, then **My lists:** your watchlist (with where to buy each powder in Japan), your pantry, and My shelf, where you rate what you've tried and collect stamps.

## How it's built

- Plain HTML, CSS and JavaScript.
- **@supabase/supabase-js 2.45.4** (pinned, from jsDelivr): sign-in with email and password, and reading and saving each person's lists in the `saved` table. Row Level Security keeps each person's rows private.
- `matcha.json`: 20 powders, facts collected by hand from each tea house's public pages (prices checked Dec 3, 2026).
- `api/recommend.js` (powder picks) and `api/chat.js` (Ask cha-bot): Vercel functions that call a model on OpenRouter with my instructions. The key is only in Vercel's environment variables.
- `config.js` holds the Supabase project URL and anon key, which are public by design.
- Fonts: Nunito and DM Mono (Google Fonts), and **Munch Sweet**, my edit of Bonbon by Cyreal with the decorative dots removed, under the SIL Open Font License (`fonts/OFL.txt`).

## What I learned building it

[In your own words.]

## Tests

[Run every test in PROPOSAL.md on the live link in a private window, and write each result and the date here.]

## User test

[Who tried it (Zea), what she tried, where she got stuck, what you changed, and a link to that commit.]

## The required question

[Pick one piece of AI output you did not accept as-is. What did it give you, what did you change, and how did you know? Point at the commit. One option: the Munch Sweet font. The agent first suggested fonts you said felt "very Claude" and then a pixel script you didn't like; you picked Bonbon, then had its dotted letters removed.]
