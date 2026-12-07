// paint-grotto.js — the Sleeping Grotto: singing crystals, the great stone
// turtle, the dawn mural and a still black pool. After the elixir she wakes
// and dawn light pours in from the arch.

import { state } from "./state.js";
import { vgrad, glow, seeded, ellipseShadow } from "./paint-helpers.js";

export function paintGrotto(ctx, t) {
  const won = state.flags.won;
  ctx.fillStyle = won
    ? vgrad(ctx, 0, 600, [[0, "#4a3a5e"], [0.6, "#3a2c4e"], [1, "#2c213e"]])
    : vgrad(ctx, 0, 600, [[0, "#17102c"], [0.6, "#120c24"], [1, "#0b0718"]]);
  ctx.fillRect(0, 0, 1280, 600);
  paintCaveWalls(ctx, won);
  paintCrystals(ctx, t);
  paintMural(ctx);
  paintTurtle(ctx, t, won);
  paintPool(ctx, t);
  paintExitArch(ctx, t, won);
  if (won) {
    glow(ctx, 1210, 300, 420, "rgba(255,205,110,.95)", 0.55);
    glow(ctx, 645, 380, 320, "rgba(255,190,90,.9)", 0.35);
  }
}

function paintCaveWalls(ctx, won) {
  // layered rock silhouettes, stalactites overhead
  ctx.fillStyle = won ? "#3d2f52" : "#241843";
  ctx.beginPath();
  ctx.moveTo(0, 600); ctx.lineTo(0, 120);
  ctx.quadraticCurveTo(320, 30, 640, 66);
  ctx.quadraticCurveTo(980, 30, 1280, 110);
  ctx.lineTo(1280, 600); ctx.closePath(); ctx.fill();
  ctx.fillStyle = won ? "#332747" : "#1a1233";
  const rnd = seeded(17);
  for (let i = 0; i < 16; i++) {
    const x = 30 + i * 80 + rnd() * 30;
    const len = 60 + rnd() * 120;
    ctx.beginPath();
    ctx.moveTo(x - 22, 0); ctx.lineTo(x + 22, 0); ctx.lineTo(x + (rnd() - 0.5) * 14, len);
    ctx.closePath(); ctx.fill();
  }
  // floor
  ctx.fillStyle = won ? "#4a3a5e" : "#2c2050";
  ctx.beginPath();
  ctx.moveTo(0, 600); ctx.lineTo(0, 540);
  ctx.quadraticCurveTo(640, 505, 1280, 545);
  ctx.lineTo(1280, 600); ctx.closePath(); ctx.fill();
  const rnd2 = seeded(23);
  ctx.fillStyle = "rgba(160,140,200,.35)";
  for (let i = 0; i < 70; i++) {
    ctx.beginPath();
    ctx.ellipse(rnd2() * 1280, 528 + rnd2() * 66, 3 + rnd2() * 7, 2 + rnd2() * 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // faint cave paintings of waves on the back wall
  ctx.strokeStyle = "rgba(190,160,220,.35)"; ctx.lineWidth = 3;
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.arc(330 + i * 90, 190 + row * 44, 26, Math.PI * 1.05, Math.PI * 1.95);
      ctx.stroke();
    }
  }
}

function crystalCluster(ctx, x, baseY, s, hue, t) {
  const cols = hue === "blue"
    ? ["#38bdf8", "#7dd3fc", "#e0f2fe"]
    : ["#c084fc", "#e9d5ff", "#f5f3ff"];
  glow(ctx, x, baseY - 70 * s, 130 * s, hue === "blue" ? "rgba(56,189,248,.85)" : "rgba(192,132,252,.85)", 0.4 + Math.sin(t * 2.4 + x) * 0.08);
  const shards = [[-34, 0.72, -0.32], [-12, 1.15, -0.1], [14, 0.95, 0.14], [36, 0.6, 0.38], [0, 0.5, 0.02]];
  for (const [dx, hs, lean] of shards) {
    const h = 150 * s * hs, w = 17 * s;
    ctx.save();
    ctx.translate(x + dx * s, baseY);
    ctx.rotate(lean);
    const g = ctx.createLinearGradient(0, -h, 0, 0);
    g.addColorStop(0, cols[2]); g.addColorStop(0.45, cols[1]); g.addColorStop(1, cols[0]);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-w, 0); ctx.lineTo(-w * 0.55, -h * 0.78); ctx.lineTo(0, -h);
    ctx.lineTo(w * 0.55, -h * 0.78); ctx.lineTo(w, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.65)"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, -h); ctx.lineTo(0, 0); ctx.stroke();
    ctx.restore();
  }
}

function paintCrystals(ctx, t) {
  crystalCluster(ctx, 185, 540, 1.25, "blue", t);
  crystalCluster(ctx, 330, 552, 0.7, "violet", t + 1);
  crystalCluster(ctx, 905, 548, 0.62, "violet", t + 2);
}

function paintMural(ctx) {
  // a framed dawn mural: sun, turtle, small figure pouring gold
  ctx.fillStyle = "#2c2050";
  ctx.beginPath(); ctx.roundRect(918, 140, 262, 185, 12); ctx.fill();
  ctx.strokeStyle = "#8a6f4d"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(918, 140, 262, 185, 12); ctx.stroke();
  ctx.save();
  ctx.beginPath(); ctx.roundRect(928, 150, 242, 165, 8); ctx.clip();
  ctx.fillStyle = vgrad(ctx, 150, 315, [[0, "#312e63"], [0.6, "#9d4e6d"], [1, "#f0a56e"]]);
  ctx.fillRect(928, 150, 242, 165);
  ctx.fillStyle = "#ffe9a8";
  ctx.beginPath(); ctx.arc(1049, 262, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#274b63"; ctx.fillRect(928, 272, 242, 43);
  ctx.strokeStyle = "rgba(240,250,255,.8)"; ctx.lineWidth = 2.4;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(970 + i * 78, 288, 22, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  }
  // painted turtle + pourer
  ctx.fillStyle = "#3d5a4a";
  ctx.beginPath(); ctx.ellipse(1049, 268, 52, 24, 0, Math.PI, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(1108, 258, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#1f6f6b";
  ctx.beginPath(); ctx.moveTo(972, 268); ctx.lineTo(986, 224); ctx.lineTo(1000, 268); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#f2c79b";
  ctx.beginPath(); ctx.arc(986, 216, 8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 4; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(1002, 238); ctx.quadraticCurveTo(1024, 246, 1036, 256); ctx.stroke();
  ctx.restore();
}

function paintTurtle(ctx, t, won) {
  const cx = 645, base = 552;
  ellipseShadow(ctx, cx, base + 4, 235, 20, 0.5);
  const breathe = won ? Math.sin(t * 1.6) * 3 : Math.sin(t * 0.7) * 2;
  // flippers
  ctx.fillStyle = won ? "#4a7a5e" : "#3d4a52";
  ctx.beginPath(); ctx.ellipse(cx - 185, base - 16, 62, 24, 0.35, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx + 195, base - 14, 66, 25, -0.3, 0, Math.PI * 2); ctx.fill();
  // great domed shell, stone-crusted while asleep, mossy green awake
  const shell = ctx.createRadialGradient(cx - 70, 360 + breathe, 40, cx, 450, 280);
  if (won) {
    shell.addColorStop(0, "#7fb069"); shell.addColorStop(0.55, "#4a7a5e"); shell.addColorStop(1, "#2f5240");
  } else {
    shell.addColorStop(0, "#6a6f7e"); shell.addColorStop(0.55, "#4c5163"); shell.addColorStop(1, "#32364a");
  }
  ctx.fillStyle = shell;
  ctx.beginPath();
  ctx.ellipse(cx, base - 30, 225, 175 + breathe, 0, Math.PI, Math.PI * 2);
  ctx.closePath(); ctx.fill();
  // shell plates
  ctx.strokeStyle = won ? "rgba(24,48,36,.65)" : "rgba(18,20,34,.7)";
  ctx.lineWidth = 4;
  for (const [px, py, pr] of [[-110, -128, 52], [0, -158, 62], [112, -126, 52], [-58, -72, 46], [62, -70, 46], [0, -96, 40]]) {
    ctx.beginPath();
    ctx.ellipse(cx + px, base + py + breathe * 0.5, pr, pr * 0.72, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // moss, barnacles and tiny crystals growing on the shell
  const rnd = seeded(61);
  ctx.fillStyle = won ? "rgba(127,176,105,.85)" : "rgba(90,110,110,.7)";
  for (let i = 0; i < 26; i++) {
    const a = Math.PI + rnd() * Math.PI;
    const rx = 225 * Math.cos(a) * (0.55 + rnd() * 0.4);
    const ry = (175 + breathe) * Math.sin(a) * (0.55 + rnd() * 0.4);
    ctx.beginPath();
    ctx.ellipse(cx + rx, base - 30 + ry, 8 + rnd() * 16, 5 + rnd() * 8, rnd(), 0, Math.PI * 2);
    ctx.fill();
  }
  crystalCluster(ctx, cx - 120, base - 168 + breathe, 0.34, "blue", t);
  // head: tucked and dreaming, or raised and delighted
  const hx = cx + 238, hy = won ? base - 128 + Math.sin(t * 1.6) * 4 : base - 66;
  ctx.strokeStyle = won ? "#4a7a5e" : "#454b5c";
  ctx.lineWidth = 34; ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(cx + 180, base - 56);
  ctx.quadraticCurveTo(cx + 228, hy + 26, hx, hy + 8);
  ctx.stroke();
  ctx.fillStyle = won ? "#5e8f6e" : "#565d70";
  ctx.beginPath(); ctx.ellipse(hx + 12, hy, 38, 30, -0.15, 0, Math.PI * 2); ctx.fill();
  if (won) {
    ctx.fillStyle = "#fff7e6";
    ctx.beginPath(); ctx.arc(hx + 26, hy - 8, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#241536";
    ctx.beginPath(); ctx.arc(hx + 29, hy - 8, 4.4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(24,48,36,.9)"; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(hx + 28, hy + 8, 13, 0.1 * Math.PI, 0.8 * Math.PI); ctx.stroke();
    ctx.fillStyle = "rgba(244,160,160,.55)";
    ctx.beginPath(); ctx.ellipse(hx + 8, hy + 8, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.strokeStyle = "rgba(18,20,34,.85)"; ctx.lineWidth = 3.6;
    ctx.beginPath(); ctx.arc(hx + 24, hy - 4, 10, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    // drifting Zzz
    ctx.fillStyle = "rgba(200,190,240,.85)";
    ctx.font = "bold 26px Georgia, serif"; ctx.textAlign = "center";
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.16 + i / 3) % 1;
      ctx.globalAlpha = 0.9 * (1 - p);
      ctx.font = `bold ${18 + p * 20}px Georgia, serif`;
      ctx.fillText("Z", hx + 34 + p * 44, hy - 34 - p * 58);
    }
    ctx.globalAlpha = 1;
  }
}

function paintPool(ctx, t) {
  const cx = 1055, cy = 526;
  const water = ctx.createRadialGradient(cx, cy, 8, cx, cy, 150);
  water.addColorStop(0, "#2c3e63"); water.addColorStop(0.6, "#16224d"); water.addColorStop(1, "#0a1028");
  ctx.fillStyle = water;
  ctx.beginPath(); ctx.ellipse(cx, cy, 148, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(160,200,255,.55)"; ctx.lineWidth = 2.2;
  for (let i = 0; i < 3; i++) {
    const r = ((t * 16 + i * 36) % 100) / 100;
    ctx.globalAlpha = 0.6 * (1 - r);
    ctx.beginPath(); ctx.ellipse(cx - 20, cy, 16 + r * 96, 5 + r * 22, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = "rgba(192,132,252,.8)";
  ctx.beginPath(); ctx.ellipse(cx + 58, cy - 6, 26, 5, -0.15, 0, Math.PI * 2); ctx.fill();
}

function paintExitArch(ctx, t, won) {
  // the way back to the cove, moonlit or dawn-lit
  const g = ctx.createRadialGradient(1212, 420, 10, 1212, 430, 150);
  g.addColorStop(0, won ? "#fde68a" : "#8fa3d9");
  g.addColorStop(0.55, won ? "#c98a6d" : "#3d4a7a");
  g.addColorStop(1, "rgba(20,16,44,0)");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(1212, 430, 66, 132, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(253,238,201,.95)";
  ctx.beginPath(); ctx.arc(1202, 356, won ? 17 : 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#fdeec9"; ctx.font = "bold 17px Georgia, serif"; ctx.textAlign = "center";
  ctx.fillText("cove →", 1208, 578);
  void t;
}
