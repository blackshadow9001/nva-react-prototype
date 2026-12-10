/* Presentation engine for Waffles 2.0 · Stage 1 Vet Finder.
   A line-for-line TypeScript port of the source artifact's script: same steps, timings, easing,
   device entrances, tap hints, keyboard shortcuts, overview, notes, full screen and device finish.
   startPresentation() runs once against the markup rendered by Presentation.tsx and returns a teardown. */

import { ALIAS, CH, EXTRA, FLOWS, ICON, IMG, MINI, STEPS, type Device, type DraftChapter, type Flow, type ImgKey, type Step } from './steps';

/* eslint-disable @typescript-eslint/no-explicit-any */
type Dev = {
  key: Device; wrap: HTMLElement; el: HTMLElement; screen: HTMLElement; hl: HTMLElement; pill: HTMLElement;
  w: number; h: number; vw: number; vh: number; shown: boolean; inAt: number; frames: HTMLIFrameElement[];
  front: HTMLIFrameElement | null; file: string | null; loading: object | null; scale?: number;
  wakeT?: number; restT?: number; pillTarget?: Element | null; hintEl?: HTMLElement | null;
  pre?: Pre | null; swapAt?: number;
};
/* A screen being rendered ahead of time in a device's hidden back frame. */
type Pre = { file: string; frame: HTMLIFrameElement; ready: boolean; live: boolean; onReady?: () => void };

export function startPresentation(): () => void {
  const $ = (id: string) => document.getElementById(id) as HTMLElement;
  const body = document.body;
  let cur = -1, ambFlip = false, stepStart = 0, sceneT: number | undefined, idleT: number | undefined;
  const opts = { hints: false, notes: false };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- teardown bookkeeping ---------- */
  const timers = new Set<number>();
  const later = (fn: () => void, ms?: number) => { const id = window.setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); return id; };
  const cancel = (id: number | undefined) => { if (id !== undefined) { clearTimeout(id); timers.delete(id); } };
  const offs: (() => void)[] = [];
  const on = (t: EventTarget, type: string, fn: any, o?: AddEventListenerOptions | boolean) => { t.addEventListener(type, fn, o); offs.push(() => t.removeEventListener(type, fn, o)); };

  const esc = (t: unknown) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' } as Record<string, string>)[c]);
  let toastT: number | undefined;
  function toast(t: string) { const e = $('toast'); e.textContent = t; e.classList.add('on'); cancel(toastT); toastT = later(() => e.classList.remove('on'), 2200); }
  function store(k: string, v?: string): string | null { try { if (v === undefined) return localStorage.getItem('wf2.' + k); localStorage.setItem('wf2.' + k, v); } catch (e) { return null; } return null; }

  /* ---------- Screen links ----------
     A screen link may arrive as "X.dc.html", "./X.dc.html?r=1", an absolute URL, or "X.dc" when the host
     rewrites links to drop ".html" (Netlify's Pretty URLs). All of them resolve to the same screen key "X.dc". */
  function screenKey(href: string | null | undefined): string | null {
    if (!href || /^(#|about:|javascript:|mailto:|tel:)/i.test(href)) return null;
    let p = href.split(/[?#]/)[0].replace(/\/+$/, '');
    p = p.slice(p.lastIndexOf('/') + 1);
    try { p = decodeURIComponent(p); } catch (e) { /* keep as is */ }
    p = p.toLowerCase().replace(/\.html?$/, '');
    const dc = /\.dc$/.test(p);
    p = p.replace(/\.dc$/, '');
    // A screen link: ends in .dc / .dc.html, or names a walkthrough screen exactly (host rewrote the extension away).
    return p && (dc || FILE_BY_KEY[p]) ? p : null;
  }
  const FILE_BY_KEY: Record<string, string> = {};
  const stem = (f: string) => f.slice(f.lastIndexOf('/') + 1).toLowerCase().replace(/\.html?$/, '').replace(/\.dc$/, '');
  STEPS.forEach((s) => { if (s.file) FILE_BY_KEY[stem(s.file)] = s.file; });
  Object.keys(ALIAS).forEach((a) => { FILE_BY_KEY[stem(a)] = ALIAS[a]; });
  /* The walkthrough file a link points at, or the key itself for a screen outside the walkthrough. */
  const canonical = (key: string) => FILE_BY_KEY[key] || key;
  /* Screens that draw their own browser window (see .fr.bare). */
  const BARE = new Set(STEPS.filter((s) => s.bare && s.file).map((s) => s.file!));
  /* Which screen a frame is showing right now, by its own location (null for about:blank or unreadable). */
  function frameKey(f: HTMLIFrameElement): string | null {
    try { return screenKey(f.contentWindow!.location.pathname); } catch (e) { return null; }
  }

  /* Devices show no desktop scrollbars: a phone or a Mac trackpad scrolls with no bar. Scrolling still works.
     Also stops a sub-pixel viewport (the device is scaled to fit the window) from adding a stray horizontal scroll. */
  const FRAME_CSS = '*{scrollbar-width:none!important;-ms-overflow-style:none!important}' +
    '*::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}' +
    'html{overflow-x:hidden!important}';

  document.querySelectorAll<HTMLElement>('[data-img]').forEach((e) => { e.style.backgroundImage = 'url("' + IMG[e.dataset.img as ImgKey] + '")'; });

  /* ---------- Ambient ---------- */
  /* The backdrop is solid black (overrides.css), so the blurred ambient photos are no longer loaded. */
  const AMBIENT = false;
  function setAmb(src: string, gx: string) {
    if (!AMBIENT) return;
    const a = $(ambFlip ? 'ambA' : 'ambB'), b = $(ambFlip ? 'ambB' : 'ambA');
    if (b.dataset.src === src) { $('glow').style.setProperty('--gx', gx); return; }
    a.style.backgroundImage = 'url("' + src + '")'; a.dataset.src = src;
    a.classList.remove('on'); void a.offsetWidth; a.classList.add('on'); b.classList.remove('on'); b.dataset.src = '';
    ambFlip = !ambFlip;
    $('glow').style.setProperty('--gx', gx);
  }

  /* ---------- Devices ---------- */
  const mk = (key: Device, wrap: string, el: string, screen: string, w: number, h: number, vw: number, vh: number): Dev => {
    const scr = $(screen), hl = scr.querySelector('.hl') as HTMLElement;
    return { key, wrap: $(wrap), el: $(el), screen: scr, hl, pill: hl.querySelector('.pill') as HTMLElement, w, h, vw, vh, shown: false, inAt: 0,
      frames: Array.from(scr.querySelectorAll('iframe')), front: null, file: null, loading: null };
  };
  const DEV: Record<Device, Dev> = {
    phone: mk('phone', 'wPhone', 'phone', 'phoneScreen', 422, 876, 390, 844),
    mac: mk('mac', 'wMac', 'mac', 'macScreen', 1770, 1150, 1440, 852),
    tablet: mk('tablet', 'wTablet', 'tablet', 'tabletScreen', 1250, 890, 1194, 834),
  };
  const DEVICES: Device[] = ['phone', 'mac', 'tablet'];
  DEVICES.forEach((k) => {
    const d = DEV[k];
    on(d.pill, 'click', () => { if (d.pillTarget) d.pillTarget.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
    // Safety net: if the screen on show navigates by itself (a script, a redirect, a link the presentation
    // missed), follow it so the progress bar, caption and device always match what is on screen.
    d.frames.forEach((f) => on(f, 'load', () => {
      if (d.loading || f !== d.front) return;
      const key = frameKey(f);
      if (!key || key === screenKey(d.file)) return;
      selfNav(d, f, key);
    }));
  });
  function selfNav(d: Dev, f: HTMLIFrameElement, key: string) {
    attach(f);
    const file = canonical(key);
    const idx = STEPS.findIndex((s) => s.file === file);
    if (idx < 0) {
      console.info('[presentation] screen left the walkthrough:', key);
      const s = STEPS[cur];
      if (s && s.kind === 'screen' && s.device === d.key) load(d.key, s.file!, true);
      return;
    }
    if (STEPS[idx].device === d.key) d.file = file; // already showing the right screen: no reload
    else { d.file = null; f.classList.remove('on'); } // wrong device: hide it, reload when this device is next needed
    route(file);
  }

  function layout() {
    const W = innerWidth, H = innerHeight;
    const capL = Math.max(40, Math.min(W * 0.06, 110)), capW = Math.min(400, Math.max(300, W * 0.26));
    const areaL = 32, areaT = 76, areaB = 96;
    let areaR = 32;
    if (opts.notes) areaR = 400;
    body.style.setProperty('--capl', capL + 'px'); body.style.setProperty('--capw', capW + 'px');
    DEVICES.forEach((k) => {
      const d = DEV[k], aw = W - areaL - areaR, ah = H - areaT - areaB;
      const s = Math.min(aw / d.w, ah / d.h, k === 'phone' ? 1.25 : k === 'tablet' ? 1.1 : 1.2);
      const x = areaL + (aw - d.w * s) / 2;
      const y = areaT + (ah - d.h * s) / 2;
      (d.wrap.style as any).zoom = s.toFixed(4); d.wrap.style.left = (Math.round(x) / s).toFixed(2) + 'px'; d.wrap.style.top = (Math.round(y) / s).toFixed(2) + 'px';
      d.scale = s;
    });
    $('glow').style.setProperty('--gy', (areaT + (H - areaT - areaB) / 2) + 'px');
  }
  on(window, 'resize', layout);

  const LIFT = document.body.dataset.macEnter === 'lift';
  const WAKE: Record<Device, number> = { phone: 420, mac: 1800, tablet: 900 };
  /* Lift and zoom: the laptop holds its place, the lid lifts and the whole device zooms in around the screen. */
  const MAC_LID = 1500, MAC_ZOOM = 1750, MAC_K0 = 0.58;
  function bezier(x1: number, y1: number, x2: number, y2: number) { return function (t: number) { let u = t; for (let i = 0; i < 8; i++) { const x = 3 * (1 - u) * (1 - u) * u * x1 + 3 * (1 - u) * u * u * x2 + u * u * u - t, dd = 3 * (1 - u) * (1 - u) * x1 + 6 * (1 - u) * u * (x2 - x1) + 3 * u * u * (1 - x2); if (Math.abs(x) < 1e-6 || !dd) break; u = Math.min(1, Math.max(0, u - x / dd)); } return 3 * (1 - u) * (1 - u) * u * y1 + 3 * (1 - u) * u * u * y2 + u * u * u; }; }
  const eLid = bezier(0.5, 0, 0.18, 1), eZoom = bezier(0.55, 0, 0.15, 1);
  const macLid = $('macLid');
  let macRaf = 0;
  function macPose(pl: number, pz: number) {
    macLid.style.transform = 'rotateX(' + (-90 * (1 - pl)).toFixed(3) + 'deg)';
    DEV.mac.el.style.transform = 'scale(' + (MAC_K0 + (1 - MAC_K0) * pz).toFixed(5) + ')';
  }
  function macIntro() {
    cancelAnimationFrame(macRaf); macPose(0, 0);
    let t0 = 0;
    const step = (ts: number) => {
      if (!DEV.mac.shown) return;
      if (!t0) t0 = ts; const t = ts - t0;
      macPose(eLid(Math.min(1, t / MAC_LID)), eZoom(Math.min(1, t / MAC_ZOOM)));
      if (t < MAC_ZOOM) macRaf = requestAnimationFrame(step);
      else { macLid.style.transform = ''; DEV.mac.el.style.transform = ''; }
    };
    macRaf = requestAnimationFrame(step);
  }
  function wake(d: Dev) {
    cancel(d.wakeT);
    if (!d.shown || d.loading) return;
    const left = d.inAt + WAKE[d.key] - Date.now();
    if (left > 0) d.wakeT = later(() => wake(d), left);
    else d.screen.classList.add('awake');
  }
  function devIn(k: Device) {
    const d = DEV[k];
    if (d.shown) return;
    d.shown = true; d.inAt = Date.now(); d.wrap.classList.add('live');
    d.el.classList.remove('out', 'rest'); d.wrap.classList.remove('rest');
    if (k === 'mac') macIntro();
    void d.el.offsetWidth; d.el.classList.add('in');
    cancel(d.restT); d.restT = later(() => { if (d.shown) { d.el.classList.add('rest'); d.wrap.classList.add('rest'); repaint(d); } }, k === 'mac' ? MAC_ZOOM + 30 : k === 'tablet' ? 1500 : 1250);
    wake(d);
  }
  /* Chrome can skip repainting an iframe that was composited inside a 3D layer; nudge it once the device settles flat. */
  function repaint(d: Dev) {
    const f = d.front; if (!f) return;
    f.style.transform = 'translateZ(0)';
    requestAnimationFrame(() => { requestAnimationFrame(() => {
      f.style.transform = '';
      try { f.contentWindow!.dispatchEvent(new Event('resize')); } catch (e) { /* cross-origin */ }
    }); });
  }
  function devOut(k: Device) {
    const d = DEV[k];
    if (!d.shown) return;
    d.shown = false; cancel(d.restT); d.el.classList.remove('rest'); d.wrap.classList.remove('rest');
    if (k === 'mac') { cancelAnimationFrame(macRaf); macLid.style.transform = ''; d.el.style.transform = ''; }
    void d.el.offsetWidth;
    d.wrap.classList.remove('live'); d.screen.classList.remove('awake');
    d.el.classList.add('out'); d.el.classList.remove('in');
    clearHint(d);
  }

  /* Render `file` in `frame` and call `cb` once it has really rendered (root painted, fonts in).
     `alive()` says whether this render is still wanted. */
  function render(frame: HTMLIFrameElement, file: string, alive: () => boolean, cb: () => void) {
    frame.classList.toggle('bare', BARE.has(file));
    frame.onload = function () {
      if (!alive()) return;
      attach(frame);
      let t0 = Date.now();
      (function wait(): void {
        if (!alive()) return;
        let doc: Document | null; try { doc = frame.contentDocument; } catch (e) { doc = null; }
        const root = doc && doc.getElementById('dc-root');
        const fontsOk = !(doc && doc.fonts) || doc.fonts.status === 'loaded';
        const ready = root && root.children.length && doc!.readyState === 'complete' && fontsOk;
        if (!ready) {
          // Keep the screen asleep (dark) rather than reveal a blank page; reload once if it stalls.
          if (Date.now() - t0 > 9000 && !(frame as any).__retried) { (frame as any).__retried = true; t0 = Date.now(); frame.src = file + (file.indexOf('?') < 0 ? '?r=' : '&r=') + Date.now(); return; }
          later(wait, 16); return;
        }
        (frame as any).__retried = false;
        cb();
      })();
    };
    frame.src = file;
  }
  /* A screen rendered ahead of time has already played its CSS entrance animations (typing dots, messages
     rising in) while hidden. Rewind them so they play as the screen appears, as on a fresh load. */
  function restartAnimations(f: HTMLIFrameElement) {
    try {
      const doc = f.contentDocument as any;
      (doc && doc.getAnimations ? doc.getAnimations() : []).forEach((a: any) => { try { a.currentTime = 0; } catch (e) { /* ignore */ } });
    } catch (e) { /* cross-origin */ }
  }
  const backFrame = (d: Dev) => (d.frames[0] === d.front ? d.frames[1] : d.frames[0]);
  function swap(d: Dev, back: HTMLIFrameElement, front: HTMLIFrameElement | null, done?: () => void) {
    back.classList.add('on'); if (front) front.classList.remove('on');
    if (d.key === 'mac') body.classList.toggle('mac-bare', back.classList.contains('bare'));
    d.front = back; d.loading = null; d.swapAt = Date.now(); wake(d);
    if (front) later(() => { if (d.front !== front && !(d.pre && d.pre.frame === front)) front.src = 'about:blank'; }, 600);
    if (done) done();
  }

  /* Load a screen into the device's back frame, then cross-fade when it has rendered.
     If that screen was already prepared in the back frame (see prepare), just cross-fade. */
  /* Tabs that are separate screens (the care record): keep the viewer's place on the page when switching,
     so only the tab content changes. Set by the go-rule click, used once by the next load of that file. */
  let carry: { file: string; y: number } | null = null;
  function carryTo(frame: HTMLIFrameElement, file: string, then: () => void) {
    const c = carry; carry = null;
    if (!c || c.file !== file || !c.y) { then(); return; }
    try { frame.contentWindow!.scrollTo({ top: c.y, behavior: 'instant' as ScrollBehavior }); } catch (e) { /* cross-origin */ }
    later(then, 380); // let the page's header settle at that scroll position before it is shown
  }
  function load(k: Device, file: string, force: boolean, done?: () => void) {
    const d = DEV[k];
    if (d.file === file && !force) { if (done) done(); return; }
    const front = d.front, token = {}, pre = d.pre;
    d.pre = null; d.loading = token; d.file = file;
    if (pre) {
      if (!force && pre.file === file) {
        const show = () => { if (d.loading === token) carryTo(pre.frame, file, () => { if (d.loading === token) { restartAnimations(pre.frame); swap(d, pre.frame, front, done); } }); };
        if (pre.ready) show(); else pre.onReady = show;
        return;
      }
      pre.live = false;
    }
    const back = backFrame(d);
    back.classList.remove('on');
    render(back, file, () => d.loading === token, () => later(() => { if (d.loading === token) carryTo(back, file, () => { if (d.loading === token) swap(d, back, front, done); }); }, 40));
  }

  /* Start rendering the screen the viewer is about to open (pointer on its link, or pressing the action that
     leads to it) in the hidden back frame, so the tap only has to cross-fade. Starting on intent, not earlier,
     keeps each screen's own entrance animations in step with when it appears. */
  function prepare(k: Device, file: string) {
    const d = DEV[k];
    if (d.loading || d.file === file || (d.pre && d.pre.file === file)) return;
    if (d.swapAt && Date.now() - d.swapAt < 650) return; // the back frame is still fading out
    if (d.pre) d.pre.live = false;
    const back = backFrame(d);
    const pre: Pre = { file, frame: back, ready: false, live: true };
    d.pre = pre;
    back.classList.remove('on');
    render(back, file, () => pre.live, () => { pre.ready = true; if (pre.onReady) later(pre.onReady, 40); });
  }
  /* The screen that directly follows the current one on the same device, if any (a card in between hides the device). */
  function directNext(): Step | null {
    const s = STEPS[cur], n = STEPS[cur + 1];
    return s && n && s.kind === 'screen' && n.kind === 'screen' && n.device === s.device ? n : null;
  }
  function intent(t: any, pressed: boolean) {
    const n = directNext(), s = STEPS[cur]; if (!t || !t.closest || !s) return;
    if (s.go) {
      const el = t.closest('a,button,[role="tab"],[role="button"],[data-slot="button"]');
      const text = el ? (el.textContent || '').replace(/\s+/g, ' ').trim() : '';
      const label = el ? (el.getAttribute('aria-label') || '').trim() : '';
      const rule = el && s.go.find((r) => text.indexOf(r.text) === 0 || label === r.text);
      const target = rule && STEPS.find((x) => x.file === rule.to);
      if (target && target.device === s.device && rule.to !== s.file) { prepare(s.device!, rule.to); return; }
    }
    if (!n) return;
    const a = t.closest('a[href]');
    if (a) {
      const key = screenKey(a.getAttribute('href'));
      if ((key && canonical(key) === n.file) || (s.adv && a.matches(s.adv))) prepare(n.device!, n.file!);
      return;
    }
    if (!pressed) return;
    if (s.tap === 'anywhere') { prepare(n.device!, n.file!); return; }
    if (s.tapIn && t.closest(s.tapIn)) { prepare(n.device!, n.file!); return; }
    // Actions that lead on after an in-screen step, e.g. IG02 "Confirm details" or a lock-screen notification.
    const el = t.closest('a,button,[role="button"],[data-slot="button"],.vp-notif'); if (!el) return;
    const text = (el.textContent || '').replace(/\s+/g, ' ').trim(), last = s.hints && s.hints[s.hints.length - 1];
    if (el.classList.contains('vp-notif') || (last && last.text && text.indexOf(last.text) === 0)) prepare(n.device!, n.file!);
  }

  /* Inside each prototype screen: route links through the presentation, and keep keyboard shortcuts working. */
  let afterPending = -1;
  function attach(frame: HTMLIFrameElement) {
    let doc: any, win: any; try { doc = frame.contentDocument; win = frame.contentWindow; } catch (e) { return; }
    if (!doc || !win || doc.__wf) return; doc.__wf = true;
    if (!doc.getElementById('wf-frame-css')) { const st = doc.createElement('style'); st.id = 'wf-frame-css'; st.textContent = FRAME_CSS; (doc.head || doc.documentElement).appendChild(st); }
    // Listen on the frame's window in the capture phase: it runs before any handler inside the screen,
    // including programmatic clicks on hidden links (IG02 "Confirm details").
    win.addEventListener('click', (e: MouseEvent) => {
      const t = e.target as any, s = STEPS[cur];
      const onShow = !!s && s.kind === 'screen' && DEV[s.device!].front === frame;
      // Canvas annotation: in-screen controls that move to another screen of the flow (the care record's tabs).
      if (onShow && s.go && t && t.closest) {
        const el = t.closest('a,button,[role="tab"],[role="button"],[data-slot="button"]');
        const text = el ? (el.textContent || '').replace(/\s+/g, ' ').trim() : '';
        const label = el ? (el.getAttribute('aria-label') || '').trim() : '';
        const rule = el && s.go.find((r) => text.indexOf(r.text) === 0 || label === r.text);
        if (rule && rule.to !== s.file) { e.preventDefault(); e.stopPropagation(); carry = { file: rule.to, y: win.scrollY || 0 }; route(rule.to); return; }
      }
      // A part of the screen that carries the story forward when clicked anywhere (BR03's visit panel).
      if (onShow && s.tapIn && t && t.closest && t.closest(s.tapIn)) { e.preventDefault(); e.stopPropagation(); const at = cur; later(() => { if (cur === at) next(); }, 60); return; }
      // Controls that would leave this step's place in the story do nothing here (BR03's "View clinic website").
      if (onShow && s.block && t && t.closest) {
        const el = t.closest('a,button,[role="button"],[data-slot="button"]');
        const text = el ? (el.textContent || '').replace(/\s+/g, ' ').trim() : '';
        if (el && s.block.some((b) => text.indexOf(b) === 0)) { e.preventDefault(); e.stopPropagation(); return; }
      }
      // Canvas annotation "Can click anywhere on this": any click carries the story forward.
      if (onShow && s.tap === 'anywhere') { e.preventDefault(); e.stopPropagation(); const at = cur; later(() => { if (cur === at) next(); }, 60); return; }
      // Canvas annotation: after this action, move on once the screen has played its response.
      if (onShow && s.after && t && t.closest) {
        const el = t.closest('a,button,[role="button"],[data-slot="button"]');
        const text = el ? (el.textContent || '').replace(/\s+/g, ' ').trim() : '';
        if (el && text.indexOf(s.after.text) === 0 && !(el as any).disabled) { const at = cur; afterPending = at; later(() => { if (cur === at) next(); }, s.after.delay); }
      }
      const a = t && t.closest ? t.closest('a[href]') : null; if (!a) return;
      // Links that belong to a later part of the story stay clickable but do nothing here.
      if (onShow && s.inert) { const k = screenKey(a.getAttribute('href')); if (k && s.inert.some((f) => stem(f) === k)) { e.preventDefault(); e.stopPropagation(); return; } }
      // While an "after" move is pending, the screen's own way onward (IG02's hidden link) just advances now,
      // whatever form its href arrives in.
      if (onShow && afterPending === cur && !/^#/.test(a.getAttribute('href') || '')) { e.preventDefault(); e.stopPropagation(); afterPending = -1; next(); return; }
      const href = a.getAttribute('href') || '';
      if (s && s.adv && a.matches(s.adv)) { e.preventDefault(); e.stopPropagation(); later(() => go(cur + 1), 120); return; }
      const key = screenKey(href); if (!key) return;
      e.preventDefault(); e.stopPropagation();
      route(canonical(key));
    }, true);
    win.addEventListener('pointerover', (e: PointerEvent) => intent(e.target, false), true);
    win.addEventListener('pointerdown', (e: PointerEvent) => intent(e.target, true), true);
    // Forms must not navigate the device on their own either.
    win.addEventListener('submit', (e: Event) => { e.preventDefault(); }, true);
    doc.addEventListener('keydown', (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const tag = (t.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || t.isContentEditable) return;
      if (onKey(e)) e.preventDefault();
    });
    doc.addEventListener('mousemove', wakeChrome, { passive: true });
  }
  function route(file: string) {
    file = ALIAS[file] || file;
    let idx = -1;
    for (let i = 0; i < STEPS.length; i++) if (STEPS[i].file === file) { idx = i; break; }
    const s = STEPS[cur], here = s && s.kind === 'screen' ? s.device! : null;
    // A screen outside the story (EXTRA): open it in the device on show, without moving the walkthrough on.
    if (idx < 0) { if (here && EXTRA.indexOf(file) >= 0) { if (here === 'mac') $('url').textContent = 'acme.com/my-pet-care/care-team'; load(here, file, false); } else console.info('[presentation] link to a screen outside this walkthrough:', file); return; }
    // Back from such a screen to the step on show.
    if (idx === cur) { if (here && DEV[here].file !== file) load(here, file, false); return; }
    if (idx > cur) {
      for (let j = cur + 1; j < idx; j++) if (STEPS[j].kind !== 'screen') { go(j); return; }
    }
    go(idx);
  }

  /* ---------- Tap hints ---------- */
  const HINT_CSS = '@keyframes wfHint{0%,100%{outline-color:var(--color-orange-300,#f5b45a)}55%{outline-color:color-mix(in oklch,var(--color-orange-300,#f5b45a) 30%,transparent)}}' +
    '@keyframes wfPress{0%,100%{transform:none}14%{transform:scale(.955)}30%{transform:scale(1.025)}46%{transform:none}}' +
    '@keyframes wfGlow{0%,12%{box-shadow:0 0 0 0 color-mix(in oklch,var(--color-orange-300,#f5b45a) 75%,transparent)}70%,100%{box-shadow:0 0 0 16px color-mix(in oklch,var(--color-orange-300,#f5b45a) 0%,transparent)}}' +
    '.wf-hint{outline:2.5px solid var(--color-orange-300,#f5b45a)!important;outline-offset:-2.5px!important;animation:wfHint 1.6s ease-in-out infinite!important}' +
    '@media (prefers-reduced-motion:reduce){.wf-hint{animation:wfHint 1.6s ease-in-out infinite!important}}';
  const BEAT = 1600;
  const syncDelay = () => -(Date.now() % BEAT) + 'ms';
  function markHint(d: Dev, el: HTMLElement | null) {
    if (d.hintEl === el) return;
    if (d.hintEl) try { d.hintEl.classList.remove('wf-hint'); d.hintEl.style.removeProperty('animation-delay'); } catch (e) { /* detached */ }
    d.hintEl = el || null;
    if (el) {
      const doc = el.ownerDocument;
      if (!doc.getElementById('wf-hint-css')) { const st = doc.createElement('style'); st.id = 'wf-hint-css'; st.textContent = HINT_CSS; doc.head.appendChild(st); }
      el.style.setProperty('animation-delay', syncDelay(), 'important');
      el.classList.add('wf-hint');
    }
  }
  function clearHint(d: Dev) { d.hl.classList.remove('on', 'off'); d.pillTarget = null; markHint(d, null); }
  function usable(el: Element | null, d: Dev): el is HTMLElement {
    if (!el || (el as any).disabled || el.getAttribute('aria-disabled') === 'true') return false;
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return false;
    if (r.width * r.height > d.vw * d.vh * 0.45) return false;
    return true;
  }
  function findText(doc: Document, text: string) {
    const els = doc.querySelectorAll('a,button,[role="button"],[data-slot="button"],label,.vp-notif');
    for (let i = 0; i < els.length; i++) { const t = (els[i].textContent || '').replace(/\s+/g, ' ').trim(); if (t.indexOf(text) === 0) return els[i]; }
    return null;
  }
  function nextScreen(): Step | null { for (let i = cur + 1; i < STEPS.length; i++) if (STEPS[i].kind === 'screen') return STEPS[i]; return null; }
  function label(el: HTMLElement) {
    if (el.classList.contains('vp-notif')) return 'the notification';
    if (el.tagName === 'INPUT') return 'her name';
    const t = (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim();
    return t.length > 34 ? t.slice(0, 32) + '…' : t;
  }
  function hintTick() {
    const s = STEPS[cur]; if (!s || s.kind !== 'screen') return;
    const d = DEV[s.device!], f = d.front;
    let doc: Document | null;
    try { doc = f && f.contentDocument; } catch (e) { doc = null; }
    if (!doc || !doc.body || d.loading) return;
    revealTick(s, d, doc);
    let target: HTMLElement | null = null;
    const nx = s.tap === 'anywhere' ? null : nextScreen();
    if (nx) {
      const want = screenKey(nx.file);
      const links = Array.prototype.filter.call(doc.querySelectorAll('a[href]'), (a: Element) => screenKey(a.getAttribute('href')) === want && usable(a, d)) as HTMLElement[];
      if (s.pick) links.sort((a, b) => Number((b.textContent || '').indexOf(s.pick!) >= 0) - Number((a.textContent || '').indexOf(s.pick!) >= 0));
      target = links[0] || null;
    }
    if (!target && s.adv) { const av = doc.querySelector(s.adv); if (usable(av, d)) target = av; }
    let named = '';
    if (!target && s.hints) for (let i = s.hints.length - 1; i >= 0 && !target; i--) {
      const h = s.hints[i], el = h.sel ? doc.querySelector(h.sel) : findText(doc, h.text!);
      if (usable(el, d)) { target = el; named = h.label || ''; }
    }
    if (!target && s.tap !== 'anywhere') { const nf = doc.querySelector('.vp-notif'); if (usable(nf, d)) target = nf; }

    const nxEl = $('nx'), last = cur === lastScreen();
    if (target) {
      const lbl = named || label(target), verb = s.device === 'mac' ? 'Click' : 'Tap';
      $('nxT').innerHTML = 'Next: ' + verb + ' <b>' + (named || lbl === 'the notification' || lbl === 'her name' ? esc(lbl) : '“' + esc(lbl) + '”') + '</b>';
      nxEl.classList.remove('stuck');
    } else if (!last) {
      $('nxT').innerHTML = s.next ? 'Next: <b>' + esc(s.next) + '</b>' : 'Explore the screen';
      nxEl.classList.toggle('stuck', Date.now() - stepStart > 7000);
    } else {
      $('nxT').innerHTML = 'End of the flow';
      $('goT').textContent = 'Finish'; nxEl.classList.toggle('stuck', Date.now() - stepStart > 2500);
    }

    if (!opts.hints || !target) { clearHint(d); return; }
    const r = target.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let inView = cx > 0 && cy > 0 && cx < d.vw && cy < d.vh;
    if (inView) {
      const hit = doc.elementFromPoint(Math.max(1, Math.min(d.vw - 1, cx)), Math.max(1, Math.min(d.vh - 1, cy)));
      const via = hit && hit.closest && hit.closest('a[href]');
      if (hit && hit !== target && !target.contains(hit) && !hit.contains(target) && !(via && screenKey(via.getAttribute('href')))) inView = false;
    }
    if (!inView) {
      d.pillTarget = target;
      d.pill.classList.toggle('up', cy < 0);
      (d.pill.querySelector('span') as HTMLElement).textContent = 'Scroll to “' + label(target) + '”';
      markHint(d, null);
      d.hl.classList.remove('on'); d.hl.classList.add('off');
      return;
    }
    d.pillTarget = null;
    markHint(d, target);
    d.hl.classList.remove('off'); d.hl.classList.add('on');
  }
  /* Bring a step's closing action into view once it has appeared and settled, if a scrolling chat cuts it off
     (VS06b: "Go to Waffles' home" lands just below the chat as the booking card finishes animating in). */
  let revealedAt = -1;
  function revealTick(s: Step, d: Dev, doc: Document) {
    if (!s.reveal || revealedAt === cur) return;
    const found = findText(doc, s.reveal);
    if (!found || !usable(found, d)) return;
    const el = found as HTMLElement & { __wfSeen?: number };
    if (!el.__wfSeen) { el.__wfSeen = Date.now(); return; }
    if (Date.now() - el.__wfSeen < 900) return;
    revealedAt = cur;
    const w = doc.defaultView!;
    let c = el.parentElement;
    while (c && !(/(auto|scroll)/.test(w.getComputedStyle(c).overflowY) && c.scrollHeight > c.clientHeight)) c = c.parentElement;
    if (!c) return;
    const below = el.getBoundingClientRect().bottom + 20 - c.getBoundingClientRect().bottom;
    if (below > 0) c.scrollBy({ top: below, behavior: reduce ? 'auto' : 'smooth' });
  }
  function lastScreen() { for (let i = STEPS.length - 1; i >= 0; i--) if (STEPS[i].kind === 'screen') return i; return -1; }

  /* ---------- Cards ---------- */
  const CARDS: Record<string, string> = { title: 'cTitle', chapter: 'cChap', cut: 'cCut', scene: 'cScene', end: 'cEnd' };
  function showCard(kind: string | null) {
    Object.keys(CARDS).forEach((k) => { const c = $(CARDS[k]); if (k === kind) { c.classList.remove('on'); void c.offsetWidth; c.classList.add('on'); } else c.classList.remove('on'); });
  }
  function fillChapter(s: Step) {
    const c = CH[s.ch!];
    $('chK').textContent = s.k!; $('chT').textContent = c.t; $('chP').textContent = s.p!;
    $('chImg').style.backgroundImage = 'url("' + s.img + '")';
    $('chM').innerHTML = (s.meta || []).map((m) => '<span class="chip">' + ICON[m[0]] + esc(m[1]) + '</span>').join('');
  }
  function fillCut(s: Step) {
    $('cutK').textContent = s.k!;
    $('cutL').innerHTML = s.lines!.map((l, i) => { const soft = l.charAt(0) === '|'; return '<span' + (soft ? ' class="soft"' : '') + ' style="transition-delay:' + (0.25 + i * 0.55) + 's">' + esc(soft ? l.slice(1) : l) + '</span>'; }).join('');
    $('cutImg').style.backgroundImage = 'url("' + s.img + '")';
    $('cutImg').style.backgroundPosition = s.pos || ''; ($('cutImg').parentNode as HTMLElement).classList.toggle('wide', !!s.wide);
    const dv = (k?: Device) => (k === 'mac' ? ICON.laptop : k === 'tablet' ? ICON.tablet : ICON.phone), nm = (k?: Device) => (k === 'mac' ? 'Laptop' : k === 'tablet' ? 'Tablet' : 'Phone');
    $('cutH').innerHTML = s.from === s.to ? dv(s.to) + '<span>Still on her ' + nm(s.to).toLowerCase() + '</span>' : dv(s.from) + '<span>' + nm(s.from) + '</span><span class="ar"></span>' + dv(s.to) + '<span>' + nm(s.to) + '</span>';
    const v = $('cutVid') as HTMLVideoElement;
    if (s.video) { v.src = s.video; v.style.display = 'block'; v.currentTime = 0; v.play().catch(() => {}); }
    else { v.pause(); v.removeAttribute('src'); v.style.display = 'none'; }
  }
  function fillScene(s: Step) {
    $('scK').textContent = s.k!; $('scT').textContent = s.t!; $('scP').textContent = s.p!;
    const bl = $('bleed'), bt = $('beats'); bl.innerHTML = ''; bt.innerHTML = '';
    const shots = s.shots!;
    let k = 0;
    const beat = (i: number) => { k = i; Array.prototype.forEach.call(bl.children, (e: Element, j: number) => e.classList.toggle('on', j === i)); Array.prototype.forEach.call(bt.children, (e: Element, j: number) => e.classList.toggle('on', j === i)); };
    const restartBeats = () => { clearInterval(sceneT); sceneT = window.setInterval(() => beat((k + 1) % shots.length), 3800); };
    shots.forEach((sh, i) => {
      const p = document.createElement('div'); p.className = 'ph'; p.style.backgroundImage = 'url("' + sh[0] + '")'; bl.appendChild(p);
      if (shots.length > 1) { const b = document.createElement('button'); b.type = 'button'; b.textContent = sh[1]; b.onclick = () => { beat(i); restartBeats(); }; bt.appendChild(b); }
    });
    beat(0); if (shots.length > 1) restartBeats();
  }

  /* ---------- Caption ---------- */
  function caption(s: Step) {
    const c = $('cap'); c.classList.remove('on');
    later(() => {
      const dv = s.device === 'mac' ? ICON.laptop + 'MacBook Air' : s.device === 'tablet' ? ICON.tablet + 'iPad' : ICON.phone + 'iPhone';
      $('capEye').innerHTML = '<span>' + esc(CH[s.ch!].n + ' · ' + s.eye) + '</span><span class="dv">' + dv + '</span>';
      $('capT').textContent = s.t!; $('capP').textContent = s.p!;
      $('nxT').innerHTML = s.next ? 'Next: <b>' + esc(s.next) + '</b>' : '';
      $('goT').textContent = 'Continue';
      $('nx').classList.remove('stuck');
      void c.offsetWidth; c.classList.add('on');
    }, cur >= 0 ? 260 : 0);
  }

  /* ---------- Navigation ---------- */
  function go(i: number) {
    if (i < 0 || i >= STEPS.length) return;
    const prevKind = cur >= 0 ? STEPS[cur].kind : null;
    const s = STEPS[i]; cur = i; stepStart = Date.now();
    clearInterval(sceneT);
    closeOverlays();
    body.className = body.className.replace(/\bk-\w+/g, '').trim() + ' k-' + s.kind;
    body.classList.toggle('letterbox', s.kind === 'cut' || s.kind === 'scene');
    setAmb(s.bg, s.kind === 'screen' ? '50%' : '75%');

    if (s.kind === 'screen') {
      showCard(null);
      const dev = s.device!, others = DEVICES.filter((k) => k !== dev);
      const fromCard = prevKind && prevKind !== 'screen';
      const delay = others.some((k) => DEV[k].shown) ? 520 : (fromCard && dev === 'mac' ? (LIFT ? 200 : 420) : 0);
      others.forEach(devOut);
      if (dev === 'mac') { $('clock').textContent = s.clock || ''; $('url').textContent = s.url || 'acme.com'; }
      const d = DEV[dev];
      if (!d.shown) d.screen.classList.remove('awake');
      load(dev, s.file!, false);
      later(() => { if (cur === i) devIn(dev); }, delay);
      others.forEach((k) => warmOther(i, k));
      prefetchAhead(i);
      caption(s);
    } else {
      DEVICES.forEach(devOut);
      $('cap').classList.remove('on');
      if (s.kind === 'chapter') fillChapter(s);
      if (s.kind === 'cut') fillCut(s);
      if (s.kind === 'scene') fillScene(s);
      showCard(s.kind);
      decodeAhead(i);
      // warm up the next screen's device while the card is showing
      const nx = STEPS[i + 1];
      if (nx && nx.kind === 'screen') later(() => { if (cur === i) load(nx.device!, nx.file!, false); }, 900);
    }
    renderChrome(); renderNotes();
    try { history.replaceState(null, '', '#' + (i + 1)); } catch (e) { /* sandboxed */ }
  }
  /* Prefetch the next screens' HTML and images into the browser cache while this one is on show,
     so a tap only has to render the next screen, not download it. */
  const prefetched = new Set<string>();
  function prefetchUrl(url: string, as: string) {
    if (prefetched.has(url)) return; prefetched.add(url);
    const l = document.createElement('link'); l.rel = 'prefetch'; l.href = url; l.as = as; document.head.appendChild(l);
  }
  /* Decode the next steps' ambient, chapter and scene photos ahead of time, so switching the
     blurred background (or showing a card) does not stall on decoding a large image. */
  const decoded = new Set<string>();
  const keep: HTMLImageElement[] = [];
  function decodeAhead(i: number) {
    for (let j = i + 1; j <= i + 3 && j < STEPS.length; j++) {
      const s = STEPS[j];
      [AMBIENT ? s.bg : '', s.img, ...(s.shots || []).map((x) => x[0])].forEach((src) => {
        if (!src || decoded.has(src)) return; decoded.add(src);
        const im = new Image(); im.src = src; keep.push(im); im.decode().catch(() => {});
      });
    }
  }
  function prefetchAhead(i: number) {
    decodeAhead(i);
    let n = 0;
    for (let j = i + 1; j < STEPS.length && n < 2; j++) {
      const s = STEPS[j]; if (s.kind !== 'screen' || !s.file || prefetched.has(s.file)) { if (s.kind === 'screen') n++; continue; }
      n++;
      const file = s.file;
      prefetched.add(file);
      fetch(file).then((r) => r.text()).then((html) => {
        const dir = file.slice(0, file.lastIndexOf('/') + 1);
        (html.match(/(?:src|href)="(img\/[^"]+)"/g) || []).forEach((m) => prefetchUrl(dir + m.replace(/^(?:src|href)="|"$/g, ''), 'image'));
      }).catch(() => {});
    }
  }

  /* Load the other device's next screen in the background so it is ready before its entrance. */
  function warmOther(i: number, k: Device) {
    for (let j = i + 1; j < STEPS.length; j++) {
      const n = STEPS[j];
      if (n.kind === 'screen' && n.device === k) {
        later(() => { if (cur === i && !DEV[k].shown) load(k, n.file!, false); }, 1500);
        return;
      }
    }
  }
  function next() { if (cur < STEPS.length - 1) go(cur + 1); }
  function prev() { if (cur > 0) go(cur - 1); }

  /* ---------- Chrome ---------- */
  function stepTitle(s: Step) { return s.kind === 'screen' ? s.t : s.kind === 'chapter' ? CH[s.ch!].t : s.kind === 'cut' ? s.k : s.t; }
  const progBtns: HTMLButtonElement[] = [];
  (function buildProg() {
    const p = $('prog'); p.innerHTML = '';
    // The ticks sit on a track that slides inside a fixed-width window, so the current step stays centred
    // however many steps the story has; the window fades out at both ends into the arrows.
    const track = document.createElement('div'); track.className = 'prog-track'; p.appendChild(track);
    let group: HTMLElement | null = null, gch: number | string | null = null;
    STEPS.forEach((s, i) => {
      const ch = s.ch === undefined ? (s.kind === 'title' ? 't' : 'e') : s.ch;
      if (ch !== gch) { group = document.createElement('div'); group.className = 'ch'; track.appendChild(group); gch = ch; }
      const b = document.createElement('button'); b.type = 'button'; b.innerHTML = '<i></i>';
      if (s.kind !== 'screen') b.classList.add('sc');
      b.setAttribute('aria-label', (i + 1) + '. ' + stepTitle(s));
      b.onclick = () => go(i);
      b.onmouseenter = () => tip(b, stepTitle(s) || ''); b.onmouseleave = () => tip(null);
      group!.appendChild(b); progBtns.push(b);
    });
  })();
  function tip(el: HTMLElement | null, text?: string) {
    const t = $('tip'); if (!el) { t.classList.remove('on'); return; }
    const r = el.getBoundingClientRect(); t.textContent = text || ''; t.style.left = (r.left + r.width / 2) + 'px'; t.style.top = (r.top - 40) + 'px'; t.classList.add('on');
  }
  /* Slide the tick track so the current step sits in the middle of the timeline window. */
  function placeProg(animate: boolean) {
    const p = $('prog'), track = p.firstElementChild as HTMLElement | null, b = progBtns[cur];
    if (!track || !b) return;
    const vw = p.clientWidth, tw = track.scrollWidth, over = tw > vw + 1;
    let x = (vw - tw) / 2;
    if (over) { const cx = b.offsetLeft + b.offsetWidth / 2; x = Math.min(0, Math.max(vw - tw, vw / 2 - cx)); }
    track.style.transition = animate ? '' : 'none';
    track.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
    p.classList.toggle('over', over);
    p.classList.toggle('at-start', over && x > -2);
    p.classList.toggle('at-end', over && x < vw - tw + 2);
    if (!animate) { void track.offsetWidth; track.style.transition = ''; }
  }
  on(window, 'resize', () => placeProg(false));
  let progPlaced = false, flowNamed = false;
  function renderChrome() {
    progBtns.forEach((b, j) => { b.classList.toggle('cur', j === cur); b.classList.toggle('done', j < cur); });
    placeProg(progPlaced); progPlaced = true;
    ($('prev') as HTMLButtonElement).disabled = cur <= 0; ($('next') as HTMLButtonElement).disabled = cur >= STEPS.length - 1;
    const s = STEPS[cur], screens = STEPS.filter((x) => x.kind === 'screen'), n = screens.indexOf(s);
    $('where').innerHTML = s.ch !== undefined ? '<b>' + esc(CH[s.ch].t) + '</b>' + (n >= 0 ? '  ·  Screen ' + (n + 1) + ' of ' + screens.length : '') : '';
    ($('bStart') as HTMLButtonElement).disabled = cur <= 0;
    // Top-left title follows the flow the story is in, with its stage (Stage 1 · Vet Finder ... Stage 2 · Spec/ER).
    const fi = Math.max(s.ch !== undefined ? FLOWS.findIndex((f) => f.ch.indexOf(s.ch!) >= 0) : 0, 0), name = 'Stage ' + FLOWS[fi].stage + ' · ' + FLOWS[fi].n, fn = $('flowName');
    if (fn.textContent !== name) {
      if (!flowNamed) fn.textContent = name;
      else { fn.classList.add('swap'); later(() => { fn.textContent = name; fn.classList.remove('swap'); }, 260); }
    }
    flowNamed = true;
  }
  function renderNotes() {
    const s = STEPS[cur], up = STEPS[cur + 1];
    let h = '<h4>' + (cur + 1) + ' of ' + STEPS.length + (s.ch !== undefined ? ' · ' + esc(CH[s.ch].t) : '') + '</h4><h3>' + esc(stepTitle(s)) + '</h3>';
    h += s.notes ? '<ul>' + s.notes.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '';
    if (up) h += '<div class="up">Up next: ' + esc(stepTitle(up)) + '</div>';
    $('notes').innerHTML = h;
  }
  /* ---------- Overview: chapters as an accordion, screens as miniature devices ----------
     Ported line for line from the presentation artifact (version 1796400653-db95).
     Screen images in mini/ are pre-rendered at exactly 2x their on-screen size (sharp on retina).
     The device frames scale; the screen images do not, so the browser never resamples them. */
  const OV = { ph: 340, mw: 480 };
  let ovOpen: string | null = null, ovFlows: Record<number, boolean> = { 0: true };
  function mini(file: string) {
    const n = file.replace('.dc.html', ''), m = MINI[n], src = (x: string) => 'mini/' + x + '.png';
    if (!m) return '';
    if (m.d === 'p') {
      const k = OV.ph / 876, W = 422 * k, H = 876 * k;
      let sc: string;
      if (m.t) sc = '<img src="' + src(n + '_t') + '" alt="" decoding="async" style="top:0;height:' + m.t * k + 'px"><div class="mi-sc" style="top:' + m.t * k + 'px;height:' + m.h! * k + 'px"><img src="' + src(n + '_m') + '" alt="" decoding="async" style="height:' + m.mh! * k + 'px"></div><img src="' + src(n + '_b') + '" alt="" decoding="async" style="top:' + (m.t + m.h!) * k + 'px;height:' + m.b! * k + 'px">';
      else sc = '<img src="' + src(n) + '" alt="" decoding="async" style="top:0;height:' + 844 * k + 'px">';
      return '<span class="dvw" style="width:' + W + 'px;height:' + H + 'px"><span class="mi-frame" style="transform:scale(' + k + ')"><i class="pb" style="left:-3px;top:178px;height:34px"></i><i class="pb" style="left:-3px;top:244px;height:64px"></i><i class="pb" style="left:-3px;top:322px;height:64px"></i><i class="pb" style="right:-3px;top:270px;height:104px"></i><span class="body"><span class="bz"></span></span></span>' +
        '<span class="mi-scr" style="left:' + 16 * k + 'px;top:' + 16 * k + 'px;width:' + 390 * k + 'px;height:' + 844 * k + 'px;border-radius:' + 54 * k + 'px">' + sc + '<i class="mi-isl" style="top:' + 11 * k + 'px;width:' + 126 * k + 'px;height:' + 37 * k + 'px;margin-left:' + -63 * k + 'px;border-radius:' + 20 * k + 'px"></i></span></span>';
    }
    if (m.d === 't') {
      // iPad, landscape: a 1194x834 screen in a 28px aluminium-and-glass frame (1250x890).
      const k = 420 / 1250, W = 1250 * k, H = 890 * k;
      return '<span class="dvw" style="width:' + W + 'px;height:' + H + 'px"><span class="mi-tab" style="border-radius:' + 46 * k + 'px;padding:' + 3 * k + 'px"><span class="bz" style="border-radius:' + 43 * k + 'px"></span></span>' +
        '<span class="mi-scr" style="left:' + 28 * k + 'px;top:' + 28 * k + 'px;width:' + 1194 * k + 'px;height:' + 834 * k + 'px;border-radius:' + 18 * k + 'px"><img src="' + src(n) + '" alt="" decoding="async" style="top:0;height:' + 834 * k + 'px"></span></span>';
    }
    const q = OV.mw / 1770, pg = m.H! > 852 ? '<div class="mi-sc" style="top:' + 80 * q + 'px;height:' + 852 * q + 'px"><img src="' + src(n) + '" alt="" decoding="async" style="height:' + m.H! * q + 'px"></div>' : '<img src="' + src(n) + '" alt="" decoding="async" style="top:' + 80 * q + 'px;height:' + 852 * q + 'px">';
    return '<span class="dvw" style="width:' + 1770 * q + 'px;height:' + 1150 * q + 'px"><span class="mi-scr" style="left:' + 164.5 * q + 'px;top:' + 109 * q + 'px;width:' + 1440 * q + 'px;height:' + 932 * q + 'px"><img src="' + src(n + '_c') + '" alt="" decoding="async" style="top:0;height:' + 80 * q + 'px">' + pg + '</span>' +
      '<img class="mi-lid" src="img/mac-lid.png" alt="" style="top:0;width:' + 1770 * q + 'px;height:' + 1101 * q + 'px"><img class="mi-base" src="img/mac-base.png" alt="" style="top:' + 1101 * q + 'px;width:' + 1770 * q + 'px;height:' + 49 * q + 'px"></span>';
  }
  /* One line of story per chapter, taken from the chapter's own narrative card */
  function storyLine(c: number) {
    for (let i = 0; i < STEPS.length; i++) { const s = STEPS[i]; if (s.ch !== c) continue;
      if (s.kind === 'chapter' && s.p) return s.p;
      if (s.kind === 'cut' && s.lines) return s.lines.map((l) => l.replace(/^\|/, '')).join(' '); }
    return '';
  }
  /* Scroll indicators: shown briefly when a chapter opens (as macOS/iOS do), and while scrolling */
  type Scroller = HTMLElement & { _bar?: HTMLElement; _pos?: () => void; _show?: (ms: number) => void };
  function scrollBars(root: HTMLElement) {
    root.querySelectorAll<Scroller>('.mi-sc').forEach((sc) => {
      const bar = document.createElement('i'); let t: number | undefined; bar.className = 'mi-bar'; sc.parentNode!.appendChild(bar); sc._bar = bar;
      sc._pos = () => { if (!sc.scrollHeight || !sc.clientHeight) return; const r = sc.clientHeight / sc.scrollHeight; if (r >= 1) { bar.style.display = 'none'; return; } bar.style.display = ''; const h = Math.max(18, sc.clientHeight * r); bar.style.height = h + 'px'; bar.style.top = (sc.offsetTop + 4 + (sc.clientHeight - h - 8) * (sc.scrollTop / (sc.scrollHeight - sc.clientHeight))) + 'px'; };
      sc._show = (ms: number) => { sc._pos!(); bar.classList.add('live'); cancel(t); t = later(() => bar.classList.remove('live'), ms); };
      sc.addEventListener('scroll', () => { sc._show!(900); }, { passive: true });
      const im = sc.querySelector('img'); if (im && !im.complete) im.addEventListener('load', sc._pos);
    });
  }
  function flashBars(row: Element | null) { if (!row) return; row.querySelectorAll<Scroller>('.mi-sc').forEach((sc) => { if (sc._show) sc._show(1300); }); }
  function miniDraft(dev: Device) {
    const lbl = '<span class="mi-draft">In design</span>';
    if (dev === 'phone') {
      const k = OV.ph / 876;
      return '<span class="dvw" style="width:' + 422 * k + 'px;height:' + 876 * k + 'px"><span class="mi-frame" style="transform:scale(' + k + ')"><i class="pb" style="left:-3px;top:178px;height:34px"></i><i class="pb" style="left:-3px;top:244px;height:64px"></i><i class="pb" style="left:-3px;top:322px;height:64px"></i><i class="pb" style="right:-3px;top:270px;height:104px"></i><span class="body"><span class="bz"></span></span></span>' +
        '<span class="mi-scr dr" style="left:' + 16 * k + 'px;top:' + 16 * k + 'px;width:' + 390 * k + 'px;height:' + 844 * k + 'px;border-radius:' + 54 * k + 'px">' + lbl + '<i class="mi-isl" style="top:' + 11 * k + 'px;width:' + 126 * k + 'px;height:' + 37 * k + 'px;margin-left:' + -63 * k + 'px;border-radius:' + 20 * k + 'px"></i></span></span>';
    }
    const q = OV.mw / 1770;
    return '<span class="dvw" style="width:' + 1770 * q + 'px;height:' + 1150 * q + 'px"><span class="mi-scr dr" style="left:' + 164.5 * q + 'px;top:' + 109 * q + 'px;width:' + 1440 * q + 'px;height:' + 932 * q + 'px">' + lbl + '</span>' +
      '<img class="mi-lid" src="img/mac-lid.png" alt="" style="top:0;width:' + 1770 * q + 'px;height:' + 1101 * q + 'px"><img class="mi-base" src="img/mac-base.png" alt="" style="top:' + 1101 * q + 'px;width:' + 1770 * q + 'px;height:' + 49 * q + 'px"></span>';
  }
  /* Chapters of a flow, in one shape for real and placeholder flows */
  type OvChapter = { key: string; c?: number; t: string; img: string; story: string; draft?: boolean; items: (number | Device)[] };
  function flowChapters(f: Flow, fi: number): OvChapter[] {
    return f.ch.map((c, ci) => {
      if (f.draft) { const d = c as DraftChapter; return { key: 'f' + fi + '-' + ci, t: d.t, img: d.img, story: 'Screens appear here once this flow is signed off.', draft: true, items: d.items }; }
      const n = c as number, idx: number[] = []; STEPS.forEach((s, i) => { if (s.ch === n && s.kind === 'screen') idx.push(i); });
      return { key: 'c' + n, c: n, t: CH[n].t, img: CH[n].img, story: storyLine(n), items: idx };
    });
  }
  function buildOverview() {
    /* Every flow is a dropdown, even when there is only one: pick a flow, then a chapter, then a screen. */
    const curCh = STEPS[cur] && STEPS[cur].ch, chev = '<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>';
    let out = '';
    if (ovOpen === null) ovOpen = '';
    FLOWS.forEach((f, fi) => {
      const chs = flowChapters(f, fi), nScr = f.draft ? 0 : chs.reduce((a, c) => a + c.items.length, 0);
      const fo = !!ovFlows[fi];
      out += '<div class="ov-fwrap' + (fo ? ' open' : '') + (f.draft ? ' draft' : '') + '"><button class="ov-flow" type="button" data-f="' + fi + '" aria-expanded="' + fo + '"><span><i></i><b>Stage ' + f.stage + ' · ' + esc(f.n) + '</b>' + (f.draft ? '<em class="ov-pill">In design</em>' : '') + '</span><span>' + chs.length + (chs.length === 1 ? ' chapter · ' : ' chapters · ') + (f.draft ? 'screens in design' : nScr + ' screens') + '<span class="ov-tog" aria-hidden="true">' + chev + '</span></span></button><div class="ov-fbody"><div>';
      chs.forEach((ch, ci) => {
        const open = ovOpen === ch.key, here = !ch.draft && curCh === ch.c;
        const strip = ch.draft
          ? (ch.items as Device[]).map((d, j) => '<span class="ov-it draft" style="transition-delay:' + (j * 45) + 'ms"><span class="st">' + miniDraft(d) + '</span><span class="cap"><b>Screen in design</b>' + (d === 'mac' ? 'MacBook Air' : 'iPhone') + '</span></span>').join('')
          : (ch.items as number[]).map((i, j) => { const s = STEPS[i]; return '<button class="ov-it' + (i === cur ? ' cur' : '') + '" type="button" data-i="' + i + '" style="transition-delay:' + (j * 45) + 'ms"><span class="st">' + mini(s.file!) + '</span><span class="cap"><b>' + esc(s.t) + '</b>' + (s.device === 'mac' ? 'MacBook Air' : s.device === 'tablet' ? 'iPad' : 'iPhone') + '</span></button>'; }).join('');
        out += '<div class="ov-row' + (open ? ' open' : '') + '"><button class="ov-chb" type="button" data-k="' + ch.key + '" aria-expanded="' + open + '"><span class="ph" style="background-image:url(\'' + ch.img + '\')"></span><span>' + (here ? '<span class="ov-here">You are here</span>' : '') + '<b>' + esc(ch.t) + '</b><small>Chapter ' + (ci + 1) + ' · ' + (ch.draft ? 'in design' : ch.items.length + ' screens') + '</small><span class="ov-story">' + esc(ch.story) + '</span></span><span class="ov-tog" aria-hidden="true">' + chev + '</span></button>' +
          '<div class="ov-body"><div><div class="ov-strip">' + strip + '</div></div></div></div>';
      });
      out += '</div></div></div>';
    });
    $('ovBody').innerHTML = out;
    $('ovBody').querySelectorAll<HTMLElement>('.ov-flow').forEach((b) => { b.onclick = () => {
      const f = +b.dataset.f!, w = b.parentNode as HTMLElement; ovFlows[f] = !ovFlows[f];
      w.classList.toggle('open', ovFlows[f]); b.setAttribute('aria-expanded', String(ovFlows[f]));
      if (ovFlows[f]) later(() => { const o = $('overview'), t = b.getBoundingClientRect().top; if (t > innerHeight * 0.45) o.scrollBy({ top: t - 60, behavior: 'smooth' }); flashBars(w.querySelector('.ov-row.open')); }, 620);
    }; });
    $('ovBody').querySelectorAll<HTMLElement>('.ov-chb').forEach((b) => { b.onclick = () => {
      const k = b.dataset.k!; ovOpen = ovOpen === k ? '' : k;
      $('ovBody').querySelectorAll<HTMLElement>('.ov-chb').forEach((x) => { const on = x.dataset.k === ovOpen; (x.parentNode as HTMLElement).classList.toggle('open', on); x.setAttribute('aria-expanded', String(on)); });
      if (ovOpen) later(() => flashBars(b.parentNode as Element), 450);
      if (ovOpen) later(() => { const r = b.parentNode as HTMLElement, o = $('overview'), rb = r.getBoundingClientRect(); const d = rb.top < 80 ? rb.top - 80 : rb.bottom > innerHeight - 40 ? Math.min(rb.bottom - innerHeight + 60, rb.top - 90) : 0; if (d) o.scrollBy({ top: d, behavior: 'smooth' }); }, 620);
    }; });
    $('ovBody').querySelectorAll<HTMLElement>('button.ov-it').forEach((b) => { b.onclick = () => { toggleOverview(false); go(+b.dataset.i!); }; });
    scrollBars($('ovBody'));
    const c0 = $('ovBody').querySelector<HTMLElement>('.ov-it.cur'); if (c0) { const st = c0.parentNode as HTMLElement; st.scrollLeft = Math.max(0, c0.offsetLeft - (st.clientWidth - c0.offsetWidth) / 2); }
  }
  function toggleOverview(force?: boolean) {
    const o = $('overview'), show = force === undefined ? !o.classList.contains('on') : force;
    if (show) { ovFlows = {}; ovOpen = ''; buildOverview(); o.scrollTop = 0; }
    o.classList.toggle('on', show);
    if (show) later(() => flashBars($('ovBody').querySelector('.ov-row.open')), 500);
  }
  function closeOverlays() { toggleOverview(false); $('finish').classList.remove('on'); }
  function setOpt(k: 'hints' | 'notes', v: boolean) {
    opts[k] = v;
    if (k === 'hints') { if (!v) DEVICES.forEach((k2) => clearHint(DEV[k2])); toast(v ? 'Tap hints on' : 'Tap hints off'); }
    if (k === 'notes') { $('bNotes').classList.toggle('on', v); $('bNotes').setAttribute('aria-pressed', String(v)); $('notes').classList.toggle('on', v); layout(); }
  }
  function fullscreen() {
    const de = document.documentElement as any, dd = document as any;
    if (!document.fullscreenElement) { (de.requestFullscreen || de.webkitRequestFullscreen || function () {}).call(de); }
    else { (document.exitFullscreen || dd.webkitExitFullscreen).call(document); }
  }
  function replay() { const s = STEPS[cur]; if (s && s.kind === 'screen') { stepStart = Date.now(); load(s.device!, s.file!, true); } }
  function setFinish(k: string, v: string) {
    body.dataset[k] = v; store(k, v);
    document.querySelectorAll<HTMLElement>('.pop .row[data-k="' + k + '"] .sw').forEach((b) => b.classList.toggle('on', b.dataset.v === v));
  }

  function onKey(e: KeyboardEvent) {
    if (e.metaKey || e.ctrlKey || e.altKey) return false;
    const k = e.key;
    if ($('overview').classList.contains('on')) {
      if (k === 'Escape' || k === 'g' || k === 'G') { toggleOverview(false); return true; }
      return k === 'ArrowRight' || k === 'ArrowLeft' || k === 'Home' || k === 'End' || k === 'PageUp' || k === 'PageDown';
    }
    if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && STEPS[cur] && STEPS[cur].kind !== 'screen')) { next(); return true; }
    if (k === 'ArrowLeft' || k === 'PageUp') { prev(); return true; }
    if (k === 'Home') { go(0); return true; }
    if (k === 'End') { go(STEPS.length - 1); return true; }
    if (k === 'g' || k === 'G') { toggleOverview(); return true; }
    if (k === 'n' || k === 'N') { setOpt('notes', !opts.notes); return true; }
    if (k === 'f' || k === 'F') { fullscreen(); return true; }
    if (k === 'r' || k === 'R') { replay(); return true; }
    if (k === 'Escape') { closeOverlays(); return true; }
    return false;
  }
  on(document, 'keydown', (e: KeyboardEvent) => { if (onKey(e)) e.preventDefault(); });

  function wakeChrome() {
    body.classList.remove('idle'); cancel(idleT);
    idleT = later(() => { if (STEPS[cur] && STEPS[cur].kind !== 'title' && !$('overview').classList.contains('on') && !$('finish').classList.contains('on')) body.classList.add('idle'); }, 3200);
  }
  on(document, 'mousemove', wakeChrome, { passive: true });
  on(document, 'keydown', wakeChrome);

  on($('prev'), 'click', prev); on($('next'), 'click', next);
  on($('begin'), 'click', () => go(1));
  on($('goBtn'), 'click', () => next());

  on($('bNotes'), 'click', () => setOpt('notes', !opts.notes));
  on($('bStart'), 'click', () => go(0));
  on($('bFull'), 'click', fullscreen);
  on($('bFinish'), 'click', (e: Event) => { e.stopPropagation(); $('finish').classList.toggle('on'); });
  on(document, 'click', (e: Event) => { const t = e.target as Element; if (!t.closest('#finish') && !t.closest('#bFinish')) $('finish').classList.remove('on'); });
  /* Narrative slides only (chapter and cut cards): a click anywhere on the slide advances the story. */
  ['cCut', 'cChap'].forEach((id) => on($(id), 'click', (e: Event) => {
    const s = STEPS[cur], t = e.target as Element;
    if (!s || (s.kind !== 'cut' && s.kind !== 'chapter') || !$(id).classList.contains('on')) return;
    if (t.closest('a,button,input,select,textarea')) return;
    next();
  }));
  document.querySelectorAll<HTMLElement>('.pop .sw').forEach((b) => on(b, 'click', () => setFinish((b.parentNode as HTMLElement).dataset.k!, b.dataset.v!)));
  document.querySelectorAll<HTMLElement>('[data-act]').forEach((b) => {
    on(b, 'click', () => { if (b.dataset.act === 'overview') toggleOverview(true); if (b.dataset.act === 'restart') go(0); });
  });
  on($('overview'), 'click', (e: Event) => { if (e.target === $('overview')) toggleOverview(false); });
  on($('ovBack'), 'click', () => toggleOverview(false));
  on($('ovStart'), 'click', () => { toggleOverview(false); go(0); });
  document.querySelectorAll<HTMLElement>('.dock .ib').forEach((b) => { on(b, 'mouseenter', () => tip(b, b.getAttribute('aria-label') || '')); on(b, 'mouseleave', () => tip(null)); });

  setFinish('phone', store('phone') || 'silver'); setFinish('mac', store('mac') || 'silver');
  buildOverview(); layout();
  document.body.style.setProperty('--sync', syncDelay());
  const hintI = window.setInterval(hintTick, 220);
  const start = parseInt((location.hash || '').slice(1), 10);
  go(start >= 1 && start <= STEPS.length ? start - 1 : 0);
  if (reduce) body.classList.add('reduced');

  return () => {
    clearInterval(hintI); clearInterval(sceneT); cancelAnimationFrame(macRaf);
    timers.forEach((id) => clearTimeout(id)); timers.clear();
    offs.forEach((off) => off());
  };
}
