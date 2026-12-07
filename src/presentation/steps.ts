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
  fewDays: 'img/story-few-days-pass.jpg',
  dayBefore: 'img/story-day-before.jpg',
  firstVisit: 'img/story-first-visit.jpg',
} as const;

export type ImgKey = keyof typeof IMG;

export const ICON = {
  phone: '<svg viewBox="0 0 24 24"><rect x="6.5" y="2.5" width="11" height="19" rx="2.6"/><path d="M10.5 5h3"/></svg>',
  laptop: '<svg viewBox="0 0 24 24"><rect x="4" y="4.5" width="16" height="11" rx="1.6"/><path d="M2 19.5h20"/></svg>',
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
];

/* Flows in the "All screens" overview. Flow 2 onwards add a new entry here, listing their chapters.
   A placeholder flow can use { n, draft: true, ch: [{ t, img, items: ['phone' | 'mac', ...] }] }. */
export type DraftChapter = { t: string; img: string; items: Device[] };
export type Flow = { n: string; draft?: boolean; ch: (number | DraftChapter)[] };
export const FLOWS: Flow[] = [
  { n: 'Vet Finder', ch: [0, 1, 2, 3] },
  { n: 'Continuum of Care', ch: [4] },
];

/* Miniature screens for the overview (pre-rendered in public/mini at 2x their on-screen size).
   d: p = iPhone, m = MacBook. For a phone with a scrolling middle: t/h/b = top, scroll area and bottom heights,
   mh = full height of the scrolling part. For a MacBook: H = full page height. */
export const MINI: Record<string, { d: 'p' | 'm'; t?: number; h?: number; b?: number; mh?: number; H?: number }> = {"canvas/LPv3-F3-Home-Mobile":{"d":"p","t":44,"h":691,"b":109,"mh":5833},"IG01-Meet":{"d":"p"},"IG02-Reading":{"d":"p","t":320,"h":348,"b":176,"mh":727},"IG05-Chat":{"d":"p"},"IG06-Booked":{"d":"p","t":164,"h":509,"b":171,"mh":669},"canvas/VS01-Reminder":{"d":"p"},"canvas/VS02-DayOf":{"d":"p"},"canvas/VS03-Arrival":{"d":"p"},"canvas/VS04-Summary":{"d":"p"},"canvas/LPv3-F1-Home-Desktop-nfp2-aglr-i53k":{"d":"m","H":2481},"VS00c-Expect-Carousel":{"d":"m","H":2926},"canvas/VS05c-PostVisit-Desktop":{"d":"m","H":2485},"canvas/VS06-Concierge-Tablet":{"d":"m","H":852},"canvas/VS06b-Concierge-Benefits":{"d":"m","H":852},"canvas/LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-f5lc-hz0x-imgr":{"d":"m","H":2217},"canvas/CH-T3-01-28rz":{"d":"m","H":3784},"canvas/CH-T3-02-kqbv":{"d":"m","H":3651},"canvas/CH-T2-02-sodq-iyhb-hm4k":{"d":"m","H":2971}};

export type Device = 'phone' | 'mac';
export type Hint = { sel?: string; text?: string };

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
  clock?: string;
  url?: string;
  notes?: string[];
  /* From the canvas annotations ("Can click anywhere on this"): any click on the screen moves the story on. */
  tap?: 'anywhere';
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

  { kind: 'screen', ch: 0, device: 'phone', file: 'canvas/LPv3-F3-Home-Mobile.dc.html', bg: IMG.home,
    eye: 'Home', t: 'One question to start', p: 'Lucy opens ACME on her phone. No menus to learn: she starts with what is on her mind.',
    next: 'Get started with a photo', pick: 'Get started with a photo',
    inert: ['LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-90uf-a1ge.dc.html'],
    notes: ['Entry point for someone who is not signed in.', 'Suggested prompts lower the effort of a first question.', 'Tap “Get started with a photo”.'] },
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
  { kind: 'screen', ch: 1, device: 'mac', file: 'VS00c-Expect-Carousel.dc.html', bg: IMG.sun, clock: 'Wed Nov 11  9:44 AM', url: 'acme.com/visits/waffles-first-visit',
    eye: 'What to expect', t: 'No surprises on the day', p: 'Days left, her care team and a step-by-step look at the visit, from check-in to checkout.',
    next: 'Add to calendar', pick: 'Add to calendar', inert: ['VS06-Concierge-Tablet.dc.html'],
    notes: ['Her profile is already shared with Dr. Desai.', 'The “What to expect” carousel walks through the visit.', 'Adding it to her calendar sets up the reminders that follow.'] },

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
  { kind: 'screen', ch: 4, device: 'mac', file: 'canvas/CH-T3-01-28rz.dc.html', bg: IMG.smile, clock: 'Thu Dec 3  9:41 AM', url: 'acme.com/care/waffles',
    eye: 'Care record', t: 'Health and treatments', p: '',
    next: 'Wellbeing', hints: [{ text: 'Wellbeing' }],
    go: [{ text: 'Wellbeing', to: 'canvas/CH-T3-02-kqbv.dc.html' }, { text: 'Resources', to: 'canvas/CH-T2-02-sodq-iyhb-hm4k.dc.html' }],
    inert: ['VS05c-PostVisit-Desktop-acnu.dc.html'],
    notes: ['Start of the Continuum of Care flow.', 'Interaction points: each tab (Wellbeing, Resources) and the “Manage” button.'] },
  { kind: 'screen', ch: 4, device: 'mac', file: 'canvas/CH-T3-02-kqbv.dc.html', bg: IMG.smile, clock: 'Thu Dec 3  9:41 AM', url: 'acme.com/care/waffles',
    eye: 'Care record', t: 'Wellbeing', p: '',
    next: 'Resources', hints: [{ text: 'Resources' }],
    go: [{ text: 'Health and appointments', to: 'canvas/CH-T3-01-28rz.dc.html' }, { text: 'Resources', to: 'canvas/CH-T2-02-sodq-iyhb-hm4k.dc.html' }],
    notes: ['Interaction points: data type toggles and data time toggles.'] },
  { kind: 'screen', ch: 4, device: 'mac', file: 'canvas/CH-T2-02-sodq-iyhb-hm4k.dc.html', bg: IMG.smile, clock: 'Thu Dec 3  9:41 AM', url: 'acme.com/care/waffles',
    eye: 'Care record', t: 'Activity and enrichment', p: '',
    go: [{ text: 'Health and appointments', to: 'canvas/CH-T3-01-28rz.dc.html' }, { text: 'Wellbeing', to: 'canvas/CH-T3-02-kqbv.dc.html' }],
    inert: ['LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-90uf-a1ge.dc.html'],
    notes: ['Interaction points: “Pet fit quiz” leads to another flow, not built yet, so it does nothing here.', 'End of the Continuum of Care flow.'] },
];
/* Links in a screen that point at an older copy of a screen. */
export const ALIAS: Record<string, string> = {
  'LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu.dc.html': 'canvas/LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-f5lc-hz0x-imgr.dc.html',
  /* Master Prototype names of the screens in canvas/ (the screens there link to each other by these). */
  'LPv3-F3-Home-Mobile-NoSignIn.dc.html': 'canvas/LPv3-F3-Home-Mobile.dc.html',
  'IG01-Meet-r3ju.dc.html': 'IG01-Meet.dc.html',
  'VS00c-Expect-Carousel-z9wr.dc.html': 'VS00c-Expect-Carousel.dc.html',
  'VS01-Reminder-78yx.dc.html': 'canvas/VS01-Reminder.dc.html',
  'VS02-DayOf-2b3s.dc.html': 'canvas/VS02-DayOf.dc.html',
  'VS03-Arrival-t5yo.dc.html': 'canvas/VS03-Arrival.dc.html',
  'VS04-Summary-frje.dc.html': 'canvas/VS04-Summary.dc.html',
  'LPv3-F1-Home-Desktop-nfp2-aglr-i53k-wagh.dc.html': 'canvas/LPv3-F1-Home-Desktop-nfp2-aglr-i53k.dc.html',
  'VS05c-PostVisit-Desktop-acnu.dc.html': 'canvas/VS05c-PostVisit-Desktop.dc.html',
  'VS06-Concierge-Tablet-995j.dc.html': 'canvas/VS06-Concierge-Tablet.dc.html',
  'VS06b-Concierge-Benefits-81q0.dc.html': 'canvas/VS06b-Concierge-Benefits.dc.html',
  'LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-f5lc-hz0x-imgr-1ol2.dc.html': 'canvas/LPv3-F1-Home-Desktop-nfp2-aglr-i53k-34lu-56qp-70m7-wnw2-f5lc-hz0x-imgr.dc.html',
};
