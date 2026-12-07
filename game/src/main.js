// main.js — boot, the frame loop, and mouse/keyboard input. Clicking a
// hotspot walks Wren to it and then interacts; clicking the ground walks;
// clicking an inventory item arms it for use-on. Keys: A/D or arrows walk,
// E interacts with the nearest hotspot, Space advances dialogue, M mutes,
// R restarts after the ending.

import { state, W, H, SCENE_H, advanceDialogue, resetGame } from "./state.js";
import { SCENES, hotspotAt, visibleHotspots } from "./scenes.js";
import { interact, clickItem, introDialogue } from "./story.js";
import { paintCove } from "./paint-cove.js";
import { paintHut } from "./paint-hut.js";
import { paintGrotto } from "./paint-grotto.js";
import { drawWren } from "./character.js";
import {
  drawHotspotHints, drawHoverLabel, drawDialogue, drawInventoryStrip,
  drawToast, drawTitleCard, drawEndingCard, inventorySlotAt,
} from "./ui.js";
import { ensureAudio, setMuted, playCue } from "./audio.js";
import { applyStageParams } from "./stage.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const PAINTERS = { cove: paintCove, hut: paintHut, grotto: paintGrotto };
const WALK_SPEED = 300;              // px per second — brisk, never a wait

const staged = applyStageParams();
if (!staged) introDialogue();

function toGameCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

canvas.addEventListener("mousemove", (event) => {
  const p = toGameCoords(event);
  state.mouse = p;
  const h = p.y < SCENE_H ? hotspotAt(p.x, p.y) : null;
  state.hover = h ? h.id : null;
  canvas.style.cursor = h || inventorySlotAt(p.x, p.y) ? "pointer" : "default";
});

canvas.addEventListener("click", (event) => {
  ensureAudio();
  const p = toGameCoords(event);
  // dialogue first: any click advances the current line
  if (state.dialogue.length > 0) {
    advanceDialogue();
    if (state.dialogue.length === 0) state.flags.introDone = true;
    return;
  }
  const item = inventorySlotAt(p.x, p.y);
  if (item) { clickItem(item); return; }
  if (p.y >= SCENE_H) return;
  const h = hotspotAt(p.x, p.y);
  if (h) {
    walkTo(h.walkX, () => interact(h.id, state.selected));
  } else {
    state.selected = null;
    walkTo(clampWalk(p.x), null);
  }
});

function clampWalk(x) {
  return Math.min(Math.max(x, 70), W - 70);
}

function walkTo(x, onArrive) {
  state.wren.targetX = clampWalk(x);
  state.wren.pending = onArrive;
  if (Math.abs(state.wren.targetX - state.wren.x) < 6) {
    state.wren.x = state.wren.targetX;
    const pending = state.wren.pending;
    state.wren.pending = null;
    if (pending) pending();
  }
}

window.addEventListener("keydown", (event) => {
  ensureAudio();
  const key = event.key.toLowerCase();
  if (key === " " || key === "enter") {
    if (state.dialogue.length > 0) {
      advanceDialogue();
      if (state.dialogue.length === 0) state.flags.introDone = true;
    }
    event.preventDefault();
  } else if (key === "arrowleft" || key === "a") {
    walkTo(state.wren.x - 130, null);
  } else if (key === "arrowright" || key === "d") {
    walkTo(state.wren.x + 130, null);
  } else if (key === "e") {
    const near = visibleHotspots()
      .slice()
      .sort((a, b) => Math.abs(a.walkX - state.wren.x) - Math.abs(b.walkX - state.wren.x))[0];
    if (near && state.dialogue.length === 0) {
      walkTo(near.walkX, () => interact(near.id, state.selected));
    }
  } else if (key === "escape") {
    state.selected = null;
  } else if (key === "m") {
    setMuted(!state.muted);
  } else if (key === "r" && state.flags.won) {
    resetGame();
    introDialogue();
  }
});

let last = performance.now();
function frame(now) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  if (!state.still) state.time += dt;
  updateWalk(dt);
  draw();
  requestAnimationFrame(frame);
}

function updateWalk(dt) {
  const wren = state.wren;
  const dx = wren.targetX - wren.x;
  wren.walking = Math.abs(dx) > 4;
  if (!wren.walking) {
    if (wren.pending) {
      const pending = wren.pending;
      wren.pending = null;
      pending();
    }
    return;
  }
  wren.facing = dx > 0 ? 1 : -1;
  const step = Math.sign(dx) * Math.min(Math.abs(dx), WALK_SPEED * dt);
  wren.x += step;
  if (Math.abs(wren.targetX - wren.x) <= 4) {
    wren.x = wren.targetX;
    wren.walking = false;
    if (wren.pending) {
      const pending = wren.pending;
      wren.pending = null;
      pending();
    }
  }
}

function draw() {
  const t = state.time;
  const scene = SCENES[state.scene];
  PAINTERS[state.scene](ctx, t);
  drawHotspotHints(ctx, t);
  drawWren(ctx, state.wren.x, scene.baseline, state.wren.facing, state.wren.walking, t, scene.scale);
  drawTitleCard(ctx, t);
  drawEndingCard(ctx);
  drawDialogue(ctx, t);
  drawInventoryStrip(ctx, t);
  drawHoverLabel(ctx);
  drawToast(ctx);
}

requestAnimationFrame(frame);
