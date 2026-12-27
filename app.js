import { T, windEnglish, sentence, isMethod, isCode } from './words.js';
import { WALK, NOTES } from './walk.js';
import { makeWind } from './wind.js';
import { tour, isDesk, isDeath } from './tour.js';

const $ = id => document.getElementById(id);
const MONTHS = 'January February March April May June July August September October November December'.split(' ');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const narrow = () => innerWidth <= 860 && (innerHeight > 480 || innerWidth < 560); // a phone held sideways gets the side-by-side layout; the same numbers are in style.css
const INK = '20,48,60', RED = '185,47,20';
let moving = !still.matches, index, list = [], stops = [], sel = null, dayKey, hover = null;

/* ---------- map: Equal Earth, cut down the middle of the Pacific ---------- */
const S3 = Math.sqrt(3), A = [1.340264, -0.081106, 0.000893, 0.003796], LON0 = 12;
function project(la, lo) {
  const l = ((lo - LON0 + 540) % 360 - 180) * Math.PI / 180, th = Math.asin(S3 / 2 * Math.sin(la * Math.PI / 180)), t2 = th * th, t6 = t2 * t2 * t2;
  return [2 * S3 * l * Math.cos(th) / (3 * (9 * A[3] * t6 * t2 + 7 * A[2] * t6 + 3 * A[1] * t2 + A[0])), -th * (A[0] + A[1] * t2 + t6 * (A[2] + A[3] * t2))];
}
const cam = { x: 0, y: 0, k: 200 }; let goal = null;
const oc = $('ocean'), sc = $('ships'), yc = $('years'), g = sc.getContext('2d'), yg = yc.getContext('2d');
let W = 0, H = 0, D = 1, gl, prog, nPts = 0, dirty = true;

const top = () => H * (H <= 700 ? .19 : H <= 740 ? .23 : .3); // where the words begin on a phone; the same numbers are in style.css
function overview() {
  if (narrow()) { const k = Math.min(W / 3.75, top() * .41); return { k, x: .16, y: (H * .5 - top() * .55) / k }; }
  const k = Math.min(W * .19, H / 2.75); return { k, x: -.2 * W / k, y: .07 * H / k };
}
function closeUp(s) {
  const o = overview(), k = o.k * (narrow() ? 2.2 : 2.1);
  return narrow() ? { k, x: s.x, y: s.p + (H * .5 - top() * .5) / k } : { k, x: s.x - W * .2 / k, y: s.p + H * .07 / k };
}
const sx = x => (x - cam.x) * cam.k + W / 2, sy = y => (y - cam.y) * cam.k + H / 2;
function fly(to, ms = 1500) {
  delete document.body.dataset.moved;
  if (!moving) { Object.assign(cam, to); goal = null; dirty = true; return; }
  goal = { a: { ...cam }, b: to, t: performance.now(), ms };
}

function initGL(buf) {
  gl = oc.getContext('webgl', { antialias: false, premultipliedAlpha: true });
  const q = new Int16Array(buf), pts = new Float32Array(q.length);
  for (let i = 0; i < q.length; i += 2) { const p = project(q[i] / 20, q[i + 1] / 20); pts[i] = p[0]; pts[i + 1] = p[1]; }
  nPts = pts.length / 2;
  if (!gl) { oceanPts = pts; return; }
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 p;uniform vec4 c;uniform float s;void main(){gl_Position=vec4((p.x-c.x)*c.z,-(p.y-c.y)*c.w,0.,1.);gl_PointSize=s;}'));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, 'precision mediump float;uniform float a;void main(){gl_FragColor=vec4(vec3(20.,48.,60.)/255.*a,a);}'));
  gl.linkProgram(prog); gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, pts, gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
}
let oceanPts = null;
function drawOcean() {
  const zoom = cam.k / overview().k;
  if (!gl) {
    if (!oceanPts) return; const c = oc.getContext('2d'); c.clearRect(0, 0, oc.width, oc.height); c.fillStyle = `rgba(${INK},.3)`;
    for (let i = 0; i < oceanPts.length; i += 2) c.fillRect(sx(oceanPts[i]) * D, sy(oceanPts[i + 1]) * D, D, D); return;
  }
  gl.viewport(0, 0, oc.width, oc.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  const u = n => gl.getUniformLocation(prog, n);
  gl.uniform4f(u('c'), cam.x, cam.y, 2 * cam.k / W, 2 * cam.k / H);
  gl.uniform1f(u('s'), D * Math.max(1, .82 + .3 * zoom)); gl.uniform1f(u('a'), narrow() ? Math.min(.2, .085 * zoom) : Math.min(.26, .17 * Math.sqrt(zoom)));
  gl.drawArrays(gl.POINTS, 0, nPts);
}

/* ---------- ships and their wind ---------- */
const isBlack = s => s.e.s > 0 && s.e.s < 6;
function wind(s, x, y, t, scale, out) {
  const b = s.b; if (s.dx == null || !b) return;
  const L = (4 + b * 2.7) * scale, run = 12 * scale + L * 1.3;
  for (let i = 0; i < 3; i++) { // three threads of air, passing beside the ship
    const v = moving ? (t * (.12 + b * .04) / 1000 + s.ph + i * .37) % 1 : [.36, .5, .64][i], a = Math.sin(Math.PI * v), h = (v - .5) * run - L / 2, o = (i - 1) * 4.2 * scale;
    const px = x + s.dx * h - s.dy * o, py = y + s.dy * h + s.dx * o;
    out[Math.min(5, a * 6 | 0)].push(px, py, px + s.dx * L, py + s.dy * L);
  }
}
function strokeAll(buckets, alpha, w) {
  g.lineWidth = w; g.lineCap = 'round';
  buckets.forEach((b, i) => { if (!b.length) return; g.strokeStyle = `rgba(${INK},${alpha * (i + .6) / 6})`; g.beginPath(); for (let j = 0; j < b.length; j += 4) { g.moveTo(b[j], b[j + 1]); g.lineTo(b[j + 2], b[j + 3]); } g.stroke(); });
}
const SCATTER = Array.from({ length: 46 }, (_, i) => { const r = Math.sqrt((i + .5) / 46), a = i * 2.39996; return [r * Math.cos(a), r * Math.sin(a), (i * .618) % 1]; });
function drawShips(t) {
  g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H);
  const reading = !!sel, z = Math.min(1.5, cam.k / overview().k), small = narrow() ? .6 : 1;
  const near = [[], [], [], [], [], []], far = [[], [], [], [], [], []];
  for (const s of list) {
    if (s.x == null) continue; s.sx = sx(s.x); s.sy = sy(s.p);
    if (s.sx < -60 || s.sx > W + 60 || s.sy < -60 || s.sy > H + 60) continue;
    if (s !== sel) wind(s, s.sx, s.sy, t, small * z, reading && s.e.y !== sel.e.y ? far : near);
  }
  strokeAll(far, .3, 1); strokeAll(near, .85, narrow() ? 1 : 1.2);
  for (const pass of [0, 1]) for (const s of list) {
    if (s.x == null || s === sel || isBlack(s) !== !!pass) continue;
    const faded = reading && s.e.y !== sel.e.y, r = (faded ? 1.7 : 2.5) * small * Math.sqrt(z);
    g.fillStyle = isBlack(s) ? `rgba(0,0,0,${faded ? .55 : 1})` : `rgba(${RED},${faded ? .34 : .95})`;
    if (isBlack(s)) g.fillRect(s.sx - r - .6, s.sy - r - .6, 2 * r + 1.2, 2 * r + 1.2); else { g.beginPath(); g.arc(s.sx, s.sy, r, 0, 7); g.fill(); }
    if (s.b === 0 && !faded) { g.strokeStyle = `rgba(${INK},.6)`; g.lineWidth = 1; g.beginPath(); g.arc(s.sx, s.sy, r + 3.4, 0, 7); g.stroke(); }
  }
  if (sel && sel.x != null) {
    const x = sel.sx, y = sel.sy, R = narrow() ? 74 : 150, b = sel.snd ?? sel.b, bk = [[], [], [], [], [], []];
    if (sel.dx != null && b !== 0) {
      const L = 16 + (b ?? 2) * 7;
      for (const [ax, ay, ph] of SCATTER) {
        const u = moving ? (t * (.09 + (b ?? 2) * .03) / 1000 + ph) % 1 : .5, fall = 1 - Math.hypot(ax, ay) * .55, travel = (u - .5) * L * 2.2;
        const px = x + ax * R + sel.dx * travel, py = y + ay * R + sel.dy * travel, a = Math.sin(Math.PI * u) * fall;
        bk[Math.min(5, a * 6 | 0)].push(px, py, px + sel.dx * L, py + sel.dy * L);
      }
      strokeAll(bk, .9, narrow() ? 1.4 : 1.9);
    } else if (b === 0) { g.strokeStyle = `rgba(${INK},.5)`; g.lineWidth = 1.2; for (const r of [18, 34, 54]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); } }
    g.fillStyle = `rgb(219,227,225)`; g.beginPath(); g.arc(x, y, 12, 0, 7); g.fill();
    g.fillStyle = isBlack(sel) ? '#000' : `rgb(${RED})`;
    if (isBlack(sel)) g.fillRect(x - 7, y - 7, 14, 14); else { g.beginPath(); g.arc(x, y, 7.5, 0, 7); g.fill(); }
  }
}

/* ---------- the strip of years ---------- */
const Y0 = 1744, Y1 = 1855; let yPos = [];
const yearX = (y, w) => y < Y0 ? 8 + (y - 1660) / 84 * w * .07 : w * .09 + (y - Y0) / (Y1 - Y0) * (w * .91 - 8);
function drawYears() {
  const w = yc.clientWidth, h = yc.clientHeight; if (!w) return; const base = h - 18, col = {}; yPos = [];
  yg.setTransform(D, 0, 0, D, 0, 0); yg.clearRect(0, 0, w, h);
  const most = Math.max(...Object.values(list.reduce((m, s) => (m[s.e.y] = (m[s.e.y] || 0) + 1, m), {})), 1), step = Math.min(4, (base - 4) / most), cw = Math.max(1.6, Math.min(6, w * .91 / 111 - 1.5));
  for (const s of list) { // stops sit at the foot of each year's stack
    const c = col[s.e.y] = (col[s.e.y] || 0) + 1, x = yearX(s.e.y, w), y = base - c * step; yPos.push([x, y, s]);
    yg.fillStyle = s === sel ? `rgb(${RED})` : isBlack(s) ? '#000' : sel && s.e.y === sel.e.y ? `rgba(${INK},.95)` : `rgba(${INK},.42)`;
    yg.fillRect(x - cw / 2, y, cw, Math.max(1, step - .8));
  }
  for (const s of stops) { const x = yearX(s.e.y, w); yg.fillStyle = s === sel ? `rgb(${RED})` : `rgba(${INK},.8)`; if (s === sel) { yg.beginPath(); yg.arc(x, base + 4, 4, 0, 7); yg.fill(); } else yg.fillRect(x - 1, base + 1.5, 2, 5); }
  yg.fillStyle = `rgb(65,96,107)`; yg.font = '500 13px Hand, sans-serif'; yg.textAlign = 'center';
  if (list[0] && list[0].e.y < Y0) { yg.textAlign = 'left'; yg.fillText(list[0].e.y, 0, h - 1); yg.textAlign = 'center'; }
  for (let y = 1750; y <= 1850; y += narrow() ? 50 : 10) if (!(y === 1750 && list[0] && list[0].e.y < Y0 && yearX(y, w) < 54)) yg.fillText(y, yearX(y, w), h - 1);
}

/* ---------- words ---------- */
const SMALL = new Set('de del la las los el y e of the van der den en et du des le to da do di'.split(' '));
const title = s => s.toLowerCase().replace(/[\p{L}'’]+/gu, (w, i) => i && SMALL.has(w) ? w : w.replace(/^(d['’]|l['’])?(\p{L})/u, (m, a, b) => (a || '') + b.toUpperCase())).replace(/\b(uk|ne|nw|se|sw)\b/gi, m => m.toUpperCase());
const PLACE = { 'KAAP DE GOEDE HOOP': 'the Cape of Good Hope', 'CAPE OF GOOD HOPE': 'the Cape of Good Hope', NEDERLAND: 'the Netherlands', 'THE NETHERLANDS': 'the Netherlands', 'ISLE D\'AIX': 'the Île d’Aix', 'ILE D\'AIX': 'the Île d’Aix', 'LA HABANA': 'Havana', 'LA CORUÑA': 'A Coruña', PACÍFICO: 'the Pacific', 'NEW ZEALAND': 'New Zealand', TEXEL: 'Texel', 'TAFELBAAI': 'Table Bay', SIMONSBAAI: 'Simon’s Bay', CURACAO: 'Curaçao', IVOORKUST: 'the Ivory Coast', 'WEST AFRIKA': 'West Africa', 'GULF OF GUINEA': 'the Gulf of Guinea', 'AMÉRICA MERIDIONAL': 'South America', 'WEST INDIES': 'the West Indies', KAAPSTAD: 'Cape Town', 'CAPE PALLISSER NEW ZEALAND': 'Cape Palliser, New Zealand', 'ST HELLENS': 'St Helens', 'SPIHEAD (CRUISING)': 'Spithead, cruising', 'FROWARD POINT (ENGLAND)': 'Froward Point, England', 'BUENOS AIRES': 'Buenos Aires' };
const place = p => PLACE[p] || title(p);
const NAMELESS = /^(DESCONOCIDO|INCONNU|UNKNOWN|ONBEKEND)/;
const COOK2 = 'RESOLUCION Y AVENTURA';
const shipName = e => e.n === COOK2 ? 'Resolution and Adventure' : NAMELESS.test(e.n) ? 'a ship whose name is lost' : title(e.n);
const COMPASS = 'north,north-northeast,northeast,east-northeast,east,east-southeast,southeast,south-southeast,south,south-southwest,southwest,west-southwest,west,west-northwest,northwest,north-northwest'.split(',');
const AFR = /GUIN|AFRI|MINA|AXIM|IVOOR|LAHOE|MONTE|MASURADO|MAZURADO|PAOLO|ANDRIES|POPO|LOANGO|MALIMBA|ANGOLA|EPPE|GABON|THOM|ACCRA|KUST/, AME = /SURINAME|PARAMARIBO|CURA|EUSTA|BRA+MSPUNT|BERBICE|MAARTEN/;
const LEG = e => { const f = e.f || '', t = e.t || ''; // which part of a slaving voyage this was
  if (AME.test(f) && AME.test(t)) return 'This was part of a slaving voyage. The ship had crossed from Africa, and was sailing on to another port.';
  if (AME.test(f)) return 'This was the way home from a slaving voyage.';
  if (AFR.test(t) && !AFR.test(f)) return 'This was the way out on a slaving voyage. The ship was going to Africa.';
  if (AFR.test(f)) return 'This was on the African coast, during a slaving voyage.';
  return 'This was one part of a slaving voyage.'; };
const windName = e => { const w = e.wf || '', b = e.b; // where the number and the officer's words disagree, trust the words and say only the direction
  if (/^(DOODSTIL|STIL|CALM|CALMA|CALME)\b/.test(w) && !/KOELTE|BREEZE|GALE/.test(w)) return b > 1 ? 'Wind' : FORCE[1];
  if (/BREEZE|KOELTE|GALE|STORM|FRESC/.test(w) && b <= 1 || /GALE|STORM/.test(w) && b < 4) return 'Wind'; return FORCE[b] || 'Wind'; };
const FORCE = [, 'Almost no wind, and what there was came', 'A light wind', 'A gentle wind', 'A moderate wind', 'A fresh wind', 'A strong wind', 'Nearly a gale', 'A gale', 'A strong gale', 'A storm', 'A violent storm', 'A hurricane'];
const LANG = { DUTCH: 'nl', SPANISH: 'es', FRENCH: 'fr', ENGLISH: 'en' }, NAT = { DUTCH: 'Dutch', BRITISH: 'British', SPANISH: 'Spanish', FRENCH: 'French', AMERICAN: 'American', DANISH: 'Danish', SWEDISH: 'Swedish', HAMBURG: 'Hamburg' };
const deg = (v, a, b) => `${Math.abs(Math.round(v))}° ${v >= 0 ? a : b}`;

function parts(e, lead) { // what this record says, remark first, then the weather
  if (lead) { const all = parts(e), pickd = lead.map(v => [...all.talk, ...all.sky].find(i => i.v === v) || { v, t: T.get(v) }); return { talk: pickd, sky: all.sky.filter(i => !lead.includes(i.v)) }; }
  const talk = [], sky = [], seen = new Set();
  for (const x of [e, ...(e.also || [])]) {
    for (const k of ['li', 'wa', 'rg', 'bi', 'ot', 'ca', 'en']) {
      const v = x[k]; if (!v || isCode(v) || seen.has(v)) continue; const t = T.get(v) || (e.lg === 'ENGLISH' && !isMethod(v) ? sentence(v) : null);
      if (!t && (k === 'ot' || k === 'rg' || k === 'en') && (isMethod(v) || v.length < 4)) continue;
      seen.add(v); talk.push({ k, v, t: t || null, desk: isDesk(v) });
    }
  }
  if (talk.some(i => !i.desk)) for (let j = talk.length; j--;) if (talk[j].desk) talk.splice(j, 1); // typists’ notes only show when there is nothing from the ship
  if (e.wf) sky.push({ v: e.wf, t: windEnglish(e.wf, e.lg) });
  for (const k of ['we', 'pr', 'cl', 'ss']) {
    const v = e[k]; if (!v || isCode(v) || seen.has(v)) continue; seen.add(v);
    let t = T.get(v) || (e.lg === 'ENGLISH' ? sentence(v) : null);
    if (t && k === 'ss' && !/sea|swell|water|current/i.test(t)) t = 'The sea ' + t.charAt(0).toLowerCase() + t.slice(1);
    sky.push({ v, t });
  }
  return { talk, sky };
}
const el = (tag, cls, text, lang) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; if (lang) n.lang = lang; return n; };
const stop = s => /[.!?…)”"]$/.test(s) ? s : s + '.';
function block(items, cls, lang) {
  const d = el('div', cls), en = items.filter(i => i.t).map(i => stop(i.t)).join(' ');
  if (en) d.append(el('p', 'en' + (en.length > 190 ? ' long' : ''), en));
  const same = lang === 'en' && en;
  if (!same) d.append(el('p', 'og' + (en ? '' : ' only'), items.map(i => i.v).join(' · '), lang));
  else { const left = items.filter(i => !i.t); if (left.length) d.append(el('p', 'og', left.map(i => i.v).join(' · '))); }
  return d;
}
// Says so when a record of an enslaved person's death leaves out the name. Counts only the sentences that report a death.
const UNNAMED = talk => {
  const dead = talk.flatMap(i => (i.t || '').split(/(?<=[.!?])\s+/)).filter(t => /\b(died|drowned)\b(?! down)/.test(t) && /enslaved|^Another died/.test(t)); if (!dead.length) return '';
  const all = dead.join(' '), who = all.match(/enslaved (man|woman|boy|girl|child|person)\b/g) || [];
  return dead.length === 1 && who.length === 1 && !/enslaved (men|women|people|boys|girls|children)/.test(all) ? `It doesn’t give the ${who[0]}’s name.` : 'It doesn’t give the names of the enslaved people who died.';
};
const dayPicker = $('month').parentElement; // on the first screen it sits under the words that invite you to use it
function placePicker(open) { if (open) $('pickday').append(dayPicker); else $('home').before(dayPicker); }
function show(s, focus) {
  placePicker(false);
  sel = s; const e = s.e, { talk, sky } = parts(e, s.lead), lang = LANG[e.lg];
  document.body.dataset.view = 'read';
  $('year').textContent = e.y;
  let who = `${NAMELESS.test(e.n) ? 'A' : 'The'} ${NAT[e.na] || ''} ${e.n === COOK2 ? 'ships' : 'ship'} ${NAMELESS.test(e.n) ? 'whose name is lost' : shipName(e)}`;
  if (s.route) who += `, ${s.route}`; else if (e.f && e.t && e.f !== e.t) who += `, ${place(e.f)} to ${place(e.t)}`; else if (e.f) who += `, from ${place(e.f)}`;
  who += e.la != null ? `. She was near ${Math.abs(e.la) < .5 ? 'the equator' : deg(e.la, 'north', 'south')}, ${deg(e.lo, 'east', 'west')}` : '. The entry gives no position';
  if (e.an) who += ', at anchor'; who += '.';
  if ((e.wd || '').split(',').length > 3) who += ' The wind went round, from one side to another.'; else if (e.d != null) who += ` ${windName(e)} from the ${COMPASS[Math.round(e.d / 22.5) % 16]}.`; else if (e.b === 0 || e.calm) who += ' No wind.'; else if (e.vr) who += ' The wind kept changing direction.';
  if (e.od) { const [yy, mm, dd] = e.od.split('-').map(Number); who += ` On the ship’s own old calendar it was ${MONTHS[mm - 1]} ${dd}${yy !== e.y ? ', ' + yy : ''}.`; }
  $('who').textContent = who;
  const box = $('said'); box.replaceChildren();
  if (talk.length && talk.every(i => i.desk)) box.append(el('p', 'soft', 'A note from the people who typed this up:'));
  if (talk.length) box.append(block(talk, 'lead', lang));
  if (sky.length) box.append(block(sky, talk.length ? 'wx' : 'lead', lang));
  if (!talk.length && !sky.length) box.append(el('p', 'og only', 'This entry has a date and a place, and no words.'));
  const n = $('note'); n.replaceChildren();
  if (s.see) {
    const f = el('button', 'hand', ''), i = el('img', '', ''), c = el('span', '', 'See the whole handwritten entry');
    i.src = s.see.img; i.alt = s.see.alt; i.width = s.see.w; i.height = s.see.h; f.type = 'button'; f.append(i, c);
    f.onclick = () => $('hand').showModal(); n.append(f);
  }
  if (s.note) s.note.forEach(p => n.append(el('p', '', p)));
  else if (e.s === 1) n.append(el('p', 'black', 'This was a slaving voyage, from Africa to the Americas. The record of it mentions the enslaved people aboard.'));
  else if (e.s === 2) n.append(el('p', 'black', 'This company carried enslaved people from Africa to the Americas. The record of this crossing doesn’t mention them.'));
  else if (e.s === 3) n.append(el('p', 'black', LEG(e)));
  else if (e.s === 4) n.append(el('p', 'black', 'This was a slaving voyage. The record of this part of it mentions enslaved people.'));
  else if (e.s === 5) n.append(el('p', 'black', 'This ship went to the African coast and home again. Its record says it took part in the slave trade there.'));
  else if (e.s === 6) n.append(el('p', '', 'This company traded in enslaved people on the African coast. The record of this voyage doesn’t say whether this ship did.'));
  if (!s.note && e.s) { const w = UNNAMED(talk); if (w) n.append(el('p', '', w)); }
  if (!s.note && talk.length === 1 && !talk[0].desk && /^(li|wa)$/.test(talk[0].k) && talk[0].v.trim().split(/\s+/).length < 3) n.append(el('p', 'soft', 'That is the whole remark.'));
  if (e.lg === 'DUTCH' && !s.note && talk.some(i => /\bmiles?\b/.test(i.t || ''))) n.append(el('p', 'soft', 'One Dutch sea mile was more than four of our miles.'));
  if (s.sails) n.append(el('p', 'soft', 'The Dutch told the strength of the wind by the highest sail they could still carry. A topgallant breeze is gentle. A reefed-topsail breeze is strong.'));
  if (e.n === COOK2) n.append(el('p', '', 'This is James Cook’s second voyage, from a copy written out in Spanish.'));
  if ([...talk, ...sky].some(i => !i.t)) n.append(el('p', 'soft', talk.concat(sky).some(i => i.t) ? 'Part of this entry has no English yet.' : 'This entry has no English yet. It is in ' + ({ nl: 'Dutch', es: 'Spanish', fr: 'French', en: 'English' })[lang] + '.'));
  const i = stops.indexOf(s); $('count').textContent = i < 0 ? '' : `${i + 1} of ${stops.length}`;
  $('next').textContent = i === stops.length - 1 ? 'See them all' : 'Next'; $('back').disabled = i === 0;
  $('entry').scrollTop = 0; fade(); if (focus) $('entry').focus({ preventScroll: true });
  if (s.x != null) fly(closeUp(s)); else fly(overview());
  setWind(s.snd ?? s.b ?? 3, e.d); drawYears(); dirty = true;
}
function home() { sel = null; placePicker(true); document.body.dataset.view = 'open'; fly(overview()); setWind(4, 270); drawYears(); dirty = true; }
function step(d) {
  if (!sel) return show(stops[0], true);
  let i = stops.indexOf(sel);
  if (i < 0) { const at = list.indexOf(sel); i = d > 0 ? stops.findIndex(s => list.indexOf(s) > at) : stops.findLastIndex(s => list.indexOf(s) < at); if (i < 0) return home(); return show(stops[i], true); }
  if (i + d >= stops.length) return home(); if (i + d < 0) return; show(stops[i + d], true);
}

/* ---------- a day ---------- */
async function loadDay(key) {
  dayKey = key; const rows = await (await fetch(`data/days/${key}.json`)).json(); if (dayKey !== key) return; // a newer choice was made while this one loaded
  const en = await fetch(`data/en/${key}.json`).then(r => r.ok ? r.json() : {}, () => ({})); if (dayKey !== key) return; for (const v in en) if (!T.get(v)) T.set(v, en[v]);
  sel = null;
  list = rows.map((e, i) => {
    const s = { e, ph: (i * .618) % 1, b: e.calm ? 0 : e.b ?? null };
    if (e.la != null) [s.x, s.p] = project(e.la, e.lo);
    if (e.d != null) { const a = (e.d + 180) * Math.PI / 180; s.dx = Math.sin(a); s.dy = -Math.cos(a); }
    return s;
  });
  for (const s of list) { const n = NOTES[`${key} ${s.e.y} ${s.e.n}`]; if (n) s.note = n; }
  if (WALK[key]) stops = WALK[key].map(w => { const s = list.find(s => s.e.y === w.y && s.e.n === w.n); if (s) Object.assign(s, { note: w.note, see: w.see, snd: w.snd, lead: w.lead, route: w.route }); return s; }).filter(Boolean);
  else {
    stops = tour(rows).map(i => list[i]);
  }
  const [m, d] = key.split('-').map(Number), placed = list.filter(s => s.x != null), ys = placed.map(s => s.e.y);
  const now = new Date(), today = now.getMonth() + 1 === m && now.getDate() === d, date = `${MONTHS[m - 1]} ${d}`, dark = [stops.some(s => isDeath(s.e)) && 'people died', stops.some(isBlack) && 'some of these ships were part of the slave trade'].filter(Boolean);
  $('lede').textContent = `A logbook is a ship’s diary. Every day, someone wrote down the wind, the weather, and sometimes what happened. These ${placed.length} entries were all written on ${today ? 'today’s date, ' : ''}${date}${today ? ',' : ''} between ${Math.min(...ys)} and ${Math.max(...ys)}.`;
  $('what').textContent = `You’ll read ${stops.length} of them, one at a time. For the people aboard, it was a day as real as ${today ? 'today' : 'any of yours'}.${dark.length ? ` Some are hard to read: ${dark.join(', and ')}.` : ''}`;
  const sails = stops.find(s => s.e.lg === 'DUTCH' && s.e.wf && !isBlack(s) && !isDeath(s.e) && /topgallant|topsail/.test(windEnglish(s.e.wf, s.e.lg) || '')); if (sails) sails.sails = true;
  $('month').value = m; fillDays(m); $('day').value = d; $('begin').disabled = $('quiet').disabled = false;
  document.title = `${MONTHS[m - 1]} ${d}: The Same Day at Sea`; home();
}
function fillDays(m) { const n = new Date(2024, m, 0).getDate(), keep = +$('day').value || 1; $('day').replaceChildren(...Array.from({ length: n }, (_, i) => new Option(i + 1, i + 1))); $('day').value = Math.min(keep, n); }
const pick = () => { fillDays(+$('month').value); const k = `${$('month').value.padStart(2, '0')}-${$('day').value.padStart(2, '0')}`; history.replaceState(null, '', `?day=${k}`); loadDay(k); };

/* ---------- sound: made here, from the wind each ship logged ---------- */
let ac, wind_, master, plan, ahead = 0, windNow = [4, 270], soundOn = false;
function startSound() {
  if (!ac) {
    ac = new AudioContext(); master = ac.createGain(); master.gain.value = 0;
    const lim = ac.createDynamicsCompressor(); lim.threshold.value = -9; lim.ratio.value = 6; lim.attack.value = .02; lim.release.value = .4; // a soft ceiling, so a gale never clips
    master.connect(lim).connect(ac.destination); wind_ = makeWind(ac, master, { b: windNow[0] }); wind_.jump(...windNow);
  }
  ac.resume(); soundOn = true; master.gain.setTargetAtTime(1, ac.currentTime, .7); clearInterval(plan); plan = setInterval(blow, 200); blow();
  $('sound').textContent = 'Sound on'; $('sound').setAttribute('aria-pressed', 'true');
}
function stopSound() { soundOn = false; clearInterval(plan); if (ac) master.gain.setTargetAtTime(0, ac.currentTime, .15); $('sound').textContent = 'Sound off'; $('sound').setAttribute('aria-pressed', 'false'); }
function blow() { // keep the wind planned a little over a second ahead
  if (!soundOn || document.hidden) return; if (ahead < ac.currentTime) ahead = ac.currentTime + .05;
  while (ahead < ac.currentTime + 1.2) { ahead += wind_.step; wind_.tick(ahead); }
}
function setWind(b, d) { windNow = [b, d]; if (wind_) wind_.set(b, d); }

/* ---------- hands on it ---------- */
const nearest = (x, y, r) => { if (!narrow() && x < W * .36) return null; let best = null, bd = r * r; for (const s of list) { if (s.x == null) continue; const d = (s.sx - x) ** 2 + (s.sy - y) ** 2; if (d < bd) { bd = d; best = s; } } return best; };
const nearYear = (x, y) => { let best = null, bd = 1e9; for (const [px, py, s] of yPos) { const d = ((px - x) * 3) ** 2 + (py - y) ** 2; if (d < bd) { bd = d; best = s; } } return best; };
function tip(s, x, y) { const t = $('tip'); if (!s) { t.classList.remove('on'); return; } const nm = shipName(s.e); t.textContent = `${s.e.y}, ${nm}${isBlack(s) ? '. A slaving voyage.' : ''}`; t.style.left = Math.max(110, Math.min(W - 110, x)) + 'px'; t.style.top = Math.max(50, y) + 'px'; t.classList.add('on'); }
const ptr = new Map(); let moved = 0, pinch = 0;
sc.addEventListener('pointerdown', e => { sc.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; pinch = 0; });
sc.addEventListener('pointermove', e => {
  const p = ptr.get(e.pointerId);
  if (!p) { const s = nearest(e.clientX, e.clientY, 14); sc.classList.toggle('over', !!s); tip(s, s ? s.sx : 0, s ? s.sy : 0); return; }
  if (ptr.size === 2) { const o = [...ptr.entries()].find(([id]) => id !== e.pointerId)[1], d = Math.hypot(e.clientX - o[0], e.clientY - o[1]); if (pinch) zoomAt((e.clientX + o[0]) / 2, (e.clientY + o[1]) / 2, d / pinch); pinch = d; moved = 99; ptr.set(e.pointerId, [e.clientX, e.clientY]); return; }
  const dx = e.clientX - p[0], dy = e.clientY - p[1]; moved += Math.abs(dx) + Math.abs(dy);
  if (moved > 5) { goal = null; cam.x -= dx / cam.k; cam.y -= dy / cam.k; clampCam(); dirty = true; tip(null); } ptr.set(e.pointerId, [e.clientX, e.clientY]);
});
const up = e => { if (ptr.delete(e.pointerId) && moved <= 5 && e.type === 'pointerup') { const s = nearest(e.clientX, e.clientY, e.pointerType === 'mouse' ? 14 : 26); if (s) { tip(null); show(s, true); } } };
sc.addEventListener('pointerup', up); sc.addEventListener('pointercancel', up); sc.addEventListener('pointerleave', () => tip(null));
const clampCam = () => { // some of the map always stays in the open part of the screen
  document.body.dataset.moved = '1'; const ox = narrow() ? 0 : .2 * W / cam.k, oy = (narrow() ? top() * .5 - H * .5 : -.07 * H) / cam.k;
  cam.x = Math.max(-1.9 - ox, Math.min(2.1 - ox, cam.x)); cam.y = Math.max(-.95 - oy, Math.min(.95 - oy, cam.y));
};
function zoomAt(x, y, f) { const o = overview().k, k = Math.max(o * .7, Math.min(o * 14, cam.k * f)), r = 1 / cam.k - 1 / k; cam.x += (x - W / 2) * r; cam.y += (y - H / 2) * r; cam.k = k; goal = null; clampCam(); dirty = true; }
sc.addEventListener('wheel', e => { e.preventDefault(); zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * .0014)); }, { passive: false });
yc.addEventListener('pointermove', e => { const b = yc.getBoundingClientRect(), s = nearYear(e.clientX - b.left, e.clientY - b.top); tip(s, e.clientX, b.top + 8); });
yc.addEventListener('pointerleave', () => tip(null));
yc.addEventListener('click', e => { const b = yc.getBoundingClientRect(), s = nearYear(e.clientX - b.left, e.clientY - b.top); if (s) { tip(null); show(s, true); } });
$('begin').onclick = () => { startSound(); show(stops[0], true); }; $('quiet').onclick = () => { stopSound(); show(stops[0], true); };
$('next').onclick = () => step(1); $('back').onclick = () => step(-1); $('home').onclick = home;
$('sound').onclick = () => soundOn ? stopSound() : startSound();
function setMotion(on) { moving = on; $('motion').textContent = on ? 'Motion on' : 'Motion off'; $('motion').setAttribute('aria-pressed', on); if (!on && goal) { Object.assign(cam, goal.b); goal = null; } dirty = true; }
$('motion').onclick = () => setMotion(!moving); still.addEventListener('change', () => setMotion(!still.matches));
$('about').onclick = () => $('sources').showModal(); $('sources').addEventListener('click', e => { if (e.target === $('sources')) $('sources').close(); });
const fade = () => { const n = $('entry'); n.classList.toggle('more', n.scrollHeight - n.scrollTop - n.clientHeight > 6); }; $('entry').addEventListener('scroll', fade, { passive: true });
$('month').onchange = pick; $('day').onchange = pick;
addEventListener('keydown', e => {
  if ($('sources').open || /SELECT|INPUT/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') { if (sel) step(-1); } else if (e.key === 'Escape') home();
});
addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : soundOn && ac.resume(); });

function size() {
  W = innerWidth; H = innerHeight; D = Math.min(2, devicePixelRatio || 1);
  for (const c of [oc, sc]) { c.width = W * D; c.height = H * D; } yc.width = yc.clientWidth * D; yc.height = yc.clientHeight * D;
  goal = null; Object.assign(cam, sel && sel.x != null ? closeUp(sel) : overview()); drawYears(); dirty = true;
}
addEventListener('resize', size);
new ResizeObserver(() => document.body.style.setProperty('--bar', $('bar').offsetHeight + 'px')).observe($('bar'));
new ResizeObserver(() => { yc.width = yc.clientWidth * D; yc.height = yc.clientHeight * D; drawYears(); }).observe(yc);
function frame(t) {
  if (goal) { const u = Math.min(1, (t - goal.t) / goal.ms), v = u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2, { a, b } = goal; cam.k = a.k * (b.k / a.k) ** v; cam.x = a.x + (b.x - a.x) * v; cam.y = a.y + (b.y - a.y) * v; dirty = true; if (u >= 1) goal = null; }
  if (dirty) drawOcean(); if (dirty || moving) drawShips(t); dirty = false; requestAnimationFrame(frame);
}

$('month').replaceChildren(...MONTHS.map((m, i) => new Option(narrow() ? m.slice(0, 3) : m, i + 1))); fillDays(1); setMotion(moving); size();
try {
  const now = new Date(), today = `${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`, ask = (new URLSearchParams(location.search).get('day') || '').split('-').map(v => v.padStart(2, '0')).join('-');
  index = await (await fetch('data/index.json')).json(); await loadDay(index.days[ask] ? ask : today); // the words first, then the big map file
  Object.assign(cam, overview()); goal = null; initGL(await (await fetch('data/ocean.bin')).arrayBuffer()); dirty = true; requestAnimationFrame(frame);
  document.fonts.ready.then(() => { size(); document.body.dataset.ready = '1'; });
} catch (err) { console.error(err); $('lede').textContent = 'The logbooks didn’t load. Please refresh the page.'; }
