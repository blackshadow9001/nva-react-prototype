import { useEffect } from 'react';
import { startPresentation } from './engine';

/* Markup of the Waffles 2.0 · Stage 1 Vet Finder presentation, ported 1:1 from the source artifact.
   The engine (engine.ts) drives it once mounted: steps, devices, cards, dock, overview, notes, keys. */

const arrowRight = <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
const restartIcon = <svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>;
const chevronDown = <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" /></svg>;

function Ambient() {
  return (
    <>
      <div className="amb" aria-hidden="true"><div className="amb-l" id="ambA"></div><div className="amb-l" id="ambB"></div><div className="amb-glow" id="glow"></div><div className="amb-veil"></div></div>
      <div className="lb t" aria-hidden="true"></div><div className="lb b" aria-hidden="true"></div>
    </>
  );
}

function Phone() {
  return (
    <div className="wrap persp" id="wPhone">
      <div className="dev phone" id="phone">
        <i className="pb pb-act"></i><i className="pb pb-vu"></i><i className="pb pb-vd"></i><i className="pb pb-pwr"></i><i className="pb pb-cam"></i>
        <div className="ph-body"><div className="ph-bezel"><div className="ph-screen screen" id="phoneScreen">
          <iframe className="fr" title="Prototype screen on iPhone"></iframe><iframe className="fr" title="Prototype screen on iPhone"></iframe>
          <div className="hl"><button className="pill" type="button">{chevronDown}<span></span></button></div>
          <div className="island"><i></i></div>
          <div className="glare"></div><div className="wake"></div>
        </div></div></div>
        <div className="contact"></div>
      </div>
    </div>
  );
}

/* iPad (landscape), for the screens Lucy and the vet go through together at the hospital. */
function Tablet() {
  return (
    <div className="wrap persp" id="wTablet">
      <div className="dev tablet" id="tablet">
        <i className="tb-btn tb-top"></i><i className="tb-btn tb-vu"></i><i className="tb-btn tb-vd"></i>
        <div className="tb-body"><div className="tb-bezel"><div className="tb-screen screen" id="tabletScreen">
          <iframe className="fr" title="Prototype screen on iPad"></iframe><iframe className="fr" title="Prototype screen on iPad"></iframe>
          <div className="hl"><button className="pill" type="button">{chevronDown}<span></span></button></div>
          <div className="glare"></div><div className="wake"></div>
        </div><i className="tb-cam"></i></div></div>
        <div className="contact"></div>
      </div>
    </div>
  );
}

function Mac() {
  return (
    <div className="wrap persp" id="wMac">
      <div className="dev mac" id="mac">
        <div className="mlid" id="macLid">
          <div className="mlid-face">
            <div className="mac-screen screen" id="macScreen">
              <div className="menubar"><div className="l"><b>Safari</b><span>File</span><span>Edit</span><span>View</span><span>History</span><span>Bookmarks</span><span>Window</span><span>Help</span></div>
                <div className="r">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#1d1d1f" strokeWidth="1.8" strokeLinecap="round"><path d="M2.5 9.5a14 14 0 0 1 19 0" /><path d="M5.5 12.8a9.5 9.5 0 0 1 13 0" /><path d="M8.6 16a5 5 0 0 1 6.8 0" /><circle cx="12" cy="19" r=".9" fill="#1d1d1f" /></svg>
                  <svg viewBox="0 0 30 16" style={{ width: 27 }}><rect x=".75" y="2.25" width="24.5" height="11.5" rx="3.6" fill="none" stroke="#1d1d1f" strokeOpacity=".45" strokeWidth="1.2" /><rect x="2.6" y="4.1" width="18.6" height="7.8" rx="2" fill="#1d1d1f" /><path d="M27 6v4a2 2 0 0 0 0-4z" fill="#1d1d1f" fillOpacity=".45" /></svg>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#1d1d1f" strokeWidth="1.8"><rect x="3" y="6" width="18" height="5" rx="2.5" /><rect x="3" y="13" width="18" height="5" rx="2.5" /><circle cx="16" cy="8.5" r="1.4" fill="#1d1d1f" /><circle cx="8" cy="15.5" r="1.4" fill="#1d1d1f" /></svg>
                  <span id="clock">{'Wed Nov 11  9:41 AM'}</span>
                </div></div>
              <div className="safari">
                <div className="tl"><i></i><i></i><i></i></div>
                <div className="grp"><svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="14" rx="2.5" /><path d="M9.5 5v14" /></svg><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" /></svg><svg viewBox="0 0 24 24" style={{ opacity: 0.45 }}><path d="M9 18l6-6-6-6" /></svg></div>
                <div className="url"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg><span id="url">acme.com</span></div>
                <div className="grp"><svg viewBox="0 0 24 24"><path d="M12 3v12M8 7l4-4 4 4" /><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" /></svg><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg><svg viewBox="0 0 24 24"><rect x="7.5" y="7.5" width="12" height="12" rx="2.5" /><path d="M4.5 15.5v-9a2 2 0 0 1 2-2h9" /></svg></div>
              </div>
              <div className="vp">
                <iframe className="fr" title="Prototype screen on MacBook Air"></iframe><iframe className="fr" title="Prototype screen on MacBook Air"></iframe>
                <div className="hl"><button className="pill" type="button">{chevronDown}<span></span></button></div>
              </div>
              <div className="wake"></div>
            </div>
            <img className="mlid-img" src="img/mac-lid.png" width="1770" height="1101" alt="" draggable={false} />
          </div>
          <img className="mlid-back" src="img/mac-lid-back.png" width="1770" height="1101" alt="" draggable={false} />
        </div>
        <img className="mbase-img" src="img/mac-base.png" width="1770" height="49" alt="" draggable={false} />
        <div className="contact"></div>
      </div>
    </div>
  );
}

function Caption() {
  return (
    <section className="cap" id="cap" aria-live="polite">
      <div className="eye" id="capEye"></div>
      <h2 id="capT"></h2>
      <p id="capP"></p>
      <div className="nx" id="nx"><span className="pd"></span><span id="nxT"></span><button className="go" id="goBtn" type="button"><span id="goT">Continue</span>{arrowRight}</button></div>
    </section>
  );
}

function Cards() {
  return (
    <>
      {/* Title */}
      <section className="card" id="cTitle" aria-label="Title">
        <div className="cols">
          <div>
            <div className="kicker in">Vet Finder</div>
            <h1 className="hero in d1">Meet<br /><em>Waffles.</em></h1>
            <p className="lede in d2">Ten weeks old, brand new to Lucy’s family and about to meet her first vet. Follow them from a single photo to a care plan, across phone and laptop.</p>
            <div className="acts in d3"><button className="btn" id="begin" type="button">Begin the story{arrowRight}</button><button className="btn ghost" data-act="overview" type="button">All screens</button></div>
          </div>
          <div className="photo p-title in d2"><div className="ph" data-img="meet"></div><div className="tag"><i data-img="snow"></i><div><b>Waffles</b><span>Golden Retriever · 10 weeks</span></div></div></div>
        </div>
      </section>

      {/* Chapter */}
      <section className="card" id="cChap" aria-label="Chapter">
        <div className="cols">
          <div>
            <div className="kicker in d1" id="chK"></div>
            <h1 className="hero in d2" id="chT" style={{ fontSize: 'clamp(64px,8.4vw,136px)' }}></h1>
            <p className="lede in d3" id="chP"></p>
            <div className="meta in d4" id="chM"></div>
            <div className="adv in" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 9l10.5 4.2-4.6 1.5-1.5 4.6z" /><path d="M5.5 3.5v2M3.5 5.5h2M9 3.6l-.8 1.4M3.6 9l1.4-.8" /></svg>Click anywhere to advance</div>
          </div>
          <div className="photo p-chap in d2"><div className="ph" id="chImg"></div></div>
        </div>
      </section>

      {/* Cut scene (device hand-off). A video can replace the photo: set video:'file.mp4' on the step. */}
      <section className="card" id="cCut" aria-label="Cut scene">
        <div className="cols">
          <div>
            <div className="kicker in" id="cutK"></div>
            <p className="lines" id="cutL"></p>
            <div className="handoff in d5" id="cutH"></div>
            <div className="adv in" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 9l10.5 4.2-4.6 1.5-1.5 4.6z" /><path d="M5.5 3.5v2M3.5 5.5h2M9 3.6l-.8 1.4M3.6 9l1.4-.8" /></svg>Click anywhere to advance</div>
          </div>
          <div className="photo p-cut in d1"><div className="ph" id="cutImg"></div><video id="cutVid" muted playsInline style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'none' }}></video></div>
        </div>
      </section>

      {/* Clinic scene */}
      <section className="card" id="cScene" aria-label="In the clinic">
        <div className="bleed" id="bleed"></div>
        <div className="scene-txt">
          <div className="kicker in" id="scK"></div>
          <h1 className="hero in d1" id="scT" style={{ fontSize: 'clamp(52px,6vw,96px)' }}></h1>
          <p className="lede in d2" id="scP"></p>
          <div className="beats in d3" id="beats"></div>
        </div>
      </section>

      {/* End */}
      <section className="card" id="cEnd" aria-label="End">
        <div className="cols">
          <div>
            <div className="kicker in">Back home</div>
            <h1 className="hero in d1" style={{ fontSize: 'clamp(56px,7vw,116px)' }}>Waffles is in <em>good hands.</em></h1>
            <p className="lede in d2">From her first puppy check-up to emergency surgery, and now recovering at home with Mochi beside her. Every step picks up where the last one left off, on whichever device is in hand.</p>
            <div className="acts in d3"><button className="btn" data-act="restart" type="button">{restartIcon}Watch again</button><button className="btn ghost" data-act="overview" type="button">All screens</button></div>
          </div>
          <div className="trio in d2"><div className="photo a"><div className="ph" data-img="meet"></div></div><div className="photo b"><div className="ph" data-img="cozy"></div></div><div className="photo c"><div className="ph" data-img="family"></div></div></div>
        </div>
      </section>
    </>
  );
}

function Chrome() {
  return (
    <>
      <div className="top" id="top"><div className="brand"><b>ACME</b><i></i><span id="flowName">Stage 1 · Vet Finder</span></div><div className="where" id="where"></div></div>
      <nav className="dock" id="dock" aria-label="Presentation controls">
        <button className="ib" id="prev" type="button" aria-label="Previous (←)"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" /></svg></button>
        <div className="prog" id="prog"></div>
        <button className="ib" id="next" type="button" aria-label="Next (→)"><svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" /></svg></button>
        <span className="sep"></span>
        <button className="ib" data-act="overview" type="button" aria-label="All screens (G)"><svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="1.6" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.6" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.6" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.6" /></svg></button>
        <button className="ib" id="bStart" type="button" aria-label="Start over">{restartIcon}</button>
        <button className="ib" id="bNotes" type="button" aria-label="Presenter notes (N)" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg></button>
        <button className="ib" id="bFinish" type="button" aria-label="Device finish"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" /><path d="M12 3.5a8.5 8.5 0 0 0 0 17z" fill="currentColor" /></svg></button>
        <button className="ib" id="bFull" type="button" aria-label="Full screen (F)"><svg viewBox="0 0 24 24"><path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4" /></svg></button>
      </nav>
      <div className="pop" id="finish" role="dialog" aria-label="Device finish">
        <h4>iPhone</h4><div className="row" data-k="phone"><button className="sw" data-v="silver" type="button"><i style={{ background: 'linear-gradient(135deg,#f4f5f6,#b9bcc0)' }}></i>Silver</button><button className="sw" data-v="blue" type="button"><i style={{ background: 'linear-gradient(135deg,#5d6d88,#1b2436)' }}></i>Deep Blue</button><button className="sw" data-v="orange" type="button"><i style={{ background: 'linear-gradient(135deg,#ffb27a,#b9531f)' }}></i>Cosmic Orange</button></div>
      </div>
      <div className="overview" id="overview" role="dialog" aria-label="All screens">
        <button className="ov-back" id="ovBack" type="button" aria-label="Back to the story (Esc)"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6" /></svg></button>
        <div className="ov-in">
          <div className="ov-head"><div><h3>All screens</h3><p className="sub">Every flow, chapter and screen. Open a chapter, scroll any screen, and click one to jump straight to it.</p></div>
            <button className="btn ghost ov-start" id="ovStart" type="button">{restartIcon}Start over</button></div>
          <div id="ovBody"></div>
        </div>
      </div>
      <aside className="notes" id="notes" aria-label="Presenter notes"></aside>
      <div className="tip" id="tip"></div>
      <div className="toast" id="toast" role="status"></div>
      <div className="grain" aria-hidden="true"></div>
    </>
  );
}

export default function Presentation() {
  useEffect(() => startPresentation(), []);
  return (
    <>
      <Ambient />
      <Phone />
      <Mac />
      <Tablet />
      <Caption />
      <Cards />
      <Chrome />
    </>
  );
}
