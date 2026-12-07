// paint-cove.js — the Moonlit Cove: dusk sky, moonlit sea, glowing tidepool,
// the hut on its cliff path, the grotto arch, and Captain Barnacle's sand.
// After the win the same cove is repainted at dawn.

import { state } from "./state.js";
import { vgrad, glow, stars, moon, rock, seeded, ellipseShadow } from "./paint-helpers.js";
import { drawCrab } from "./character.js";
import { drawItemIcon } from "./items.js";

export function paintCove(ctx, t) {
  const dawn = state.flags.won;
  paintSky(ctx, dawn);
  paintSea(ctx, t, dawn);
  paintCliffAndHut(ctx, t, dawn);
  paintGrottoArch(ctx, dawn);
  paintSand(ctx, dawn);
  paintTidepool(ctx, t);
  paintCoveProps(ctx, t);
  drawCrab(ctx, 1076, 532, t, state.flags.fedCrab);
}

function paintSky(ctx, dawn) {
  ctx.fillStyle = dawn
    ? vgrad(ctx, 0, 400, [[0, "#7dd3fc"], [0.45, "#fda4af"], [0.8, "#fde68a"], [1, "#fef3c7"]])
    : vgrad(ctx, 0, 400, [[0, "#191038"], [0.45, "#3b2566"], [0.78, "#7c3f6d"], [1, "#c96f4a"]]);
  ctx.fillRect(0, 0, 1280, 400);
  if (!dawn) {
    stars(ctx, 150, 1280, 300, 42);
    moon(ctx, 300, 108, 42);
  } else {
    glow(ctx, 300, 330, 260, "rgba(255,214,120,.95)", 0.75);
    ctx.fillStyle = "#fff3c4";
    ctx.beginPath(); ctx.arc(300, 335, 46, 0, Math.PI * 2); ctx.fill();
  }
  // soft clouds
  ctx.fillStyle = dawn ? "rgba(255,240,230,.75)" : "rgba(70,48,110,.55)";
  for (const [x, y, w] of [[150, 90, 240], [620, 66, 300], [980, 120, 260], [430, 150, 200]]) {
    ctx.beginPath();
    ctx.ellipse(x, y, w / 2, 20, 0, 0, Math.PI * 2);
    ctx.ellipse(x + w / 4, y + 12, w / 3, 15, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // distant headland
  ctx.fillStyle = dawn ? "#8a6a8f" : "#2c1e4e";
  ctx.beginPath();
  ctx.moveTo(0, 392); ctx.quadraticCurveTo(240, 300, 520, 368);
  ctx.quadraticCurveTo(760, 398, 1280, 380); ctx.lineTo(1280, 400); ctx.lineTo(0, 400);
  ctx.closePath(); ctx.fill();
}

function paintSea(ctx, t, dawn) {
  ctx.fillStyle = dawn
    ? vgrad(ctx, 385, 520, [[0, "#f9a8a0"], [0.4, "#5aa7b8"], [1, "#2c6e7f"]])
    : vgrad(ctx, 385, 520, [[0, "#4a3a7a"], [0.35, "#27356e"], [1, "#16224d"]]);
  ctx.fillRect(0, 385, 1280, 140);
  // moon/sun glitter path
  const rnd = seeded(7);
  ctx.save();
  for (let i = 0; i < 90; i++) {
    const y = 392 + rnd() * 118;
    const spread = 26 + (y - 385) * 0.9;
    const x = 300 + (rnd() - 0.5) * 2 * spread + Math.sin(t * 1.6 + i) * 4;
    ctx.globalAlpha = 0.25 + rnd() * 0.55;
    ctx.fillStyle = dawn ? "#ffe9a8" : "#fde6aa";
    ctx.fillRect(x, y, 12 + rnd() * 26, 2.4);
  }
  ctx.restore();
  // foam scallops at the shoreline
  ctx.strokeStyle = "rgba(240,250,255,.65)"; ctx.lineWidth = 3;
  for (let i = 0; i < 9; i++) {
    const x = 60 + i * 145 + Math.sin(t * 1.1 + i * 1.7) * 8;
    ctx.beginPath(); ctx.arc(x, 508, 52, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  }
}

function paintCliffAndHut(ctx, t, dawn) {
  // cliff the hut stands on
  ctx.fillStyle = dawn ? "#8a6f8f" : "#4a3568";
  ctx.beginPath();
  ctx.moveTo(920, 600); ctx.quadraticCurveTo(960, 420, 1010, 430);
  ctx.lineTo(1280, 420); ctx.lineTo(1280, 600); ctx.closePath(); ctx.fill();
  ctx.fillStyle = dawn ? "#9d84a5" : "#573f78";
  ctx.beginPath();
  ctx.moveTo(985, 600); ctx.quadraticCurveTo(1015, 455, 1060, 448);
  ctx.lineTo(1280, 448); ctx.lineTo(1280, 600); ctx.closePath(); ctx.fill();
  // winding path down to the sand
  ctx.strokeStyle = dawn ? "#e8cf9f" : "#8a6f8f"; ctx.lineWidth = 20; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(1148, 438); ctx.quadraticCurveTo(1050, 490, 985, 545); ctx.stroke();

  // hut walls, roof, chimney smoke
  const hx = 1032, hy = 268;
  ctx.fillStyle = dawn ? "#a9744f" : "#6e4a3a";
  ctx.fillRect(hx, hy, 196, 162);
  ctx.strokeStyle = "rgba(40,22,14,.5)"; ctx.lineWidth = 3;
  for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(hx, hy + i * 32); ctx.lineTo(hx + 196, hy + i * 32); ctx.stroke(); }
  ctx.fillStyle = dawn ? "#7c4a5e" : "#4a2c50";
  ctx.beginPath();
  ctx.moveTo(hx - 26, hy + 6); ctx.lineTo(hx + 98, hy - 88); ctx.lineTo(hx + 222, hy + 6);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#5e4632"; ctx.fillRect(hx + 140, hy - 96, 30, 52);
  ctx.fillStyle = "rgba(240,238,250,.5)";
  for (let i = 0; i < 4; i++) {
    const p = (t * 0.14 + i * 0.25) % 1;
    ctx.beginPath();
    ctx.arc(hx + 155 + Math.sin(p * 6 + i) * 10, hy - 104 - p * 62, 9 + p * 15, 0, Math.PI * 2);
    ctx.fill();
  }
  // warm round window
  glow(ctx, hx + 48, hy + 58, 66, "rgba(255,190,90,.95)", dawn ? 0.25 : 0.55);
  ctx.fillStyle = "#ffd98a";
  ctx.beginPath(); ctx.arc(hx + 48, hy + 58, 25, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#3a2b1a"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(hx + 48, hy + 58, 25, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(hx + 23, hy + 58); ctx.lineTo(hx + 73, hy + 58); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(hx + 48, hy + 33); ctx.lineTo(hx + 48, hy + 83); ctx.stroke();
  // door (the hotspot) with a brass knob and a hanging sign
  ctx.fillStyle = "#4a3220";
  ctx.beginPath();
  ctx.moveTo(hx + 104, hy + 162); ctx.lineTo(hx + 104, hy + 66);
  ctx.quadraticCurveTo(hx + 140, hy + 34, hx + 176, hy + 66);
  ctx.lineTo(hx + 176, hy + 162); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#2c1c10"; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = "#e3b341";
  ctx.beginPath(); ctx.arc(hx + 164, hy + 116, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#8a5a2b"; ctx.fillRect(hx + 112, hy + 18, 58, 26);
  ctx.fillStyle = "#fdeec9"; ctx.font = "bold 15px Georgia, serif"; ctx.textAlign = "center";
  ctx.fillText("PELL", hx + 141, hy + 37);
}

function paintGrottoArch(ctx, dawn) {
  rock(ctx, 105, 470, 280, 320, dawn ? "#5e4a6e" : "#2e2050", dawn ? "#c9a8c9" : "#6a5296");
  rock(ctx, 60, 500, 200, 240, dawn ? "#4e3d5e" : "#241843", dawn ? "#b08fb5" : "#54407e");
  // the dark mouth of the grotto
  const mouth = ctx.createRadialGradient(108, 400, 12, 108, 415, 130);
  mouth.addColorStop(0, "#05030f"); mouth.addColorStop(0.75, "#120b28"); mouth.addColorStop(1, "rgba(18,11,40,0)");
  ctx.fillStyle = mouth;
  ctx.beginPath(); ctx.ellipse(108, 415, 74, 118, 0, 0, Math.PI * 2); ctx.fill();
  // crystal glints inside the dark
  ctx.fillStyle = "rgba(125,211,252,.9)";
  for (const [x, y, s] of [[82, 452, 7], [128, 478, 5], [104, 500, 4]]) {
    ctx.beginPath();
    ctx.moveTo(x, y - s * 2); ctx.lineTo(x + s, y); ctx.lineTo(x, y + s); ctx.lineTo(x - s, y);
    ctx.closePath(); ctx.fill();
  }
}

function paintSand(ctx, dawn) {
  ctx.fillStyle = dawn
    ? vgrad(ctx, 495, 600, [[0, "#f2d8a7"], [1, "#dfae74"]])
    : vgrad(ctx, 495, 600, [[0, "#8a6a72"], [1, "#5e4558"]]);
  ctx.beginPath();
  ctx.moveTo(0, 512);
  ctx.quadraticCurveTo(420, 486, 820, 508);
  ctx.quadraticCurveTo(1080, 522, 1280, 512);
  ctx.lineTo(1280, 600); ctx.lineTo(0, 600);
  ctx.closePath(); ctx.fill();
  const rnd = seeded(99);
  ctx.fillStyle = dawn ? "rgba(160,110,60,.5)" : "rgba(40,26,52,.45)";
  for (let i = 0; i < 130; i++) {
    ctx.beginPath();
    ctx.ellipse(rnd() * 1280, 512 + rnd() * 82, 2 + rnd() * 4, 1.4 + rnd() * 2, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // scattered shells
  for (const [x, y] of [[250, 566], [520, 580], [700, 558], [960, 574], [1180, 560]]) {
    ctx.fillStyle = "#f6d9c9";
    ctx.beginPath(); ctx.ellipse(x, y, 10, 6, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(190,120,90,.7)"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x - 7, y + 3); ctx.lineTo(x + 7, y - 3); ctx.stroke();
  }
}

function paintTidepool(ctx, t) {
  const cx = 355, cy = 512;
  rock(ctx, cx - 120, cy + 6, 190, 74, "#3a2a58", "#7a5fa8");
  rock(ctx, cx + 128, cy + 4, 180, 70, "#33254e", "#6a5296");
  glow(ctx, cx, cy, 190, "rgba(45,212,191,.9)", 0.5 + Math.sin(t * 2) * 0.1);
  const water = ctx.createRadialGradient(cx, cy - 8, 10, cx, cy, 150);
  water.addColorStop(0, "#99f6e4"); water.addColorStop(0.55, "#2dd4bf"); water.addColorStop(1, "#0f766e");
  ctx.fillStyle = water;
  ctx.beginPath(); ctx.ellipse(cx, cy, 148, 42, 0, 0, Math.PI * 2); ctx.fill();
  // moon reflection + ripples
  ctx.fillStyle = "rgba(253,238,201,.9)";
  ctx.beginPath(); ctx.ellipse(cx - 52, cy - 10, 20, 7, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(220,255,250,.75)"; ctx.lineWidth = 2.4;
  for (let i = 0; i < 3; i++) {
    const r = ((t * 22 + i * 34) % 100) / 100;
    ctx.globalAlpha = 0.75 * (1 - r);
    ctx.beginPath(); ctx.ellipse(cx + 30, cy + 4, 18 + r * 92, 6 + r * 26, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // a starfish keeping watch
  ctx.fillStyle = "#fb923c";
  ctx.save(); ctx.translate(cx + 96, cy + 26); ctx.rotate(0.5);
  for (let i = 0; i < 5; i++) {
    ctx.rotate((Math.PI * 2) / 5);
    ctx.beginPath(); ctx.ellipse(0, -11, 5, 12, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function paintCoveProps(ctx, t) {
  const f = state.flags;
  // sea-grape rocks
  rock(ctx, 572, 428, 170, 120, "#3a2a58", "#7a5fa8");
  rock(ctx, 512, 452, 120, 84, "#2e2050", "#5e478c");
  if (!f.tookGrapes) drawItemIcon(ctx, "grapes", 572, 368, 1.15);
  // flask rock
  rock(ctx, 681, 462, 120, 86, "#33254e", "#6a5296");
  if (!f.tookFlask) {
    glow(ctx, 681, 404, 46, "rgba(190,230,240,.9)", 0.35);
    drawItemIcon(ctx, "flask", 681, 404, 1.05);
  }
  // trowel stuck in the sand
  if (!f.tookTrowel) {
    ellipseShadow(ctx, 782, 524, 30, 6, 0.3);
    ctx.save(); ctx.translate(780, 486); ctx.rotate(0.5);
    drawItemIcon(ctx, "trowel", 0, 0, 1.1);
    ctx.restore();
  }
  // the X of shells (or the dug hole)
  if (!f.dugKey) {
    for (let i = 0; i < 7; i++) {
      const p = i / 6;
      for (const q of [p, 1 - p]) {
        const x = 858 + p * 112, y = 506 + q * 34;
        ctx.fillStyle = i % 2 ? "#f6d9c9" : "#f9c6d3";
        ctx.beginPath(); ctx.ellipse(x, y, 9, 5.5, p, 0, Math.PI * 2); ctx.fill();
      }
    }
  } else {
    ctx.fillStyle = "#3d2b3a";
    ctx.beginPath(); ctx.ellipse(914, 530, 52, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#6e4a52";
    ctx.beginPath(); ctx.ellipse(862, 540, 30, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(968, 542, 26, 8, 0, 0, Math.PI * 2); ctx.fill();
  }
  // a bucket and spade that belong to nobody (set dressing)
  ctx.fillStyle = "#c94f3d";
  ctx.beginPath();
  ctx.moveTo(1206, 548); ctx.lineTo(1246, 548); ctx.lineTo(1240, 584); ctx.lineTo(1212, 584);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#8a3527"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(1226, 548, 20, Math.PI, Math.PI * 2); ctx.stroke();
  void t;
}
