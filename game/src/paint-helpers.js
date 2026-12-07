// paint-helpers.js — small canvas brushes shared by the scene painters:
// gradients, soft glows, rocks, sparkles and painterly silhouettes.

export function vgrad(ctx, y0, y1, stops) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  return g;
}

export function glow(ctx, x, y, r, colour, alpha = 0.55) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, colour);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// Deterministic pseudo-random from a seed, so painted detail (stars, pebbles,
// foam) is identical every frame instead of shimmering.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function stars(ctx, count, w, h, seed, alpha = 0.9) {
  const rnd = seeded(seed);
  ctx.save();
  for (let i = 0; i < count; i++) {
    const x = rnd() * w, y = rnd() * h, r = 0.6 + rnd() * 1.7;
    ctx.globalAlpha = alpha * (0.35 + rnd() * 0.65);
    ctx.fillStyle = "#fdf6e3";
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function moon(ctx, x, y, r) {
  glow(ctx, x, y, r * 3.4, "rgba(253,230,170,.9)", 0.5);
  ctx.fillStyle = "#fdeec9";
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(230,205,155,.55)";
  for (const [dx, dy, cr] of [[-0.3, -0.2, 0.18], [0.25, 0.3, 0.13], [0.1, -0.45, 0.1]]) {
    ctx.beginPath(); ctx.arc(x + dx * r, y + dy * r, cr * r, 0, Math.PI * 2); ctx.fill();
  }
}

// A lumpy painted rock: overlapping ellipses with a lit top edge.
export function rock(ctx, x, y, w, h, base, lit) {
  ctx.fillStyle = base;
  ctx.beginPath();
  ctx.ellipse(x, y, w / 2, h / 2, 0, Math.PI, Math.PI * 2);
  ctx.lineTo(x + w / 2, y + h / 2);
  ctx.lineTo(x - w / 2, y + h / 2);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = lit;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(x, y, w / 2 - 4, h / 2 - 4, 0, Math.PI * 1.08, Math.PI * 1.72);
  ctx.stroke();
}

// Four-point sparkle that pulses — the "this hotspot answers back" signal.
export function sparkle(ctx, x, y, t, phase = 0) {
  const s = 7 + Math.sin(t * 3.2 + phase) * 2.6;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "rgba(255,236,170,.95)";
  ctx.shadowColor = "rgba(255,210,110,.9)";
  ctx.shadowBlur = 9;
  ctx.beginPath();
  ctx.moveTo(0, -s); ctx.quadraticCurveTo(1.6, -1.6, s, 0);
  ctx.quadraticCurveTo(1.6, 1.6, 0, s); ctx.quadraticCurveTo(-1.6, 1.6, -s, 0);
  ctx.quadraticCurveTo(-1.6, -1.6, 0, -s);
  ctx.fill();
  ctx.restore();
}

export function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function ellipseShadow(ctx, x, y, rx, ry, alpha = 0.35) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = "#0a0618";
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
