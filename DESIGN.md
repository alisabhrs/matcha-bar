# DESIGN

A matcha café counter crossed with a travel scrapbook: mint background, pink nav, matchbox cards, stamps and a receipt.

## Colors

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#D4E8E5` | Page background (mint) |
| `--card` | `#FBF7FA` | Cards and panels |
| `--ink` | `#2B2A20` | Text |
| `--muted` | `#5E5B4E` | Secondary text, labels |
| `--line` | `#E2C9D6` | Borders |
| `--pink` | `#B5466F` | Nav bar, stamps, highlights |
| `--green` | `#557030` | Main buttons, "done" |
| `--deep` | `#3F5A22` | Big titles |
| `--butter` | `#FBF1A6` | Nav button, highlights |
| `--tint` | `#EEF2DF` | Tin and image backgrounds |

Text on every color passes 4.5:1 contrast.

## Type

- **Munch Sweet** (my edit of Bonbon, OFL, in `fonts/`): one-word titles only, like "matcha", "catalog", "my lists". Never for sentences.
- **Nunito** 400/700/800 (Google Fonts): everything else. Body 16–17px.
- **DM Mono** 400/500 (Google Fonts): small labels, prices, the receipt.

## Components

- **Intro screen:** the first time the home page opens in a visit, the shop video fills the screen on a mint background (the video's own mint as the browser shows it, `#C2DBD8`, so the sides match the video's edges), square and as big as fits. The doors open, then the view zooms into the doorway while the intro fades out, so you "walk in" to the page. A butter **Skip intro** pill (48px) sits bottom-right; a tap anywhere or Escape also skips. Never with reduced motion. Once per visit (sessionStorage).
- **Hero shop:** the home hero's right side is the same hand-drawn matcha shop (made with Higgsfield from Alisa's doodle reference, in the site palette: butter walls, deep-green shutters and doors, a pink and cream awning, a "matcha bar" sign, a sleeping cat), shown still with its doors open (`img/hero-shop-open.webp`, the intro video's last frame), so after the intro you are "inside". Square, up to 520px wide, a 2px ink border and a pink offset shadow; never wider than the screen at 360px. Decorative, so it is hidden from screen readers.
- **Nav:** pink bar, white links, butter-yellow "Make your matcha" pill. The logo, top left, is Chachi waving with "matcha bar" under it in Munch Sweet (white); it links home and tilts a little on hover. On phones the links hide and only the logo and pill stay.
- **Matchbox card** (catalog): white card with a hand-drawn matchbox top (`img/matchbox.webp`, made with Higgsfield in Chachi's doodle style: a row of pink match heads in a butter tray over a striker strip, repeated across the card), a tin drawn in the brand's color, two buttons (**♡ Want to try**, **I own this**).
- **Stamp:** perforated edge (radial-gradient), colored number band. Used for "how it works".
- **Receipt:** white, DM Mono, dashed rules, torn zigzag bottom. Used for the AI result.
- **Ticket stub:** dashed pink border. Used for "Buy in Japan".
- **Rubber stamp:** 2px pink border, rotated −4°. Used for "Tried" dates.
- **Card labels:** small pills above the buttons on a catalog card. **✓ Tried** uses the rubber stamp style; **♥ My favorite** is pink with white text; **★ Chachi's favorite** is butter yellow with ink text.
- **Pantry shelves:** warm wood planks (`#C9A27A` top, `#A57C54` edge) with tins standing on them; the tin being dragged lifts with a shadow and a dashed gap shows where it will land.
- **Watchlist receipt:** the watchlist is a butter (`--butter`) card in the site palette only. On the left, a top-down wire shopping basket (`img/basket.svg`, drawn by hand from Alisa's reference, transparent background) with the watchlist's tin photos sitting in it, a little tilted (up to 6, then "+N more"). On the right, a paper receipt tilted the other way: DM Mono for the small lines ("WATCHLIST SNEAK PEEK", each powder's name and price, the town), heavy Nunito for the headline "What's on my list?", dashed rules between sections, and a small tin photo beside every line. A pink tag sticks out at the top right: "FEATURING" plus the tea house with the most powders on the list, and a deep-green tab under it with the newest powder's name. Powders without a photo get a plain tin in their brand colour. Buttons stay 48px; at 700px and under the basket sits above the receipt and gets smaller, so nothing scrolls sideways at 360px.
- **Collection shop poster:** My collection is a deep-green (`--deep`) poster in the site palette only (no new colours), with butter and pink dots, a puffy butter "my collection" title with a pink and ink shadow, and a grid of numbered tiles (3 across, 2 on tablets, 1 on phones). Each tile: a tint oval holding the tin photo, a butter number circle, a card-coloured price tag with pink lines, and a pink starburst with the rating. Stickers come from the data: "MY FAV ♥" (pink), "CHACHI'S PICK" (butter), "BUY AGAIN!" (tint) or "NOPE" (card), and "FRESH!" (mint) on the newest. Under each oval the name in white caps, the tried date in DM Mono, then a card panel with the stars, Buy again? and Favorite buttons (48px). A pink ticker band at the bottom: "SIP ★ STAMP ★ REPEAT".
- **Shop card (Where to buy):** ticket stub style with the shop name, area, **Show on map** (green) and **Directions** (outlined); the map sits in a card with rounded corners, 320px tall on a phone.
- **Buttons:** pill shape, at least 44px tall, green for the main action, outlined for the rest.

- **Collection notes:** under each tile's stars and buy-again buttons, a **✎ Add a note** button (**✎ My note** when a note is saved). It opens a pop-up (a `<dialog>` over a dimmed page): a lined butter "note card" (DM Mono, like a note slipped into the poster) with the powder's name, a textarea, **Save note** and **Close**; "Saved ✓" or the error shows under it. Esc or a tap outside the card closes it, and focus goes back to the button.
- **Tasting goal card:** in the empty space right of the **my lists** title (stacked under it below 720px), a butter card tilted slightly like a sticker, 2px ink border, pink offset shadow. "my goal" in Munch Sweet, a big **10/15** (tried in pink), a row of small matcha-bowl dots (filled pink up to the goal, at most 20 drawn, then a bar), and a fun line in DM Mono. **Change** opens an inline number box with **Save** and **Cancel**. With no goal yet: "How many tins do you want to try?" and **Set my goal**.

## Chachi, the mascot

- An original matcha sprite (made with Higgsfield in the flat doodle style of the hero): a round matcha-green body, butter belly, tea-leaf ears and tail, and a pink tuft shaped like whisk bristles. Five poses in `img/chachi-*.webp`: wave, whisk, cup, sleep (next to a tin), jump. (The wink pose was left out: its thumbs-up reads like a rude finger at small sizes.)
- Small (56px) beside page titles and section headings, tilted a little so it feels scattered; bigger (96px) sitting on the hero shop's corner; the sleep pose in empty states.
- Idle: a slow bob. Hover: a wiggle. Tap: a hop, a quick switch to the jump pose, and a speech bubble (card colour, 2px ink border, Nunito 800 14px, max 220px wide, kept inside the screen) that hides after 4 seconds.
- Reduced motion: no bob, wiggle or hop; the bubble still shows.
- **Feeding (Make your matcha):** after **Finish**, a pink **Feed Chachi 🍵** button. Chachi (about 18% of the counter's width, 70–130px) slides in at the counter's bottom-right corner: wave pose → teacup pose while the 3D drink drains over about 2 seconds → jump pose with three pink hearts floating up. The status line under the counter says how many matchas Chachi has had.

## Peeking Chachi chat (`chabot.js`, every page but chat.html)

- Chachi (the waving pose) is tucked behind the right edge of the screen, bottom corner, tilted as if peeking in, with a small pink "chat?" bubble. On hover or focus she slides out a little more; she bobs gently (no bobbing with reduced motion).
- Tapping her opens a chat card above her: card background, 2px ink border, pink offset shadow, rounded 20px. Header: a small Chachi, "cha-bot" in Munch Sweet, and a 44px ✕. Then the message log (my messages deep green on the right, cha-bot's pink-tint on the left, like chat.html), starter questions as pills, a textarea and **Send**, and an **Open full chat →** link.
- At 720px and below, the card is the full width minus 12px margins and at most 75% of the screen tall. Chachi is smaller (64px peeking).
- While the card is open, Chachi hides; ✕ or Esc closes the card and focus goes back to her.

## About page (about.html): dress up Chachi

Laid out like a paper dress-up game, in the site palette only:
- A top row with a small pink "matcha bar" stamp and a pink-outlined pill: "welcome to the matcha bar".
- Then three cards: what matcha bar is, who it's for, who Chachi is, so the page says what the site is before the game.
- A butter banner with "dress up chachi" on one line in Munch Sweet (pink), sized to fit the width, with drawn swirls and a sparkle.
- Left: Chachi (the waving pose) standing on a butter oval, with the colour swatches under it. Every outfit is one whole picture, so nothing is erased or stacked on her body: Higgsfield (Seedream edit) drew Chachi in the same pose wearing each top (apron, haori, striped tee, scarf), each bottom (pleats, ruffles, skort) and each top + bottom pair, 16 pictures in all (`img/outfit-<top>-<bottom>.webp`, `none` for nothing). Only the bow and the whisk are add-ons, because they sit outside her body: the bow is a layer on her head (`img/wear-bow.webp`), and the whisk is the card's own whisk drawing (`img/dress-whisk.webp`) tucked *behind* her raised paw, so the tines poke up out of her fist as if she's holding it. While she holds it, the outfit picture without the little "!" wave marks is used (`img/outfit-*-nm.webp`), so nothing is drawn over the tines. The cards show the separate sticker drawings (`img/dress-*.webp`). The colour is a CSS filter on the picture, with a matching layer of everything that isn't Chachi's green skin (`img/outfit-*-keep.webp`) on top, so the clothes keep their colours.
- Right: a pink panel with two light cards (tops; bottoms and extras), each item drawn above a pink **pick up** pill (it says **put back** when Chachi is wearing it), and a mint text box with how to play.
- Phones: the panel goes under Chachi.
- Under the dress-up game: a **send me feedback** card (title in Munch Sweet, pink), with the jumping Chachi in the corner. The 4 kinds are pills like the topping chips (Suggestion · Feedback · Complaint · Bug; the picked one is green). The message box is a white rounded textarea with a DM Mono "0/1000" count under it on the right. A tick box for "You can email me back", then a green **Send** button. The thank-you line is green, errors pink. Signed out: one line and a butter **Sign in to send feedback** button.

## States (how they look)

- **Empty:** dashed-border card with a one-word Munch Sweet title ("nothing yet", "no collection yet") and a button to the catalog.
- **Loading:** main button disabled, reads "Whisking…".
- **Error:** pink-bordered box: "Your matcha spilled. Try again." with a Try again button; choices stay selected.
- **Invalid:** bold pink line under the form, starting with ✗.
- **Long answer:** the explanation scrolls inside its own box (max-height 220px).

## Layout

Max width 1180px. Grids use `repeat(auto-fit, minmax(min(100%, 260px), 1fr))` so they stack on a phone. Everything must work at 360px wide.

## Make your matcha (make.html): order + 3D counter

- Same page tokens: mint background, card panels with the pink line, green `go` buttons, pink buttons for the hands-on steps (sift, whisk, pour the matcha), outlined ghost buttons.
- The 3D counter sits in a rounded card (26px radius, 900:560). Fixed camera: no zoom or orbit, so it reads like a café counter on a phone too.
- The electric kettle is one compact card right under the 3D counter, so heating the water never needs a scroll (−, temperature, +, °F/°C); the step buttons follow it.
- **Place my order ✓** is a full-width green button at the bottom of Your order (under the picks button). Once placed it reads **✓ Order placed** in an outlined green style, with a green "Order placed! Tap Start making." line under it.
- **Order your matcha first** pop-up: a `<dialog>` card like the New badge one (butter, 2px ink border, pink offset shadow), the waving Chachi, the title in Munch Sweet pink, one line, then a green **Go to my order** and an outlined **Close**.
- **Dream it up with cha-bot** sits at the top of the left column, above Your order: a card with a short chat (cha-bot's bubbles on tint, mine on butter, the log scrolls inside the card at 260px), three idea chips, a text box and a green **Make it real** button (48px). When cha-bot fills the order, a pink "✓ Filled in your order" line shows under its reply and the order card flashes its pink border once.
- Readouts (kettle temperature, scale grams) are dark chips with green DM Mono text, like a real display.
- The step list under the scene: done steps green, the current step outlined in pink.
- **Chachi's tummy** sits under the step buttons and the step list (the **Start making** row), above **What you'll need**: a card with Chachi (110px) on the left, today's count in Munch Sweet, the mood line and 6 small cups (pink when fed, outlined when not). Hungry uses the sleepy Chachi on a tint card, happy the jumping Chachi on butter, shaky the teacup Chachi with a quick side-to-side shake and a pink border. **New day** is an outlined ghost button. A row of feeding badges sits along the bottom of the card.
- **What you'll need** sits at the bottom of the right column: a short card that shows one page of tools, 2 columns × 2 rows (1 column × 2 rows under 560px). Each tool is a row with a 64px round tint tile holding its picture (the Higgsfield product picture, white background removed), the name in bold with the Japanese name in DM Mono, one line on what it's for, and a small pill: **Must-have** green, **Nice to have** outlined. A tool the current drink doesn't use is faded with "Not needed for usucha". Under the tools: round outlined **◀** / **▶** buttons (44px) with "1–4 of 9" in DM Mono between them; an arrow is disabled at either end.
- Tin colours by tea house: Ippodo #7E9A4A, Marukyu Koyamaen #D98AA6, Nakamura Tokichi #7F9BB8, Yamamasa Koyamaen #C9A15A. The label is cream with the powder name in Nunito.

## Badges (make.html and lists.html)

- A badge is a round sticker coin: 64px (52px in the tummy card), butter fill, 2px ink border, pink offset shadow, an emoji in the middle and the name in bold Nunito under it. Each coin has a small tilt (−6° to 6°).
- Locked: grey fill, dashed border, no shadow, the emoji faded, and the requirement or progress in DM Mono ("Feed 8", "3 of 8 tried").
- **My badges** is its own tab on My lists (Watchlist · Pantry · My collection · My badges, the count is badges earned). It shows the 8-stamp card, then a card with a heading, "N of 10 earned", and a wrapping grid of coins (auto-fill, 110px min).
- **New badge!** pop-up: a `<dialog>` card on butter with a 2px ink border and pink shadow, the jumping Chachi, the new coin(s) popping in (scale 0.6 → 1.1 → 1), and a green **Yay!** button. Reduced motion: no pop.
