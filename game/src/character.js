// character.js — Wren the apprentice (hooded cloak, scarf, lantern) and
// Captain Barnacle the hermit crab, drawn as readable silhouettes with
// warm rim light. Feet at (x, baseline); facing is +1 right, -1 left.

import { glow, ellipseShadow } from "./paint-helpers.js";

export function drawWren(ctx, x, baseline, facing, walking, t, scale = 1) {
  const bob = walking ? Math.abs(Math.sin(t * 9)) * 5 : Math.sin(t * 1.8) * 1.6;
  const swing = walking ? Math.sin(t * 9) * 13 : 0;
  ellipseShadow(ctx, x, baseline + 4, 34 * scale, 8 * scale, 0.4);
  ctx.save();
  ctx.translate(x, baseline - bob);
  ctx.scale(facing * scale, scale);

  // boots and legs
  ctx.strokeStyle = "#2a1e3f"; ctx.lineWidth = 9; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-4, -52); ctx.lineTo(-6 + swing, -6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6, -52); ctx.lineTo(8 - swing, -6); ctx.stroke();
  ctx.fillStyle = "#1d1430";
  ctx.fillRect(-14 + swing, -10, 17, 8);
  ctx.fillRect(1 - swing, -10, 17, 8);

  // cloak: deep teal bell with a lighter front panel
  const cloak = ctx.createLinearGradient(0, -150, 0, -40);
  cloak.addColorStop(0, "#1f6f6b"); cloak.addColorStop(1, "#123f46");
  ctx.fillStyle = cloak;
  ctx.beginPath();
  ctx.moveTo(-6, -148);
  ctx.bezierCurveTo(-30, -128, -34, -80, -30, -44);
  ctx.quadraticCurveTo(0, -34, 30, -44);
  ctx.bezierCurveTo(34, -84, 28, -128, 8, -148);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(94,234,212,.16)";
  ctx.beginPath();
  ctx.moveTo(2, -146);
  ctx.bezierCurveTo(22, -124, 26, -82, 24, -46);
  ctx.quadraticCurveTo(10, -40, 2, -44);
  ctx.closePath(); ctx.fill();
  // gold trim + belt pouch
  ctx.strokeStyle = "#e3b341"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-29, -47); ctx.quadraticCurveTo(0, -37, 29, -47); ctx.stroke();
  ctx.fillStyle = "#8a5a2b";
  ctx.fillRect(-24, -86, 17, 20);
  ctx.fillStyle = "#b5793f"; ctx.fillRect(-24, -86, 17, 6);

  // arm reaching forward, holding the lantern
  const handX = 34, handY = -92 + (walking ? Math.sin(t * 9) * 3 : Math.sin(t * 1.8) * 2);
  ctx.strokeStyle = "#17555a"; ctx.lineWidth = 11;
  ctx.beginPath(); ctx.moveTo(10, -128); ctx.quadraticCurveTo(28, -112, handX, handY); ctx.stroke();
  ctx.fillStyle = "#f2c79b";
  ctx.beginPath(); ctx.arc(handX, handY, 6, 0, Math.PI * 2); ctx.fill();
  drawLantern(ctx, handX + 4, handY + 16, t);

  // scarf, head, hood and hair
  ctx.fillStyle = "#e2603f";
  ctx.beginPath(); ctx.ellipse(0, -140, 17, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-14, -138); ctx.quadraticCurveTo(-30, -118, -24, -96);
  ctx.lineTo(-12, -100); ctx.quadraticCurveTo(-14, -120, -6, -134);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#f2c79b";
  ctx.beginPath(); ctx.arc(4, -158, 16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#4a2c1a";                       // hair sweep
  ctx.beginPath(); ctx.arc(0, -164, 15, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-12, -148, 6, 13, 0.25, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#241536";                       // eye
  ctx.beginPath(); ctx.arc(13, -157, 2.4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(36,21,54,.8)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(12, -150, 5, 0.15 * Math.PI, 0.75 * Math.PI); ctx.stroke();
  // hood resting behind the head
  ctx.fillStyle = "#17555a";
  ctx.beginPath();
  ctx.moveTo(-16, -172); ctx.quadraticCurveTo(-30, -150, -20, -134);
  ctx.quadraticCurveTo(-12, -146, -10, -160);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

function drawLantern(ctx, x, y, t) {
  const flicker = 0.9 + Math.sin(t * 11) * 0.06 + Math.sin(t * 23) * 0.04;
  glow(ctx, x, y, 74 * flicker, "rgba(255,190,90,.95)", 0.5);
  ctx.strokeStyle = "#3a2b1a"; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(x, y - 16); ctx.lineTo(x, y - 9); ctx.stroke();
  ctx.fillStyle = "#57402a";
  ctx.fillRect(x - 9, y - 10, 18, 5);
  ctx.fillRect(x - 9, y + 11, 18, 5);
  const glass = ctx.createRadialGradient(x, y, 1, x, y, 12);
  glass.addColorStop(0, "#fff7d6"); glass.addColorStop(1, "#f59e0b");
  ctx.fillStyle = glass;
  ctx.fillRect(x - 7, y - 5, 14, 16);
  ctx.strokeStyle = "rgba(58,43,26,.85)"; ctx.lineWidth = 2;
  ctx.strokeRect(x - 7, y - 5, 14, 16);
}

// Captain Barnacle: a hermit crab in a borrowed spiral shell, one claw raised
// like a salute. `fed` changes his posture (contented, both claws down).
export function drawCrab(ctx, x, baseline, t, fed) {
  ellipseShadow(ctx, x, baseline + 2, 58, 10, 0.4);
  ctx.save();
  ctx.translate(x, baseline);
  const breathe = Math.sin(t * 2.2) * 2;
  // legs
  ctx.strokeStyle = "#b34a2e"; ctx.lineWidth = 6; ctx.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    const lx = -6 + i * 16;
    ctx.beginPath(); ctx.moveTo(lx, -16); ctx.lineTo(lx - 12, -2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(lx + 8, -16); ctx.lineTo(lx + 22, -2); ctx.stroke();
  }
  // spiral shell
  const shell = ctx.createRadialGradient(-16, -58 + breathe, 6, 0, -46, 58);
  shell.addColorStop(0, "#f6c177"); shell.addColorStop(0.6, "#d97b4f"); shell.addColorStop(1, "#9c4a2f");
  ctx.fillStyle = shell;
  ctx.beginPath(); ctx.arc(-8, -46 + breathe, 44, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(120,52,30,.75)"; ctx.lineWidth = 4;
  for (const r of [34, 24, 14]) {
    ctx.beginPath(); ctx.arc(-8, -46 + breathe, r, Math.PI * 0.2, Math.PI * 1.7); ctx.stroke();
  }
  ctx.fillStyle = "#7c3a22";
  ctx.beginPath(); ctx.ellipse(24, -34 + breathe, 17, 21, -0.3, 0, Math.PI * 2); ctx.fill();
  // face peeking out
  ctx.fillStyle = "#e2603f";
  ctx.beginPath(); ctx.ellipse(34, -40 + breathe, 15, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#b34a2e"; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(28, -50 + breathe); ctx.lineTo(24, -66 + breathe); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(40, -50 + breathe); ctx.lineTo(42, -67 + breathe); ctx.stroke();
  ctx.fillStyle = "#fff7e6";
  ctx.beginPath(); ctx.arc(24, -69 + breathe, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(42, -70 + breathe, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#241536";
  ctx.beginPath(); ctx.arc(26, -69 + breathe, 2.8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(44, -70 + breathe, 2.8, 0, Math.PI * 2); ctx.fill();
  // claws: one raised in salute until fed, then both rest
  const raise = fed ? 0 : Math.sin(t * 2.2) * 4;
  ctx.fillStyle = "#e2603f";
  ctx.beginPath(); ctx.ellipse(56, -58 + raise, 13, 17, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#b34a2e";
  ctx.beginPath(); ctx.ellipse(62, -70 + raise, 7, 11, 0.7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#e2603f";
  ctx.beginPath(); ctx.ellipse(52, -22, 12, 9, -0.4, 0, Math.PI * 2); ctx.fill();
  // tiny captain's hat
  ctx.fillStyle = "#27406b";
  ctx.beginPath(); ctx.ellipse(30, -82 + breathe, 17, 6, -0.12, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(19, -94 + breathe, 22, 12);
  ctx.fillStyle = "#e3b341";
  ctx.beginPath(); ctx.arc(30, -88 + breathe, 3.4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
