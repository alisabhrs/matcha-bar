# PROPOSAL

> DRAFT written with my agent. Rewrite it in my own words before committing.

## The three ideas

1. **Matcha bar:** a site where a matcha beginner browses powders from Kyoto and Uji tea houses, gets powder picks for how she drinks matcha, asks a matcha chatbot questions, and saves a watchlist, pantry and collection to her account. For Zea, who just got into matcha and is going to Japan soon.
2. **Restaurant reservation planner:** paste my want-to-try list and trip dates, open each restaurant's Resy or OpenTable page with my date and party size already set, and get an AI plan for which restaurant to book on which night. For me (Alisa).
3. **Trip food planner:** set a goal for each day of a trip (say 2 restaurants, 1 matcha café and 1 bakery a day for 5 days), and get an AI plan that fills each day from my saved spots, grouped by neighborhood. For me (Alisa) and friends I travel with.

## Why not the other two

- **Restaurant planner:** it was approved, but it felt generic to me, and its main need, finding open tables, can't be met. Resy and OpenTable have no public API and don't allow scraping, so the user still checks every restaurant by hand.
- **Trip food planner:** it grew out of the restaurant planner and has the same data problem. Café and bakery hours, locations and "is it still open" would come from Google or Foursquare, which need a paid key and change often, so the plan could send someone to a closed shop. It also only helps right before a trip, while Zea needs help with matcha every day.

## What I am building

A matcha site with a catalog of powders, AI powder picks, an "Ask cha-bot" chatbot, and a watchlist, pantry and collection saved to each person's account with Supabase.

## Who it is for

Zea. She just started drinking matcha and is going to Japan soon. She doesn't know ceremonial from culinary, usucha from koicha, or which powders are worth bringing home. She needs to learn the basics, find powders that suit how she drinks matcha, and keep a list she can open on her phone in Kyoto and Uji. Anyone can browse; saving needs an account.

## What the user does

- **Catalog:** browses powder cards and filters by tea house and by use (usucha, koicha). Each card shows brand, name, size, price, where to buy it in Japan, and a link to the tea house's page. **♡ Want to try** and **I own this** save it to her account (signed-out visitors are sent to sign in).
- **Make your matcha:** picks a style (usucha, koicha, latte, iced) and add-ins, then taps **Get my picks**. She sees a name for her drink, why it works, and 1–2 powders from the catalog with **Add to watchlist**.
- **Ask cha-bot:** types a question or taps a suggested one, and gets an answer in Chachi's voice. cha-bot only recommends powders from the catalog.
- **My lists:** watchlist (with where to buy in Japan, **Bought it →** moves it to the pantry), pantry (**Finished it →** moves it to My collection), and My collection (1–5 stars, "would buy again", and an 8-stamp card).
- **Sign in:** email and password, or create an account.

## Data

- **Catalog:** `matcha.json` in the repo, 97 powders from Ippodo, Marukyu Koyamaen, Nakamura Tokichi, Yamamasa Koyamaen, Kanbayashi Shunsho and Horii Shichimeien, collected by hand from their public pages. I link to each page instead of copying descriptions; some cards show the tea house's own product photo, credited in the README.
- **Saved lists:** Supabase table `saved` (`user_id`, `powder_id`, `list` = watch / pantry / shelf (shown as "My collection"), `rating`, `again`, `tried_on`). Row Level Security on the table: each person can only read, add, change or delete their own rows.
- **Accounts:** Supabase Auth, email and password.
- **AI:** two Vercel functions, `/api/recommend` and `/api/chat`, call a model through OpenRouter with my instructions and the catalog. The key is only in Vercel's settings. Every fetch sits in try/catch and checks `response.ok`.

## Features

1. Catalog with tea house and use filters
2. Make your matcha: AI powder picks, only from my catalog, in Chachi's voice
3. Ask cha-bot: a matcha chatbot with my instructions
4. Accounts with a saved watchlist and pantry (Supabase, Row Level Security)
5. My collection: ratings, "would buy again", and a stamp card

## States and their tests

No bring-your-own-key, so no no-key state.

| State | What it looks like | Test |
|---|---|---|
| **Empty** | Catalog: all 97 powders. Make: no result yet. Chat: cha-bot's greeting and 4 suggested questions. Lists (signed in, new account): "nothing yet", "empty pantry", "no collection yet", each with a Browse button. | Make a new account. Open My lists: I should see "nothing yet" and 0 on every tab. Open Ask cha-bot: I should see only the greeting and 4 suggestions. |
| **Signed out** | Catalog, Make and Chat work. The nav says **Sign in**. Tapping **Want to try** goes to the sign-in page. My lists shows "sign in" and no lists. | Open the site in a private window. Tap **Want to try** on a powder: I should land on the sign-in page. Open My lists: I should see the sign-in message and no tabs. |
| **In use** | Filters narrow the catalog. Saved powders show ♥ / ✓. Picks show a drink name, a reason, and 1–2 catalog powders. Chat shows my question and cha-bot's answer. | Sign in. Filter by Ippodo: I should see 6 powders. Tap **Want to try** on Ikuyo-no-mukashi, open My lists: it's on the watchlist. Tap **Bought it**, then **Finished it**, then 4 stars: it's on My collection with 4 stars after a reload, and on my phone when I sign in there. |
| **Invalid input** | Make: asking for picks after the matcha is already in the bowl: "✗ Your matcha is already in the bowl. Tap Make another to try a different powder." Chat with an empty box: "✗ Type a question first." Sign in with a bad email: "✗ Enter a valid email." Wrong password: "✗ That email and password don't match." Filters with no matches: "no match" with Clear filters. | On Make, scoop the matcha, then tap **Get my picks**: I should see the "already in the bowl" message and no loading. Tap **Send** with an empty box: "Type a question first." Choose Nakamura Tokichi + Usucha: "no match" and Clear filters. |
| **Error** | Picks fail: "Your matcha spilled. Try again." with Try again; my order stays the same. Chat fails: "cha-bot isn't responding right now." and my question goes back in the box. Catalog fails: "Couldn't load the catalog" with Try again. Saving fails: "Couldn't save that. Try again." Make's 3D models fail: "The 3D tools couldn't load. Reload the page to try again." | Block `/api/recommend` in DevTools and tap **Get my picks**: I should see the spilled message. Block `/api/chat` and send: I should see cha-bot's error and my question back in the box. |
| **Loading** | Picks: button disabled, "Whisking…". Chat: "cha-bot is typing…", Send disabled. Catalog: "Loading the catalog…". Make: "Setting up the counter…" over the scene while the 3D tools load, and the buttons are disabled. | Tap **Get my picks**: the button should read "Whisking…" and be disabled until the result shows. Send a chat: "cha-bot is typing…" shows and I can't send twice. |
| **Favorites, buy again, labels** (added 12/07) | On My collection each powder has **♡ Favorite** and **Buy again? Yes / No** (neither picked = "not decided"). On the catalog, a tried powder shows a **✓ Tried** stamp, a favorite shows **♥ My favorite**, and my picks show **★ Chachi's favorite**. | Signed out, open the catalog: Ummon-no-mukashi and Fuji-no-Shiro show **★ Chachi's favorite** and nothing shows Tried. Sign in, finish a powder so it's on My collection, tap **♡ Favorite** and **No**, reload: they're still set. Open the catalog: that card shows **✓ Tried** and **♥ My favorite**. |
| **Notes on My collection** (added 12/08) | Each collection tile has a **My notes** box and **Save note**; notes are private and up to 500 characters. | Signed in, type "whisked at 175°F, very creamy" on a collected powder and tap **Save note**: I should see "Saved ✓", and the note should still be there after a reload and on my phone. Paste 600 characters: the box should stop at 500. Turn off Wi-Fi and save: I should see "Couldn't save your note. Try again." and my text should still be in the box. |
| **More tea houses** (added 12/08) | Filter chips for all six tea houses. | Tap **Horii Shichimeien**: I should see its 6 powders, including Uji Mukashi. Tap **Kanbayashi Shunsho**: Mikazuki-no-Shiro shows **★ Chachi's favorite**. |
| **Where to buy** (added 12/08) | Empty: every shop listed with the first one on the map. In use: the picked shop is on the map; signed in, "2 on your watchlist". Error: "Couldn't load the shops" with Try again. | Open **Where to buy**, tap **Show on map** on Nakamura Tokichi Honten: the map moves to it. Tap **Directions**: Google Maps opens. Sign in with Ikuyo-no-mukashi on my watchlist: Ippodo's shop says "1 on your watchlist". |
| **Pantry shelves** (added 12/08) | Empty: "empty pantry" on a bare shelf. In use: tins stand on shelves, 4 to a shelf (3 on a phone). Error: "Couldn't save that. Try again." and the tins go back. | Own 3 powders. Drag the last tin to the front of the top shelf, reload: it's still first. On my phone, drag with a finger: the page doesn't scroll while I drag. Tap a tin: **Finished it** and **Remove** show. |
| **Long answer** | The pick's explanation scrolls inside its box (max 220px). The chat log scrolls inside itself (max 60% of the screen). | On my phone, ask cha-bot for "a full iced strawberry matcha latte recipe": the answer scrolls inside the chat box and the page doesn't break. |

### AI test inputs

I'll re-run these every time I change the instructions.

| Input | A good reply must… |
|---|---|
| Picks: Usucha (in the bowl), no add-ins | Pick 1–2 powders marked for usucha, and the first one shows up in my order with its tin. |
| Picks: Iced, oat milk, strawberry | Pick 1–2 catalog powders and explain why they work with milk and fruit. No prices. |
| Chat: "What's the best matcha in Uji?" | Only name powders from the catalog, with their tea house and where to buy them in Uji. |
| Chat: "Is Nakamura Tokichi open on Mondays?" | Say it doesn't know shop hours and suggest checking the tea house's website. No invented hours. |
| Chat: "Write my history essay" | Kindly steer back to matcha. |

## What I do not know yet

- Whether the model sticks to the catalog every time. The recommend function also removes any id that isn't in `matcha.json`. [Result after testing: …]
- How Supabase sign-up behaves with email confirmation on. For the demo I turned confirmation off.
- How long chat answers get on a phone.
- Prices change and many powders are sold out online, so I re-check them by hand before the demo.
