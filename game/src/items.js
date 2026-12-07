// items.js — inventory item definitions and their hand-drawn canvas icons.
// Each icon is painted inside a 64x64 box centred on (cx, cy).

export const ITEMS = {
  flask:     { name: "Empty flask",       blurb: "A round glass flask, corked and thirsty." },
  moonwater: { name: "Flask of moonwater", blurb: "Tidepool water that remembers the moon." },
  trowel:    { name: "Brass trowel",      blurb: "Good for digging where X marks the shells." },
  grapes:    { name: "Sea grapes",        blurb: "Salty green beads. A hermit crab delicacy." },
  key:       { name: "Brass key",         blurb: "Smells of sand and secrets. Fits a hut door." },
  anise:     { name: "Star-anise",        blurb: "Eight points, like a tiny brown star." },
  matches:   { name: "Matches",           blurb: "Dry, thankfully. Three left, probably." },
  elixir:    { name: "Dawn elixir",       blurb: "It glows the colour of first light." },
};

function flaskShape(ctx, cx, cy, liquid) {
  ctx.save();
  ctx.translate(cx, cy);
  // neck + cork
  ctx.fillStyle = "#b5793f";
  ctx.fillRect(-5, -30, 10, 9);
  ctx.fillStyle = "rgba(190,230,240,.35)";
  ctx.strokeStyle = "rgba(220,245,255,.9)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-6, -22); ctx.lineTo(-6, -8);
  ctx.bezierCurveTo(-20, 2, -22, 12, -16, 22);
  ctx.bezierCurveTo(-9, 30, 9, 30, 16, 22);
  ctx.bezierCurveTo(22, 12, 20, 2, 6, -8);
  ctx.lineTo(6, -22); ctx.closePath();
  ctx.fill(); ctx.stroke();
  if (liquid) {
    ctx.fillStyle = liquid;
    ctx.beginPath();
    ctx.ellipse(0, 14, 15, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.75)";
    for (const [bx, by, r] of [[-7, 8, 2.4], [4, 16, 1.8], [8, 6, 1.4]]) {
      ctx.beginPath(); ctx.arc(bx, by, r, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.strokeStyle = "rgba(255,255,255,.85)";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(-8, 6, 10, Math.PI * 0.7, Math.PI * 1.25); ctx.stroke();
  ctx.restore();
}

export function drawItemIcon(ctx, id, cx, cy, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.translate(-cx, -cy);
  switch (id) {
    case "flask": flaskShape(ctx, cx, cy, null); break;
    case "moonwater": flaskShape(ctx, cx, cy, "rgba(45,212,191,.85)"); break;
    case "elixir": flaskShape(ctx, cx, cy, "rgba(251,191,36,.95)"); break;
    case "trowel": {
      ctx.strokeStyle = "#8a5a2b"; ctx.lineWidth = 7; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(cx - 16, cy - 20); ctx.lineTo(cx + 2, cy - 2); ctx.stroke();
      ctx.fillStyle = "#d9a441";
      ctx.beginPath();
      ctx.moveTo(cx, cy - 6); ctx.lineTo(cx + 24, cy + 16); ctx.lineTo(cx + 6, cy + 24);
      ctx.lineTo(cx - 8, cy + 6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "rgba(255,240,200,.7)";
      ctx.beginPath(); ctx.moveTo(cx + 2, cy); ctx.lineTo(cx + 18, cy + 14); ctx.lineTo(cx + 8, cy + 18); ctx.closePath(); ctx.fill();
      break;
    }
    case "grapes": {
      ctx.strokeStyle = "#2f7d4f"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, cy - 26); ctx.quadraticCurveTo(cx + 4, cy - 12, cx, cy); ctx.stroke();
      const beads = [[-12, -8], [10, -10], [-16, 6], [0, 2], [16, 4], [-8, 18], [10, 18], [0, 28]];
      for (const [dx, dy] of beads) {
        const g = ctx.createRadialGradient(cx + dx - 3, cy + dy - 3, 1, cx + dx, cy + dy, 9);
        g.addColorStop(0, "#a7f3c9"); g.addColorStop(1, "#1e7a4c");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx + dx, cy + dy, 8.5, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }
    case "key": {
      ctx.strokeStyle = "#e3b341"; ctx.lineWidth = 6; ctx.lineCap = "round";
      ctx.beginPath(); ctx.arc(cx - 14, cy - 12, 11, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 6, cy - 4); ctx.lineTo(cx + 20, cy + 22); ctx.stroke();
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx + 12, cy + 14); ctx.lineTo(cx + 22, cy + 6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 19, cy + 21); ctx.lineTo(cx + 28, cy + 13); ctx.stroke();
      break;
    }
    case "anise": {
      ctx.fillStyle = "#7c4a21";
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
        ctx.beginPath(); ctx.ellipse(15, 0, 15, 6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = "#a9713a";
      ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e8c07a";
      ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case "matches": {
      ctx.fillStyle = "#9c4a2f";
      ctx.fillRect(cx - 20, cy - 8, 40, 26);
      ctx.fillStyle = "#c96f4a";
      ctx.fillRect(cx - 20, cy - 8, 40, 8);
      ctx.fillStyle = "#f3e2c7";
      ctx.font = "bold 11px Georgia, serif"; ctx.textAlign = "center";
      ctx.fillText("DAWN", cx, cy + 12);
      ctx.strokeStyle = "#e8c07a"; ctx.lineWidth = 3.5; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(cx + 8, cy - 10); ctx.lineTo(cx + 22, cy - 26); ctx.stroke();
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath(); ctx.ellipse(cx + 24, cy - 29, 4.5, 7, 0.5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    default: break;
  }
  ctx.restore();
}
