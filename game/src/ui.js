// ui.js — everything drawn over the painted scene: hotspot sparkles and hover
// label, the dialogue box, the inventory strip, objective, toast and the
// title / ending cards.

import { state, W, SCENE_H, STRIP_Y, currentObjective } from "./state.js";
import { visibleHotspots, SCENES } from "./scenes.js";
import { ITEMS, drawItemIcon } from "./items.js";
import { sparkle, roundedRect, glow } from "./paint-helpers.js";

export const SLOT = 84;
export const SLOT_X0 = 28;
export const SLOT_Y = STRIP_Y + 18;

export function inventorySlotAt(x, y) {
  if (y < SLOT_Y || y > SLOT_Y + SLOT) return null;
  const i = Math.floor((x - SLOT_X0) / (SLOT + 12));
  if (i < 0 || i >= state.inventory.length) return null;
  const sx = SLOT_X0 + i * (SLOT + 12);
  if (x > sx + SLOT) return null;
  return state.inventory[i];
}

export function drawHotspotHints(ctx, t) {
  for (const h of visibleHotspots()) {
    if (h.id === state.hover) {
      ctx.save();
      ctx.strokeStyle = "rgba(255,224,150,.95)";
      ctx.lineWidth = 3;
      ctx.shadowColor = "rgba(255,200,90,.9)";
      ctx.shadowBlur = 14;
      roundedRect(ctx, h.x, h.y, h.w, h.h, 16);
      ctx.stroke();
      ctx.restore();
    } else {
      // sparkles stay on during dialogue too, so usable hotspots always read
      sparkle(ctx, h.spark[0], h.spark[1], t, h.x * 0.01);
    }
  }
}

export function drawHoverLabel(ctx) {
  const h = visibleHotspots().find((s) => s.id === state.hover);
  const item = state.selected ? ITEMS[state.selected].name : null;
  let text = null;
  if (h && item) text = `Use ${item} on ${h.label}`;
  else if (h) text = h.label;
  else if (item) text = `${item} — click a hotspot to use it`;
  if (!text) return;
  ctx.font = "bold 21px Georgia, serif";
  const w = ctx.measureText(text).width + 34;
  const x = Math.min(Math.max(state.mouse.x - w / 2, 10), W - w - 10);
  const y = Math.max(state.mouse.y - 58, 12);
  ctx.fillStyle = "rgba(24,16,44,.92)";
  roundedRect(ctx, x, y, w, 40, 20); ctx.fill();
  ctx.strokeStyle = "rgba(255,224,150,.85)"; ctx.lineWidth = 2;
  roundedRect(ctx, x, y, w, 40, 20); ctx.stroke();
  ctx.fillStyle = "#fdeec9"; ctx.textAlign = "center";
  ctx.fillText(text, x + w / 2, y + 27);
}

const SPEAKER_COLOURS = {
  Wren: "#5eead4",
  "Captain Barnacle": "#fb923c",
  "": "#c9b8e8",
};

export function drawDialogue(ctx, t) {
  const line = state.dialogue[0];
  if (!line) return;
  // left-aligned and slim, so the right of the scene (NPCs, doors) stays visible
  const x = 56, y = SCENE_H - 118, w = 884, h = 104;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.55)"; ctx.shadowBlur = 22;
  ctx.fillStyle = "rgba(20,13,38,.93)";
  roundedRect(ctx, x, y, w, h, 18); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = "rgba(227,179,65,.8)"; ctx.lineWidth = 2.4;
  roundedRect(ctx, x, y, w, h, 18); ctx.stroke();
  if (line.who) {
    ctx.font = "bold 20px Georgia, serif"; ctx.textAlign = "left";
    ctx.fillStyle = SPEAKER_COLOURS[line.who] || "#fdeec9";
    ctx.fillText(line.who, x + 28, y + 36);
  }
  ctx.font = line.who ? "22.5px Georgia, serif" : "italic 22.5px Georgia, serif";
  ctx.fillStyle = "#f5eedd";
  wrapText(ctx, line.text, x + 28, y + (line.who ? 68 : 46), w - 56, 29);
  // blinking continue arrow
  if (Math.sin(t * 4) > -0.2) {
    ctx.fillStyle = "#e3b341";
    ctx.beginPath();
    const ax = x + w - 34, ay = y + h - 26;
    ctx.moveTo(ax - 9, ay - 6); ctx.lineTo(ax + 9, ay - 6); ctx.lineTo(ax, ay + 7);
    ctx.closePath(); ctx.fill();
  }
  if (state.dialogue.length > 1) {
    ctx.font = "15px Georgia, serif"; ctx.fillStyle = "rgba(220,205,240,.75)"; ctx.textAlign = "right";
    ctx.fillText(`${state.dialogue.length} lines — click to continue`, x + w - 52, y + h - 16);
  }
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "", yy = y;
  for (const word of words) {
    const trial = line ? line + " " + word : word;
    if (ctx.measureText(trial).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = word; yy += lineHeight;
    } else line = trial;
  }
  if (line) ctx.fillText(line, x, yy);
}

export function drawInventoryStrip(ctx, t) {
  const g = ctx.createLinearGradient(0, STRIP_Y, 0, 720);
  g.addColorStop(0, "#3a2b20"); g.addColorStop(1, "#241812");
  ctx.fillStyle = g;
  ctx.fillRect(0, STRIP_Y, W, 720 - STRIP_Y);
  ctx.fillStyle = "#e3b341";
  ctx.fillRect(0, STRIP_Y, W, 3);
  ctx.strokeStyle = "rgba(0,0,0,.4)"; ctx.lineWidth = 2;
  for (let x = 120; x < W; x += 150) {
    ctx.beginPath(); ctx.moveTo(x, STRIP_Y + 4); ctx.lineTo(x, 720); ctx.stroke();
  }
  // slots (always eight, so the strip reads as an inventory at a glance)
  for (let i = 0; i < 8; i++) {
    const sx = SLOT_X0 + i * (SLOT + 12);
    const id = state.inventory[i];
    const armed = id && state.selected === id;
    ctx.fillStyle = armed ? "rgba(94,234,212,.22)" : "rgba(0,0,0,.38)";
    roundedRect(ctx, sx, SLOT_Y, SLOT, SLOT, 14); ctx.fill();
    ctx.strokeStyle = armed ? "#5eead4" : "rgba(227,179,65,.55)";
    ctx.lineWidth = armed ? 3.4 : 2;
    roundedRect(ctx, sx, SLOT_Y, SLOT, SLOT, 14); ctx.stroke();
    if (id) {
      if (id === "elixir" || id === "moonwater") {
        glow(ctx, sx + SLOT / 2, SLOT_Y + SLOT / 2, 44, id === "elixir" ? "rgba(251,191,36,.95)" : "rgba(45,212,191,.9)", 0.45 + Math.sin(t * 3) * 0.1);
      }
      drawItemIcon(ctx, id, sx + SLOT / 2, SLOT_Y + SLOT / 2 - 4, 0.92);
      ctx.font = "bold 13.5px Georgia, serif"; ctx.textAlign = "center";
      ctx.fillStyle = armed ? "#a7f3ea" : "#e8dcc0";
      ctx.fillText(shortName(id), sx + SLOT / 2, SLOT_Y + SLOT - 7);
    }
  }
  // objective + scene name on the right of the strip
  const ox = SLOT_X0 + 8 * (SLOT + 12) + 8;
  ctx.textAlign = "left";
  ctx.font = "bold 19px Georgia, serif"; ctx.fillStyle = "#fdeec9";
  ctx.fillText(SCENES[state.scene].name, ox, STRIP_Y + 40);
  ctx.font = "16.5px Georgia, serif"; ctx.fillStyle = "#cdbde4";
  wrapText(ctx, currentObjective(), ox, STRIP_Y + 66, W - ox - 22, 21);
}

function shortName(id) {
  return {
    flask: "Flask", moonwater: "Moonwater", trowel: "Trowel", grapes: "Sea grapes",
    key: "Brass key", anise: "Star-anise", matches: "Matches", elixir: "Dawn elixir",
  }[id] || id;
}

export function drawToast(ctx) {
  if (!state.toast || state.time > state.toast.until) return;
  ctx.font = "bold 24px Georgia, serif";
  const w = ctx.measureText(state.toast.text).width + 48;
  const x = (W - w) / 2, y = 44;
  ctx.fillStyle = "rgba(24,16,44,.92)";
  roundedRect(ctx, x, y, w, 48, 24); ctx.fill();
  ctx.strokeStyle = "#e3b341"; ctx.lineWidth = 2.4;
  roundedRect(ctx, x, y, w, 48, 24); ctx.stroke();
  ctx.fillStyle = "#fdeec9"; ctx.textAlign = "center";
  ctx.fillText(state.toast.text, W / 2, y + 32);
}

export function drawTitleCard(ctx, t) {
  // A slim title ribbon over the cove until the intro dialogue is done —
  // the scene, character and hotspots stay visible beneath it.
  if (state.flags.introDone || state.scene !== "cove") return;
  ctx.save();
  ctx.globalAlpha = 0.94;
  ctx.fillStyle = "rgba(20,13,38,.82)";
  roundedRect(ctx, 340, 26, 600, 92, 18); ctx.fill();
  ctx.strokeStyle = "rgba(227,179,65,.85)"; ctx.lineWidth = 2.4;
  roundedRect(ctx, 340, 26, 600, 92, 18); ctx.stroke();
  ctx.textAlign = "center";
  ctx.font = "bold 40px Georgia, serif"; ctx.fillStyle = "#fdeec9";
  ctx.fillText("The Tidepool Alchemist", 640, 70);
  ctx.font = "italic 19px Georgia, serif"; ctx.fillStyle = "#cdbde4";
  ctx.fillText("a point & click tale in three painted scenes", 640, 99);
  ctx.restore();
  void t;
}

export function drawEndingCard(ctx) {
  if (!state.flags.won || state.dialogue.length > 0) return;
  ctx.save();
  ctx.fillStyle = "rgba(20,13,38,.88)";
  roundedRect(ctx, 330, 120, 620, 210, 20); ctx.fill();
  ctx.strokeStyle = "#e3b341"; ctx.lineWidth = 3;
  roundedRect(ctx, 330, 120, 620, 210, 20); ctx.stroke();
  ctx.textAlign = "center";
  ctx.font = "bold 44px Georgia, serif"; ctx.fillStyle = "#fdeec9";
  ctx.fillText("☀ Dawn, at last ☀", 640, 185);
  ctx.font = "21px Georgia, serif"; ctx.fillStyle = "#e8dcc0";
  wrapText(ctx, "The stone turtle wakes, Captain Barnacle salutes the sunrise, and Wren is an alchemist after all.", 400, 228, 480, 29);
  ctx.font = "italic 18px Georgia, serif"; ctx.fillStyle = "#a7f3ea";
  ctx.fillText("Keep exploring, or press R to play again.", 640, 302);
  ctx.restore();
}
