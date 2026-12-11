// Maakt de promovideo van de escaperoom uit het spel zelf, net als bij Timmy (w3nl/timmy, tools/promo-video.js).
// Playwright speelt korte scènes: een getekende muis gaat naar een klikvlak in een kamer, klikt, en het spel doet wat
// het altijd doet (een gesprek, een close-up, een puzzel die opgelost wordt). De tijd in de pagina is nep (page.clock)
// en alle CSS-animaties staan stil en worden per beeldje op de juiste tijd gezet (Web Animations API, zie sync()),
// zodat elk beeldje precies 1/30 seconde verder is, hoe snel de computer ook is. ffmpeg maakt er een MP4 van:
// 2560×1440, 60 beeldjes per seconde, in het Nederlands, met het eigen geluid van het spel (piepjes, akkoordjes en de
// achtergrondgeluiden per kamer): de Web Audio van het spel speelt in een OfflineAudioContext waarvan de klok de video
// volgt (audioSetup()), die aan het eind wordt gerenderd en als AAC in de video gaat. De stemmen blijven uit (de
// spraak van de browser kun je niet opnemen).
//
// Draai: npm run video:escaperoom (de spelserver start vanzelf; nodig: Playwright met Chromium, en ffmpeg).
//   SCENE=museum   alleen die scène, als contactblad (docs/escaperoom-store/video/blad-museum.jpg, niet committen)
//   PW_CHROMIUM=/pad/naar/chrome   een Chromium die al geïnstalleerd is
// Het spel heeft wat toeval (de reeën, de vogeltjes in het geluid), dus twee keer draaien geeft bijna, maar niet
// precies, hetzelfde filmpje.
const { chromium } = require('@playwright/test');
const { spawn, execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const root = path.join(__dirname, '..', '..'), game = path.join(root, 'src', 'escaperoom');
const out = path.join(root, 'docs', 'escaperoom-store', 'video');
const FILE = 'albertsmaheert-escaperoom.mp4';
const base = 'http://127.0.0.1:4174/escaperoom/', KEY = 'amh-v1';
// De pagina is 1280×720 en wordt op 3× gefilmd: het speelveld is dan zo'n 2830×1590 beeldpunten, het hele venster
// 3840×2160. Dat wordt verkleind naar 2560×1440 (2K), zodat tekst en lijnen scherp zijn (nooit vergroot). 60 beeldjes per
// seconde, net als het spel zelf: de muis, de dieren en de tekst lopen soepel.
const W = 1280, H = 720, SCALE = 3, FPS = 60, OUT_W = 2560, OUT_H = 1440;
const icon = fs.readFileSync(path.join(game, 'icons', 'icon.svg'), 'utf8');

/* Een klikvlak in een kamer: het eerste zichtbare met dit data-hs. */
const hs = (scene, id) => `#sc-${scene} .hit[data-hs="${id}"]`;

// Een scène: hoe lang (seconden), het hoofdstuk en de kamer, de ondertitels (vanaf welke seconde) en wat de muis doet:
// { at, click } klikt op dat moment (de muis gaat er de 0,7 seconde ervoor heen), { at, hover } gaat er alleen heen
// (en laat het label van het klikvlak zien), { at, run } voert iets uit in de pagina. setup draait voor de scène begint.
// Gefilmd wordt het speelveld; met full: true het hele venster van het spel (de folder van de B&B is hoger dan het speelveld).
const SCENES = [
  { id: 'titel', card: 'title', ch: 1, room: 'erf', secs: 4 },
  { id: 'erf', ch: 1, room: 'erf', secs: 10.5,
    cap: [[0, 'Een escaperoom op een echte boerderij in Groningen'], [5.6, 'Los puzzels op met Roelof en Ditty']],
    acts: [{ at: .4, hover: hs('erf', 'ree') }, { at: 1.3, click: hs('erf', 'roelof') }, { at: 4.1, click: '#dialog' },
      { at: 6.6, click: '#dialog' }, { at: 8.6, click: '#modal .opt[data-v="36"]' }] },
  { id: 'stal', ch: 1, room: 'stal', secs: 8, setup: 'Object.assign(S.f, { goot: true, post: true, stalOpen: true, hoefTaken: true, hoef: true, schoft: true, licht: true }); give("zaklamp");',
    cap: [[0, 'Vind de brief van knecht Harm uit 1921']],
    acts: [{ at: .6, hover: hs('stal', 'paardje') }, { at: 1.6, click: hs('stal', 'prins') }, { at: 3.6, click: '#b-read' }] },
  { id: 'zolder', ch: 2, room: 'zolder', secs: 5.5,
    cap: [[0, 'Op de hooizolder, bij de echte B&B-kamers']],
    acts: [{ at: .5, hover: hs('zolder', 'thedema') }, { at: 1.4, hover: hs('zolder', 'alma') }, { at: 2.3, hover: hs('zolder', 'folkerda') },
      { at: 3.4, click: hs('zolder', 'nest') }] },
  { id: 'kamer', ch: 2, room: 'kamer', secs: 5, setup: 'S.kamer = "alma";',
    cap: [[0, 'Met uitzicht op de Martinitoren']],
    acts: [{ at: 1.1, click: hs('kamer', 'kmmartini') }] },
  { id: 'museum', ch: 3, room: 'museum', secs: 7,
    cap: [[0, 'Start de oude trekker in het museum van Roelof']],
    acts: [{ at: .5, hover: hs('museum', 'bascule') }, { at: 1.6, click: hs('museum', 'trekker') }] },
  { id: 'dak', ch: 3, room: 'dak', secs: 5,
    cap: [[0, 'Kijk vanaf het dak over het Groninger land']],
    acts: [{ at: .6, hover: hs('dak', 'scheef') }, { at: 1.6, click: hs('dak', 'kijker') }] },
  { id: 'zaal', ch: 4, room: 'zaal', secs: 6, setup: 'S.f.lampjes = S.f.tafel = true;',
    cap: [[0, 'Vier feest op zaterdagavond in de zaal']],
    acts: [{ at: .6, hover: hs('zaal', 'kachel') }, { at: 1.8, click: hs('zaal', 'ditty') }] },
  { id: 'tuin', ch: 4, room: 'tuin', secs: 5, setup: 'S.f.lampjes = S.f.tafel = true;',
    cap: [[0, 'Reeën, hazen en een egel in de tuin']],
    acts: [{ at: .6, hover: hs('tuin', 'tnree') }, { at: 1.5, click: hs('tuin', 'tramp') }] },
  { id: 'logeren', ch: 1, room: 'erf', secs: 8, full: true, setup: 'S.f.goot = S.f.post = S.f.stalOpen = true;',
    cap: [[0, 'En kom daarna echt logeren bij Ditty en Roelof']],
    acts: [{ at: .9, click: hs('erf', 'brievenbus') }, { at: 2.6, click: '#dialog' }, { at: 4, click: '#dialog' },
      { at: 5.4, hover: '#bnb-body .room[data-room="thedema"]' }, { at: 6.4, click: '#bnb-body .room[data-room="alma"]' }] },
  { id: 'eind', card: 'end', ch: 1, room: 'erf', secs: 5 }
];

const TEXT = {
  tagline: 'Een escaperoom op de boerderij',
  sub: 'Vier hoofdstukken · negen kamers · 22 puzzels',
  url: 'albertsmaheert.nl/escaperoom'
};
const titleCard = () => `${icon}<h1>Het Geheim van de<br>Albertsmaheert<span>!</span></h1><p>${TEXT.tagline}</p><small>${TEXT.sub}</small>`;
// de QR-code naar https://albertsmaheert.nl/escaperoom/, dezelfde als op de poster (docs/escaperoom-print/)
const qr = fs.readFileSync(path.join(root, 'docs', 'escaperoom-print', 'qr-escaperoom.svg'), 'utf8');
const endCard = () => `${icon}<h1>Het Geheim van de<br>Albertsmaheert<span>!</span></h1><div class="go"><div class="qr">${qr}</div><div class="url">${TEXT.url}</div></div>`;

// in de pagina, vóór het spel: de laag voor ondertitels, kaarten en de muis, en het geluid op de klok van de video
function pageSetup() {
  window.addEventListener('DOMContentLoaded', () => {
    const st = document.createElement('style');
    st.textContent = `
      #promo{position:fixed;left:0;top:0;pointer-events:none;z-index:999;overflow:hidden;font-family:"Fredoka",system-ui,sans-serif}
      #promoCap{position:absolute;left:50%;top:16px;transform:translateX(-50%);padding:7px 22px;border-radius:12px;
        background:rgba(30,22,16,.88);color:#f8f0e0;font-size:25px;font-weight:600;white-space:nowrap;
        box-shadow:0 5px 14px rgba(0,0,0,.4);border:2px solid #e8b04a}
      #promoCard{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;
        gap:10px;background:radial-gradient(ellipse at center,rgba(30,22,16,.62),rgba(20,14,9,.96));color:#f8f0e0;text-align:center}
      #promoCard svg{width:112px;height:112px;filter:drop-shadow(0 6px 0 rgba(0,0,0,.3))}
      #promoCard h1{margin:0;font-size:54px;line-height:1.02;font-weight:700}
      #promoCard h1 span{color:#e8b04a}
      #promoCard p{margin:4px 0 0;font:700 38px "Caveat",cursive;color:#e8b04a}
      #promoCard small{font:400 16px "IBM Plex Mono",monospace;letter-spacing:.05em;color:#c9b393}
      #promoCard .go{display:flex;align-items:center;gap:22px;margin-top:10px}
      #promoCard .qr{padding:8px;border-radius:10px;background:#f8f0e0;line-height:0;box-shadow:0 6px 0 rgba(0,0,0,.3)}
      #promoCard .qr svg{width:124px;height:124px;filter:none}
      #promoCard .url{padding:6px 22px;border-radius:10px;background:#e8b04a;color:#1e1610;font-size:26px;font-weight:700}
      #promoFade{position:absolute;inset:0;background:#140e09;opacity:0}
      #promoMouse{position:absolute;left:0;top:0;width:30px;height:30px;margin:-3px 0 0 -5px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.5))}
      #promoRing{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;border:3px solid #e8b04a;opacity:0}`;
    document.head.appendChild(st);
    const d = document.createElement('div');
    d.id = 'promo';
    d.innerHTML = '<div id="promoCard" hidden></div><div id="promoCap" hidden></div><div id="promoRing"></div>' +
      '<svg id="promoMouse" viewBox="0 0 24 24"><path d="M5 2 L5 20 L9.5 15.6 L12.6 22 L15.4 20.7 L12.4 14.4 L18.6 14.4 Z" fill="#fff" stroke="#1e1610" stroke-width="1.6" stroke-linejoin="round"/></svg>' +
      '<div id="promoFade"></div>';
    document.body.appendChild(d);
  });

  // Alle CSS-animaties en -overgangen staan stil; sync() zet ze op de tijd van de nepklok. Een animatie die voor het
  // eerst gezien wordt, houdt waar hij was (zo lopen de reeën en de vlammen gewoon door).
  window.promoPlace = (c) => Object.assign(document.getElementById('promo').style, { left: c.x + 'px', top: c.y + 'px', width: c.width + 'px', height: c.height + 'px' });
  window.sync = () => {
    const t = performance.now();
    for (const a of document.getAnimations()) {
      if (a.__t0 === undefined) { a.__t0 = t - (a.currentTime || 0); a.pause(); }
      a.currentTime = t - a.__t0;
    }
  };

  // Het geluid: ac (de AudioContext van het spel, core.js) wordt een OfflineAudioContext waarvan currentTime de tijd
  // in de video is. destination is een eigen volumeknop per scène (in en uit laten faden, zoals het beeld). start() en
  // stop() zonder tijd betekenen "nu" op die klok; disconnect() doet niets, want dan zou een geluid uit de hele
  // opname verdwijnen (wat stopt is dan al uitgefaded).
  window.audioSetup = (secs) => {
    const OC = new OfflineAudioContext(2, Math.ceil((secs + 1) * 44100), 44100);
    const master = OC.createGain();
    master.gain.value = 0;
    master.connect(OC.destination);
    let t0 = 0, p0 = 0, frozen = true;
    const now = () => frozen ? t0 : t0 + (performance.now() - p0) / 1000;
    ac = new Proxy(OC, {
      get(o, k) {
        if (k === 'currentTime') return now();
        if (k === 'state') return 'running';
        if (k === 'resume') return () => Promise.resolve();
        if (k === 'destination') return master;
        const v = o[k];
        return typeof v === 'function' ? v.bind(o) : v;
      }
    });
    for (const proto of [AudioScheduledSourceNode.prototype, AudioBufferSourceNode.prototype]) {
      for (const k of ['start', 'stop']) if (Object.prototype.hasOwnProperty.call(proto, k)) {
        const f = proto[k];
        proto[k] = function (when, ...rest) { return f.call(this, when === undefined || when === 0 ? now() : when, ...rest); };
      }
    }
    AudioNode.prototype.disconnect = function () {};
    // de klok staat stil terwijl een scène klaargezet wordt, en loopt mee met de nepklok tijdens de opname
    window.audioClock = (t, run) => { t0 = t; p0 = performance.now(); frozen = !run; };
    window.audioScene = (a, b) => {
      const g = master.gain, f = Math.min(.25, (b - a) / 4);
      g.setValueAtTime(0, a); g.linearRampToValueAtTime(1, a + f);
      g.setValueAtTime(1, b - f); g.linearRampToValueAtTime(0, b);
    };
    window.audioRender = async () => {
      const buf = await OC.startRendering();
      const n = buf.length, ch = [buf.getChannelData(0), buf.getChannelData(1)];
      const wav = new DataView(new ArrayBuffer(44 + n * 4));
      const str = (o, s) => { for (let i = 0; i < s.length; i++) wav.setUint8(o + i, s.charCodeAt(i)); };
      str(0, 'RIFF'); wav.setUint32(4, 36 + n * 4, true); str(8, 'WAVEfmt '); wav.setUint32(16, 16, true);
      wav.setUint16(20, 1, true); wav.setUint16(22, 2, true); wav.setUint32(24, 44100, true); wav.setUint32(28, 44100 * 4, true);
      wav.setUint16(32, 4, true); wav.setUint16(34, 16, true); str(36, 'data'); wav.setUint32(40, n * 4, true);
      // het spel klinkt zacht (het deelt de luidsprekers met de rest); een video mag luider: de piek naar -1 dB
      let peak = 0;
      for (let c = 0; c < 2; c++) for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(ch[c][i]));
      const gain = peak > 0 ? Math.min(16, .89 / peak) : 1;
      for (let i = 0; i < n; i++) for (let c = 0; c < 2; c++) wav.setInt16(44 + i * 4 + c * 2, Math.max(-1, Math.min(1, ch[c][i] * gain)) * 32767, true);
      const bytes = new Uint8Array(wav.buffer);
      let bin = '';
      for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
      return { wav: btoa(bin), peak, gain };
    };
  };
}

/* Een scène klaarzetten: het hoofdstuk vers beginnen, de intro wegklikken, naar de kamer, en setup. */
async function prepare(page, sc) {
  await page.evaluate(([sc, card]) => {
    for (let n = 2; n <= sc.ch; n++) setUnlocked(n);
    closeModal(); queue = []; onDone = null; $('#dialog').hidden = true;
    if (sc.ch === 1) startNew(); else startCh(sc.ch);
    const d = $('#dialog');
    for (let i = 0; i < 80 && !d.hidden; i++) d.click();
    closeModal();
    if (sc.setup) (0, eval)(sc.setup);
    S.scene = sc.room; sel = null; S.t = 0;
    applyVisuals(); renderInv(); save();
    $('#tip').hidden = true;
    const c = $('#promoCard');
    c.hidden = !card; c.innerHTML = card || '';
  }, [sc, sc.card === 'title' ? titleCard() : sc.card === 'end' ? endCard() : '']);
  await page.clock.runFor(800);   // de deuren, de lucht en de dieren op hun plek
}

const ease = x => x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;

(async () => {
  const only = process.env.SCENE;
  fs.mkdirSync(out, { recursive: true });
  // de spelserver (dezelfde als voor de tests), als hij nog niet draait
  let server = null;
  try { await fetch(base); } catch (e) {
    // met PORT=4174: serve.js luistert anders op een PORT uit de omgeving, en base wijst naar 4174
    server = spawn(process.execPath, [path.join(root, 'tests', 'escaperoom', 'serve.js')], { stdio: 'ignore', env: { ...process.env, PORT: '4174' } });
    for (let i = 0; i < 50; i++) { try { await fetch(base); break; } catch (e) { await new Promise(r => setTimeout(r, 100)); } }
  }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'amh-video-'));
  let browser = null;
  try {
    browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
    const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: SCALE });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.clock.install({ time: new Date('2026-06-05T19:12:00') });
    await page.addInitScript(pageSetup);
    await page.goto(base);
    await page.evaluate(KEY => {
      localStorage.clear();
      localStorage.setItem(KEY + '-norotate', '1');
      localStorage.setItem(KEY + '-motion', 'on');
      localStorage.setItem(KEY + '-sound', '1');
    }, KEY);
    await page.reload();
    await page.waitForFunction(() => !document.querySelector('#title').classList.contains('loading'), null, { polling: 100 });
    await page.evaluate(() => document.fonts.ready);
    await page.clock.pauseAt(new Date('2026-06-05T19:13:00'));
    // wat gefilmd wordt: het speelveld met een smalle rand, in 16:9 (het gesprek en de close-ups vallen erbinnen)
    const stage = await page.evaluate(() => {
      const r = document.getElementById('stage').getBoundingClientRect(), m = 14;
      const width = Math.round(r.width + 2 * m), height = Math.round(width * 9 / 16);
      return { x: Math.round(r.x + r.width / 2 - width / 2), y: Math.round(r.y + r.height / 2 - height / 2), width, height };
    });
    let clip = stage;

    const scenes = SCENES.filter(s => !only || s.id === only);
    if (!scenes.length) throw new Error('Geen scène ' + only + '; kies uit ' + SCENES.map(s => s.id).join(', '));
    const total = scenes.reduce((t, s) => t + Math.round(s.secs * FPS), 0) / FPS;
    await page.evaluate(total => { soundOn = true; voiceOn = false; window.audioSetup(total); }, total);

    const segs = [];
    let n = 0, mouse = { x: stage.x + stage.width * .85, y: stage.y + stage.height * .8 };
    for (const sc of scenes) {
      const frames = Math.round(sc.secs * FPS), t0 = n / FPS;
      await page.evaluate(([a, b]) => { window.audioClock(a, false); window.audioScene(a, b); }, [t0, (n + frames) / FPS]);
      clip = sc.full ? { x: 0, y: 0, width: W, height: H } : stage;
      await page.evaluate(c => window.promoPlace(c), clip);
      await prepare(page, sc);
      await page.mouse.move(mouse.x, mouse.y);
      await page.evaluate(t => window.audioClock(t, true), t0);
      const acts = (sc.acts || []).map(a => ({ ...a, from: null, to: null, done: false }));
      let ms = 0, ring = -99;
      for (let f = 0; f < frames; f++) {
        const s = f / FPS;
        // de muis: in 0,7 seconde naar het volgende doel, dan klikken
        for (const a of acts) {
          if (a.run || a.done) continue;
          const start = a.at - .7;
          if (s < start) break;
          if (!a.to) {
            a.from = { ...mouse };
            // het punt dichtst bij het midden waar dit klikvlak echt bovenop ligt (klikvlakken overlappen soms)
            a.to = await page.evaluate(sel => {
              for (const el of document.querySelectorAll(sel)) {
                const r = el.getBoundingClientRect();
                if (!r.width || !r.height) continue;
                let best = null;
                for (let i = 0; i <= 12; i++) for (let j = 0; j <= 12; j++) {
                  const x = r.x + r.width * (.04 + .92 * i / 12), y = r.y + r.height * (.04 + .92 * j / 12);
                  const top = document.elementFromPoint(x, y);
                  if (!top || !(top === el || el.contains(top))) continue;
                  const d = (x - r.x - r.width / 2) ** 2 + (y - r.y - r.height / 2) ** 2;
                  if (!best || d < best.d) best = { x, y, d };
                }
                if (best) return { x: best.x, y: best.y };
              }
              return null;
            }, a.click || a.hover);
            if (!a.to) throw new Error(`Scène ${sc.id}: niets gevonden voor ${a.click || a.hover}`);
          }
          const k = Math.min(1, (s - start) / .7), e = ease(k);
          mouse = { x: a.from.x + (a.to.x - a.from.x) * e, y: a.from.y + (a.to.y - a.from.y) * e + Math.sin(Math.PI * k) * -30 };
          await page.mouse.move(mouse.x, mouse.y);
          if (k >= 1) {
            a.done = true;
            if (a.click) { await page.mouse.click(mouse.x, mouse.y); ring = f; }
          }
          break;
        }
        for (const a of acts) if (a.run && !a.done && s >= a.at) { a.done = true; await page.evaluate(a.run); }
        // de tijd in het spel: precies één beeldje verder
        const next = Math.round((f + 1) * 1000 / FPS);
        await page.clock.runFor(next - ms);
        ms = next;
        const cap = (sc.cap || []).filter(([at]) => s >= at).pop();
        await page.evaluate(([cap, fade, mouse, ring]) => {
          window.sync();
          const p = document.getElementById('promoCap');
          p.hidden = !cap; if (cap && p.textContent !== cap) p.textContent = cap;
          document.getElementById('promoFade').style.opacity = String(fade);
          const m = document.getElementById('promoMouse');
          const c = document.getElementById('promo').getBoundingClientRect();
          mouse = { x: mouse.x - c.x, y: mouse.y - c.y };
          m.style.transform = `translate(${mouse.x}px,${mouse.y}px)`;
          m.style.display = document.getElementById('promoCard').hidden ? '' : 'none';
          const r = document.getElementById('promoRing');
          r.style.left = mouse.x + 'px'; r.style.top = mouse.y + 'px';
          r.style.opacity = ring >= 0 && ring < 1 ? String(1 - ring) : '0';
          r.style.transform = `scale(${.4 + ring * .9})`;
        }, [cap ? cap[1] : '', Math.max(0, 1 - Math.min(f, frames - 1 - f) / (FPS / 5)), mouse, (f - ring) / (FPS / 3)]);
        await page.screenshot({ path: path.join(tmp, `f${String(f).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 96, clip });
        n++;
      }
      // per scène: verkleinen naar OUT_W×OUT_H en verliesloos bewaren, daarna de grote beeldjes weg (die nemen veel ruimte)
      const seg = path.join(tmp, `scene-${String(segs.length).padStart(2, '0')}.mkv`);
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, 'f%05d.jpg'),
        '-frames:v', String(frames), '-vf', `scale=${OUT_W}:${OUT_H}:flags=lanczos,format=yuv444p`,
        '-c:v', 'libx264', '-qp', '0', '-preset', 'ultrafast', seg]);
      segs.push(seg);
      for (const x of fs.readdirSync(tmp)) if (/^f\d+\.jpg$/.test(x)) fs.rmSync(path.join(tmp, x));
    }
    fs.writeFileSync(path.join(tmp, 'scenes.txt'), segs.map(x => `file '${x}'`).join('\n'));
    const video = ['-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'scenes.txt')];
    const audio = only ? null : await page.evaluate(() => window.audioRender());
    await page.close();
    if (errors.length) throw new Error('Fouten in de pagina:\n' + errors.join('\n'));
    if (only) {
      const sheet = path.join(out, `blad-${only}.jpg`);
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...video,
        '-vf', `select='not(mod(n\\,${Math.ceil(n / 24)}))',scale=400:225,tile=4x6`, '-frames:v', '1', sheet]);
      console.log('Contactblad:', path.relative(root, sheet));
    } else {
      if (!(audio.peak > .001)) throw new Error('Het geluid is stil');
      fs.writeFileSync(path.join(tmp, 'geluid.wav'), Buffer.from(audio.wav, 'base64'));
      console.log(`Geluid: piek ${audio.peak.toFixed(3)}, ${(20 * Math.log10(audio.gain)).toFixed(1)} dB luider`);
      // eerst in tmp maken, dan naast de video kopiëren en pas daarna hernoemen (in één keer, en pas als het kopiëren gelukt is): een mislukte poging
      // maakt de video die er is niet kapot
      const file = path.join(out, FILE), part = path.join(tmp, 'video.mp4'), next = `${file}.${process.pid}.nieuw`;   // eigen naam per run: twee runs tegelijk zitten elkaar niet in de weg
      // tune animation: voor getekende vlakken en scherpe randen; crf 16 houdt de tekst scherp
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...video,
        '-i', path.join(tmp, 'geluid.wav'), '-map', '0:v', '-map', '1:a',
        '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', '-preset', 'slow', '-tune', 'animation', '-r', String(FPS),
        '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', part]);
      try { fs.copyFileSync(part, next); fs.renameSync(next, file); } finally { fs.rmSync(next, { force: true }); }
      console.log('Video:', path.relative(root, file), `(${(fs.statSync(file).size / 1e6).toFixed(1)} MB, ${(n / FPS).toFixed(1)} s)`);
    }
  } finally {
    // de server en de map met beeldjes gaan altijd weg, ook als de browser niet start of niet netjes sluit
    try { if (browser) await browser.close(); } finally {
      if (server) server.kill();
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  }
})().catch(e => { console.error(e); process.exit(1); });
