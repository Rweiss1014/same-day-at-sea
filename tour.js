// Picks the stops for a day. Shared by the page and by the translation tools, so both always mean the same twelve.
import { T, isMethod, isCode } from './words.js';
const KEYS = ['li', 'wa', 'rg', 'bi', 'ot', 'ca', 'en'];
// Notes by the people who typed the logs up, not by the ship: other dates, page images, instruments.
const DESK = /\bVAR(IATION)?\b|\bAZ\b|AZIMUTH|AMPLITUDE|CHRONOM|TIJDMETER|WATCH - |\bIMAGE|AFBEELDING|SYMPI[ES]|COINCIDE|LOGBOO?E?K|JOURNA|SCHIP VAART|NOTED AS|SEEMS TO|LOS DATOS|OPMERKING|ANOTA LA|REFERENCIA|NO SE SI|NO HAY |FALTAN LAS|SE DA LA|CONSTAN LA|SE PASA DE|SUPONGO QUE SER|GEEN POSITIE|VERMELD|GEBETERDE|\dJPG|DIARIO|REEKS|AD?JUSTMENT|PRESSURE READING|WINDKRACHT LIGT|AL PARECER HAY|DEBE SER|BLADZIJD|BUITEN MIDDAGS|\bOP \d{1,2}-\d|SE HICIERON MARC|CORRECTED|MERIDIAN WAS|TRANSCRI|ONTBRE|IL+EGIBLE|ONLEESBA|\b\d{1,2} (JANUARI|FEBRUARI|MAART|APRIL|MEI|JUNI|JULI|AUGUSTUS|SEPTEMBER|OKTOBER|NOVEMBER|DECEMBER)\b/;
const GAUGE = /BAROM|THERMOM|TEMPERAT|CELSIUS/; // a bare instrument reading, unless it sits inside a longer remark
export const isDesk = v => DESK.test(v) || (v.length < 90 && GAUGE.test(v));
const ownWords = e => [e, ...(e.also || [])].flatMap(x => KEYS.map(k => [k, x[k]]).filter(([k, v]) => v && !(x.rp || []).includes(k) && !isDesk(v)));
export const remarks = e => { const all = allRemarks(e), own = all.filter(([, v]) => !isDesk(v)); return own.length ? own : all; };
const allRemarks = e => [e, ...(e.also || [])].flatMap(x => KEYS.map(k => [k, x[k]]).filter(([k, v]) => v && !isCode(v) && !((k === 'ot' || k === 'rg' || k === 'en') && !T.get(v) && (isMethod(v) || v.length < 4))));
const DEATH = /OVERLE|DOOD|MURI|FALLEC|VERDRONK|AHOG|\bDIED|DROWN|BURIED|DEPARTED THIS LIFE|\bMORT/i;
export const isDeath = e => remarks(e).some(([, v]) => DEATH.test(v));
const kind = r => r.some(([, v]) => DEATH.test(v)) ? 'death' : r[0][0];
// Only who was sailing alongside: true, and dull twelve times over. Picked last.
const BARE = /IN COMPANY|COMPANY AS|SQUADRON|STORESHIP|\bSCOONER\b|\bCONVOY\b|\bCONOVY\b|\bSAILS?\b.* IN SIGHT|\d SAILS?\b|UNKNOWN|^(AND )?[A-Z]+,? ?(AND|&)? ?[A-Z]*$/, FATE = /WRECK|PIRATE|PRIZE|ENEM|DISTRESS|FIRE|LOST|TOW|BATTLE|ICE\b/;
const VALUE = { li: 5, wa: 5, bi: 4.6, rg: 3, ot: 2.4, ca: 2, en: 1.6 };
export function tour(list, n = 12) { // list: a day's entries. Returns indexes, in order of year.
  const pool = list.map((e, i) => { const own = new Set(ownWords(e).map(r => r[1])), r = remarks(e).filter(([, v]) => own.has(v)); if (!r.length) return null; const unsure = r.some(([, v]) => (T.get(v) || '').includes('(?)')), none = e.lg !== 'ENGLISH' && r.some(([, v]) => !T.get(v)); const len = r.reduce((a, [, v]) => a + v.length, 0);
    return { i, e, k: kind(r), v: Math.max(...r.map(([k]) => VALUE[k])) + (len > 260 ? -2 : len < 14 ? -1.5 : len > 40 ? .6 : 0) + (e.la != null ? .8 : 0) + (e.lg === 'ENGLISH' ? .4 : 0) - (unsure ? 1.6 : 0) - (none ? .5 : 0) - (r.every(([k, v]) => k === 'en' && v.length < 45 && BARE.test(v) && !FATE.test(v)) ? 4 : 0), said: r.map(([, v]) => v).join() }; }).filter(Boolean);
  const out = [], ships = {}, kinds = {};
  while (out.length < n && pool.length) {
    let best = -1, bv = -1e9;
    pool.forEach((p, j) => { const near = out.reduce((a, o) => a + (Math.abs(o.e.y - p.e.y) < 4 ? .7 : 0) + (o.k === 'death' && p.k === 'death' && Math.abs(o.e.y - p.e.y) < 12 ? 1.3 : 0), 0), v = p.v - (out.some(o => o.said === p.said) ? 4 : 0) - (ships[p.e.n] || 0) * 3 - (kinds[p.k] || 0) * .85 - near + (p.e.s && p.e.s < 6 && !out.some(o => o.e.s && o.e.s < 6) ? 1.5 : 0); if (v > bv) { bv = v; best = j; } });
    const [p] = pool.splice(best, 1); out.push(p); ships[p.e.n] = (ships[p.e.n] || 0) + 1; kinds[p.k] = (kinds[p.k] || 0) + 1;
  }
  if (out.length < 4) list.forEach((e, i) => { if (out.length < n && i % Math.ceil(list.length / n) === 0 && !out.some(o => o.i === i)) out.push({ i, e }); });
  return out.map(o => o.i).sort((a, b) => a - b);
}
