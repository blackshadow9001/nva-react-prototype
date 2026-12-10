/* Slide data for Waffles 2.0 · Stage 1 Vet Finder.
   Copied verbatim from the source artifact's script (IMG, ICON, CH, STEPS). */

export const IMG = {
  home: 'img/c87be68f272edee4c5a5905de5279475.jpg',
  sun: 'img/aff0110415a6e16cb1e6524ab016de1c.jpg',
  snow: 'img/ebe71e8ed7a8651fc9f975773ebc04bd.jpg',
  smile: 'img/6c7cbd1dd08a0ef4b83fbc6d7ec7ccfd.jpg',
  pup: 'img/32c1ad020677c60278a59d6062d953f6.jpg',
  greet: 'img/fdc86579fffa92c6664c09bf3af52f51.jpg',
  scale: 'img/c2f72f7237d267bc4fbbcb7fa2ff7910.jpg',
  exam: 'img/d6c206f3ac80e462e90b4b86166f9c8d.jpg',
  shots: 'img/e48f0d6c8b32ea3fd29e5f570711b637.jpg',
  talk: 'img/494ffcb5e6865b54cd2936d2a08e71f3.jpg',
  desk: 'img/7712c8d9fe99920ef0a5fb5f498c7acb.jpg',
  leaving: 'img/lucy-leaving-home.jpg',
  evening: 'img/lucy-home-evening.jpg',
  meet: 'img/story-meet-waffles.jpg',
  findVet: 'img/story-finding-a-vet.jpg',
  fewDays: 'img/story-few-days-pass-v2.jpg',
  dayBefore: 'img/story-day-before-garden.jpg',
  firstVisit: 'img/story-first-visit.jpg',
  yearsLater: 'img/story-years-later.jpg',
  meetMochi: 'img/story-meet-mochi.jpg',
  thanksgiving: 'img/story-thanksgiving.jpg',
  vetTablet: 'img/deck-vet-tablet.jpg',
  waiting: 'img/deck-lucy-clinic.jpg',
  backHome: 'img/story-back-home.jpg',
  mochiCat: 'img/b02330bff0f98d786e2024f981dc55b6.jpg',
  grown: 'img/ef08ce26e3bb3f3c79fda971a6bb89b2.jpg',
  cat1: 'img/a080097a1d77477c572e8eb0156d2625.jpg',
  cat2: 'img/bfd977bbed06a47ac34ee2bb6927d7e2.jpg',
  cat3: 'img/57442a807af7425ce0f452afb561dbe0.jpg',
  family: 'img/1e128a30e2f89c82bb963735500f2dea.jpg',
  park: 'img/waffles-park.jpg',
  sleeping: 'img/waffles-sleeping-recovery.jpg',
  awake: 'img/waffles-awake-recovery.jpg',
  adult: 'img/waffles-adult.png',
  vet: 'img/dr-ramirez.jpg',
  selfie: 'img/lucy-waffles-selfie.jpg',
  cozy: 'img/deck-cozy-recovery.jpg',
} as const;

export type ImgKey = keyof typeof IMG;

export const ICON = {
  phone: '<svg viewBox="0 0 24 24"><rect x="6.5" y="2.5" width="11" height="19" rx="2.6"/><path d="M10.5 5h3"/></svg>',
  laptop: '<svg viewBox="0 0 24 24"><rect x="4" y="4.5" width="16" height="11" rx="1.6"/><path d="M2 19.5h20"/></svg>',
  tablet: '<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2.2"/><path d="M19 11v2"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
} as const;

export type IconKey = keyof typeof ICON;

export const CH = [
  { n: '01', t: 'Finding a vet', img: IMG.findVet },
  { n: '02', t: 'Getting ready', img: IMG.fewDays },
  { n: '03', t: 'The first visit', img: IMG.firstVisit },
  { n: '04', t: 'After the visit', img: IMG.evening },
  /* Flow 2 · Continuum of Care (canvas "Master Prototype" page) */
  { n: '01', t: 'Continuum of Care', img: IMG.smile },
  /* Flow 3 · Pet Fit Quiz (canvas "Master Prototype" page, Stage 2) */
  { n: '01', t: 'Pet Fit Quiz', img: IMG.yearsLater },
  /* Flow 4 · Adopting Mochi (canvas "Master Prototype" page, Stage 2) */
  { n: '01', t: 'Adopting Mochi', img: IMG.meetMochi },
  /* Flow 5 · Spec/ER (canvas "Master Prototype" page, Stage 2) */
  { n: '01', t: 'Spec/ER', img: IMG.thanksgiving },
];

/* Flows in the "All screens" overview. Flow 2 onwards add a new entry here, listing their chapters.
   A placeholder flow can use { n, draft: true, ch: [{ t, img, items: ['phone' | 'mac', ...] }] }. */
export type DraftChapter = { t: string; img: string; items: Device[] };
/* stage: the canvas's stages (Master Prototype): Stage 1 = Vet Finder + Continuum of Care; Stage 2 = Pet Fit Quiz, Adopting Mochi, Spec/ER. */
export type Flow = { n: string; stage: number; draft?: boolean; ch: (number | DraftChapter)[] };
export const FLOWS: Flow[] = [
  { n: 'Vet Finder', stage: 1, ch: [0, 1, 2, 3] },
  { n: 'Continuum of Care', stage: 1, ch: [4] },
  { n: 'Pet Fit Quiz', stage: 2, ch: [5] },
  { n: 'Adopting Mochi', stage: 2, ch: [6] },
  { n: 'Spec/ER', stage: 2, ch: [7] },
];

/* Miniature screens for the overview (pre-rendered in public/mini at 2x their on-screen size).
   d: p = iPhone, m = MacBook, t = iPad (landscape, one 1194x834 image). For a phone with a scrolling middle: t/h/b = top, scroll area and bottom heights,
   mh = full height of the scrolling part. For a MacBook: H = full page height. */
export const MINI: Record<string, { d: 'p' | 'm' | 't'; t?: number; h?: number; b?: number; mh?: number; H?: number }> = {"canvas/BR01-Browser-Tab1-VetFinder":{"d":"m","H":852},"canvas/BR02-Browser-Tab2-Clinic":{"d":"m","H":852},"canvas/BR03-Browser-Tab1-Return":{"d":"m","H":852},"canvas/GS01-Search-Typing-Mobile":{"d":"p"},"canvas/GS02-Search-Results-Mobile":{"d":"p"},"canvas/LPv3-F3-Home-Mobile":{"d":"p","t":44,"h":691,"b":109,"mh":5801},"IG01-Meet":{"d":"p"},"IG02-Reading":{"d":"p","t":320,"h":348,"b":176,"mh":727},"IG05-Chat":{"d":"p"},"IG06-Booked":{"d":"p","t":164,"h":509,"b":171,"mh":669},"canvas/VS01-Reminder":{"d":"p"},"canvas/VS02-DayOf":{"d":"p"},"canvas/VS03-Arrival":{"d":"p"},"canvas/VS04-Summary":{"d":"p"},"canvas/LPv3-F1-Home-Desktop-nfp2-aglr-i53k":{"d":"m","H":2481},"canvas/VS05c-PostVisit-Desktop":{"d":"m","H":2485},"canvas/VS06-Concierge-Tablet":{"d":"m","H":852},"canvas/VS06b-Concierge-Benefits":{"d":"m","H":852},"canvas/LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-f5lc-hz0x-imgr":{"d":"m","H":2217},"canvas/CH-T3-01-28rz":{"d":"m","H":3784},"canvas/CH-T3-02-kqbv":{"d":"m","H":3651},"canvas/CH-T2-02-sodq-iyhb-hm4k":{"d":"m","H":2612},"canvas/VS00c-Expect-Carousel":{"d":"m","H":2926},"canvas/LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-90uf-a1ge":{"d":"m","H":1945},"canvas/CH-T3-01-28rz-z1az":{"d":"m","H":3688},"canvas/CH-T3-01-28rz-z1az-res":{"d":"m","H":3023},"canvas/PB01-Drafted-Desktop-s2rd-ll3q":{"d":"m","H":1279},"canvas/PB02-Matching-Desktop-8rl7-ac89":{"d":"m","H":1251},"canvas/PB03-Matches-Desktop-b7rs-2s9f":{"d":"m","H":1565},"canvas/PB04-Requested-Desktop-7rss-mtx2":{"d":"m","H":1453},"canvas/LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-90uf-puo8-54gj":{"d":"m","H":2121},"canvas/CH-T3-01-quj0-1pet-srq7":{"d":"m","H":4086},"canvas/CH-T3-01-quj0-ap1-zh3z":{"d":"m","H":900},"canvas/CH-T3-01-quj0-ap2-q6hs":{"d":"m","H":900},"canvas/CH-T3-01-quj0-ap4-cf0p":{"d":"m","H":900},"canvas/CH-T3-01-quj0-ap5-iszi":{"d":"m","H":900},"canvas/CH-T3-01-quj0-mochi-swb-7kao":{"d":"m","H":3668},"canvas/CH-T3-01-quj0-mochi-resources-h9wh":{"d":"m","H":2898},"canvas/CH-T3-01-quj0-waffles-swb-ik1k":{"d":"m","H":4090},"canvas/LPv3-Home-Mochi-ipnu-swvk-q1j8-kcb9":{"d":"m","H":2533},"canvas/LPv3-Home-Mochi-Mobile-o528":{"d":"p"},"canvas/TX02-Symptoms-f8og":{"d":"p"},"canvas/TX03-Photo-v4gz":{"d":"p"},"canvas/TX03b-Confirm-xw54":{"d":"p"},"canvas/TX04-OnTheWay-r7je":{"d":"p"},"canvas/TX04b-AlmostThere-ztst":{"d":"p"},"canvas/DP01b-Treatment-Plan-Tablet-erhr-sxtm":{"d":"t"},"canvas/DP01c-Consent-Tablet-2wcl":{"d":"t"},"canvas/SU02b2-iOS-a961":{"d":"p"},"canvas/SU02b3-iOS-xux5":{"d":"p"},"canvas/SU02c-Surgery-Tracker-Web-q5xq":{"d":"p"},"canvas/SU02d-iOS-r3h7":{"d":"p"},"canvas/SU02d2-Recovery-Photo-cia9":{"d":"p"},"canvas/SU02e-iOS-jm5g":{"d":"p"},"canvas/LP-PostSurgery-Desktop-vyh9":{"d":"m","H":2918},"canvas/VS05d-Emergency-Detail-Desktop-c65a":{"d":"m","H":2744},"canvas/VOL01-Home-Volunteer-Ask":{"d":"m","H":2936},"canvas/VOL02-Volunteer-Chat-Desktop":{"d":"m","H":884},"canvas/VOL03-ACME-Corporate-Volunteer":{"d":"m","H":2838},"canvas/VOL04-Home-Prototype-Ends":{"d":"m","H":2936}};

export type Device = 'phone' | 'mac' | 'tablet';
export type Hint = { sel?: string; text?: string; label?: string };

export interface Step {
  kind: 'title' | 'chapter' | 'screen' | 'cut' | 'scene' | 'end';
  ch?: number;
  bg: string;
  /* title / scene */
  t?: string;
  p?: string;
  /* chapter / cut / scene */
  k?: string;
  img?: string;
  /* cut: photo focus (background-position) and a wider landscape frame */
  pos?: string;
  wide?: boolean;
  meta?: [IconKey, string][];
  /* cut */
  from?: Device;
  to?: Device;
  lines?: string[];
  video?: string;
  /* scene */
  shots?: [string, string][];
  /* screen */
  device?: Device;
  file?: string;
  eye?: string;
  next?: string;
  pick?: string;
  hints?: Hint[];
  adv?: string;
  block?: string[];
  clock?: string;
  url?: string;
  notes?: string[];
  /* From the canvas annotations ("Can click anywhere on this"): any click on the screen moves the story on. */
  tap?: 'anywhere';
  /* A part of the screen where any click carries the story forward (selector inside the screen). */
  tapIn?: string;
  /* The screen draws its own browser window: hide the MacBook's Safari bar on this step. */
  bare?: boolean;
  /* From the canvas annotations: after pressing this action, move on once the screen's own animation has played. */
  after?: { text: string; delay: number };
  /* When this action appears inside a scrolling chat but is cut off, glide the chat so it is in view. */
  reveal?: string;
  /* Links to these screens stay clickable but do nothing on this step (they belong later in the story). */
  inert?: string[];
  /* In-screen controls (by their label) that move to another screen of the flow, e.g. the care record's tabs. */
  go?: { text: string; to: string }[];
}

/* kind: title | chapter | screen | cut | scene | end
   screen: file, device (phone|mac), bg, eye, t, p, next (what to do), hints (in-screen steps before the
   link to the next screen appears), pick (preferred link text), adv (selector that should advance), clock, url */
export const STEPS: Step[] = [
  { kind: 'title', bg: IMG.meet, t: 'Meet Waffles' },
  { kind: 'chapter', ch: 0, img: IMG.findVet, bg: IMG.findVet, k: 'Chapter one',
    p: 'Lucy has just brought Waffles home and she has one big question: who should look after her new puppy?',
    meta: [['phone', 'iPhone'], ['clock', 'Day 1'], ['pin', 'Fremont, Seattle']],
    notes: ['Lucy is a first-time puppy owner.', 'Everything in this chapter happens on her phone, in the browser.'] },

  { kind: 'screen', ch: 0, device: 'phone', file: 'canvas/GS01-Search-Typing-Mobile.dc.html', bg: IMG.home,
    eye: 'Search', t: 'Where do you find a vet?', p: 'Lucy starts where most people do: she searches for a vet in her area.',
    next: 'Search', pick: 'search',
    notes: ['How someone finds an ACME clinic: a plain web search.', 'The query types itself; suggestions appear as it goes.', 'Tap “search” (or any suggestion).'] },
  { kind: 'screen', ch: 0, device: 'phone', file: 'canvas/GS02-Search-Results-Mobile.dc.html', bg: IMG.home,
    eye: 'Search results', t: 'ACME at the top', p: 'ACME’s vet finder is the first result. One tap takes Lucy there.',
    next: 'Open the ACME result', pick: 'Find a Veterinarian Near You',
    inert: ['GS01-Search-Typing-Mobile.dc.html'],
    notes: ['Tap the ACME result.'] },
  { kind: 'screen', ch: 0, device: 'phone', file: 'canvas/LPv3-F3-Home-Mobile.dc.html', bg: IMG.home,
    eye: 'Home', t: 'One question to start', p: 'Lucy opens ACME on her phone. No menus to learn: she starts with what is on her mind.',
    next: 'Get started with a photo', pick: 'Get started with a photo',
    inert: ['LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-90uf-a1ge.dc.html'],
    notes: ['Entry point for someone who is not signed in.', 'Log in opens a menu showing where Pet Parent and DVM login live; tap away to close it and carry on.', 'Suggested prompts lower the effort of a first question.', 'Tap “Get started with a photo”.'] },
  { kind: 'screen', ch: 0, device: 'phone', file: 'IG01-Meet.dc.html', bg: IMG.sun,
    eye: 'Meet your pet', t: 'A photo instead of a form', p: 'Instead of a long intake, Lucy picks a photo of Waffles. ACME takes it from there.',
    next: 'Use this photo', pick: 'Use this photo',
    notes: ['Photo-first intake replaces a multi-field form.', 'Photos stay on the device.', 'Tap “Use this photo”.'] },
  { kind: 'screen', ch: 0, device: 'phone', file: 'IG02-Reading.dc.html', bg: IMG.snow,
    eye: 'AI reads the photo', t: 'Here’s what we can tell', p: 'Breed, age, size and location come straight from the photo. Lucy adds a name and confirms.',
    next: 'Add her name, then confirm', hints: [{ sel: 'input[aria-label="Pet name"]' }, { text: 'Confirm details' }], after: { text: 'Confirm details', delay: 1500 },
    notes: ['Each detail shows how sure ACME is: “Sure” or “Best guess”.', 'Any row can be corrected with one tap.', 'Tap the name field, then “Confirm details”.'] },
  { kind: 'screen', ch: 0, device: 'phone', file: 'IG05-Chat.dc.html', bg: IMG.home,
    eye: 'Chat', t: 'From profile to vet in one conversation', p: 'Lucy asks for a vet. ACME checks what matters to her, finds a good match nearby and holds a time.',
    next: 'Waffles needs a vet', hints: [{ text: 'Waffles needs a vet' }, { text: 'Puppy shots' }, { text: 'Find a time' }, { text: 'Confirm visit' }],
    notes: ['The assistant asks two quick questions instead of sending Lucy to a search page.', 'It holds a slot so she can confirm in one tap.', 'Tap “Waffles needs a vet”, “Puppy shots”, “Find a time”, then “Confirm visit”.'] },
  { kind: 'screen', ch: 0, device: 'phone', file: 'IG06-Booked.dc.html', bg: IMG.home,
    eye: 'Booked', t: 'Booked, right in the chat', p: 'Tuesday, Nov 17 at 6:00 PM with Dr. Anjali Desai at Thorndale. Marcus from the clinic will be in touch to help her prepare.',
    next: 'Tap anywhere', tap: 'anywhere',
    notes: ['Booking confirmed without leaving the conversation.', 'Creating an account keeps everything in one place for later.'] },

  { kind: 'cut', ch: 1, img: IMG.fewDays, bg: IMG.fewDays, k: 'Chapter two · Getting ready', from: 'phone', to: 'mac',
    lines: ['A few days pass.', 'Lucy settles on the couch and opens her laptop to see what Waffles needs for the visit.', '|She starts from the message Marcus sent.'],
    notes: ['Hand-off from phone to laptop: the same account and the same visit carry across.', 'Designer-marked cut scene: an MP4 can replace this card.'] },

  { kind: 'screen', ch: 1, device: 'mac', file: 'canvas/LPv3-F1-Home-Desktop-nfp2-aglr-i53k.dc.html', bg: IMG.home, clock: 'Wed Nov 11  9:41 AM', url: 'acme.com',
    eye: 'Home, signed in', t: 'Everything for Waffles, in one place', p: 'The home page already knows what is coming: her first puppy visit, plus tips for the days before.',
    next: 'See what to expect', inert: ['CH-T3-01-28rz.dc.html'],
    notes: ['Personalised home: greeting, the Brooks family photo and the upcoming visit.', 'Scroll to “Coming up for Waffles” and choose “See what to expect”.'] },
  { kind: 'screen', ch: 1, device: 'mac', file: 'canvas/BR01-Browser-Tab1-VetFinder.dc.html', bg: IMG.sun, clock: 'Wed Nov 11  9:44 AM', bare: true,
    eye: 'Her first visit', t: 'The visit, and her clinic', p: 'When to leave, what it costs and who she’ll see, with a step-by-step look at the visit. One click opens the clinic’s own website.',
    next: 'View clinic website', hints: [{ text: 'View clinic website' }],
    go: [{ text: 'View clinic website', to: 'canvas/BR02-Browser-Tab2-Clinic.dc.html' }],
    inert: ['VS06-Concierge-Tablet-995j.dc.html', 'VS01-Reminder-78yx.dc.html'],
    notes: ['Her profile is already shared with Dr. Desai.', 'Your clinic: address, directions and a link to the clinic’s own website.', 'The “What to expect” carousel walks through the visit.', '“Care team” in the header, or “Know more”, opens Waffles’ care team. It sits outside the story.', 'Click “View clinic website”: it opens in a new tab.'] },
  { kind: 'screen', ch: 1, device: 'mac', file: 'canvas/BR02-Browser-Tab2-Clinic.dc.html', bg: IMG.sun, clock: 'Wed Nov 11  9:45 AM', bare: true,
    eye: 'Clinic website', t: 'Thorndale’s own site', p: 'The clinic’s website opens in a new tab beside ACME: services, hours, its team and booking.',
    next: 'Click the header to continue', hints: [{ sel: '.cl-hdr', label: 'the clinic header' }],
    adv: '#go-vf7, footer a[href="#care-team"], a[aria-label="Close tab"]',
    notes: ['The clinic’s own website, in a second browser tab.', 'Close the tab (✕), click anywhere in the top section, or click “My care” in the footer to continue the story.', '“My pet care” in the footer returns to the previous screen.'] },
  /* A carbon copy of BR01, shown after the clinic tab is closed. Its own file, because the engine tells steps apart by file. */
  { kind: 'screen', ch: 1, device: 'mac', file: 'canvas/BR03-Browser-Tab1-Return.dc.html', bg: IMG.sun, clock: 'Wed Nov 11  9:44 AM', bare: true,
    eye: 'Her first visit', t: 'Back to her visit', p: 'Closing the clinic’s tab brings Lucy back to her visit on ACME.',
    next: 'Click the visit panel', tapIn: 'section.vx-band',
    block: ['View clinic website'],
    inert: ['VS06-Concierge-Tablet-995j.dc.html', 'VS01-Reminder-78yx.dc.html'],
    notes: ['The same visit page as before, after closing the clinic’s tab.', 'Click anywhere on the light blue visit panel to continue.'] },

  { kind: 'cut', ch: 1, img: IMG.dayBefore, bg: IMG.dayBefore, k: 'The day before', from: 'mac', to: 'phone',
    lines: ['It’s the day before the appointment.', '|Lucy’s phone lights up with a reminder from ACME.'],
    notes: ['Back to the phone for the moments that happen on the go.'] },

  { kind: 'screen', ch: 1, device: 'phone', file: 'canvas/VS01-Reminder.dc.html', bg: IMG.sun,
    eye: '36 hours before', t: 'A reminder with a checklist', p: 'What to bring and two quick checks on her form, sent at a time Lucy can act on it.',
    next: 'Tap anywhere', tap: 'anywhere',
    notes: ['Lock-screen notification, 36 hours out.', 'Tap the notification to open it.'] },

  { kind: 'cut', ch: 2, img: IMG.leaving, bg: IMG.leaving, k: 'Chapter three · The first visit', from: 'phone', to: 'phone',
    lines: ['It’s the day of Waffles’ appointment.', '|ACME makes sure they leave on time.'],
    notes: ['Day of the visit: everything is timed around Lucy, not the clinic.'] },

  { kind: 'screen', ch: 2, device: 'phone', file: 'canvas/VS02-DayOf.dc.html', bg: IMG.pup,
    eye: 'Day of', t: 'Leave by 5:45', p: 'Marcus sends a leave-by time based on traffic, plus a short list of what to pack.',
    next: 'Tap anywhere', tap: 'anywhere',
    notes: ['Leave-by time accounts for traffic and rain.', 'Personal message from Marcus, the vet tech.'] },
  { kind: 'screen', ch: 2, device: 'phone', file: 'canvas/VS03-Arrival.dc.html', bg: IMG.greet,
    eye: 'Arrival', t: 'Checked in as they pull up', p: 'No queue at the front desk. Waffles is checked in on arrival, and Lucy chooses to wait in the car or come inside.',
    next: 'Tap anywhere', tap: 'anywhere',
    notes: ['Automatic check-in on arrival.', 'The clinic is running five minutes late and says so.'] },

  { kind: 'scene', ch: 2, bg: IMG.firstVisit, k: 'At Thorndale', t: 'Waffles’ first visit',
    p: 'Marcus and Dr. Desai take it slowly: a weigh-in, a nose-to-tail exam and her first puppy shots.',
    shots: [[IMG.firstVisit, '']],
    notes: ['The real-world visit, told in photos.', 'Everything here shows up in the visit summary later.'] },

  { kind: 'screen', ch: 2, device: 'phone', file: 'canvas/VS04-Summary.dc.html', bg: IMG.desk,
    eye: 'Leaving the clinic', t: '“Waffles did great today”', p: 'As Lucy heads out, Dr. Desai sends a personal note. The visit summary and care plan are ready.',
    next: 'Tap anywhere', tap: 'anywhere',
    notes: ['A note from the vet, not a system message.', 'Tap the notification to open the summary.'] },

  { kind: 'cut', ch: 3, img: IMG.evening, bg: IMG.evening, k: 'Chapter four · After the visit', from: 'phone', to: 'mac',
    lines: ['Back home that evening,', '|Lucy opens the visit notes on her laptop.'],
    notes: ['Phone to laptop again: longer reading happens on the bigger screen.'] },

  { kind: 'screen', ch: 3, device: 'mac', file: 'canvas/VS05c-PostVisit-Desktop.dc.html', bg: IMG.talk, clock: 'Tue Nov 17  8:24 PM', url: 'acme.com/care/waffles/visit-summary',
    eye: 'Visit summary', t: 'Every check, in plain language', p: 'All six checks from today, Dr. Desai’s note and what comes next, with the costs ahead one click away.',
    next: 'Open financial assistant',
    notes: ['Every check from the visit, with results in plain language.', 'Scroll to the costs section and open the financial assistant.'] },
  { kind: 'screen', ch: 3, device: 'mac', file: 'canvas/VS06-Concierge-Tablet.dc.html', bg: IMG.talk, clock: 'Tue Nov 17  8:26 PM', url: 'acme.com/care/waffles/visit-summary',
    eye: 'Financial assistant', t: 'What her care will cost', p: 'The assistant explains the year ahead, starting with her dental cleaning, and the easiest ways to pay for it.',
    next: 'See benefits', adv: 'a[href="#see-benefits"]',
    notes: ['The assistant opens over the summary and answers on its own.', 'Costs are estimates, and the screen says so.', 'Choose “See benefits”.'] },
  { kind: 'screen', ch: 3, device: 'mac', file: 'canvas/VS06b-Concierge-Benefits.dc.html', bg: IMG.desk, clock: 'Tue Nov 17  8:29 PM', url: 'acme.com/care/waffles/visit-summary',
    eye: 'PawPlans', t: 'A plan that fits Waffles', p: 'PawPlans covers her wellness exams, vaccines and lab work. Lucy signs up and pays without leaving the chat.',
    next: 'Confirm and pay', hints: [{ text: 'I agree to the PawPlans' }, { text: 'Confirm and pay' }, { text: 'Confirm appointment' }, { text: 'Go to Waffles' }], reveal: 'Go to Waffles',
    notes: ['Why the plan fits Waffles specifically.', 'Monthly or yearly; agree to the terms and pay in the chat.', 'Then “Confirm appointment” and “Go to Waffles’ home”.'] },
  { kind: 'screen', ch: 3, device: 'mac', file: 'canvas/LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-f5lc-hz0x-imgr.dc.html', bg: IMG.snow, clock: 'Thu Dec 3  9:41 AM', url: 'acme.com',
    eye: 'Weeks later', t: 'Care that keeps up', p: 'Home now leads with her second shots and the tips that matter at this age. ACME keeps pace as Waffles grows.',
    next: 'My pet care', go: [{ text: 'My pet care', to: 'canvas/CH-T3-01-28rz.dc.html' }],
    notes: ['Home adapts to what has happened: plan active, second shots booked.', 'End of the Stage 1 Vet Finder flow.', 'Tap “My pet care” in the top bar to open Waffles’ care record (Continuum of Care).'] },

  /* ---------- Flow 2 · Continuum of Care ----------
     From the canvas "Master Prototype" page: START = CH-T3-01-28rz, END = CH-T2-02-sodq-iyhb-hm4k.
     Lime-green annotations: each tab (Wellbeing, Resources) and "Manage" on the first screen; data type and data
     time toggles on the second; "Pet fit quiz" (leads to another flow, not built yet) on the last. */
  { kind: 'screen', ch: 4, device: 'mac', file: 'canvas/CH-T3-01-28rz.dc.html', bg: IMG.snow, clock: 'Thu Dec 3  9:41 AM', url: 'acme.com/care/waffles',
    eye: 'Care record', t: 'Health and treatments', p: '',
    next: 'Wellbeing', hints: [{ text: 'Wellbeing' }],
    go: [{ text: 'Wellbeing', to: 'canvas/CH-T3-02-kqbv.dc.html' }, { text: 'Resources', to: 'canvas/CH-T2-02-sodq-iyhb-hm4k.dc.html' }],
    inert: ['VS05c-PostVisit-Desktop-acnu.dc.html'],
    notes: ['Start of the Continuum of Care flow.', 'Interaction points: each tab (Wellbeing, Resources) and the “Manage” button.'] },
  { kind: 'screen', ch: 4, device: 'mac', file: 'canvas/CH-T3-02-kqbv.dc.html', bg: IMG.snow, clock: 'Thu Dec 3  9:41 AM', url: 'acme.com/care/waffles',
    eye: 'Care record', t: 'Wellbeing', p: '',
    next: 'Resources', hints: [{ text: 'Resources' }],
    go: [{ text: 'Health and appointments', to: 'canvas/CH-T3-01-28rz.dc.html' }, { text: 'Resources', to: 'canvas/CH-T2-02-sodq-iyhb-hm4k.dc.html' }],
    notes: ['Interaction points: data type toggles and data time toggles.'] },
  { kind: 'screen', ch: 4, device: 'mac', file: 'canvas/CH-T2-02-sodq-iyhb-hm4k.dc.html', bg: IMG.snow, clock: 'Thu Dec 3  9:41 AM', url: 'acme.com/care/waffles',
    eye: 'Care record', t: 'Activity and enrichment', p: '',
    go: [{ text: 'Health and appointments', to: 'canvas/CH-T3-01-28rz.dc.html' }, { text: 'Wellbeing', to: 'canvas/CH-T3-02-kqbv.dc.html' }],
    inert: ['LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-90uf-a1ge.dc.html'],
    notes: ['Interaction points: the “Read” toggles in Training work in place.', 'End of the Continuum of Care flow.'] },

  /* ---------- Flow 3 · Pet Fit Quiz (Stage 2) ----------
     From the canvas "Master Prototype" page: "Flow starts here" at the Pet Fit Quiz-1 landing page; the flow ends on
     Pet Fit Quiz-6. Lime-green annotations: My pet care → Resources tab → “Take the Pet Fit Quiz” → “A calm, cuddle
     buddy” → “Meet your matches” → “Request meet and greet” on Mochi → “Back to home”. Also clickable: the ACME logo on
     Health and treatments (back to the first screen) and Health and appointments on Resources (back a screen). */
  { kind: 'cut', ch: 5, img: IMG.grown, bg: IMG.grown, k: 'Years later', from: 'mac', to: 'mac',
    lines: ['Years later, Waffles is five years old. A lot has happened since that first visit, and Lucy’s history with ACME has grown right alongside her.', '|Lucy has been thinking of adopting a new pet but is unsure what would fit best with her lifestyle and Waffles.'],
    notes: ['Stage 2 begins: time has passed and Waffles is grown up.', 'Lucy is thinking about a second pet.'] },
  { kind: 'screen', ch: 5, device: 'mac', file: 'canvas/LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-90uf-a1ge.dc.html', bg: IMG.grown, clock: 'Sat Oct 12  10:24 AM', url: 'acme.com',
    eye: 'Home, years later', t: 'Home has grown up with her', p: 'Five years on, home still knows Waffles: her care, what is coming up and what Lucy has been reading about.',
    next: 'My pet care', go: [{ text: 'My pet care', to: 'canvas/CH-T3-01-28rz-z1az.dc.html' }], inert: ['CH-T3-02-kqbv.dc.html'],
    notes: ['Start of the Pet Fit Quiz flow.', 'Tap “My pet care” in the top bar.'] },
  { kind: 'screen', ch: 5, device: 'mac', file: 'canvas/CH-T3-01-28rz-z1az.dc.html', bg: IMG.grown, clock: 'Sat Oct 12  10:25 AM', url: 'acme.com/care/waffles',
    eye: 'Care record', t: 'Waffles at five', p: 'Her care record has kept up: years of visits, vaccines and notes, in one place.',
    next: 'Resources', hints: [{ text: 'Resources' }],
    go: [{ text: 'Resources', to: 'canvas/CH-T3-01-28rz-z1az-res.dc.html' }, { text: 'ACME home', to: 'canvas/LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-90uf-a1ge.dc.html' }],
    inert: ['VS05c-PostVisit-Desktop-acnu.dc.html'],
    notes: ['Tap the Resources tab.', 'Also clickable: the ACME logo goes back to the first screen.'] },
  { kind: 'screen', ch: 5, device: 'mac', file: 'canvas/CH-T3-01-28rz-z1az-res.dc.html', bg: IMG.grown, clock: 'Sat Oct 12  10:26 AM', url: 'acme.com/care/waffles/resources',
    eye: 'Resources', t: 'Thinking about a friend for Waffles', p: 'Resources picked for an older Golden, and a way to find out which pet would fit their life.',
    next: 'Take the Pet Fit quiz', pick: 'Take the Pet Fit quiz',
    go: [{ text: 'Health and appointments', to: 'canvas/CH-T3-01-28rz-z1az.dc.html' }, { text: 'ACME home', to: 'canvas/LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-90uf-a1ge.dc.html' }],
    inert: ['LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-90uf-a1ge.dc.html'],
    notes: ['Tap “Take the Pet Fit quiz”.', 'Also clickable: Health and appointments goes back to the previous screen, and the ACME logo goes to home.'] },
  { kind: 'screen', ch: 5, device: 'mac', file: 'canvas/PB01-Drafted-Desktop-s2rd-ll3q.dc.html', bg: IMG.cat1, clock: 'Sat Oct 12  10:27 AM', url: 'acme.com/pet-fit',
    eye: 'Pet Fit quiz', t: 'What kind of friend?', p: 'A short conversation about Lucy’s home, routine and Waffles, instead of a long form.',
    next: 'A calm cuddle buddy', hints: [{ text: 'A calm cuddle buddy' }, { text: 'Match her pace' }, { text: 'Evenings and weekends' }, { text: 'A cat' }, { text: 'Nothing else' }, { text: 'Find our match' }],
    inert: ['LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-90uf-a1ge.dc.html'],
    notes: ['Choose “A calm, cuddle buddy”, then answer the next four questions (suggested: “Match her pace”, “Evenings and weekends”, “A cat”, “Nothing else”).', 'Then “Find our match”. “Back to home” and “Close” do nothing here.', 'Whatever the answers, the cat sketch stays highlighted and the quiz ends on cats: Lucy adopts Mochi next.'] },
  { kind: 'screen', ch: 5, device: 'mac', file: 'canvas/PB02-Matching-Desktop-8rl7-ac89.dc.html', bg: IMG.cat2, clock: 'Sat Oct 12  10:29 AM', url: 'acme.com/pet-fit/matching',
    eye: 'Matching', t: 'Finding pets who fit', p: 'ACME looks at adoptable pets nearby against Lucy’s answers and Waffles’ temperament.',
    next: 'Meet your matches', pick: 'Meet your matches',
    notes: ['Tap “Meet your matches”.'] },
  { kind: 'screen', ch: 5, device: 'mac', file: 'canvas/PB03-Matches-Desktop-b7rs-2s9f.dc.html', bg: IMG.cat3, clock: 'Sat Oct 12  10:30 AM', url: 'acme.com/pet-fit/matches',
    eye: 'Matches', t: 'Three pets who would fit in', p: 'Each match explains why it fits, with health and first-weeks notes from ACME vets.',
    next: 'Request a meet-and-greet', pick: 'Request a meet-and-greet', inert: ['PB01-Drafted-Desktop-s2rd-ll3q.dc.html'],
    notes: ['Tap “Request a meet-and-greet” on Mochi.'] },
  { kind: 'screen', ch: 5, device: 'mac', file: 'canvas/PB04-Requested-Desktop-7rss-mtx2.dc.html', bg: IMG.cat1, clock: 'Sat Oct 12  10:32 AM', url: 'acme.com/pet-fit/mochi',
    eye: 'Smart match', t: 'Meet-and-greet requested', p: 'The rescue has Lucy’s request, and ACME lines up what to read and set up before Mochi visits.',
    next: 'Back to home', pick: 'Back to home', inert: ['CH-T2-02-sodq-iyhb-hm4k.dc.html'],
    notes: ['Tap “Back to home”.'] },
  { kind: 'screen', ch: 5, device: 'mac', file: 'canvas/LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-90uf-puo8-54gj.dc.html', bg: IMG.grown, clock: 'Sat Oct 12  10:35 AM', url: 'acme.com',
    eye: 'Home', t: 'Ready for Mochi', p: 'Home now looks ahead to a new pet: tips for bringing a cat home, alongside Waffles’ own care.',
    inert: ['CH-T3-01-28rz.dc.html', 'CH-T3-02-kqbv.dc.html', 'CH-T2-02-sodq-iyhb-hm4k.dc.html'],
    notes: ['End of the Pet Fit Quiz flow.'] },

  /* ---------- Flow 4 · Adopting Mochi (Stage 2) ----------
     From the canvas "Master Prototype" page, title note "Stage 2: Adopting Mochi": "Flow starts here" at Adopting Mochi-1,
     "Flow ends here" at Adopting Mochi-9 (Home · Mochi added). Lime-green annotations: "Add a pet" above Waffles' card →
     "Use this photo" → "Confirm and continue" → "Add Mochi to the family" → "Confirm booking", then "Go to Mochi's care".
     On Mochi's care: the Waffles toggle leads to Waffles' profile, Resources shows the Starter Kit, the ACME logo leads Home.
     Links back to earlier steps and into other flows do nothing, so the walkthrough stays linear. */
  { kind: 'cut', ch: 6, img: IMG.cat1, bg: IMG.cat1, k: 'Meeting Mochi', from: 'mac', to: 'mac',
    lines: ['Lucy visits Mochi at the shelter. They immediately bond.', '|She adopts Mochi quickly; and adds him into ACME which goes smoothly as they handle the rest.'],
    notes: ['Lucy meets Mochi, the cat from her Pet Fit match.', 'Next: adding Mochi to the ACME household.'] },
  { kind: 'screen', ch: 6, device: 'mac', file: 'canvas/CH-T3-01-quj0-1pet-srq7.dc.html', bg: IMG.family, clock: 'Sat Oct 26  11:02 AM', url: 'acme.com/care/waffles',
    eye: 'My pet care', t: 'One pet, for now', p: 'Waffles’ care record, with a way to add a new family member right above her card.',
    next: 'Add a pet', pick: 'Add a pet', inert: ['VS05c-PostVisit-Desktop-acnu.dc.html', 'CH-T2-02-sodq-iyhb-hm4k.dc.html'],
    notes: ['Start of the Adopting Mochi flow.', 'Tap “Add a pet”, the button above Waffles’ card.'] },
  { kind: 'screen', ch: 6, device: 'mac', file: 'canvas/CH-T3-01-quj0-ap1-zh3z.dc.html', bg: IMG.cat1, clock: 'Sat Oct 26  11:03 AM', url: 'acme.com/care/add-a-pet',
    eye: 'Add a pet · 1 of 4', t: 'A photo instead of a form', p: 'The same photo-first start Waffles had: Lucy picks her photo of Mochi.',
    next: 'Use this photo', pick: 'Use this photo', inert: ['CH-T3-01-quj0-1pet-srq7.dc.html'],
    notes: ['Tap “Use this photo”.', '“Not now” does nothing here.'] },
  { kind: 'screen', ch: 6, device: 'mac', file: 'canvas/CH-T3-01-quj0-ap2-q6hs.dc.html', bg: IMG.cat1, clock: 'Sat Oct 26  11:04 AM', url: 'acme.com/care/add-a-pet',
    eye: 'Add a pet · 2 of 4', t: 'Here’s what we can tell', p: 'Species, breed, coat, age and weight come from the photo. Lucy checks them and confirms.',
    next: 'Confirm and continue', pick: 'Confirm and continue', inert: ['CH-T3-01-quj0-1pet-srq7.dc.html', 'CH-T3-01-quj0-ap1-zh3z.dc.html'],
    notes: ['Tap “Confirm and continue”.'] },
  { kind: 'screen', ch: 6, device: 'mac', file: 'canvas/CH-T3-01-quj0-ap4-cf0p.dc.html', bg: IMG.cat1, clock: 'Sat Oct 26  11:05 AM', url: 'acme.com/care/add-a-pet',
    eye: 'Add a pet · 3 of 4', t: 'The same clinic as Waffles', p: 'Mochi can see the team that already knows the household.',
    next: 'Add Mochi to the family', pick: 'Add Mochi to the family', inert: ['CH-T3-01-quj0-1pet-srq7.dc.html', 'CH-T3-01-quj0-ap2-q6hs.dc.html'],
    notes: ['Tap “Add Mochi to the family”.'] },
  { kind: 'screen', ch: 6, device: 'mac', file: 'canvas/CH-T3-01-quj0-ap5-iszi.dc.html', bg: IMG.mochiCat, clock: 'Sat Oct 26  11:06 AM', url: 'acme.com/care/add-a-pet',
    eye: 'Add a pet · 4 of 4', t: 'Welcome, Mochi', p: 'Mochi’s health card is ready, and the first visit is one tap away.',
    next: 'Confirm booking', hints: [{ text: 'Confirm booking' }, { text: 'Go to Mochi' }], inert: ['CH-T3-01-quj0-1pet-srq7.dc.html'],
    notes: ['Tap “Confirm booking”, then “Go to Mochi’s care”.'] },
  { kind: 'screen', ch: 6, device: 'mac', file: 'canvas/CH-T3-01-quj0-mochi-swb-7kao.dc.html', bg: IMG.mochiCat, clock: 'Sat Oct 26  11:07 AM', url: 'acme.com/care/mochi',
    eye: 'My pet care · Mochi', t: 'Two pets, one place', p: 'A pet switcher at the top: Mochi’s own care record, right next to Waffles’.',
    next: 'Resources', hints: [{ text: 'Resources' }],
    go: [{ text: 'Resources', to: 'canvas/CH-T3-01-quj0-mochi-resources-h9wh.dc.html' }, { text: 'ACME home', to: 'canvas/LPv3-Home-Mochi-ipnu-swvk-q1j8-kcb9.dc.html' }], inert: ['CH-T3-01-quj0-ap1-zh3z.dc.html'],
    notes: ['Resources shows Mochi’s Starter Kit.', 'The Waffles toggle opens Waffles’ profile; the ACME logo goes Home.'] },
  { kind: 'screen', ch: 6, device: 'mac', file: 'canvas/CH-T3-01-quj0-mochi-resources-h9wh.dc.html', bg: IMG.mochiCat, clock: 'Sat Oct 26  11:08 AM', url: 'acme.com/care/mochi/resources',
    eye: 'Resources · Mochi', t: 'Mochi’s starter kit', p: 'What a new cat needs in a home with a dog, with what Lucy already has checked off.',
    next: 'Waffles', pick: 'Waffles',
    go: [{ text: 'Health and appointments', to: 'canvas/CH-T3-01-quj0-mochi-swb-7kao.dc.html' }, { text: 'ACME home', to: 'canvas/LPv3-Home-Mochi-ipnu-swvk-q1j8-kcb9.dc.html' }], inert: ['CH-T3-01-quj0-ap1-zh3z.dc.html', 'CH-T2-02-sodq-iyhb-hm4k.dc.html'],
    notes: ['The starter-kit checklist works in place.', 'The Waffles toggle opens Waffles’ profile; Health and appointments goes back to Mochi’s care; the ACME logo goes Home.'] },
  { kind: 'screen', ch: 6, device: 'mac', file: 'canvas/CH-T3-01-quj0-waffles-swb-ik1k.dc.html', bg: IMG.family, clock: 'Sat Oct 26  11:09 AM', url: 'acme.com/care/waffles',
    eye: 'My pet care · Waffles', t: 'Switching between pets', p: 'One tap back to Waffles’ record. The household shares one account.',
    next: 'ACME logo', go: [{ text: 'ACME home', to: 'canvas/LPv3-Home-Mochi-ipnu-swvk-q1j8-kcb9.dc.html' }], inert: ['CH-T3-01-quj0-ap1-zh3z.dc.html', 'VS05c-PostVisit-Desktop-acnu.dc.html', 'CH-T2-02-sodq-iyhb-hm4k.dc.html'],
    notes: ['The Mochi toggle goes back to Mochi’s care.', 'The ACME logo goes Home.'] },
  { kind: 'screen', ch: 6, device: 'mac', file: 'canvas/LPv3-Home-Mochi-ipnu-swvk-q1j8-kcb9.dc.html', bg: IMG.family, clock: 'Sat Oct 26  11:10 AM', url: 'acme.com',
    eye: 'Home', t: 'A household of two', p: 'Home now looks after both: Waffles’ annual exam, Mochi’s first visit and tips for the two of them.',
    inert: ['CH-T3-01-quj0-waffles-swb-ik1k.dc.html', 'CH-T2-02-sodq-iyhb-hm4k.dc.html', 'CH-T3-02-kqbv.dc.html'],
    notes: ['End of the Adopting Mochi flow.'] },

  /* ---------- Flow 5 · Spec/ER (Stage 2), on the phone ----------
     From the canvas "Master Prototype" page, title note "Stage 2: Spec/ER": "Flow starts here" at Home · Mochi added · Mobile,
     built up to Spec/ER-5 (Lucy is almost at the hospital). Lime-green annotations: Chat box → Take a photo → radio button
     on ACME emergency, then Select this location → Confirm and leave now → no click required → anywhere on the screen.
     Then the vet's tablet: Spec/ER-6 (Path 1 card, then Proceed with this treatment) and Spec/ER-7 (signature field, then
     Sign and approve). Then back to Lucy's phone during surgery: Spec/ER-8 to Spec/ER-13 (anywhere / View details / anywhere /
     View photo / anywhere / anywhere). Then home on the laptop: Spec/ER-14 (View full care plan) and Spec/ER-15, where the flow ends. */
  { kind: 'cut', ch: 7, img: IMG.park, bg: IMG.park, k: 'Thanksgiving', from: 'mac', to: 'phone',
    lines: ['Lucy travels to her parents’ house for Thanksgiving.', '|She takes Waffles with her and leaves Mochi in the care of an ACME pet resort.'],
    notes: ['Stage 2, Spec/ER: an emergency away from home.', 'Everything in this part happens on Lucy’s phone.'] },
  { kind: 'screen', ch: 7, device: 'phone', file: 'canvas/LPv3-Home-Mochi-Mobile-o528.dc.html', bg: IMG.park,
    eye: 'Home, on her phone', t: 'Something’s wrong', p: 'Waffles is unwell at Lucy’s parents’ house. Lucy opens ACME on her phone and goes straight to the chat.',
    next: 'Tap the chat box', inert: ['CH-T3-01-quj0-waffles-swb-ik1k.dc.html'],
    notes: ['Start of the Spec/ER flow.', 'Tap the chat box (“Ask anything about Waffles and Mochi”).'] },
  { kind: 'screen', ch: 7, device: 'phone', file: 'canvas/TX02-Symptoms-f8og.dc.html', bg: IMG.adult,
    eye: 'Chat', t: 'Describing what’s wrong', p: 'Lucy types Waffles’ symptoms. ACME asks a few quick questions, then for a photo.',
    next: 'Take a photo', pick: 'Take a photo',
    notes: ['The conversation plays on its own.', 'Tap “Take a photo”.'] },
  { kind: 'screen', ch: 7, device: 'phone', file: 'canvas/TX03-Photo-v4gz.dc.html', bg: IMG.adult,
    eye: 'Chat', t: 'Two emergency options nearby', p: 'From the photo and her answers, ACME says Waffles should be seen now and finds the two best options in the network.',
    next: 'Choose Redwood Falls Emergency', hints: [{ sel: '[role=radio][aria-label^="Redwood Falls Emergency"]' }, { text: 'Select this location' }],
    notes: ['Tap the radio button on Redwood Falls Emergency Veterinary Hospital.', 'Then “Select this location”.'] },
  { kind: 'screen', ch: 7, device: 'phone', file: 'canvas/TX03b-Confirm-xw54.dc.html', bg: IMG.adult,
    eye: 'Chat', t: 'Records go ahead of her', p: 'Lucy agrees to share Waffles’ records so the hospital team is ready when they arrive.',
    next: 'Confirm and leave now', pick: 'Confirm and leave now',
    notes: ['Tap “Confirm and leave now”.'] },
  { kind: 'screen', ch: 7, device: 'phone', file: 'canvas/TX04-OnTheWay-r7je.dc.html', bg: IMG.adult,
    eye: 'On the way', t: 'The hospital knows they’re coming', p: 'Directions, a live arrival time and updates from the hospital as Lucy drives.',
    next: 'No tap needed',
    notes: ['No click required: the trip plays on its own and moves on after about 11 seconds.'] },
  { kind: 'screen', ch: 7, device: 'phone', file: 'canvas/TX04b-AlmostThere-ztst.dc.html', bg: IMG.adult,
    eye: 'Arriving', t: 'The team is at the door', p: 'Trained intake staff are waiting at the front door for Waffles.',
    next: 'Tap anywhere', tap: 'anywhere',
    notes: ['Tap anywhere: the vet’s examination, then the tablet.'] },
  { kind: 'cut', ch: 7, img: IMG.vetTablet, bg: IMG.vetTablet, pos: '50% 50%', wide: true, k: 'At the hospital', from: 'phone', to: 'tablet',
    lines: ['The doctors have checked Waffles. The vet comes out to find Lucy and explains what the examination found: Waffles swallowed a turkey bone, and the obstruction will need to be removed.', '|Lucy’s phone gives way to the vet’s iPad as they go through what happens next.'],
    notes: ['Transition to the tablet: the vet walks Lucy through the plan on an iPad.'] },
  { kind: 'screen', ch: 7, device: 'tablet', file: 'canvas/DP01b-Treatment-Plan-Tablet-erhr-sxtm.dc.html', bg: IMG.adult,
    eye: 'Treatment plan', t: 'Two paths, side by side', p: 'The vet shows what the x-ray found and the two ways to treat it, with costs and what PawPlans covers.',
    next: 'Path 1', hints: [{ text: 'Path 1' }, { text: 'Proceed with this treatment' }],
    notes: ['Tap the Path 1 card (surgical removal).', 'Then “Proceed with this treatment”.'] },
  { kind: 'screen', ch: 7, device: 'tablet', file: 'canvas/DP01c-Consent-Tablet-2wcl.dc.html', bg: IMG.adult,
    eye: 'Consent', t: 'Consent in one signature', p: 'The plan, the risks and the estimate in plain words. Lucy signs on the tablet.',
    next: 'Signature field', hints: [{ sel: '.cs-sig' }, { text: 'Sign and approve' }], inert: ['DP01b-Treatment-Plan-Tablet-erhr-sxtm.dc.html'],
    notes: ['Tap the signature field to sign as Lucy.', 'Then “Sign and approve”.'] },
  { kind: 'cut', ch: 7, img: IMG.waiting, bg: IMG.waiting, pos: '28% 50%', k: 'Waiting for news', from: 'tablet', to: 'phone',
    lines: ['Waffles goes into surgery, which will take a few hours.', '|Lucy hands her over to the care team and waits at the ACME clinic, phone in hand and watching for updates.'],
    notes: ['Transition back to the phone: updates from the hospital arrive on Lucy’s lock screen.'] },
  { kind: 'screen', ch: 7, device: 'phone', file: 'canvas/SU02b2-iOS-a961.dc.html', bg: IMG.park,
    eye: 'Lock screen, 10:18 PM', t: 'Being prepped', p: 'The hospital lets Lucy know Waffles is being prepped, and when surgery will start.',
    next: 'Tap anywhere',
    notes: ['Spec/ER-8. Tap anywhere on the screen.'] },
  { kind: 'screen', ch: 7, device: 'phone', file: 'canvas/SU02b3-iOS-xux5.dc.html', bg: IMG.park,
    eye: 'Lock screen, 10:52 PM', t: 'In surgery', p: 'Surgery is under way, her vitals are stable, and there’s an expected finish time.',
    next: 'View details', pick: 'View details',
    notes: ['Spec/ER-9. Tap “View details”.'] },
  { kind: 'screen', ch: 7, device: 'phone', file: 'canvas/SU02c-Surgery-Tracker-Web-q5xq.dc.html', bg: IMG.adult,
    eye: 'Surgery tracker', t: 'Step by step', p: 'Each stage of the surgery, with live vitals and who is with Waffles right now.',
    next: 'Tap anywhere',
    notes: ['Spec/ER-10. Tap anywhere on the screen.'] },
  { kind: 'screen', ch: 7, device: 'phone', file: 'canvas/SU02d-iOS-r3h7.dc.html', bg: IMG.park,
    eye: 'Lock screen, 11:46 PM', t: 'Surgery went well', p: 'Waffles is resting in recovery and will stay overnight. Dr. Ramirez has shared a photo of her.',
    next: 'View photo', pick: 'View photo',
    notes: ['Spec/ER-11. Tap “View photo”.'] },
  { kind: 'screen', ch: 7, device: 'phone', file: 'canvas/SU02d2-Recovery-Photo-cia9.dc.html', bg: IMG.sleeping,
    eye: 'Recovery photo', t: 'Sleeping it off', p: 'Lucy sees Waffles for herself: sleeping off the anesthesia, vitals steady.',
    next: 'Tap anywhere',
    notes: ['Spec/ER-12. Tap anywhere on the screen.'] },
  { kind: 'screen', ch: 7, device: 'phone', file: 'canvas/SU02e-iOS-jm5g.dc.html', bg: IMG.park,
    eye: 'Lock screen, the next morning', t: 'Ready to go home', p: 'Waffles can go home at 2 PM. Her meds and recovery plan will be waiting at the front desk.',
    next: 'Tap anywhere',
    notes: ['Spec/ER-13. Tap anywhere on the screen.'] },
  { kind: 'cut', ch: 7, img: IMG.awake, bg: IMG.awake, k: 'Back home', from: 'phone', to: 'mac',
    lines: ['Lucy picks up Waffles from the hospital and brings her back to her parents’ house, then to her home the following morning.', '|Back home, Lucy opens her laptop.'],
    notes: ['Transition to the laptop.'] },
  { kind: 'screen', ch: 7, device: 'mac', file: 'canvas/LP-PostSurgery-Desktop-vyh9.dc.html', bg: IMG.awake, clock: 'Sat Nov 29  9:12 AM', url: 'acme.com',
    eye: 'Home, after surgery', t: 'Day 2 at home', p: 'Home now leads with Waffles’ recovery: today’s incision check, her feeding and meds, and her stitch-removal visit.',
    next: 'View full care plan', pick: 'View full care plan',
    inert: ['CH-T3-01-28rz.dc.html', 'CH-T3-02-kqbv.dc.html', 'CH-T2-02-sodq-iyhb-hm4k.dc.html'],
    notes: ['Spec/ER-14. Tap “View full care plan”.'] },
  { kind: 'screen', ch: 7, device: 'mac', file: 'canvas/VS05d-Emergency-Detail-Desktop-c65a.dc.html', bg: IMG.awake, clock: 'Sat Nov 29  9:14 AM', url: 'acme.com/care/waffles/emergency-visit',
    eye: 'Emergency visit summary', t: 'Her full care plan', p: 'The emergency visit in full: what’s normal, when to call, and how to care for Waffles at home, medication by medication.',
    inert: ['VS04-Summary-frje.dc.html'],
    notes: ['Spec/ER-15.'] },
  /* Extra: Corporate Website (canvas "Master Prototype" page, Branch: Volunteering). Ends back on the home screen it starts from. */
  { kind: 'cut', ch: 7, img: IMG.cozy, bg: IMG.cozy, k: 'Giving back', from: 'mac', to: 'mac',
    lines: ['Back home with Waffles, Lucy wonders how she could give back.', '|She turns to ACME to find out if she can volunteer at her local clinic.'],
    notes: ['Extra: Corporate Website. Branch: Volunteering.'] },
  { kind: 'screen', ch: 7, device: 'mac', file: 'canvas/VOL01-Home-Volunteer-Ask.dc.html', bg: IMG.cozy, clock: 'Sat Nov 29  4:30 PM', url: 'acme.com',
    eye: 'Home', t: 'A way to give back', p: 'Lucy asks ACME whether she can volunteer at her local clinic.',
    next: 'Send', hints: [{ sel: '.ci-host a[aria-label="Send"]', label: 'Send' }],
    inert: ['VS05d-Emergency-Detail-Desktop-c65a.dc.html', 'CH-T3-01-28rz.dc.html', 'CH-T3-02-kqbv.dc.html', 'CH-T2-02-sodq-iyhb-hm4k.dc.html'],
    notes: ['Volunteer-1. Click Send (the question is already typed in the ask bar).'] },
  { kind: 'screen', ch: 7, device: 'mac', file: 'canvas/VOL02-Volunteer-Chat-Desktop.dc.html', bg: IMG.cozy, clock: 'Sat Nov 29  4:31 PM', url: 'acme.com',
    eye: 'Chat', t: 'One sign-up, every clinic nearby', p: 'ACME runs volunteering centrally, so a single sign-up covers Thorndale and every other clinic near Lucy.',
    next: 'Go to the ACME volunteer page', pick: 'Go to the ACME volunteer page',
    inert: ['VOL01-Home-Volunteer-Ask-2ux8.dc.html'],
    notes: ['Volunteer-2. Click “Go to the ACME volunteer page”.'] },
  { kind: 'screen', ch: 7, device: 'mac', file: 'canvas/VOL03-ACME-Corporate-Volunteer.dc.html', bg: IMG.cozy, clock: 'Sat Nov 29  4:32 PM', url: 'acme.com/volunteer',
    eye: 'ACME volunteering', t: 'Finding her way to help', p: 'Lucy looks through the open roles at Thorndale and nearby clinics, and how to apply.',
    adv: 'a.cp-back-a',
    notes: ['Volunteer-3. No click required: scroll the page, then continue. “My pet care” in the footer also moves on to the next screen.'] },
  { kind: 'screen', ch: 7, device: 'mac', file: 'canvas/VOL04-Home-Prototype-Ends.dc.html', bg: IMG.cozy, clock: 'Sat Nov 29  4:40 PM', url: 'acme.com',
    eye: 'Home', t: 'Back where she started', p: 'Lucy is back on her ACME home page, where Waffles’ recovery is still front and centre.',
    inert: ['VOL02-Volunteer-Chat-Desktop-7nty.dc.html', 'VOL03-ACME-Corporate-Volunteer-ujm7.dc.html', 'VS05d-Emergency-Detail-Desktop-c65a.dc.html', 'CH-T3-01-28rz.dc.html', 'CH-T3-02-kqbv.dc.html', 'CH-T2-02-sodq-iyhb-hm4k.dc.html'],
    notes: ['Volunteer-3 · Home · Prototype Ends (same screen as Volunteer-1). End of the walkthrough.'] },
  { kind: 'end', ch: 7, bg: IMG.cozy, t: 'Waffles is in good hands',
    notes: ['Closing card: Waffles back home, recovering, with Mochi beside her.', 'End of the walkthrough.'] },
];
/* Screens outside the story that a viewer can still open from a screen on show (they load in the same device
   without moving the walkthrough on); their links back lead into the story again. */
export const EXTRA: string[] = ['canvas/CT01-Care-Team-Waffles.dc.html'];
/* Links in a screen that point at an older copy of a screen. */
export const ALIAS: Record<string, string> = {
  'LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu.dc.html': 'canvas/LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-f5lc-hz0x-imgr.dc.html',
  /* Master Prototype names of the screens in canvas/ (the screens there link to each other by these). */
  'LPv3-F3-Home-Mobile-NoSignIn.dc.html': 'canvas/LPv3-F3-Home-Mobile.dc.html',
  'LPv3-F3-Home-Mobile-NoSignIn-o76i.dc.html': 'canvas/LPv3-F3-Home-Mobile.dc.html',
  'IG01-Meet-r3ju.dc.html': 'IG01-Meet.dc.html',
  'VS00c-Expect-Carousel-z9wr.dc.html': 'canvas/BR01-Browser-Tab1-VetFinder.dc.html',
  'BR01-Browser-Tab1-VetFinder-qq4v.dc.html': 'canvas/BR01-Browser-Tab1-VetFinder.dc.html',
  'BR02-Browser-Tab2-Clinic-xwhy.dc.html': 'canvas/BR02-Browser-Tab2-Clinic.dc.html',
  'CT01-Care-Team-Waffles.dc.html': 'canvas/CT01-Care-Team-Waffles.dc.html',
  'VS01-Reminder-78yx.dc.html': 'canvas/VS01-Reminder.dc.html',
  'VS02-DayOf-2b3s.dc.html': 'canvas/VS02-DayOf.dc.html',
  'VS03-Arrival-t5yo.dc.html': 'canvas/VS03-Arrival.dc.html',
  'VS04-Summary-frje.dc.html': 'canvas/VS04-Summary.dc.html',
  'LPv3-F1-Home-Desktop-nfp2-aglr-i53k-wagh.dc.html': 'canvas/LPv3-F1-Home-Desktop-nfp2-aglr-i53k.dc.html',
  'VOL02-Volunteer-Chat-Desktop-7nty.dc.html': 'canvas/VOL02-Volunteer-Chat-Desktop.dc.html',
  'VOL03-ACME-Corporate-Volunteer-ujm7.dc.html': 'canvas/VOL03-ACME-Corporate-Volunteer.dc.html',
  'VS05c-PostVisit-Desktop-acnu.dc.html': 'canvas/VS05c-PostVisit-Desktop.dc.html',
  'VS06-Concierge-Tablet-995j.dc.html': 'canvas/VS06-Concierge-Tablet.dc.html',
  'VS06b-Concierge-Benefits-81q0.dc.html': 'canvas/VS06b-Concierge-Benefits.dc.html',
  'LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-f5lc-hz0x-imgr-1ol2.dc.html': 'canvas/LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-f5lc-hz0x-imgr.dc.html',
};
