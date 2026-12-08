# PRD: matcha bar

> Draft written with my agent from my answers. Edit anything that isn't how you'd say it.

## Problem

Zea just got into matcha and is going to Japan soon. She doesn't know ceremonial from culinary grade, which tools she needs, how to make a good bowl, or which powders are worth bringing home. Brand sites are separate, mostly in yen, and often sold out, so it's hard to plan what to look for in Kyoto and Uji.

## Who it is for

Zea (beginner, trip to Japan coming up). Anyone else can use it without signing up.

## Goals

1. Zea can browse matcha powders from four Kyoto/Uji tea houses in one place and see where to buy each in Japan.
2. Zea can tell the site how she likes to drink matcha and get 1–2 powder picks from my catalog, explained in my voice.
3. Zea can ask a matcha chatbot ("Ask cha-bot") her beginner questions.
4. Zea can keep track of powders she wants (watchlist), owns (pantry) and has tried (my shelf), saved to her account so they follow her to her phone in Japan.

## Non-goals (for 12/11)

- Buying or reserving anything. The site links to the brand's page.
- Live prices or stock. Prices are checked by hand, with the date shown.

## Features and how I'll know they work

| # | Feature | Done when |
|---|---|---|
| 1 | Catalog with brand and use filters | Filtering by a brand shows only that brand; a filter with no matches shows "No powders match" and a Clear filters button |
| 2 | Make your matcha (AI picks) | Choosing a style and add-ins and pressing **Get my picks** shows a combo name, an explanation, and 1–2 powders that exist in `matcha.json` |
| 3 | Ask cha-bot chatbot | A question gets an answer in my voice; powders it names are all in `matcha.json`; off-topic questions get steered back to matcha |
| 4 | Accounts + watchlist and pantry (Supabase) | Signed out, saving sends me to sign in; signed in, **Want to try** / **I own this** save to the `saved` table and show on my phone too |
| 5 | My shelf | **Finished it** moves a powder to the shelf; 1–5 stars and "would buy again" are still there after a reload; the stamp card counts tried powders |
| 6 | Favorites and "buy again: yes / no" on My shelf (added 12/07) | **♡ Favorite** on a shelf powder saves it as a favorite; **Buy again?** has **Yes** and **No**, and a powder with neither picked shows "not decided"; all three are still there after a reload |
| 7 | Labels on catalog cards (added 12/07) | A powder on My shelf shows a **✓ Tried** stamp, a favorite shows **♥ My favorite**, and my own picks show **★ Alisa's favorite**, so Zea doesn't buy something she already tried by mistake |
| 6 | Matcha bar simulator (3D) | On `simulator.html`, pressing the buttons in order makes a drink: heat to 175°F, bloom the whisk (the tines open), scoop 3 times and sift, 10 ml paste, 40 ml whisked to froth, then the glass fills in order; dragging the whisk into the bowl before it's bloomed shows a warning; picking a powder recolours the tin for its brand |

## Data

- `matcha.json`: 20 powders I picked from the brands' public pages: brand, name, size, price, currency, source, link, where to buy in Japan, my notes. Prices are re-checked by hand.
- `matcha.json` also marks my own favorites with `"alisa_fav": true` (Ippodo Ummon-no-mukashi, Nakamura Tokichi Fuji-no-Shiro; Kanbayashi Shunsho Mikazuki-no-Shiro once that brand is added).
- Supabase table `saved`: `id`, `user_id` (default `auth.uid()`), `powder_id`, `list` (watch / pantry / shelf / fav), `rating`, `again` (true = yes, false = no, empty = not decided), `tried_on`, `created_at`; unique per user, powder and list. Row Level Security: select, insert, update and delete only where `auth.uid() = user_id`.
- Supabase Auth: email and password.
- `/api/chat`: my Vercel function for the chatbot, with my instructions and the catalog in its system prompt.
- `/api/recommend`: my Vercel function. It gets `{ style, addins }`, sends them with the catalog and my instructions to a model on OpenRouter, and returns `{ combo, why, picks: [ids] }`. The key is only in Vercel's settings.

## The AI feature

- Instructions (in `api/recommend.js`): write as Alisa, warm and short; pick 1–2 powders **only** from the catalog ids given; never invent a powder, price or store; explain the pick in 2–3 sentences for a beginner.
- The function removes any id that isn't in the catalog before answering, so the page never shows a made-up powder.
- AI test inputs are in PROPOSAL.md and get re-run whenever I change the instructions.

## States

Empty, signed out, in use, invalid input, error, loading and long answer, as described with their tests in PROPOSAL.md. No bring-your-own-key, so no no-key state.

## Decisions

- Vanilla HTML, CSS and JavaScript, plus the Supabase client (`@supabase/supabase-js` 2.45.4, pinned) for sign-in and saved lists.
- My professor asked for Supabase and a chatbot, so lists moved from `localStorage` to Supabase with a login, and I added the Ask cha-bot chatbot.
- One catalog file in the repo instead of an API, because none of the four brands has a public API and their pages can't be scraped.
- My agent recommended a separate 3D tools page. I changed that: 3D and the full simulator go on the Later list until the core features are live and tested.
- My agent suggested keeping the simulator for after the demo. I asked for it in 3D now, so it's feature 6. It uses the 9 Higgsfield models (bowl, whisk, scoop, whisk holder, kettle, scale, sifter, glass, tin) and three.js. The first bloomed whisk was too wide to fit in the bowl and cup, so I had it made smaller.
- I wanted the tins to use the tea houses' own catalog photos. Those belong to the brands, so instead one tin model is recoloured per brand and labelled with the powder's name, and each powder links to the real product page.

## Later list

- Add Kanbayashi Shunsho and Horii Shichimeien (incl. its Uji Mukashi) to the catalog, facts checked by hand on their pages
- A where-to-buy map of each brand's shops in Japan, with an "Open in Google Maps" button per shop (no new API key)
- Pantry drawn as shelves you can drag powders around on, with the order saved
- Tin pictures for each brand made with Higgsfield in the brand's color, no logos (I decided not to copy the brands' own photos: AGENTS.md rule, and they aren't mine)

- Recipe card after the AI picks, and the 8-stamp card on My shelf
- Suggest matcha cafés near a city (Foursquare Places API)
- Simulator extras: drag the scoop and kettle by hand, sound, save a finished drink to My shelf
