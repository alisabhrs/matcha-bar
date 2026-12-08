# matcha bar

A matcha site for beginners planning a trip to Japan. Browse powders from four Kyoto and Uji tea houses, get powder picks for how you drink matcha, ask the "Ask cha-bot" chatbot anything, and keep a watchlist, pantry and collection saved to your account.

**Live link:** https://matcha-bar.vercel.app

## Who it is for

**Zea**, who just got into matcha and has a trip to Japan coming up. She needs to learn the basics, find powders that suit how she drinks matcha, and keep a list of what to buy in Kyoto and Uji. Anyone else can use it too, with no sign-up.

## How to use it

1. **Catalog** (home page): filter by tea house or by use. Tap **♡ Want to try** or **I own this** on any powder.
2. **Ask cha-bot:** ask any matcha question, or tap a suggested one.
3. **Make your matcha:** order your drink (iced or hot latte, iced matcha or usucha, with your milk, sweetener and toppings). Tap **Not sure which powder? Get my picks** and I name your drink, explain it, and pick one or two powders from the catalog. Then make it on a 3D counter: heat the kettle, bloom the whisk, scoop and sift onto the scale, whisk, then build the glass. Drag the whisk yourself, or use the buttons.
4. **Sign in** to save, then **My lists:** your watchlist (with where to buy each powder in Japan), your pantry, and My collection, where you rate what you've tried and collect stamps.

## How it's built

- The simulator's 9 3D models (bowl, whisk, scoop, whisk holder, kettle, scale, sifter, glass, tin) were made with Higgsfield (image to 3D) and compressed with glTF-Transform. They're in `models/`.

- Plain HTML, CSS and JavaScript.
- **three.js 0.170.0** (pinned, from jsDelivr), only on `make.html`: draws the 3D counter, loads the models with its GLTFLoader, and moves the whisk, scoop and pours.
- **@supabase/supabase-js 2.45.4** (pinned, from jsDelivr): sign-in with email and password, and reading and saving each person's lists in the `saved` table. Row Level Security keeps each person's rows private.
- `matcha.json`: 97 powders from six tea houses, facts collected by hand from public pages (prices checked Dec 3, 2026; Kanbayashi Shunsho and Horii Shichimeien added Dec 8, 2026; Ippodo Kanza, Kuon and Seiun added Dec 8, 2026, prices from the Oct 2025 Ippodo price list; Marukyu Tenju, Kiwami Choan, Choan and Eiju added Dec 8, 2026, prices from Sazen Tea; Ippodo seasonal Matsu-no-Kotobuki, Shokei and Tsukikage added Dec 8, 2026, prices in USD from ippodotea.com; Marukyu Koyamaen prices switched to the official shop's yen prices and 32 more Marukyu teas added Dec 8, 2026; 11 more Nakamura Tokichi teas added Dec 8, 2026, prices from its global shop in yen; Kanbayashi Shunsho prices switched to its own shop's yen prices for the 40g tin and 11 more Kanbayashi teas added Dec 8, 2026; Horii Shichimeien Agata no Shiro and Choukou no Mukashi added Dec 8, 2026).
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

## Photo credits

The hero shop illustration (`img/hero-shop.webp`) and its door-opening video (`video/hero-shop.mp4`) were made with Higgsfield AI from a prompt describing my own reference doodle. The mascot Chachi (`img/chachi-*.webp`) was made the same way, as an original character, and so were Chachi's dress-up clothes (`img/dress-*.webp` for the cards; `img/outfit-*.webp`: Higgsfield edits of Chachi wearing each outfit as one whole picture; `img/wear-bow.webp` and `img/wear-whisk.webp` cut from them) and the matchstick strip on the catalog cards (`img/matchbox.webp`). The wire basket on the watchlist (`img/basket.svg`) is drawn in code.

The product photos in `img/` (Kanza, Kuon, Matsu-no-Kotobuki, Shokei, Ummon-no-mukashi, Seiun, Sayaka-no-mukashi, Kan-no-shiro, Ikuyo-no-mukashi, Wakaki-shiro) are Ippodo Tea's, from ippodo-tea.co.jp, used for a non-commercial class project. The Nakamura Tokichi photos are Nakamura Tokichi's, from global.tokichi.jp. The Marukyu Koyamaen photos (every Marukyu Koyamaen card) are Marukyu Koyamaen's, from marukyu-koyamaen.co.jp, used the same way. The Yamamasa Koyamaen photos are from Koyamaen Matcha (koyamaenmatcha.com), a shop that sells the tins, because Yamamasa's own site has no product photos; the cards link to Yamamasa's own matcha page. The Kanbayashi Shunsho photos are Kanbayashi Shunsho's, from its own shop (shop.shunsho.co.jp), and each card links to that tea's page there. The Horii Shichimeien photos are Horii Shichimeien's, from its own English shop (horiishichimeien.com). Each card links to a page where the powder is sold.
