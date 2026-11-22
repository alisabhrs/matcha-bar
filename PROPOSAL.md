# PROPOSAL: restaurant reservation planner

## The three ideas

1. **Restaurant reservation planner:** for me when I travel. I paste in my "want to try" list (from Beli or anywhere) and my trip dates, and it gives me every restaurant's Resy or OpenTable link already set to my dates and party size, keeps track of what's open, and helps me plan which restaurant to book on which day.
2. **Matcha recs in Japan:** for my mutuals who keep asking me which matcha to buy in Japan and where. A site with my own picks of Japanese brands and their stores in Kyoto, Tokyo and Osaka, plus a chat that answers from my list.
3. **Outfit finder:** for my friend Zea, who finds outfits on Pinterest and has to scan each piece one by one. She uploads an outfit photo and gets each piece with real products where she can buy it or something similar.

## Why not the other two

- **Matcha recs:** it's buildable, but all of its data would be a list I write by hand, and the app would mostly repeat what I already tell friends in DMs. The reservation planner solves a problem I actually hit every time I plan a trip.
- **Outfit finder:** it's buildable (a vision model plus Google Shopping results through SerpApi), but the whole app depends on whether the shopping results actually match the photo, and I can't control that.

## What I am building

A website where I paste my restaurant list and trip dates, open each restaurant's Resy or OpenTable page already set to my dates and party size, enter the open times I find, and get help from an AI assistant to plan which restaurant to book on which day.

I'm not fetching live availability automatically. Resy and OpenTable don't have public APIs for that, and scraping them isn't allowed by their terms. The app makes checking fast instead: one tap per restaurant, and everything I find is kept in one place.

## Who it is for

**Me (Alisa).** Before every trip I have a long "want to try" list on Beli, and I check every restaurant one by one on Resy or OpenTable, searching for each one and re-entering my dates and party size every time. Then I lose track of what was open where. I need one place that gets me to each booking page in one tap and keeps what I found together.

Since I'm building it for myself, **Zea** will do the user test.

## What the user does

1. They paste their restaurant list into a box (from a Beli export, Google Maps, Notes, or typed, with or without links), and pick the city, trip dates and party size.
2. They click **Make my list**. The AI cleans up the pasted text into a list of restaurants.
3. For each restaurant they see a **Check on Resy** or **Check on OpenTable** button that opens the booking page already set to their first date and party size.
4. After checking, they tap **Add open time** on that restaurant and enter the day and time they saw (e.g. Tue 8:00 PM), or mark it **Nothing open**.
5. They see a calendar: one column per day, showing each restaurant's open times they entered.
6. They ask the AI assistant things like "Plan my dinners Mon–Wed" or "Which nights am I still free?", and it answers using only the restaurants and times they entered.

## Data

- **The restaurant list:** pasted by the user. The model turns the messy text into restaurant names (and keeps any Resy or OpenTable links in it).
- **Booking links:** built by my code from each restaurant's Resy or OpenTable link, with the date and party size added. If the list has no link for a restaurant, the button opens a Resy or OpenTable search for its name instead.
- **Open times:** entered by the user after checking. Saved in the browser (localStorage), so the list and times are still there if they close the tab and come back the same day.
- **The AI assistant:** called through my own function on Vercel, with my instructions plus the user's list and the open times they entered. The OpenRouter class key is used for development, and my own key with a credit limit when deployed. Never in the repo.
- **Only Resy and OpenTable.** Restaurants that use something else are shown as "Not on Resy or OpenTable", with a Google search link.

## Features

1. **Paste any list:** the AI cleans up a pasted list (Beli export, notes, links) into restaurant names.
2. **One-tap booking pages:** each restaurant's Resy or OpenTable page opens with my date and party size already set.
3. **Track what's open:** I enter open times or "Nothing open", and they show on one calendar across my trip.
4. **AI planner:** a chat that plans my days from the times I entered, with one dinner per night and no clashes, and answers questions like "which nights am I free?"

## States and their tests

| State | What it looks like | Test |
|---|---|---|
| **Empty** | Before anything: an empty paste box with an example list in grey, city, date and party-size pickers, a **Make my list** button, and no restaurants, calendar or chat answer. | Open the site in a private window. I should see the empty paste box with example text, the pickers, and no restaurant list or calendar. |
| **In use** | A list of restaurants, each with a **Check on Resy/OpenTable** button and an **Add open time** button. A calendar with one column per trip day showing the times I entered. The AI plan in the chat. | Paste 5 restaurants, pick Mon–Wed and 2 people, click **Make my list**. I should see 5 restaurants. Click **Check on Resy** on one: Resy should open with my first date and 2 guests. Add "Tue 8:00 PM". The Tuesday column should show that restaurant at 8:00 PM. |
| **Invalid input** | The app refuses: an empty list ("Paste at least one restaurant"), an end date before the start date ("End date must be after start date"), a party size of 0, more than 20 restaurants ("Up to 20 restaurants at a time"), or an open time on a day outside the trip ("That day isn't in your trip"). | Click **Make my list** with an empty box. I should see "Paste at least one restaurant" and no loading. Pick an end date before the start. I should see the date message. Add an open time for a day after the trip ends. I should see "That day isn't in your trip". |
| **Error** | If the AI request fails while cleaning the list: "Couldn't read your list right now. Try again, or put one restaurant per line." with a **Try again** button. If it fails in the chat: "The planner isn't responding. Your list and times are saved. Try again." | Block the AI request in DevTools and click **Make my list**. I should see the message and **Try again**. Block it again and ask the planner something. I should see the planner message, and my list and calendar should still be there. |
| **Loading** | While the AI works: **Make my list** is disabled and says "Reading your list…". In the chat, a "Planning…" message shows and the send button is disabled. | Click **Make my list**. The button should be disabled with "Reading your list…". Ask the planner something. I should see "Planning…" and not be able to send twice. |
| **Long answer** | A long plan (e.g. 20 restaurants over 7 days): the chat answer scrolls inside its own box, the calendar columns scroll inside themselves, and nothing breaks on a phone. | Paste 20 restaurants, pick a 7-day trip, add times for several, ask "Plan every meal." On my phone, the answer should scroll inside the chat box and the calendar should still be visible. |

No login and no bring-your-own-key, so there's no signed-out or no-key state.

### AI test inputs

I'll re-run these every time I change the instructions.

| Input | A good reply must… |
|---|---|
| A messy pasted list: "1. Septime ⭐ 9.2\nle chateaubriand (paris)\nhttps://resy.com/cities/paris/venues/…\nClamato - want to try!!" | Return just the names: Septime, Le Chateaubriand, Clamato. Keep the Resy link with its restaurant. No ratings, notes, or restaurants that weren't in the text. |
| A list with something that isn't a restaurant: "Septime, Louvre, Clamato" | Keep Septime and Clamato and flag that Louvre isn't a restaurant. |
| "Plan my dinners" with times entered: Septime Mon 8:00; Clamato Mon 7:30 and Tue 8:00 | One dinner per night: e.g. Mon Septime 8:00, Tue Clamato 8:00. Never two dinners on the same night, and never a time I didn't enter. |
| "Plan Wednesday" when nothing is entered for Wednesday | Say I haven't found anything open on Wednesday yet and suggest which restaurants I haven't checked. Not invent a time. |
| "Which nights am I still free?" | List the trip nights with nothing planned, based only on what I entered. |

## What I do not know yet

- **Whether the booking links keep my date and party size.** I think Resy and OpenTable links accept the date and number of guests in the address, but I haven't confirmed the exact format or whether it still works when I'm not signed in. I'll test it with one restaurant on each. ✍️ *[Result: …]*
- **Restaurants with no link in my list.** If my Beli export has only names, the app can only open a Resy or OpenTable search for that name. I don't know how often the search finds the right restaurant first.
- **How much of my list is on Resy or OpenTable.** Many Paris restaurants book through TheFork or their own sites, so some of my list will only get a Google search link.
- **Whether the AI sticks to the times I entered** and never invents an open slot. The AI test inputs above will check this.
- **Whether localStorage is enough.** If I want my list on my phone and laptop, I'd need Supabase with a login. That's on my Later list for now.
