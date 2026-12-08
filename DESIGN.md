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

- **Nav:** pink bar, white links, butter-yellow "Make your matcha" pill. On phones the links hide and only the logo and pill stay.
- **Matchbox card** (catalog): white card, a strip of pink "match heads" and a tan strip on top, a tin drawn in the brand's color, two buttons (**♡ Want to try**, **I own this**).
- **Stamp:** perforated edge (radial-gradient), colored number band. Used for "how it works".
- **Receipt:** white, DM Mono, dashed rules, torn zigzag bottom. Used for the AI result.
- **Ticket stub:** dashed pink border. Used for "Buy in Japan".
- **Rubber stamp:** 2px pink border, rotated −4°. Used for "Tried" dates.
- **Buttons:** pill shape, at least 44px tall, green for the main action, outlined for the rest.

## States (how they look)

- **Empty:** dashed-border card with a one-word Munch Sweet title ("nothing yet", "empty shelf") and a button to the catalog.
- **Loading:** main button disabled, reads "Whisking…".
- **Error:** pink-bordered box: "Your matcha spilled. Try again." with a Try again button; choices stay selected.
- **Invalid:** bold pink line under the form, starting with ✗.
- **Long answer:** the explanation scrolls inside its own box (max-height 220px).

## Layout

Max width 1180px. Grids use `repeat(auto-fit, minmax(min(100%, 260px), 1fr))` so they stack on a phone. Everything must work at 360px wide.
