// The wind, made from two numbers: the force each ship logged, and where it came from.
// Air moving past rope and wood has no hiss of its own. It is a low body, a few wandering tones, and gusts that raise
// loudness and pitch together. Works live and in an OfflineAudioContext, so it can be rendered and checked.

const speed = b => .836 * Math.pow(Math.max(0, b), 1.5);           // Beaufort force to metres per second
const DT = .16;

function noise(ctx, seconds, slope) {                                // slope 2 = brown (soft, deep), 1 = pink
  const n = Math.floor(ctx.sampleRate * seconds), x = Math.floor(ctx.sampleRate * .5), buf = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = new Float32Array(n + x); let a = 0, p = 0, q = 0, r = 0, peak = 0;
    for (let i = 0; i < d.length; i++) {
      const w = Math.random() * 2 - 1;
      if (slope === 2) { a = .996 * a + w * .06; d[i] = a; } else { p = .99765 * p + w * .099; q = .963 * q + w * .2965; r = .57 * r + w * 1.0526; d[i] = p + q + r + w * .1848; }
    }
    const o = buf.getChannelData(c);
    for (let i = 0; i < n; i++) { const f = i < x ? i / x : 1; o[i] = i < x ? d[i] * Math.sqrt(f) + d[n + i] * Math.sqrt(1 - f) : d[i]; peak = Math.max(peak, Math.abs(o[i])); }
    for (let i = 0; i < n; i++) o[i] /= peak;
  }
  return buf;
}

export function makeWind(ctx, out, opt = {}) {
  const { creak = 1, tones = .3, sharp = .3, laps = .35, buffet = .8, air = .6 } = opt, brown = noise(ctx, 23, 2), pink = noise(ctx, 17, 1);
  const G = v => { const n = ctx.createGain(); n.gain.value = v; return n; };
  const F = (type, f, q) => { const n = ctx.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; return n; };
  const src = (buf, rate) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = rate; s.start(0, Math.random() * buf.duration); return s; };
  const chain = (...n) => { n.reduce((a, b) => (a.connect(b), b)); return n[n.length - 1]; };
  const pan = ctx.createStereoPanner(), sea = G(1); const trim = G(.3), low = G(.62); pan.connect(trim).connect(out); sea.connect(low).connect(out); // wind and water levels, set by measuring

  const bodyF = F('lowpass', 120, .3), bodyF2 = F('lowpass', 160, .3), bodyG = G(0); chain(src(brown, 1), bodyF, bodyF2, bodyG, pan);
  // Buffeting: air hitting you in uneven shoves, felt more than heard. And a soft breath of moving air above it.
  const bufF = F('lowpass', 85, .5), bufG = G(0); chain(src(brown, .71), bufF, bufG, pan); const airF = F('bandpass', 420, .45), airG = G(0); chain(src(pink, .93), airF, airG, pan);
  // Four tones that wander on their own: the moan of the wind in rope. Two filters each keep the hiss out.
  const tone = [[190, 5, .95], [300, 7, .62], [455, 9, .36], [690, 12, .17]].map(([f, q, g], i) => {
    const a = F('bandpass', f, q * sharp), b = F('bandpass', f, q * .6 * sharp), v = G(0), p = ctx.createStereoPanner(); p.pan.value = [-.35, .3, -.15, .4][i];
    chain(src(pink, .83 + i * .11), a, b, v, p, pan); return { f, g, a, b, v, wander: 0, flutter: 0 };
  });
  const rigA = F('bandpass', 900, 34), rigB = F('bandpass', 900, 20), rigG = G(0); chain(src(pink, 1.27), rigA, rigB, rigG, pan);
  const washF = F('lowpass', 240, .3), washG = G(0); chain(src(brown, 1.4), washF, washG, sea);

  let b = opt.b ?? 3, want = b, dir = null, slow = 0, slowV = 0, quick = 0, shove = 0, nextLap = .6, nextCreak = 5, phase = Math.random() * 6;
  const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) * 1.15;
  const ramp = (p, v, t) => p.linearRampToValueAtTime(v, t);

  function lap(t, size) {                                            // one small slap of water on the hull
    const s = ctx.createBufferSource(), f = F('lowpass', 700, .4), h = F('highpass', 210, .5), g = G(0), p = ctx.createStereoPanner(), len = .9 + Math.random() * 1.1;
    s.buffer = brown; s.playbackRate.value = 1.6 + Math.random(); p.pan.value = Math.random() * 1.2 - .6;
    f.frequency.setValueAtTime(420 + Math.random() * 200, t); f.frequency.linearRampToValueAtTime(900 + Math.random() * 500, t + len * .4); f.frequency.linearRampToValueAtTime(220, t + len);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(size, t + len * .4); g.gain.setTargetAtTime(0, t + len * .45, len * .22);
    chain(s, f, h, g, p, sea); s.start(t, Math.random() * 20); s.stop(t + len * 2.4);
  }
  function groan(t, size) {                                          // one creak of timber: a slow stick-and-slip, not a note
    const s = ctx.createBufferSource(), n = Math.floor(ctx.sampleRate * 1.1), buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0), base = 26 + Math.random() * 16; let ph = 0;
    for (let i = 0; i < n; i++) { const u = i / n; ph += (base + 24 * Math.sin(Math.PI * u) + Math.random() * 5) / ctx.sampleRate; if (ph > 1) { ph -= 1; d[i] = (.5 + Math.random() * .5) * Math.sin(Math.PI * u) ** 2; } }
    s.buffer = buf; const a = F('bandpass', 310 + Math.random() * 90, 6), c = F('bandpass', 640 + Math.random() * 160, 8), g = G(size * 9), g2 = G(size * 5), p = ctx.createStereoPanner(); p.pan.value = Math.random() - .5;
    s.connect(a); s.connect(c); a.connect(g); c.connect(g2); g.connect(p); g2.connect(p); p.connect(sea); s.start(t);
  }

  return {
    set(force, from) { want = force; dir = from; },
    jump(force, from) { want = b = force; dir = from; },
    step: DT,
    tick(t) {                                                        // plan the next short stretch, ending at time t
      b += (want - b) * (1 - Math.exp(-DT / 1.1));
      slowV += (-slow * .55 - slowV * .95) * DT + gauss() * .62 * Math.sqrt(DT); slow += slowV * DT; quick += -quick * DT / .5 + gauss() * .5 * Math.sqrt(DT);
      const gust = Math.max(-.75, Math.min(1.1, slow * .95 + quick * .22)), v = Math.max(0, speed(b) * (1 + .5 * gust)), k = v / 20;
      ramp(bodyF.frequency, 55 + v * 13, t); ramp(bodyF2.frequency, 75 + v * 17, t); ramp(bodyG.gain, 1.5 * Math.pow(k, 1.25), t);
      shove += -shove * DT / .28 + gauss() * 1.5 * Math.sqrt(DT); const hit = Math.max(0, .35 + slow * .6 + shove);
      ramp(bufG.gain, buffet * 2.6 * Math.pow(k, 1.1) * hit * hit, t); ramp(airF.frequency, 260 + v * 22, t); ramp(airG.gain, air * 1.5 * Math.pow(k, 1.3) * (.7 + .3 * hit), t);
      for (const [i, o] of tone.entries()) {
        o.wander += -o.wander * DT / 2.2 + gauss() * .085 * Math.sqrt(DT); o.flutter += -o.flutter * DT / .8 + gauss() * .55 * Math.sqrt(DT);
        const f = o.f * (.62 + v / 24) * (1 + o.wander); ramp(o.a.frequency, f, t); ramp(o.b.frequency, f, t);
        ramp(o.v.gain, tones * o.g * 5.2 * Math.pow(k, 1.35 + i * .35) * Math.max(.12, 1 + o.flutter), t);
      }
      const whistle = Math.max(0, v - 14) / 14; ramp(rigA.frequency, 640 + v * 17 * (1 + tone[3].wander), t); ramp(rigB.frequency, 640 + v * 17 * (1 + tone[3].wander), t); ramp(rigG.gain, 1.3 * whistle * whistle, t);
      phase += DT * (2 * Math.PI / 7.5); const swell = .5 + .5 * Math.sin(phase + Math.sin(phase * .37));
      ramp(washF.frequency, 130 + 26 * b + 150 * swell, t); ramp(washG.gain, .012 + .0014 * b * b * (.4 + .8 * swell), t);
      ramp(pan.pan, dir == null ? 0 : Math.sin(dir * Math.PI / 180) * .4, t);
      if ((nextLap -= DT) < 0) { lap(t + .05, laps * (.035 + .012 * b) * (.5 + Math.random())); nextLap = b < 3 ? 1.3 + Math.random() * 3 : .7 + Math.random() * 2; }
      if (creak && b > 4.5 && (nextCreak -= DT) < 0) { groan(t + .05, creak * (.02 + .004 * b)); nextCreak = 7 + Math.random() * 11; }
    },
  };
}
