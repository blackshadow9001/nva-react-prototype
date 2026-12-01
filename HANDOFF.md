# Handoff · Waffles 2.0 · Stage 1 Vet Finder presentation

**Status:** ported 1:1 from the artifact, ready for a Netlify deploy.
**Source:** https://claude.ai/artifact/Sv8nq9VzsU3476DTEEK7n2, version `1796134340-9619` (shell sha256 `3f35f2ce…`, matches `docs/original-index.html`).
**Devices:** iPhone (390×844 screens) and MacBook Air (1440×852 viewport), presented on a desktop browser.

## Steps (22)

| # | Kind | Chapter | Content |
| --- | --- | --- | --- |
| 1 | title | | Meet Waffles |
| 2 | chapter | 01 Finding a vet | Lucy has just brought Waffles home |
| 3 | screen · iPhone | 01 | LPv3-F3-Home-Mobile: One question to start |
| 4 | screen · iPhone | 01 | IG01-Meet: A photo instead of a form |
| 5 | screen · iPhone | 01 | IG02-Reading: Here’s what we can tell |
| 6 | screen · iPhone | 01 | IG05-Chat: From profile to vet in one conversation |
| 7 | screen · iPhone | 01 | IG06-Booked: Booked, right in the chat |
| 8 | cut · phone → laptop | 02 Getting ready | A few days pass |
| 9 | screen · MacBook | 02 | LPv3-F1-Home-Desktop: Everything for Waffles, in one place |
| 10 | screen · MacBook | 02 | VS00c-Expect-Carousel: No surprises on the day |
| 11 | cut · laptop → phone | 02 | The day before |
| 12 | screen · iPhone | 02 | VS01-Reminder: A reminder with a checklist |
| 13 | cut · phone | 03 The first visit | Day of the appointment |
| 14 | screen · iPhone | 03 | VS02-DayOf: Leave by 5:45 |
| 15 | screen · iPhone | 03 | VS03-Arrival: Checked in as they pull up |
| 16 | scene | 03 | At Thorndale: Waffles’ first visit |
| 17 | screen · iPhone | 03 | VS04-Summary: “Waffles did great today” |
| 18 | cut · phone → laptop | 04 After the visit | Back home that evening |
| 19 | screen · MacBook | 04 | VS05c-PostVisit-Desktop: Every check, in plain language |
| 20 | screen · MacBook | 04 | VS06-Concierge-Tablet: What her care will cost |
| 21 | screen · MacBook | 04 | VS06b-Concierge-Benefits: A plan that fits Waffles |
| 22 | screen · MacBook | 04 | LPv3-F1-Home-Desktop (weeks later): Care that keeps up |

## Verified

- Screenshots of the original artifact and this build at 1440×900 match pixel-for-pixel on title, chapter, cut, scene, phone and laptop steps, the overview and the notes panel. The only difference was in-screen chat animation timing on step 20.
- Begin, next/prev, in-screen links routing to the next step, overview jump, notes, device finish (saved to localStorage), full screen (button and F), Home/End and resize all work, with zero page errors.

## Carried over as-is (same as the artifact)

- The End card (“Waffles is in good hands.”) is in the markup but no step points to it, so “Finish” on the last screen does not advance. Adding `{ kind: 'end', bg: IMG.desk }` to `STEPS` would make it reachable.
- Tap hints exist in the engine but are off (no control turns them on).
- Links inside screens to screens outside this walkthrough (CH-T2-*, LP03) show “That screen sits outside this walkthrough”.
- Fonts (Onest) load from Google Fonts via `ds/shad/tokens.css`.

## Open questions

- Should the End card be added to the step list?
- Should the prototype screens later be rebuilt as native React screens? They currently run unchanged on the canvas runtime inside the device iframes, which is what keeps them identical.
