// audio.js — tiny synthesized cues (no audio files): plucks, splashes, fire,
// crystal hums and a soft wave bed. Starts on the first click; M mutes.

import { state } from "./state.js";

let ctx = null;
let master = null;

export function ensureAudio() {
  if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = state.muted ? 0 : 0.5;
  master.connect(ctx.destination);
  startWaves();
}

export function setMuted(muted) {
  state.muted = muted;
  if (master) master.gain.value = muted ? 0 : 0.5;
}

function tone(freq, dur, type = "sine", gain = 0.16, slideTo = null, delay = 0) {
  if (!ctx) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g); g.connect(master);
  osc.start(t0); osc.stop(t0 + dur + 0.05);
}

function noise(dur, filterFreq, gain = 0.12, delay = 0) {
  if (!ctx) return;
  const t0 = ctx.currentTime + delay;
  const len = Math.floor(ctx.sampleRate * dur);
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource(); src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass"; filter.frequency.value = filterFreq; filter.Q.value = 0.8;
  const g = ctx.createGain(); g.gain.value = gain;
  src.connect(filter); filter.connect(g); g.connect(master);
  src.start(t0);
}

function startWaves() {
  // looping filtered noise, breathing slowly — the cove at night
  const len = ctx.sampleRate * 4;
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    last = last * 0.98 + (Math.random() * 2 - 1) * 0.02;
    data[i] = last * 3.2;
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer; src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass"; filter.frequency.value = 420;
  const g = ctx.createGain(); g.gain.value = 0.05;
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.09;
  const lfoGain = ctx.createGain(); lfoGain.gain.value = 0.025;
  lfo.connect(lfoGain); lfoGain.connect(g.gain);
  src.connect(filter); filter.connect(g); g.connect(master);
  src.start(); lfo.start();
}

export function playCue(name) {
  if (!ctx || state.muted) return;
  switch (name) {
    case "pickup": tone(660, 0.18, "triangle", 0.16); tone(990, 0.24, "triangle", 0.13, null, 0.07); break;
    case "select": tone(520, 0.1, "triangle", 0.1); break;
    case "splash": noise(0.5, 900, 0.16); tone(340, 0.4, "sine", 0.08, 180); break;
    case "step": noise(0.08, 300, 0.05); break;
    case "unlock": tone(220, 0.12, "square", 0.06); tone(440, 0.2, "triangle", 0.14, null, 0.1); break;
    case "drawer": noise(0.3, 500, 0.1); break;
    case "page": noise(0.22, 1800, 0.07); break;
    case "fire": noise(0.9, 700, 0.14); tone(160, 0.7, "sine", 0.07, 90); break;
    case "brew": [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.5, "triangle", 0.13, null, i * 0.13)); break;
    case "chime": tone(880, 0.4, "sine", 0.14); tone(1318, 0.5, "sine", 0.1, null, 0.1); break;
    case "crystal": [1046, 1568, 2093].forEach((f, i) => tone(f, 0.9, "sine", 0.07, null, i * 0.09)); break;
    case "win": [392, 523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.8, "triangle", 0.15, null, i * 0.16)); break;
    default: break;
  }
}
