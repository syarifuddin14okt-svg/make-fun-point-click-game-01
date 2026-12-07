// paint-hut.js — inside Pell's hut: warm lamplight, the copper cauldron over
// its stove, recipe book, star-anise jar, kitchen drawer and round window.

import { state } from "./state.js";
import { vgrad, glow, seeded, ellipseShadow } from "./paint-helpers.js";
import { drawItemIcon } from "./items.js";

export function paintHut(ctx, t) {
  const f = state.flags;
  // plank wall
  ctx.fillStyle = vgrad(ctx, 0, 470, [[0, "#5e4030"], [1, "#4a2f22"]]);
  ctx.fillRect(0, 0, 1280, 470);
  ctx.strokeStyle = "rgba(30,18,10,.55)"; ctx.lineWidth = 3;
  for (let x = 64; x < 1280; x += 86) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 470); ctx.stroke();
  }
  // floorboards + rug
  ctx.fillStyle = vgrad(ctx, 470, 600, [[0, "#6e4a30"], [1, "#4e3220"]]);
  ctx.fillRect(0, 470, 1280, 130);
  ctx.strokeStyle = "rgba(30,18,10,.5)";
  for (let y = 496; y < 600; y += 26) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke(); }
  ctx.fillStyle = "#7c2d3e";
  ctx.beginPath(); ctx.ellipse(645, 556, 300, 36, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#e3b341"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(645, 556, 272, 29, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(645, 556, 210, 21, 0, 0, Math.PI * 2); ctx.stroke();

  paintWindow(ctx, t);
  paintShelfAndBook(ctx);
  paintCauldron(ctx, t);
  paintDrawer(ctx);
  paintHangingHerbs(ctx, t);
  // lamplight wash
  glow(ctx, 645, 330, 560, "rgba(255,190,110,.9)", f.stoveLit ? 0.34 : 0.2);
}

function paintWindow(ctx, t) {
  const cx = 1138, cy = 214;
  const dawn = state.flags.won;
  glow(ctx, cx, cy, 150, dawn ? "rgba(255,220,150,.95)" : "rgba(150,170,255,.8)", 0.4);
  ctx.fillStyle = dawn ? "#fde68a" : "#2c3566";
  ctx.beginPath(); ctx.arc(cx, cy, 80, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, 80, 0, Math.PI * 2); ctx.clip();
  if (!dawn) {
    const rnd = seeded(5);
    ctx.fillStyle = "#fdf6e3";
    for (let i = 0; i < 40; i++) {
      ctx.globalAlpha = 0.4 + rnd() * 0.6;
      ctx.beginPath(); ctx.arc(cx - 76 + rnd() * 152, cy - 76 + rnd() * 110, 1.4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#fdeec9";
    ctx.beginPath(); ctx.arc(cx - 30, cy - 34, 19, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = "#fff3c4";
    ctx.beginPath(); ctx.arc(cx - 16, cy + 26, 26, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = dawn ? "#5aa7b8" : "#1c2752";
  ctx.fillRect(cx - 80, cy + 34, 160, 46);
  ctx.strokeStyle = "rgba(240,250,255,.7)"; ctx.lineWidth = 2.4;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(cx - 40 + i * 42 + Math.sin(t * 1.3 + i) * 4, cy + 52, 17, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = "#3a2b1a"; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.arc(cx, cy, 82, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(cx - 80, cy); ctx.lineTo(cx + 80, cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, cy - 80); ctx.lineTo(cx, cy + 80); ctx.stroke();
  // sill with a potted herb
  ctx.fillStyle = "#4a3220"; ctx.fillRect(cx - 92, cy + 82, 184, 14);
  ctx.fillStyle = "#b3543a";
  ctx.beginPath(); ctx.moveTo(cx + 44, cy + 82); ctx.lineTo(cx + 76, cy + 82); ctx.lineTo(cx + 70, cy + 56); ctx.lineTo(cx + 50, cy + 56); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#2f7d4f"; ctx.lineWidth = 4; ctx.lineCap = "round";
  for (const dx of [-8, 0, 9]) {
    ctx.beginPath(); ctx.moveTo(cx + 60, cy + 58);
    ctx.quadraticCurveTo(cx + 60 + dx, cy + 38, cx + 58 + dx * 1.7, cy + 26);
    ctx.stroke();
  }
}

function paintShelfAndBook(ctx) {
  const f = state.flags;
  // bookshelf with potion bottles
  ctx.fillStyle = "#3d2817";
  ctx.fillRect(78, 150, 190, 300);
  ctx.fillStyle = "#54371f";
  ctx.fillRect(90, 162, 166, 276);
  for (const shelfY of [248, 338, 428]) {
    ctx.fillStyle = "#3d2817"; ctx.fillRect(90, shelfY, 166, 12);
  }
  const bottleCols = ["#2dd4bf", "#f472b6", "#a78bfa", "#fbbf24", "#34d399", "#60a5fa"];
  const rnd = seeded(31);
  for (let shelf = 0; shelf < 2; shelf++) {
    const baseY = shelf === 0 ? 248 : 338;
    for (let i = 0; i < 5; i++) {
      const x = 108 + i * 32, h = 34 + rnd() * 26;
      ctx.fillStyle = bottleCols[(shelf * 5 + i) % bottleCols.length];
      ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.ellipse(x, baseY - h / 2, 11, h / 2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#b5793f"; ctx.fillRect(x - 3.5, baseY - h - 6, 7, 8);
    }
  }
  // the big recipe book on its lectern shelf (hotspot)
  ctx.save();
  ctx.translate(167, 392); ctx.rotate(-0.06);
  ctx.fillStyle = "#6d1f2c"; ctx.fillRect(-58, -46, 116, 92);
  ctx.fillStyle = "#f3e2c7"; ctx.fillRect(-50, -38, 100, 76);
  ctx.strokeStyle = "#8a6f4d"; ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(-40, -22 + i * 13); ctx.lineTo(38, -22 + i * 13); ctx.stroke();
  }
  ctx.fillStyle = "#e3b341";
  ctx.beginPath(); ctx.arc(0, -30, 6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#fdeec9"; ctx.font = "italic 16px Georgia, serif"; ctx.textAlign = "center";
  ctx.fillText("Recipes", 167, 462);

  // spice shelf with the star-anise jar (hotspot)
  ctx.fillStyle = "#3d2817"; ctx.fillRect(272, 352, 180, 13);
  for (const [x, col] of [[300, "#c94f3d"], [392, "#2f7d4f"], [428, "#e3b341"]]) {
    ctx.fillStyle = "rgba(220,240,245,.28)";
    ctx.strokeStyle = "rgba(220,245,255,.8)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x - 17, 302, 34, 50, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = col; ctx.fillRect(x - 13, 322, 26, 26);
    ctx.fillStyle = "#8a5a2b"; ctx.fillRect(x - 18, 294, 36, 10);
  }
  if (!f.tookAnise) {
    glow(ctx, 348, 300, 58, "rgba(255,220,160,.9)", 0.35);
    ctx.fillStyle = "rgba(220,240,245,.3)";
    ctx.strokeStyle = "rgba(220,245,255,.9)"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.roundRect(322, 272, 52, 80, 9); ctx.fill(); ctx.stroke();
    drawItemIcon(ctx, "anise", 348, 316, 0.85);
    ctx.fillStyle = "#8a5a2b"; ctx.fillRect(320, 262, 56, 13);
  }
}

function paintCauldron(ctx, t) {
  const f = state.flags;
  const cx = 645;
  ellipseShadow(ctx, cx, 566, 150, 16, 0.45);
  // brick stove + firebox (hotspot)
  ctx.fillStyle = "#6b4a44";
  ctx.fillRect(cx - 105, 470, 210, 92);
  ctx.strokeStyle = "rgba(40,22,18,.6)"; ctx.lineWidth = 3;
  for (let y = 492; y < 562; y += 22) { ctx.beginPath(); ctx.moveTo(cx - 105, y); ctx.lineTo(cx + 105, y); ctx.stroke(); }
  for (let x = cx - 70; x < cx + 105; x += 42) { ctx.beginPath(); ctx.moveTo(x, 470); ctx.lineTo(x, 562); ctx.stroke(); }
  ctx.fillStyle = "#180c08";
  ctx.beginPath(); ctx.roundRect(cx - 62, 498, 124, 56, 24); ctx.fill();
  if (f.stoveLit) {
    glow(ctx, cx, 526, 110, "rgba(255,150,60,.95)", 0.65);
    for (let i = 0; i < 5; i++) {
      const fx = cx - 38 + i * 19;
      const fh = 30 + Math.sin(t * 9 + i * 1.9) * 8;
      const flame = ctx.createLinearGradient(0, 550, 0, 550 - fh);
      flame.addColorStop(0, "#f97316"); flame.addColorStop(0.6, "#fbbf24"); flame.addColorStop(1, "#fef3c7");
      ctx.fillStyle = flame;
      ctx.beginPath();
      ctx.moveTo(fx - 10, 550);
      ctx.quadraticCurveTo(fx - 3, 550 - fh * 0.6, fx + Math.sin(t * 7 + i) * 4, 550 - fh);
      ctx.quadraticCurveTo(fx + 6, 550 - fh * 0.55, fx + 10, 550);
      ctx.closePath(); ctx.fill();
    }
  } else {
    ctx.fillStyle = "#3a3a42";
    ctx.beginPath(); ctx.ellipse(cx, 542, 44, 10, 0, 0, Math.PI * 2); ctx.fill();
  }
  // copper pot
  const pot = ctx.createLinearGradient(cx - 120, 0, cx + 120, 0);
  pot.addColorStop(0, "#8a4a2a"); pot.addColorStop(0.35, "#d97b4f"); pot.addColorStop(0.55, "#f0a56e"); pot.addColorStop(1, "#7c3f22");
  ctx.fillStyle = pot;
  ctx.beginPath();
  ctx.moveTo(cx - 118, 372);
  ctx.bezierCurveTo(cx - 122, 448, cx - 70, 482, cx, 482);
  ctx.bezierCurveTo(cx + 70, 482, cx + 122, 448, cx + 118, 372);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(70,34,16,.7)"; ctx.lineWidth = 4; ctx.stroke();
  // rim + brew surface
  ctx.fillStyle = "#5e3220";
  ctx.beginPath(); ctx.ellipse(cx, 372, 120, 26, 0, 0, Math.PI * 2); ctx.fill();
  const brewCol = f.brewed ? "#8a6a3a"
    : f.addedWater && f.addedAnise ? "#fbbf24"
    : f.addedWater ? "#2dd4bf" : "#274b4a";
  const brew = ctx.createRadialGradient(cx, 366, 8, cx, 372, 112);
  brew.addColorStop(0, "#fff7d6"); brew.addColorStop(0.35, brewCol); brew.addColorStop(1, brewCol);
  ctx.fillStyle = f.stoveLit || f.addedWater ? brew : "#1e3838";
  ctx.beginPath(); ctx.ellipse(cx, 372, 108, 21, 0, 0, Math.PI * 2); ctx.fill();
  if (f.stoveLit && !f.brewed) {
    // bubbles + steam curls
    ctx.fillStyle = "rgba(255,255,255,.8)";
    for (let i = 0; i < 7; i++) {
      const bx = cx - 80 + ((i * 53 + Math.floor(t * 30)) % 160);
      const by = 372 + Math.sin(t * 4 + i * 2.2) * 7;
      ctx.beginPath(); ctx.arc(bx, by, 3 + (i % 3) * 1.8, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = "rgba(245,240,255,.55)"; ctx.lineWidth = 5; ctx.lineCap = "round";
    for (let i = 0; i < 3; i++) {
      const sx = cx - 52 + i * 52;
      ctx.beginPath();
      ctx.moveTo(sx, 344);
      ctx.bezierCurveTo(sx - 14, 316, sx + 16, 296, sx + Math.sin(t * 2 + i * 2) * 10, 262);
      ctx.stroke();
    }
    glow(ctx, cx, 366, 150, f.addedWater && f.addedAnise ? "rgba(251,191,36,.95)" : "rgba(45,212,191,.8)", 0.4);
  }
  // handles + stirring spoon resting on the rim
  ctx.strokeStyle = "#5e3220"; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.arc(cx - 122, 402, 20, Math.PI * 0.4, Math.PI * 1.5); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx + 122, 402, 20, Math.PI * 1.5, Math.PI * 0.6); ctx.stroke();
  ctx.strokeStyle = "#8a5a2b"; ctx.lineWidth = 9; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(cx + 44, 366); ctx.lineTo(cx + 118, 282); ctx.stroke();
  ctx.fillStyle = "#b5793f";
  ctx.beginPath(); ctx.ellipse(cx + 40, 370, 13, 8, 0.7, 0, Math.PI * 2); ctx.fill();
}

function paintDrawer(ctx) {
  const f = state.flags;
  // counter + drawer unit (hotspot)
  ctx.fillStyle = "#54371f"; ctx.fillRect(852, 360, 252, 202);
  ctx.fillStyle = "#6e4a30"; ctx.fillRect(840, 344, 276, 22);
  ctx.fillStyle = "#654226";
  ctx.fillRect(872, 386, 212, 84);
  ctx.strokeStyle = "#3d2817"; ctx.lineWidth = 4;
  ctx.strokeRect(872, 386, 212, 84);
  ctx.fillRect(872, 484, 212, 64);
  ctx.strokeRect(872, 484, 212, 64);
  ctx.fillStyle = "#e3b341";
  ctx.beginPath(); ctx.arc(978, 428, 8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(978, 516, 8, 0, Math.PI * 2); ctx.fill();
  if (f.drawerOpen) {
    ctx.fillStyle = "#2c1c10"; ctx.fillRect(878, 392, 200, 30);
    if (!f.tookMatches) drawItemIcon(ctx, "matches", 978, 408, 0.8);
  }
  // kettle + mug on the counter
  ctx.fillStyle = "#3f4a5a";
  ctx.beginPath(); ctx.ellipse(918, 322, 30, 24, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#2c3542"; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(918, 308, 20, Math.PI, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "#c94f3d"; ctx.fillRect(1024, 318, 26, 26);
  ctx.strokeStyle = "#8a3527"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(1056, 331, 9, -Math.PI / 2, Math.PI / 2); ctx.stroke();
  // exit door hint at far left
  ctx.fillStyle = "#3d2817";
  ctx.beginPath(); ctx.roundRect(24, 452, 120, 148, 10); ctx.fill();
  ctx.fillStyle = "#fdeec9"; ctx.font = "bold 17px Georgia, serif"; ctx.textAlign = "center";
  ctx.fillText("← cove", 84, 530);
}

function paintHangingHerbs(ctx, t) {
  ctx.strokeStyle = "#8a6f4d"; ctx.lineWidth = 3;
  for (const [x, col] of [[430, "#2f7d4f"], [500, "#7c5cbf"], [810, "#c94f6d"]]) {
    const sway = Math.sin(t * 1.4 + x) * 5;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + sway, 74); ctx.stroke();
    ctx.fillStyle = col;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.ellipse(x + sway + Math.sin(i * 2.4) * 12, 84 + i * 13, 8, 15, Math.sin(i * 2.4) * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
