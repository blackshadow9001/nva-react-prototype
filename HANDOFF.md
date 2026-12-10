# Handoff · Waffles 2.0 · Stage 1 Vet Finder presentation

**Status:** ported 1:1 from the artifact, ready for a Netlify deploy.
**Source:** https://claude.ai/artifact/Sv8nq9VzsU3476DTEEK7n2, version `1796134340-9619` (shell sha256 `3f35f2ce…`, matches `docs/original-index.html`).
**Devices:** iPhone (390×844 screens) and MacBook Air (1440×852 viewport), presented on a desktop browser.

## Steps (22 in Flow 1, 25 in all)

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

## What is clickable (from the canvas annotations)

The lime-green notes under each screen on the canvas *NVA 2103 - Waffles 2.0 (Prototypes & Explorations)*, page "Stage 1: Vet Finder", set how each screen moves on. They are encoded in `src/presentation/steps.ts` (`tap`, `after`, `hints`, `next`).

| Step | Screen | Canvas annotation | In the presentation |
| --- | --- | --- | --- |
| 3 | LPv3-F3 Home (mobile) | To click: Add your pet's photo | “Add a photo of my pet” → IG01 |
| 4 | IG01 Meet | To click: Use this photo | → IG02 |
| 5 | IG02 Reading | To click: name field, Confirm details | after the screen's loading state (~1.8 s) → IG05, with a 2.4 s fallback |
| 6 | IG05 Chat | Waffles needs a vet → Puppy Shots → Find a time → Confirm Visit | → IG06 |
| 7 | IG06 Booked | Can click anywhere | any click → chapter two |
| 9 | LPv3-F1 Home (laptop) | To click: See what to expect | → VS00c |
| 10 | VS00c What to expect | Can click anywhere (exception agreed in review) | fully interactive: carousel arrows, checklist ticks, add/remove questions; “Open financial assistant” is clickable but does nothing here; “Add to calendar” → “The day before” |
| 12 | VS01 Reminder | Can click anywhere | any click → chapter three |
| 14 | VS02 Day of | Can click anywhere | any click → VS03 |
| 15 | VS03 Arrival | Can click anywhere | any click → clinic scene |
| 17 | VS04 Summary | Can click anywhere | any click → chapter four |
| 19 | VS05c Post-visit | To click: Open financial assistant | → VS06 |
| 20 | VS06 Financial assistant | To click: See benefits (scroll the chat) | → VS06b |
| 21 | VS06b Benefits | “I agree…” checkbox → Confirm and pay → Confirm appointment | the assistant confirms in chat; “Go to Waffles' home” → final home |
| 22 | LPv3-F1 Home (weeks later) | Flow ends here | |

Links to screens outside the walkthrough no longer show a message; they are ignored (noted in the browser console).

## Changes on top of the artifact (round 1 review)

- **Screen links are matched by name, with or without `.html`.** Netlify's Pretty URLs rewrites `X.dc.html` links to `X.dc`; the presentation no longer misses them. Clicks are caught on each screen's window in the capture phase, so programmatic clicks (IG02 "Confirm details") are always routed through the presentation.
- **Safety net:** if a screen ever navigates by itself, the presentation follows it, so the progress bar, caption and device always match the screen. A laptop screen that lands on the phone is moved to the laptop (with the chapter card in between).
- **No scrollbars inside the devices.** The iPhone and Mac screens hide scrollbars (scrolling still works), as on the real devices. This also hides the 1px overflow that appears when the device is scaled to fit the window, which drew both scrollbars on Windows.
- **Screens rendered ahead replay their entrance.** When a pre-rendered screen appears, its CSS animations (IG06's typing dots and messages) are rewound so they play as it fades in.
- **Faster screen changes.** When the pointer reaches a link to the next screen (or presses the action that leads there), that screen starts rendering in the device's hidden second frame, so the tap only cross-fades: the fade now starts ~0 ms after a click instead of 250–450 ms. Upcoming screens' HTML and images are prefetched, background photos are decoded ahead, and `netlify.toml` lets browsers reuse the screen runtime and images instead of re-checking them on every screen.

- **Solid black backdrop.** The blurred ambient photo behind the devices and narrative cards is replaced with black (`src/presentation/overrides.css`; `presentation.css` stays byte-for-byte). The photos inside the cards and the clinic scene are unchanged.

- **IG02 updated from the canvas** (version `1796253328-4306`): adds “Birthday, if you know it” and “Is Waffles a good boy or good girl?” (Good girl / Good boy / Not sure), keeping the loading-state photo as before (96 px circle with its ring, at review request). Image references converted from `/_blob/<id>` to `img/<id>.jpg`; recorded in `source.json` → `updatedFromCanvas`.

- **New site footer** from the presentation artifact (version `1796315532-9c75`) on LPv3-F3 (mobile home), LPv3-F1 (laptop home), VS00c, VS05c, VS06, VS06b and the final home screen: three link groups (ACME corporate, ACME clinics, My pet care) instead of one "About ACME" list. Only the footer is taken; the artifact's other changes to VS06 and the final screen are not included.

## Update from the presentation artifact (version `1796400653-db95`)

- **"All screens" overview**: rebuilt as in the artifact. Black page titled "All screens", grouped by flow; chapters open and close like an accordion with a one-line story; screens are miniature iPhones and MacBooks you can scroll inside, from pre-rendered images in `public/mini/` (2x their on-screen size). Every flow is a dropdown, even with only one, and the overview opens fully collapsed: pick a flow, then a chapter, then a screen (the current chapter is tagged "You are here"). Only Flow 1 (Vet Finder) is listed; the artifact's "Coming next" placeholder flow is not included, though the code supports draft flows (`FLOWS` in `steps.ts`).
- **Story photos**: `img/story-*.jpg` on the title card, chapter one, "A few days pass", "The day before" and the clinic scene; title and chapter photo cards are upright 4:5.
- **Chapter one text**: "Lucy has just brought Waffles home and she has one big question: who should look after her new puppy?"
- **Final step**: points to `LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-f5lc-hz0x-imgr.dc.html` ("The Brooks' Family" photo, rain banner, "First puppy?" chip). Its file carries CSS for a pet health card but no card markup, so none shows (same as the artifact).
- **Screens taken whole from the artifact**: IG02 (0.9 s loading), VS00c (tappable "What to bring" rows), VS05c ("Waffles 360 health" before Dr. Desai's note; calendar-block date tiles), VS06 (its own checkout ending), VS06b, and both home screens.
- **Design system**: `custom.js` SiteFooter is now the three-group footer and `bundle.css` adds footer link hover/focus styles; screens use the component again (desktop tagline 28 px).
- `src/presentation/presentation.css` is the new artifact stylesheet byte for byte; the new shell is kept for reference in `docs/presentation-index-1796400653-db95.html`.
- Not taken: IG05 sending "Waffles needs a vet" on its own (and its new cues), the "Coming next" flow, and VS02–VS04 code-formatting-only changes. The overview miniature for IG05 is the artifact's render.

## Flow 2 · Continuum of Care (steps 23–25)

**Source:** canvas https://claude.ai/artifact/VjesSs3noRcWGs1TQh892E, Master Prototype page, title note “Stage 1: Continuum of Care”. START and END come from the yellow notes, interactions from the lime-green ones.
**Device:** MacBook Air (1440×852 viewport). Flow 1’s last screen leads straight into it (no chapter card).

| # | Kind | Content | What happens |
| --- | --- | --- | --- |
| 23 | screen · MacBook | CH-T3-01-28rz: Health and treatments (START) | Wellbeing tab → 24, Resources tab → 25. “Manage” opens the upcoming-appointment panel in place. Its link back to the visit summary does nothing. |
| 24 | screen · MacBook | CH-T3-02-kqbv: Wellbeing | Data type and data time toggles work in place. Health and appointments tab → 23, Resources tab → 25. |
| 25 | screen · MacBook | CH-T2-02-sodq-iyhb-hm4k: Activity and enrichment (END) | “Pet fit quiz” leads to another flow that isn’t built yet, so it does nothing. Health and appointments tab → 23, Wellbeing tab → 24. |

- The tabs are in-screen tab buttons on the canvas, so the presentation maps each tab label to its screen (`go` rules in `steps.ts`). Next/prev and “All screens” still move in step order.
- “All screens” shows Flow 2 as its own dropdown under Flow 1.
- One CSS rule added to CH-T3-01 (`.ct-panel:has(>.mg){animation:none}`): the tab panel’s finished fade-in made it a stacking context, so in the laptop’s scrolled viewport the sticky nav covered the Manage panel’s Close button. On the canvas the artboard isn’t scrolled, so it didn’t show there.
- Open: what “Pet fit quiz” should lead to once that flow is built (the next title note on the canvas is “Stage 2: Pet Fit Quiz”).

## Update from the Master Prototype (canvas version `1796450140-c969`)

`public/canvas/` holds every screen taken from the Master Prototype, with that canvas’s Syrup copy (`canvas/ds/shad`, Syrup `1796439098-c793`), runtime (`canvas/support.js`) and images. Each file keeps its walkthrough filename; `ALIAS` in `steps.ts` maps the Master Prototype names the screens use in their links.

- **From the master:** the start screen (new “Welcome to ACME · How can we help you?” landing; tap “Get started with a photo”), VS01–VS04, Home · Visit booked, VS05c, VS06, VS06b, the final Home, and all three Continuum of Care screens.
- **Unchanged:** IG01, IG02, IG05, IG06 and VS00c stay at the root with their own design-system copy.
- **Inert in the walkthrough:** “Take our pet fit quiz” on the start screen (Pet Fit isn’t built), and “My pet care” on Home · Visit booked (it would jump ahead into Flow 2). From the final Home (“Care that keeps up”), “My pet care” in the top bar opens Health and treatments, the start of Flow 2, and so do its links into the care record.
- **Removed:** the “01 · Continuum of Care” chapter card.

## Update from the Master Prototype (canvas version `1796674500-80a3`)

- **Button clean-up synced:** every screen in `canvas/` matches the master again (outlined, ghost and link buttons; Continuum of Care pet card shows “Age · 12 weeks”; Resources lost its Pet Fit card and “Puppy classes”, gained “Send a clip”). The canvas runtime (`canvas/support.js`) is the master’s latest.
- **VS00c What to expect** now comes from the master (`canvas/VS00c-Expect-Carousel.dc.html`): new header without “Home”, outlined carousel arrows. The master sets the arrows’ `disabled` to the strings "true"/"false", which disables both; our copy uses booleans so the arrows move the carousel (Previous is disabled only on the first step, Next only on the last).
- **IG01, IG02, IG05, IG06** stay at the root. Only their back arrow became a ghost button. IG05 also: only “Waffles needs a vet” starts the chat (the other two opening chips do nothing, like the later chips where only “Puppy shots” moves on), and the bubbles use the master’s colours (ACME’s replies as plain text, Lucy’s in light grey). IG05 still doesn’t send the first message on its own.

## Flow 3 · Pet Fit Quiz (steps 26–34, Stage 2)

**Source:** canvas Master Prototype, title note “Stage 2: Pet Fit Quiz”. All screens on the MacBook.

| # | Kind | Content | What happens |
| --- | --- | --- | --- |
| 26 | narrative | Years later | “Years later, Waffles is five years old…” / “Lucy has been thinking of adopting a new pet…”, with the photo of Lucy and grown-up Waffles. |
| 27 | screen | Landing page start (START) | “My pet care” in the top bar → 28. Links to Stage 1 screens do nothing. |
| 28 | screen | Health and treatments · Waffles older | Resources tab → 29. ACME logo → back to 27. “View summary” does nothing. |
| 29 | screen | Resources · Waffles older | “Take the Pet Fit quiz” → 30. Health and appointments → back to 28. ACME logo → home (27). |
| 30 | screen | Pet Fit quiz chat | “A calm, cuddle buddy”, then four more questions (suggested: Match her pace, Evenings and weekends, A cat, Nothing else), then “Find our match” → 31. “Back to home” and “Close” do nothing. |
| 31 | screen | Matching | “Meet your matches” → 32. |
| 32 | screen | Results | “Request a meet-and-greet” on Mochi → 33. “Tweak answers” does nothing. |
| 33 | screen | Smart match | “Back to home” → 34. Guide links into the Stage 1 care record do nothing. |
| 34 | screen | Landing page end (END) | End of the walkthrough; links into the Stage 1 care record do nothing. |

- Whatever Lucy picks, the cat sketch stays highlighted through all five questions (the other sketches fade as the answers rule them out). Once all five are answered only the cat is highlighted, the panel title and summary describe the cat, and the last message reads “N cats near you fit everything you told me”. The chat’s replies to each answer still follow that answer. This covers the canvas request “no matter which option they select, the illustration panel on the right always has the cat”.

## Flow 4 · Adopting Mochi (steps 35–44, Stage 2)

**Source:** canvas Master Prototype (version `1796685115-5bdf`), title note “Stage 2: Adopting Mochi”. All screens on the MacBook.

| # | Kind | Content | What happens |
| --- | --- | --- | --- |
| 35 | narrative | Meeting Mochi | “Lucy visits Mochi at the shelter. They immediately bond.” / “She adopts Mochi quickly; and adds him into ACME which goes smoothly as they handle the rest.” With the photo of Mochi. |
| 36 | screen | My pet care · One pet (START) | “Add a pet”, above Waffles’ card → 37. |
| 37 | screen | Add a pet · Meet | “Use this photo” → 38. “Not now” does nothing. |
| 38 | screen | Add a pet · About them | “Confirm and continue” → 39. |
| 39 | screen | Add a pet · Clinic | “Add Mochi to the family” → 40. |
| 40 | screen | Add a pet · Welcome | “Confirm booking”, then “Go to Mochi’s care” → 41. |
| 41 | screen | My pet care · Mochi · Pet switcher | Resources → 42 (Starter Kit). Waffles toggle → 43. ACME logo → 44. |
| 42 | screen | My pet care · Mochi · Resources | Starter-kit checklist works in place. Waffles toggle → 43, Health and appointments → 41, ACME logo → 44. |
| 43 | screen | My pet care · Waffles · Pet switcher | Mochi toggle → 41, ACME logo → 44. |
| 44 | screen | Home · Mochi added (END) | End of the walkthrough; its links into care records do nothing. |

- Links back to earlier steps (“Not now”, “Back”, “Back to home”) and into Stage 1 screens do nothing, so the walkthrough stays linear.
- Mochi is “he” throughout, on the narrative slide and on the canvas screens.
- A stray canvas text label (“Your text here”) is removed from three screens: steps 28, 36 and 42.

## Flow 5 · Spec/ER (steps 45–64, Stage 2, iPhone, iPad, iPhone, MacBook)

**Source:** canvas Master Prototype (version `1796686635-2687`), title note “Stage 2: Spec/ER”. Complete: from the Thanksgiving narrative to Spec/ER-15.

| # | Kind | Content | What happens |
| --- | --- | --- | --- |
| 45 | narrative | Thanksgiving | “Lucy travels to her parents’ house for Thanksgiving.” / “She takes Waffles with her and leaves Mochi in the care of an NVA Certified pet sitter.” Laptop → phone. |
| 46 | screen | Home · Mochi added · Mobile (START) | The chat box → 47. Waffles’ care link does nothing. |
| 47 | screen | Spec/ER-1 · Lucy types in Waffles’ symptoms | The chat plays on its own; “Take a photo” → 48. |
| 48 | screen | Spec/ER-2 · Lucy sends a photo | Radio button on ACME Emergency & Specialty Hospital, then “Select this location” → 49. |
| 49 | screen | Spec/ER-3 · Lucy confirms the clinic | “Confirm and leave now” → 50. |
| 50 | screen | Spec/ER-4 · Chat informs the hospital | No click required: moves on to 51 by itself after about 11 seconds. |
| 51 | screen | Spec/ER-5 · Lucy is almost at the hospital | Tap anywhere → 52. |
| 52 | narrative | At the hospital | “The doctors have checked Waffles. The vet comes out to find Lucy and explains what the examination found: Waffles swallowed a turkey bone, and the obstruction will need to be removed.” / “Lucy’s phone gives way to the vet’s iPad as they go through what happens next.” Phone → tablet. |
| 53 | screen · iPad | Spec/ER-6 · Treatment plan (tablet, vet view) | The Path 1 card, then “Proceed with this treatment” → 54. |
| 54 | screen · iPad | Spec/ER-7 · Consent to treat (tablet) | The signature field, then “Sign and approve” → 55. “Cancel” does nothing. |
| 55 | narrative | Waiting for news | “Waffles goes into surgery, which will take a few hours.” / “Lucy hands her over to the care team and heads back to her parents’ house to wait, phone in hand and watching for updates.” Tablet → phone. |
| 56 | screen · iPhone | Spec/ER-8 · Being prepped (lock screen) | Tap anywhere → 57. |
| 57 | screen · iPhone | Spec/ER-9 · In surgery (lock screen) | “View details” → 58. |
| 58 | screen · iPhone | Spec/ER-10 · Surgery tracker, step by step | Tap anywhere → 59. |
| 59 | screen · iPhone | Spec/ER-11 · Waffles is sleeping (lock screen) | “View photo” → 60. |
| 60 | screen · iPhone | Spec/ER-12 · Recovery photo in Waffles’ profile | Tap anywhere → 61. |
| 61 | screen · iPhone | Spec/ER-13 · Ready to go home at 2 PM (lock screen) | Tap anywhere → 62. |
| 62 | narrative | Back home | “Lucy picks up Waffles from the hospital and brings her back to her parents’ house, then back home the following morning.” / “Back home, Lucy opens her laptop.” Phone → laptop. |
| 63 | screen · MacBook | Spec/ER-14 · Home · Waffles post surgery | “View full care plan” → 64. Links into the Stage 1 care record do nothing. |
| 64 | screen · MacBook | Spec/ER-15 · Emergency visit summary, detailed (END) | End of the Spec/ER flow and of the walkthrough. “Back to care records” does nothing. |

- **iPad device:** the presentation has a third device, an iPad in landscape (1194×834 screen, `#wTablet`). It enters with the same soft 3D tilt-and-rise as the iPhone, a little slower to suit its size, and uses the iPhone’s finish colour. “All screens” draws it as a landscape tablet (MINI `d: 't'`).
- TX03 change: the long reply after Lucy’s photo now shows on its own for 4.5 seconds before the hospital options appear; the chat then scrolls so the start of the reply stays in view with the options below it, and picking a hospital scrolls “Select this location” into view.
- TX04 change: the canvas screen only moves on by itself when it has focus or was opened from TX03b; in the presentation it also does so while it is the screen on show.

## Carried over as-is (same as the artifact)


- The End card (“Waffles is in good hands.”) is in the markup but no step points to it, so “Finish” on the last screen does not advance. Adding `{ kind: 'end', bg: IMG.desk }` to `STEPS` would make it reachable.
- Tap hints exist in the engine but are off (no control turns them on).
- Links inside screens to screens outside this walkthrough (CH-T2-*, LP03) show “That screen sits outside this walkthrough”.
- Fonts (Onest) load from Google Fonts via `ds/shad/tokens.css`.

## Housekeeping: overview buttons and timeline

- **“All screens” overview:** a round back arrow at the top left closes the overview and returns to the current step (Esc still works). A “Start over” button beside the title closes it and goes to the title slide (step 1).
- **Timeline (bottom dock):** the whole dock is capped at about 75% of the screen width and stays centred. The ticks sit in a sliding track: the current tick is kept in the middle, and the ticks fade out towards the previous and next arrows (no fade at the very start or end). On next/prev the track glides over in 0.7s and the new current tick does a small pop. Reduced-motion turns both off.
- Overview counts say “1 chapter” instead of “1 chapters”.

## Chapter slide and tab title

- The “Finding a vet” chapter slide no longer shows the large outlined “01”; the title is a little larger and leads the slide.
- The browser tab now reads “Waffles 2.0”.
- The circular-arrow button in the dock is now “Start over” (back to the title slide; greyed out on the title slide itself). The R key still replays the current screen.

## Sync with the presentation artifact (version `1796746629-c938`)

Brought over from the updated artifact, keeping every interaction this build already had.

- **Photos:** new “Getting ready” and “The day before” photos (`-v2`), a vet explaining on an iPad for “At the hospital” (shown wider, in a landscape frame: `wide: true` on the cut step) and Lucy waiting on the sofa for “Waiting for news” (`pos` sets the photo focus). Every step’s background photo now matches the artifact.
- **End slide:** the story now ends on “Waffles is in good hands” (step 65), with “Back home”, the new closing line and three photos (puppy Waffles, Waffles with Mochi, Lucy with both). “Watch again” goes to the title slide.
- **Screens:**
  - Desktop homes and every “My pet care” tab: the header folds into the chat bar faster and smoother, and nothing below jumps.
  - Pet Fit Quiz chat: the side panel slides in without squashing the conversation.
  - Pet matches: the carousel moves one pet per scroll.
  - Smaller fixes: the post-visit diagram labels sit on one line; the post-surgery article, Mochi’s and Waffles’ cards are framed on their faces; there is more space under the mobile home heading; the Add a pet pages fit the window height; the Spec/ER chats start at the top.
- **Kept ours on purpose:**
  - Concierge chats: they still scroll to the next button. The artifact’s “no forced scroll” left “See benefits” and “Confirm and pay” off screen.
  - “My pet care” tab routing, the TX03 reading pause, the TX04 auto-advance fix and the hub stacking fix.
  - No “Your text here” placeholders.
  - IG01/IG02/IG06 keep the newer master-canvas styling.
- **Not updated:** the overview miniatures of the changed screens are the earlier renders; the differences are too small to see at that size.

## Pet Fit Quiz: the cat is the match throughout

- From the first answer on, the cat is the highlighted match (underlined, with its title in the panel), whatever is picked. Before, the cat stayed bright but the “best match” marker followed the highest-scoring animal until the last question.

## Review feedback round (copy, scrolling, narrative clicks, flow title)

- **Copy:**
  - “Done.” on IG06.
  - “(DHPP vaccine)” on IG05 and the first home.
  - “The Brooks Family” everywhere.
  - “Remember to bring these items:” on VS02.
  - “Leash and collar” on VS02 and VS00c.
  - “Waffles’ first wellness exam” on VS05c.
  - The chat chips read “Is her growth on track?” and “Remind me what the results were from her last vet visit?” on every care tab and home.
  - “Suggest training for Waffles?” on CH-T2-02.
  - “Would a new cat be good for Waffles?”.
  - The quiz’s “Faded sketches…” note is removed.
  - “Annual wellness exam” on Ready for Mochi.
  - “ACME certified pet sitter” and “then to her home the following morning” on the narrative slides.
  - Screen 50 has the new Waffles’ wording.
  - Screen 51 reads “Waffles’ surgery”, “Vomiting two times or more in a 24 hour period”, and has its subtitle in sentence case.
  - The IG05 reasons are bullet points.
- **Hospital:**
  - Every Spec/ER screen, from the clinic choice (TX03) to the care plan (VS05d), now names **Redwood Falls Emergency Veterinary Hospital**. The short form is “Redwood Falls Emergency”.
  - The walkthrough step and hint on TX03 use the new name.
  - The feedback listed eight screens. The others in between (TX03, TX04b, SU02b3, SU02c) were changed too, so the hospital doesn’t change name mid-story.
- **Dr. Ramirez’s team** uploaded the recovery photo (SU02d).
- **TX03 timing:** the clinic cards now come about 2.75 s after the long reply, down from 4.5 s.
- **Mobile homes (screens 1 and 36):** scrolling down hides the top nav and folds the “How can we help” panel into a slim chat bar that stays at the top. Scrolling up brings the nav back. It works like the laptop homes, and nothing below jumps.
- **Care-record tabs:** switching tabs keeps your place on the page, so only the tab content changes. This applies on screens 16–18 and the same tabs in flows 3 and 4. It’s handled by the presentation (`carry` in `engine.ts`).
- **Screen 50 (post-surgery home):** uses the same header fold as the other homes. Content no longer shifts while scrolling (311 px before, 0 px now).
- **Narrative slides (chapter and cut cards only):** a “Click anywhere to advance” note appears under the device hand-off, and a click anywhere on the slide moves on.
- **Top-left title:** now just the flow name. It updates as the story moves through Vet Finder → Continuum of Care → Pet Fit Quiz → Adopting Mochi → Spec/ER.
- **Not updated:** the overview miniatures still show the earlier text.

## Final touches

- **Screen 19:** “Annual wellness exam” (and the chat chip “What happens at her annual checkup?”).
- **Screen 31:** the Waffles avatar beside Mochi is the adult Waffles from her care hub, not the puppy photo.
- **Screen 36:** the page frame is now phone height (it was 2,127 px, so the whole page scrolled away under the chat bar). It scrolls exactly like screen 1: the nav hides, the chat bar stays pinned to the end, and the nav returns on scroll-up.

## Opening: how Lucy finds ACME (Master Prototype "Extra: Log in", canvas version `1796895611-1016`)

- **Two new screens before the home page:** Google search, typing (`canvas/GS01-Search-Typing-Mobile.dc.html`; tap "search" or a suggestion) and the results (`canvas/GS02-Search-Results-Mobile.dc.html`; tap the ACME result). Both from the canvas copies `-avcq` and `-c383`. Overview miniatures rendered from them (`mini/canvas/GS01…`, `GS02…`).
- **Home page replaced** with the canvas copy `LPv3-F3-Home-Mobile-NoSignIn-o76i-4u5v`, which adds the Log in menu (Pet Parent login, DVM login). The menu opens and closes; its items do nothing, per the canvas note. Kept from the previous version: the header fold into the slim chat bar on scroll, and the 14 px heading-to-chat-bar spacing. The filename stays `canvas/LPv3-F3-Home-Mobile.dc.html`; `ALIAS` maps `LPv3-F3-Home-Mobile-NoSignIn-o76i.dc.html` (the results screen's link) to it.
- The walkthrough now starts: title, chapter one, search, results, home.
- **Chat bar fold matched to screen 8** (laptop home): the phone home's fold now uses screen 8's smoothing (0.2 per 60 Hz frame, frame-rate independent), sine ease-in-out, a 120–160 px fold range taken from the bar's height, the 28 px headline lift, and the guard that keeps the bar off the content below. The nav hide/show was already identical.

## Vet Finder-6: visit page in a browser, clinic website in a new tab (canvas version `1796895611-1016`)

- **Screen 9 replaced:** "What to expect" (`VS00c`) gives way to the Master Prototype's `BR01-…-qq4v` (`canvas/BR01-Browser-Tab1-VetFinder.dc.html`): the visit page inside its own browser window, with "Your clinic" and **View clinic website**. Home · Visit booked's "See what to expect" now leads here (`ALIAS`).
- **New screen 10:** `BR02-…-xwhy` (`canvas/BR02-Browser-Tab2-Clinic.dc.html`), the clinic's website in a second tab. "View clinic website" moves the story on (a `go` rule); clicking the clinic header continues to the day-before card. Closing the tab, or "My pet care" in its footer, returns to screen 9.
- **No double browser bar:** steps with `bare: true` hide the MacBook's Safari bar (`body.mac-bare`); the screen fills from the menu bar down.
- **Care team, outside the story:** `canvas/CT01-Care-Team-Waffles.dc.html` opens from screen 9's header "Care team" or "Know more" without moving the walkthrough on (`EXTRA` in `steps.ts`); its links lead back to screens 9 and 10. It has no slide and no overview entry.
- Hints can carry a `label` (screen 10: "Click the clinic header"). Overview miniatures rendered for BR01 and BR02.
- **"What to expect" arrows enabled on screen 9:** the canvas copy set `atStart`/`atEnd` to the strings `'true'`/`'false'`, which left both arrows disabled; changed to booleans in our copy (the canvas itself is unchanged).

- **Screen 11 (`canvas/BR03-Browser-Tab1-Return.dc.html`):** a byte-for-byte copy of BR01, shown after the clinic tab. Screen 10's ✕ (Close tab), its header click and and the footer's "My care" link (`footer a[href="#care-team"]`) all move forward to it (`adv` on BR02); the footer's "My pet care" still goes back to screen 9. On BR03, "View clinic website" does nothing (new step field `block`); the next arrow continues.

## Volunteering: the walkthrough's new ending (Master Prototype "Extra: Corporate Website", canvas version `1796907442-059f`)

- **After Spec/ER-15, before the closing card:** a story card ("Giving back") with the canvas narrative, then four MacBook screens, all under "Stage 2 · Spec/ER":
  - `canvas/VOL01-Home-Volunteer-Ask.dc.html` (canvas `-2ux8-6m5e`): home; click Send.
  - `canvas/VOL02-Volunteer-Chat-Desktop.dc.html` (`-7nty-cc4i`): chat; click "Go to the ACME volunteer page".
  - `canvas/VOL03-ACME-Corporate-Volunteer.dc.html` (`-ujm7-vj3j`): the corporate volunteer page; no click, scroll and continue.
  - `canvas/VOL04-Home-Prototype-Ends.dc.html` (`-2ux8-6m5e-u8ei`, "Prototype Ends"): the same home screen again, so the walkthrough ends where the branch began. A separate file because the engine finds steps by file.
- On VOL03, “My pet care” in the footer moves on to VOL04 (`adv: 'a.cp-back-a'`, the hidden link the footer clicks).
- Links back to earlier screens are inert on these steps. Four corporate-page photos copied in as `canvas/img/<id>.jpg`. Overview miniatures rendered for all four.

## Screen 7 bubbles and ACME naming

- **Screen 7 (IG06, booked in chat):** the bubble colours now follow the canvas (IG06-Booked-7t9j). Lucy’s “Confirm visit” is the light grey (muted) bubble, and ACME’s reply is plain text with no bubble (ghost), as on screen 6. Nothing else on the screen changed.
- **“Waiting for news” slide:** Lucy now waits at the ACME clinic (was “NVA clinic”).

## Screen 11 way on; last NVA

- **Screen 11 (BR03, back to her visit):** the light blue visit panel (`section.vx-band`) is the way on. Any click inside it, including its buttons, moves to the next slide (step option `tapIn` in `steps.ts`, handled in `engine.ts`). The panel shows a pointer cursor; clicks outside it do nothing.
- **Thanksgiving slide:** Mochi stays at an ACME pet resort (was NVA). There is no “NVA” left in any screen, slide or caption.

## Canvas update 1796928113-093c

- **“See all articles”:** now a ghost button with an arrow in the articles heading on seven homes: Vet Finder-14, Pet Fit start and end, the Mochi home, post-surgery, Volunteer-1 and Prototype Ends. Before, it was an empty link.
- **Prototype Ends home (VOL04):** the third article is now “Volunteer with ACME” (For you · 4 min read), replacing “Helping your dog get used to the cone”, as on the canvas. On this last screen the card does not move the story (inert).

## Smooth header fold on the volunteer homes

- **Screens 56 and 59 (VOL01, VOL04):** these use the same smooth header fold as the other homes (copied from the Mochi home). Before, the content shifted by up to 287 px while scrolling and the page jumped back; now the shift is 0 px.

## Open questions

- Should the prototype screens later be rebuilt as native React screens? They currently run unchanged on the canvas runtime inside the device iframes, which is what keeps them identical.
