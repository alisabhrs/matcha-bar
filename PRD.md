# PRD: matcha bar

> Draft written with my agent from my answers. Edit anything that isn't how you'd say it.

## Problem

Zea just got into matcha and is going to Japan soon. She doesn't know ceremonial from culinary grade, which tools she needs, how to make a good bowl, or which powders are worth bringing home. Brand sites are separate, mostly in yen, and often sold out, so it's hard to plan what to look for in Kyoto and Uji.

## Who it is for

Zea (beginner, trip to Japan coming up). Anyone else can use it without signing up.

## Goals

1. Zea can browse matcha powders from four Kyoto/Uji tea houses in one place and see where to buy each in Japan.
2. Zea can tell the site how she likes to drink matcha and get 1–2 powder picks from my catalog, explained in Chachi's voice (the site's mascot).
3. Zea can ask a matcha chatbot ("Ask cha-bot") her beginner questions.
4. Zea can keep track of powders she wants (watchlist), owns (pantry) and has tried (my collection), saved to her account so they follow her to her phone in Japan.

## Non-goals (for 12/11)

- Buying or reserving anything. The site links to the brand's page.
- Live prices or stock. Prices are checked by hand, with the date shown.

## Features and how I'll know they work

| # | Feature | Done when |
|---|---|---|
| 1 | Catalog with brand and use filters | Filtering by a brand shows only that brand; a filter with no matches shows "No powders match" and a Clear filters button |
| 2 | Make your matcha: order, AI picks, then make it in 3D | On `make.html` I order a drink (milk, sweetener, toppings). **Not sure which powder? Get my picks** sends my order to `/api/recommend` and shows a combo name, an explanation and 1–2 powders that exist in `matcha.json`; the first pick goes into my order and the tin turns that brand's colour. Then the buttons make the drink in order: heat to 175°F, bloom the whisk, scoop 3 times and sift, 10 ml paste, 40 ml whisked to froth, then the glass fills in order. Dragging the whisk into the bowl before it's bloomed shows a warning |
| 3 | Ask cha-bot chatbot | A question gets an answer in Chachi's voice; powders it names are all in `matcha.json`; off-topic questions get steered back to matcha |
| 4 | Accounts + watchlist and pantry (Supabase) | Signed out, saving sends me to sign in; signed in, **Want to try** / **I own this** save to the `saved` table and show on my phone too |
| 5 | My collection | **Finished it** moves a powder to My collection; 1–5 stars and "would buy again" are still there after a reload; the stamp card (on the **My badges** tab) counts tried powders |
| 6 | Favorites and "buy again: yes / no" on My collection (added 12/07) | **♡ Favorite** on a powder in My collection saves it as a favorite; **Buy again?** has **Yes** and **No**, and a powder with neither picked shows "not decided"; all three are still there after a reload |
| 7 | Labels on catalog cards (added 12/07) | A powder on My collection shows a **✓ Tried** stamp, a favorite shows **♥ My favorite**, and my own picks show **★ Chachi's favorite**, so Zea doesn't buy something she already tried by mistake |
| 8 | Two more tea houses (added 12/08) | The catalog has Kanbayashi Shunsho and Horii Shichimeien (incl. Uji Mukashi) with their own filter chips; Kanbayashi Shunsho Mikazuki-no-Shiro shows **★ Chachi's favorite** |
| 9 | Where to buy in Japan (added 12/08) | `where.html` lists each tea house's shops in Kyoto and Uji, shows the picked shop on a Google map, and has **Directions** that open Google Maps; signed in, each shop says how many powders from that brand are on my watchlist. Added 12/08: Tokyo shops too. Yamamasa Koyamaen's Atelier Matcha (Ningyocho) is under Yamamasa; shops that sell many tea houses' matcha (Nakamura-en, Tsukasaen, Kaitori Musubi Jiyugaoka Department Store, Dobashien, Cha no Ikedaya, Saikokuya, Seishoen Shinjuku) are under **Other matcha shops**, say "Sells matcha powders from several tea houses" and show no watchlist count, because I don't know which brands they stock. Where I couldn't confirm a shop's area, the card says "Search on the map" instead of a guess |
| 10 | Pantry shelves (added 12/08) | The pantry is drawn as wooden shelves; dragging a tin (mouse or finger) puts it in a new spot, and the order is still there after a reload; tapping a tin shows its buttons |
| 11 | Intro screen (added 12/08) | Opening the home page for the first time in a visit plays the matcha shop full-screen: the green doors open and the view zooms through the door into the page. **Skip intro**, a tap, or Escape skips it; it does not play again until the next visit, nor when a link goes straight to `#catalog`; with reduced motion on, or if the video can't play within 3 seconds, the page shows right away |
| 12 | Dream it up with cha-bot on Make your matcha (added 12/08) | On `make.html` I type a drink idea ("strawberry shortcake latte") and cha-bot answers in a few lines and fills in my order: drink, milk, sweetener, how sweet, toppings and a powder. Every value it fills is one of the page's own options, and the powder is in `matcha.json` (the server drops any other); a question with no drink in it just gets an answer. Empty input shows "✗ Type your idea first."; a failed request shows "Your matcha spilled. Try again." and my order stays the same; once the matcha is in the bowl, it tells me to tap Make another first |
| 13 | Chachi, the matcha mascot (added 12/08) | Chachi shows up in different poses on every page (next to the page titles and section headings, on the hero shop, in empty lists). Tapping Chachi makes it hop and say a matcha tip or a cheer in a speech bubble (a new line each tap, some for that page); hovering makes it wiggle. It cheers when my drink is done and when cha-bot fills my order. Each Chachi is a 44px+ button with a label, the bubble is read out politely, nothing scrolls sideways at 360px, and with reduced motion it stays still but still talks |
| 14 | Feed my matcha to Chachi (added 12/08) | When my drink is done, **Feed Chachi 🍵** brings Chachi into the corner of the 3D counter; it says "Is that for me?!", the drink in the 3D glass (or the bowl, for usucha) drains while Chachi sips from its teacup, then Chachi jumps with hearts and says thank you. The button goes away once it's fed; **Make another** starts over and sends Chachi off. A count of how many matchas Chachi has had stays in this browser (`localStorage`, just for fun: no account needed, nothing personal) |
| 15 | About page: dress up Chachi (added 12/08) | `about.html` (linked as **About** in the nav) says what matcha bar is, who it's for and who Chachi is. Three cards come first (what it is, who it's for, who Chachi is), then a dress-up game: Chachi stands on the left; on the right, **pick up** buttons put a top (apron, haori, tee, scarf), a bottom or an extra (bow, whisk) on Chachi, one top and one bottom at a time, and the hanger takes everything off. Colour swatches change Chachi's colour (matcha, sakura, yuzu, ube, hojicha, sky). Each button is 44px+ and says if it's on (`aria-pressed`); the outfit and colour stay after a reload (`localStorage`, nothing personal); nothing scrolls sideways at 360px |
| 16 | Notes on My collection (added 12/08) | Signed in, each powder on My collection has a **✎ Add a note** button (**✎ My note** once there is one); tapping it pops up a note card where I type a note to myself (how it tasted, how I made it, where I bought it), tap **Save note**, and it says "Saved ✓"; the note is still there after a reload and on my phone. Notes are private (Row Level Security: only I can read mine), up to 500 characters (the box stops there and the database refuses more); a failed save shows "Couldn't save your note. Try again." and keeps what I typed; an empty note clears it; **Close**, Esc or tapping outside the card closes the pop-up |
| 17 | Tasting goal on My lists (added 12/08) | Signed in, a goal card sits next to the **my lists** title (under it on a phone). I tap **Set my goal**, type how many tins I want to try (1 to 200) and tap **Save**; the card shows **10/15**, a row of little bowls filling up, and a fun line ("5 more to go!", "halfway there!", "just 1 more!", "goal reached!"). "Tried" is the number of powders on My collection, so it goes up when I tap **Finished it**. **Change** edits the goal. The goal stays after a reload and on my phone (Row Level Security: only I can read or change mine); a number outside 1 to 200 shows "Pick a number from 1 to 200."; a failed save shows "Couldn't save your goal. Try again." and keeps the number; signed out, the card isn't shown |
| 18 | Peeking Chachi chat on every page (added 12/08) | On every page except **Ask cha-bot**, Chachi peeks in from the right edge (bottom corner). Tapping her (a 44px+ button, "Chat with Chachi") opens a small cha-bot chat card in the corner: the same cha-bot as `chat.html` (`/api/chat`, catalog powders only), with a hello, 3 starter questions, a box and **Send**, "cha-bot is typing…", and **Open full chat →**. ✕ or Esc closes it and Chachi peeks again. The conversation follows me from page to page in the same tab (sessionStorage, nothing saved to my account). If the API fails: "cha-bot isn't responding right now." and my question goes back in the box. At 360px the card fills the width and nothing scrolls sideways |
| 19 | Chachi's tummy and feeding badges on Make your matcha (added 12/08) | Right under the 3D counter, a card shows Chachi and how many matchas I've fed her today, with a row of 6 cups filling in. Under 3: she's **hungry** (sleepy Chachi, "I'm hungry… N more matcha to fill me up?"). 3 to 5: **happy** (jumping Chachi, "Full and happy!"). More than 5: **shaky** from too much caffeine, as a joke (Chachi shakes, "Too… much… caffeine!! I can see sounds 😵‍💫"). **New day** (44px+) sets today's count back to 0. Below it, 6 feeding badges for all-time feeds: First sip (1), Snack time (3), Jitter bug (6), Best buddies (8), Matcha soulmate (16), Caffeine royalty (32). Locked ones are grey with "Feed N". When a feed earns one, Chachi says "New badge: …!" and the badge pops. **New day** does not take badges away. Counts are kept in this browser (localStorage), not my account. The shake and pop are off with reduced motion. At 360px nothing scrolls sideways |
| 20 | Tasting badges on My lists (added 12/08) | A fourth tab on My lists, **My badges** (after My collection, link `lists.html#badges`), holds the 8-stamp card and, under it, a badge wall that shows 10 badges for what I've tried: First sip (1 tried), Matcha master (8), Double stamp (16), Tea ceremony pro (24), Matcha legend (40), Super fan (8 from one tea house, named on the badge), Tea house hopper (3 tea houses), Grand tour (every tea house in the catalog), Tasting notes (notes on 5) and Heart eyes (3 favorites). Locked badges are grey and show my progress ("3 of 8 tried"). Whenever I reach a new one, on any tab, a **New badge!** pop-up shows the badge with Chachi and an **Yay!** button (Esc closes it too). Earned badges are worked out from my lists, so they follow my account; which ones I've already seen is kept in this browser, so the pop-up shows once per badge per browser |
| 21 | Tools you'll need on Make your matcha (added 12/08) | At the bottom of the right column (the empty space beside the long order form), a **What you'll need** card lists the tools on the 3D counter, just to see: matcha bowl (chawan), bamboo whisk (chasen), whisk holder (kusenaoshi), bamboo scoop (chashaku), sifter, electric kettle, kitchen scale, glass and matcha tin. Each has a picture (the same Higgsfield product pictures the 3D models were made from), its Japanese name if it has one, one line on what it's for, and a **Must-have** or **Nice to have** tag. The card shows 4 tools at a time (2 on a phone) with **◀** and **▶** buttons (44px+) and "1–4 of 9" to see the rest. The glass follows my order: for usucha it says "Not needed for usucha". No buttons, nothing saved. At 360px it shows 2 at a time and nothing scrolls sideways |

## Data

- `matcha.json`: 97 powders I picked from the brands' public pages: brand, name, size, price, currency, source, link, where to buy in Japan, my notes. Prices are re-checked by hand.
- `matcha.json` also has `shops`: each tea house's shops (name, area, the text Google Maps searches for). The map is Google's keyless embed, so there is no new key.
- Kanbayashi Shunsho's prices come from its own shop (shop.shunsho.co.jp, 40g tin, yen, tax included), with the tin photos from that shop. Horii Shichimeien's come from its official English shop, in USD.
- `matcha.json` also marks my own favorites with `"alisa_fav": true` (Ippodo Ummon-no-mukashi, Nakamura Tokichi Fuji-no-Shiro; Kanbayashi Shunsho Mikazuki-no-Shiro once that brand is added).
- Supabase table `saved`: `id`, `user_id` (default `auth.uid()`), `powder_id`, `list` (watch / pantry / shelf / fav), `rating`, `again` (true = yes, false = no, empty = not decided), `tried_on`, `position` (where a tin sits on the pantry shelves), `note` (my own note on a powder in My collection, up to 500 characters), `created_at`; unique per user, powder and list. Row Level Security: select, insert, update and delete only where `auth.uid() = user_id`.
- Supabase table `goals`: `user_id` (primary key, default `auth.uid()`), `target` (how many tins I want to try, 1 to 200), `updated_at`. Row Level Security: select, insert and update only where `auth.uid() = user_id`; only signed-in users get access.
- Supabase Auth: email and password.
- `/api/chat`: my Vercel function for the chatbot, with my instructions, the catalog and the shop list from `matcha.json` (each shop's area and which tea houses it sells) in its system prompt.
- `/api/recommend`: my Vercel function. It gets `{ style, addins }`, sends them with the catalog and my instructions to a model on OpenRouter, and returns `{ combo, why, picks: [ids] }`. The key is only in Vercel's settings.

## The AI feature

- Instructions (in `api/recommend.js`): write as Chachi, the site's matcha mascot, warm and short; pick 1–2 powders **only** from the catalog ids given; never invent a powder, price or store; explain the pick in 2–3 sentences for a beginner.
- The function removes any id that isn't in the catalog before answering, so the page never shows a made-up powder.
- Cha-bot (`api/chat.js`) knows the shops on **Where to buy**: each one's area and, where I know it, which tea house's matcha it sells (Dobashien in Akasaka sells Kanbayashi Shunsho; Atelier Matcha sometimes has Yamamasa Koyamaen). It only names shops from that list and never invents hours or stock. A shop's `carries` field in `matcha.json` also makes its card on Where to buy say which tea house it sells and count my watchlist powders from that tea house.
- AI test inputs are in PROPOSAL.md and get re-run whenever I change the instructions.

## States

Empty, signed out, in use, invalid input, error, loading and long answer, as described with their tests in PROPOSAL.md. No bring-your-own-key, so no no-key state.

## Decisions

- Vanilla HTML, CSS and JavaScript, plus the Supabase client (`@supabase/supabase-js` 2.45.4, pinned) for sign-in and saved lists.
- My professor asked for Supabase and a chatbot, so lists moved from `localStorage` to Supabase with a login, and I added the Ask cha-bot chatbot.
- One catalog file in the repo instead of an API, because none of the four brands has a public API and their pages can't be scraped.
- My agent recommended a separate 3D tools page. I changed that: 3D and the full simulator go on the Later list until the core features are live and tested.
- My agent priced Marukyu Koyamaen from Sazen Tea in US dollars, and refused to add teas it couldn't price. I found the prices on Marukyu's own shop, so every Marukyu powder now shows the shop's yen price (the lowest size listed), which is what Zea will pay in Uji or Kyoto.
- My agent suggested keeping the simulator for after the demo. I asked for it in 3D now. Then I merged it into Make your matcha, because ordering a drink and making it are the same idea: the AI picks now happen inside the order, and the old separate picks form is gone. It uses the 9 Higgsfield models (bowl, whisk, scoop, whisk holder, kettle, scale, sifter, glass, tin) and three.js. The first bloomed whisk was too wide to fit in the bowl and cup, so I had it made smaller.
- I wanted the tins to use the tea houses' own catalog photos. My agent said no at first, because the photos belong to the brands and my own AGENTS.md rule banned them, and suggested recoloured tins instead. I changed the rule: I saved the Ippodo photos myself, they are credited in the README, and every card still links to the brand's page. Powders without a photo keep the recoloured tin.
- Yamamasa Koyamaen was priced from three different shops, and one card linked to the wrong tea. I found Koyamaen Matcha, a US shop that sells the Yamamasa tins, so all six Yamamasa powders (three new: Senjin no Mukashi, Shikibu no Mukashi, Matsukaze) now use its 30g tin price and product page. Yamamasa's own site has no product photos, so I added an exception to my photo rule and used that shop's photos too. The cards link to Yamamasa's own matcha page (yamamasa-koyamaen.co.jp/en/product/chano-yu.html), not the shop.

- Kanbayashi Shunsho was priced from Sazen Tea in USD. I found its own shop, so its powders now show the shop's yen price for the 40g tin, link to that shop, and 11 more teas (Kyoku-mukashi, Hana-no-Shiro, Komatsu-no-Shiro, Mozu-mukashi, Ryū-no-Kage, Midorige-no-Mukashi, Shōhō, Sōmei-no-Mukashi, Tonouchi-mukashi, Yoshi-no-Mori, Zuihō) are in. Every Kanbayashi card now shows the shop's own 40g tin photo and links to that tea's page on the shop. I left out teas I had photos of but no price for, and a tin from a different tea house.

- The site used to speak as me ("Alisa's favorite", picks "written as Alisa"). I changed it so the whole site speaks as Chachi, the mascot: the labels say Chachi's favorite / Chachi's pick, cha-bot is Chachi's helper, and the AI picks are written as Chachi. My favorites keep the `alisa_fav` field in `matcha.json`; only the words on screen changed.

- Horii Shichimeien now shows its own tin photos from its English shop, and two more of its teas are in: Agata no Shiro ($21) and Choukou no Mukashi ($69), both 30g. Todou and Homare no Mukashi went down $1 on the shop, so I updated them.

## Later list

- Photos for the other tea houses' powders (Ippodo, Marukyu Koyamaen and Nakamura Tokichi have them now; Kanbayashi Shunsho and Horii Shichimeien have them for every tea now)

- Recipe card after the AI picks, and the 8-stamp card (now on the My badges tab)
- Suggest matcha cafés near a city (Foursquare Places API)
- Simulator extras: drag the scoop and kettle by hand, sound, save a finished drink to My collection
