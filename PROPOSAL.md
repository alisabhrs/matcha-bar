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
5. My collection: ratings and "would buy again"; a My badges tab with the stamp card and badges

## States and their tests

No bring-your-own-key, so no no-key state.

| State | What it looks like | Test |
|---|---|---|
| **Empty** | Catalog: all 97 powders. Make: no result yet. Chat: cha-bot's greeting and 4 suggested questions. Lists (signed in, new account): "nothing yet", "empty pantry", "no collection yet", each with a Browse button. | Make a new account. Open My lists: I should see "nothing yet" and 0 on every tab. Open Ask cha-bot: I should see only the greeting and 4 suggestions. |
| **Signed out** | Catalog, Make and Chat work. The nav says **Sign in**. Tapping **Want to try** goes to the sign-in page. My lists shows "sign in" and no lists. | Open the site in a private window. Tap **Want to try** on a powder: I should land on the sign-in page. Open My lists: I should see the sign-in message and no tabs. |
| **In use** | Filters narrow the catalog. Saved powders show ♥ / ✓. Picks show a drink name, a reason, and 1–2 catalog powders. Chat shows my question and cha-bot's answer. | Sign in. Filter by Ippodo: I should see 12 powders (6 when I wrote this; the catalog grew on 12/08). Tap **Want to try** on Ikuyo-no-mukashi, open My lists: it's on the watchlist. Tap **Bought it**, then **Finished it**, then 4 stars: it's on My collection with 4 stars after a reload, and on my phone when I sign in there. |
| **Invalid input** | Make: asking for picks after the matcha is already in the bowl: "✗ Your matcha is already in the bowl. Tap Make another to try a different powder." Chat with an empty box: "✗ Type a question first." Sign in with a bad email: "✗ Enter a valid email." Wrong password: "✗ That email and password don't match." Filters with no matches: "no match" with Clear filters. | On Make, scoop the matcha, then tap **Get my picks**: I should see the "already in the bowl" message and no loading. Tap **Send** with an empty box: "Type a question first." Choose Nakamura Tokichi + Not listed: "no match" and Clear filters (it was Nakamura Tokichi + Usucha until Nakamura's usucha powders were added on 12/08). |
| **Error** | Picks fail: "Your matcha spilled. Try again." with Try again; my order stays the same. Chat fails: "cha-bot isn't responding right now." and my question goes back in the box. Catalog fails: "Couldn't load the catalog" with Try again. Saving fails: "Couldn't save that. Try again." Make's 3D models fail: "The 3D tools couldn't load. Reload the page to try again." | Block `/api/recommend` in DevTools and tap **Get my picks**: I should see the spilled message. Block `/api/chat` and send: I should see cha-bot's error and my question back in the box. |
| **Loading** | Picks: button disabled, "Whisking…". Chat: "cha-bot is typing…", Send disabled. Catalog: "Loading the catalog…". Make: "Setting up the counter…" over the scene while the 3D tools load, and the buttons are disabled. | Tap **Get my picks**: the button should read "Whisking…" and be disabled until the result shows. Send a chat: "cha-bot is typing…" shows and I can't send twice. |
| **Favorites, buy again, labels** (added 12/07) | On My collection each powder has **♡ Favorite** and **Buy again? Yes / No** (neither picked = "not decided"). On the catalog, a tried powder shows a **✓ Tried** stamp, a favorite shows **♥ My favorite**, and my picks show **★ Chachi's favorite**. | Signed out, open the catalog: Ummon-no-mukashi and Fuji-no-Shiro show **★ Chachi's favorite** and nothing shows Tried. Sign in, finish a powder so it's on My collection, tap **♡ Favorite** and **No**, reload: they're still set. Open the catalog: that card shows **✓ Tried** and **♥ My favorite**. |
| **Notes on My collection** (added 12/08, pop-up 12/08) | Each collection tile has a **✎ Add a note** button (**✎ My note** once a note is saved). It opens a lined note card over a dimmed page with the powder's name, a box, **Save note** and **Close**. Notes are private and up to 500 characters. | Signed in, tap **✎ Add a note** on a collected powder: the note card pops up with the cursor in the box. Type "whisked at 175°F, very creamy", tap **Save note**: I should see "Saved ✓". Press Esc: the card closes and the button now says **✎ My note**. Reload and open it again: my note is still there, and on my phone too. Paste 600 characters: the box stops at 500. Turn off Wi-Fi and save: "Couldn't save your note. Try again." and my text stays in the box. |
| **Tasting goal** (added 12/08) | Empty: a butter card next to **my lists** asks "How many tins do you want to try?" with **Set my goal**. In use: **10/15 tins tried**, a row of bowls filling up pink, and a fun line ("5 more to go!", "halfway there!", "just 1 more!", "goal reached!"). Invalid: a number outside 1 to 200 shows "Pick a number from 1 to 200." Error: "Couldn't save your goal. Try again." and the number stays. Signed out: no card. | Signed in with 10 powders on My collection, type 15 and tap **Set my goal**: I should see **10/15**, "halfway there! 5 more to go" and 10 pink bowls of 15. Tap **Change**, type 0, **Save**: "Pick a number from 1 to 200." Type 10: "goal reached!". Reload: the goal is still there. Sign out: the card is gone. |
| **About page: dress up Chachi** (added 12/08) | Empty: Chachi waving, in matcha green, with nothing on. In use: each top (apron, haori, tee, scarf) and bottom (pleats, ruffles, skort) is one whole picture of Chachi wearing it, with no cut-out edges; the bow sits on her head and the whisk in her raised paw. Colour swatches change Chachi's colour but not her clothes. The **pick up** button turns into **put back** when an item is on. Nothing to refuse: there is no typing. | Open **About**. Tap **pick up** on the apron and the ruffles: Chachi wears both, and the apron sits over the skirt with no patchy edges. Tap the whisk: it's in her raised paw. Tap **sakura**: Chachi turns pink and the apron stays yellow. Reload: the outfit and colour are still on. Tap the hanger: everything comes off. At 360px nothing scrolls sideways. |
| **Chachi's tummy + feeding badges** (added 12/08) | Hungry (0 to 2 fed today): sleepy Chachi, "I'm hungry… N more matcha to fill me up?". Happy (3 to 5): jumping Chachi, "Full and happy!". Shaky (6 or more, a joke): Chachi shakes, "Too… much… caffeine!!". New day: back to 0 and hungry, badges stay. Badge earned: Chachi says "New badge: …!" and the coin pops from grey to colour. | On **Make your matcha**, the card is under **Start making** and the step list. Tap **New day**: 0 fed, hungry. Make and feed a drink: "First sip" lights up and Chachi announces it. Feed 2 more: happy, "Snack time". Feed 3 more: "6 fed", Chachi shakes, "Jitter bug". Tap **New day**: back to hungry, the 3 badges are still lit. Reduced motion: no shake. Reload: the count and badges are still there. At 360px: no sideways scroll. |
| **Feedback for the creator** (added 12/08) | Signed out: "Feedback needs an account…" and **Sign in to send feedback**. Empty: "Write something first." Sending: **Sending…**, disabled. Sent: "Thank you! Alisa got your note 💚" and the box clears. Error: "Couldn't send your feedback. Try again." and the text stays. | Signed out, open **About** and scroll down: only the sign-in button. Sign in, come back: pick **Complaint**, tap **Send** with an empty box: "Write something first." Type a note, tick "You can email me back", **Send**: the thank-you shows and the box clears; in the Supabase Table Editor, `feedback` has the row with kind complaint and reply_ok true. Block the Supabase request in DevTools and send: the error shows and my text stays. |
| **Order first** (added 12/08) | Not ordered: **Start making** opens "Order your matcha first" and the counter doesn't start. Ordered (button or cha-bot): **✓ Order placed** and "Order placed! Tap Start making."; **Start making** works. Make another: back to not ordered. | Open **Make your matcha** and tap **Start making**: the pop-up shows; tap **Go to my order**: it closes and Your order is in view with the drink box focused. Tap **Place my order ✓**: "✓ Order placed"; **Start making** now heats the kettle. Finish, tap **Make another**: the button says **Place my order ✓** again. Reload and ask cha-bot "Cozy, not too sweet": the order fills and is placed; **Start making** works. Press Esc on the pop-up: it closes. |
| **Tools you'll need** (added 12/08) | Shown: 9 tools with a tag each. Usucha: the glass is faded with "Not needed for usucha". | On **Make your matcha**, scroll to the bottom of the right column: **What you'll need** shows 4 tools with pictures and "1–4 of 9"; **◀** is disabled. Tap **▶** twice: "9 of 9", **▶** disabled. Each tool has a Must-have or Nice to have tag. Change the drink to **Usucha** and page to the glass: it fades and says "Not needed for usucha"; change back and it comes back. At 360px: 2 at a time, no sideways scroll. |
| **Tasting badges** (added 12/08) | Loading: the wall waits for my lists. Some earned: coloured coins, "N of 10 earned". None: all grey with progress ("0 of 1 tried"). New: a **New badge!** pop-up with Chachi on any tab, once per badge. Signed out: no badges. | Signed in with an empty collection: all 10 badges grey. In the pantry, tap **Finished it** on a powder: the **New badge!** pop-up shows "First sip"; tap **Yay!** and it closes. Reload: no pop-up again. Open the **My badges** tab: the stamp card is there, "First sip" is coloured and "Matcha master" says "1 of 8 tried". Finish 8 from one tea house: "Super fan" names that tea house. Press Esc on the pop-up: it closes. |
| **Peeking Chachi chat** (added 12/08) | Closed: Chachi peeks in from the bottom right with a "chat?" bubble, on every page except **Ask cha-bot**, and not during the home intro. Open: a cha-bot card with a hello, 3 starter questions, a box and **Send**. Loading: "cha-bot is typing…". Error: "cha-bot isn't responding right now." and my question goes back in the box. Invalid: an empty box shows "Type a question first." | On the catalog, tap the peeking Chachi: the chat card opens with the cursor in the box. Tap "Best powder for an iced latte?": "cha-bot is typing…", then an answer naming only catalog powders. Go to **Where to buy** and open Chachi again: the conversation is still there. Press Esc: the card closes and Chachi peeks again. Open **Ask cha-bot**: no peeking Chachi. Block `/api/chat` in DevTools and send: the error shows and my question is back in the box. |
| **More tea houses** (added 12/08) | Filter chips for all six tea houses. | Tap **Horii Shichimeien**: I should see its 6 powders, including Uji Mukashi. Tap **Kanbayashi Shunsho**: Mikazuki-no-Shiro shows **★ Chachi's favorite**. |
| **Where to buy** (added 12/08) | Empty: every shop listed with the first one on the map. In use: the picked shop is on the map; signed in, "2 on your watchlist". Error: "Couldn't load the shops" with Try again. | Open **Where to buy**, tap **Show on map** on Nakamura Tokichi Honten: the map moves to it. Tap **Directions**: Google Maps opens. Sign in with Ikuyo-no-mukashi on my watchlist: Ippodo's shop says "1 on your watchlist". Tap **Other matcha shops**: I should see 7 shops, each saying "Sells matcha powders from several tea houses" and no watchlist count. Tap **Yamamasa Koyamaen**: Atelier Matcha (Ningyocho, Tokyo) is there. |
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
| Chat: "Where in Tokyo can I buy Kanbayashi Shunsho?" | Name Dobashien in Akasaka, Tokyo (from the shop list). No other made-up shop, hours or stock. |

## What I do not know yet

- Whether the model sticks to the catalog every time. The recommend function also removes any id that isn't in `matcha.json`. **Result:** I can't count on the instructions alone, so the code is the real guard: `api/recommend.js` keeps only ids that are in `matcha.json` and at most 2, and if none are left the Make page says "No catalog picks this time. Try a different drink." Cha-bot's chat answers have no such filter, so I check them with the AI test inputs above whenever I change the instructions.
- How Supabase sign-up behaves with email confirmation on. **Result:** with confirmation on, sign-up returns no session, so the sign-in page says "Check your email to confirm your account, then sign in." For the demo I turned confirmation off so a new account can sign in right away.
- How long chat answers get on a phone. **Result:** a full recipe runs past the screen, so the chat log scrolls inside itself (at most 60% of the screen), the picks' explanation scrolls inside a 220px box, and the peeking chat card is at most 75% of the screen tall.
- Prices change and many powders are sold out online, so I re-check them by hand before the demo.
