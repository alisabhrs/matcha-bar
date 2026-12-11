# matcha bar

A matcha site for beginners planning a trip to Japan. Browse 97 powders from six Kyoto and Uji tea houses, get powder picks for how you drink matcha, make your drink on a 3D counter, ask the "Ask cha-bot" chatbot anything, find where to buy in Japan, and keep a watchlist, pantry, collection and badges saved to your account.

**Live link:** https://matcha-bar.vercel.app

## Who it is for

**Zea**, who just got into matcha and has a trip to Japan coming up. She needs to learn the basics, find powders that suit how she drinks matcha, and keep a list of what to buy in Kyoto and Uji. Anyone else can use it too, with no sign-up.

## How to use it

1. **Catalog** (home page): filter by tea house or by use. Tap **♡ Want to try** or **I own this** on any powder.
2. **Ask cha-bot:** ask any matcha question, or tap a suggested one. Or, on any other page, tap **Chachi peeking in from the bottom right** and chat with cha-bot in a small card without leaving the page; the conversation follows you from page to page.
3. **Make your matcha:** order your drink (iced or hot latte, iced matcha or usucha, with your milk, sweetener and toppings). Tap **Not sure which powder? Get my picks** and Chachi names your drink, explains it, and picks one or two powders from the catalog. Then make it on a 3D counter: heat the kettle, bloom the whisk, scoop and sift onto the scale, whisk, then build the glass. Drag the whisk yourself, or use the buttons. You can't start until you've ordered: tap **Place my order ✓**, or let **Dream it up with cha-bot** fill in the order for you.
   - When your drink is done, **Feed Chachi 🍵**. **Chachi's tummy** counts today's matchas (hungry under 3, happy at 3 to 5, shaky from the caffeine after 5) and earns feeding badges. **New day** resets the tummy, not the badges.
   - **What you'll need** shows every tool on the counter, 4 at a time; use ◀ ▶ to see the rest.
4. **Where to buy:** every tea house shop in Kyoto and Uji, plus Tokyo shops that sell matcha powders (Atelier Matcha, Dobashien, Cha no Ikedaya and more), on a map, with **Show on map** and **Directions** (Google Maps). Signed in, each shop says how many of its powders are on your watchlist.
5. **Sign in** to save, then **My lists:**
   - **Watchlist:** a receipt of what you want to try, with where to buy each powder in Japan, and **Bought it →**.
   - **Pantry:** your tins on shelves. Drag them to reorder, or tap one for **Finished it** and **Remove**.
   - **My collection:** what you've tried, as a poster. Rate it, say if you'd buy it again, mark favorites, and tap **✎ Add a note** to write a private note to yourself.
   - **My badges:** the 8-stamp card and 10 tasting badges (First sip, Matcha master, Super fan, Grand tour and more). A **New badge!** pop-up shows when you earn one.
   - **My goal:** next to the title, set how many tins you want to try. It shows **10/15**, bowls filling up and how many are left.
6. **About:** what matcha bar is, who it's for and who Chachi is, with a dress-up game: put a top, a bottom, a bow or a whisk on Chachi and change her colour. At the bottom, signed in, **send me feedback**: a suggestion, feedback, a complaint or a bug, straight to me.

## How it's built

- The simulator's 9 3D models (bowl, whisk, scoop, whisk holder, kettle, scale, sifter, glass, tin) were made with Higgsfield (image to 3D) and compressed with glTF-Transform. They're in `models/`.

- Plain HTML, CSS and JavaScript.
- **three.js 0.170.0** (pinned, from jsDelivr), only on `make.html`: draws the 3D counter, loads the models with its GLTFLoader, and moves the whisk, scoop and pours.
- **@supabase/supabase-js 2.45.4** (pinned, from jsDelivr): sign-in with email and password, and reading and saving each person's lists in the `saved` table. Row Level Security keeps each person's rows private.
- `matcha.json`: 97 powders from six tea houses, facts collected by hand from public pages (prices checked Dec 3, 2026; Kanbayashi Shunsho and Horii Shichimeien added Dec 8, 2026; Ippodo Kanza, Kuon and Seiun added Dec 8, 2026, prices from the Oct 2025 Ippodo price list; Marukyu Tenju, Kiwami Choan, Choan and Eiju added Dec 8, 2026, prices from Sazen Tea; Ippodo seasonal Matsu-no-Kotobuki, Shokei and Tsukikage added Dec 8, 2026, prices in USD from ippodotea.com; Marukyu Koyamaen prices switched to the official shop's yen prices and 32 more Marukyu teas added Dec 8, 2026; 11 more Nakamura Tokichi teas added Dec 8, 2026, prices from its global shop in yen; Kanbayashi Shunsho prices switched to its own shop's yen prices for the 40g tin and 11 more Kanbayashi teas added Dec 8, 2026; Horii Shichimeien Agata no Shiro and Choukou no Mukashi added Dec 8, 2026).
- `chabot.js`: the peeking Chachi chat on every page; it calls the same `api/chat.js` as the chat page.
- Supabase tables: `saved` (watchlist, pantry, collection, ratings, notes), `goals` (each person's tasting goal) and `feedback` (notes to me from the About page; people can send but not read). Row Level Security is on for all three, and only signed-in users have access.
- `api/recommend.js` (powder picks) and `api/chat.js` (Ask cha-bot): Vercel functions that call a model on OpenRouter with my instructions. The key is only in Vercel's environment variables.
- `config.js` holds the Supabase project URL and anon key, which are public by design.
- Fonts: Nunito and DM Mono (Google Fonts), and **Munch Sweet**, my edit of Bonbon by Cyreal with the decorative dots removed, under the SIL Open Font License (`fonts/OFL.txt`).

## What I learned building it

- **Details matter.** Small things, like a tool's Japanese name, Chachi holding the whisk in her paw instead of on her tail, or a button that's too small on a phone, decide whether the site feels finished.
- **Something useful can also be fun.** A matcha guide does the job, but adding games and little details (dressing up Chachi, feeding her until she's shaky from the caffeine, earning badges) makes people want to keep using it.
- **AI can make 3D elements.** The bowl, whisk, kettle and the rest of the 3D counter started as Higgsfield pictures turned into 3D models.
- **Supabase can hold the data.** Each person's lists, tasting goal and feedback live in Supabase, with Row Level Security keeping them private.
- **Test the website many times before presenting.** Things that passed the agent's checks still looked wrong on the live page (the faded dress-up clothes), so I learned to test on the live link myself, more than once.

## Tests

Run on the live link (https://matcha-bar.vercel.app) in a private window, after the last change to the code. Each test is written out in full in [PROPOSAL.md](PROPOSAL.md#states-and-their-tests).

| Test | Laptop | Phone | Result | Date |
|---|---|---|---|---|
| Empty | | | _not run yet_ | |
| Signed out | | | _not run yet_ | |
| In use | | | _not run yet_ | |
| Invalid input | | | _not run yet_ | |
| Error | | | _not run yet_ | |
| Loading | | | _not run yet_ | |
| Long answer | | | _not run yet_ | |
| Favorites, buy again, labels | | | _not run yet_ | |
| Notes on My collection | | | _not run yet_ | |
| Tasting goal | | | _not run yet_ | |
| About page: dress up Chachi | | | _not run yet_ | |
| Peeking Chachi chat | | | _not run yet_ | |
| Chachi's tummy + feeding badges | | | _not run yet_ | |
| Tasting badges | | | _not run yet_ | |
| Tools you'll need | | | _not run yet_ | |
| Feedback for the creator | | | _not run yet_ | |
| Order first | | | _not run yet_ | |
| More tea houses | | | _not run yet_ | |
| Where to buy | | | _not run yet_ | |
| Pantry shelves | | | _not run yet_ | |
| AI: Picks, usucha, no add-ins | | | _not run yet_ | |
| AI: Picks, iced, oat milk, strawberry | | | _not run yet_ | |
| AI: "What's the best matcha in Uji?" | | | _not run yet_ | |
| AI: "Is Nakamura Tokichi open on Mondays?" | | | _not run yet_ | |
| AI: "Write my history essay" | | | _not run yet_ | |

## User test

- **Who:** Zea
- **Date:**
- **What she tried:**
- **Where she got stuck:**
- **What I changed:** [link to the commit]

## The required question

**Chachi's dress-up clothes.** I asked my agent to make the clothes fit Chachi perfectly. It had Higgsfield redraw Chachi wearing each piece, then cut each piece out of those pictures and stacked them over a plain Chachi ([9e423cb](https://github.com/alisabhrs/matcha-bar/commit/9e423cb460864ca36ee0e376ad0a6c4c1d118411)). Its own check said every piece fit. When I opened the About page on the live link, I could see it didn't: some clothes looked faded, because the cut-out had erased holes wherever a garment was close to Chachi's colour. The next fix filled the holes ([6b8e855](https://github.com/alisabhrs/matcha-bar/commit/6b8e855cdb7ae98a66309429196303ad4a34f11b)), but when I tried the apron with the ruffles and the haori on their own, there were still patchy edges and bits of belly and hand left over from the other pictures. I sent screenshots and said the eraser was bad.

What I changed: I stopped accepting cut-outs on her body. Every top and bottom pair is now one whole picture of Chachi wearing it, 16 in all, and only the bow and whisk are small add-ons ([557d20a](https://github.com/alisabhrs/matcha-bar/commit/557d20aa137b077317d169bbe449dabe19e054a8)). The whisk still brought a patch of the wrong paw with it, and cutting it down to just the bamboo ([044477f](https://github.com/alisabhrs/matcha-bar/commit/044477f4e45fa17b54b6edb378545dfe81db1e50)) left faded tines floating in front of her paw. So the whisk became the card's own solid drawing, tucked behind her raised paw so she grips it ([01ce7a5](https://github.com/alisabhrs/matcha-bar/commit/01ce7a56d21e87f9b999a19cf64954eef30ffdd2)).

How I knew: by looking at the live page, not at the agent's report. Its tests checked that the images loaded and nothing scrolled sideways, which all passed while the clothes still looked wrong. Now I try every top with every bottom, plus the bow, the whisk and a colour change, before I call it done.

## Photo credits

The hero shop illustration (`img/hero-shop.webp`) and its door-opening video (`video/hero-shop.mp4`) were made with Higgsfield AI from a prompt describing my own reference doodle. The mascot Chachi (`img/chachi-*.webp`) was made the same way, as an original character, and so were Chachi's dress-up clothes (`img/dress-*.webp` for the cards; `img/outfit-*.webp`: Higgsfield edits of Chachi wearing each outfit as one whole picture; `img/wear-bow.webp` cut from them) and the matchstick strip on the catalog cards (`img/matchbox.webp`). The wire basket on the watchlist (`img/basket.svg`) is drawn in code.

The product photos in `img/` (Kanza, Kuon, Matsu-no-Kotobuki, Shokei, Ummon-no-mukashi, Seiun, Sayaka-no-mukashi, Kan-no-shiro, Ikuyo-no-mukashi, Wakaki-shiro) are Ippodo Tea's, from ippodo-tea.co.jp, used for a non-commercial class project. The Nakamura Tokichi photos are Nakamura Tokichi's, from global.tokichi.jp. The Marukyu Koyamaen photos (every Marukyu Koyamaen card) are Marukyu Koyamaen's, from marukyu-koyamaen.co.jp, used the same way. The Yamamasa Koyamaen photos are from Koyamaen Matcha (koyamaenmatcha.com), a shop that sells the tins, because Yamamasa's own site has no product photos; the cards link to Yamamasa's own matcha page. The Kanbayashi Shunsho photos are Kanbayashi Shunsho's, from its own shop (shop.shunsho.co.jp), and each card links to that tea's page there. The Horii Shichimeien photos are Horii Shichimeien's, from its own English shop (horiishichimeien.com). Each card links to a page where the powder is sold.
