// stage.js — URL staging for screenshots and testing, e.g.
//   index.html?scene=hut&inv=key,anise,matches&flags=hutUnlocked,stoveLit
//              &who=Wren&line=...&hover=cauldron&x=520&still=1
// It only pre-sets the same state a player would reach by playing; with no
// parameters the game starts normally with its intro dialogue.

import { state, give, say } from "./state.js";
import { hotspotById } from "./scenes.js";

export function applyStageParams() {
  const params = new URLSearchParams(window.location.search);
  if (![...params.keys()].length) return false;

  const scene = params.get("scene");
  if (scene && ["cove", "hut", "grotto"].includes(scene)) state.scene = scene;

  for (const item of (params.get("inv") || "").split(",").filter(Boolean)) give(item);
  for (const flag of (params.get("flags") || "").split(",").filter(Boolean)) {
    if (flag in state.flags) state.flags[flag] = true;
  }
  if (params.get("selected")) state.selected = params.get("selected");

  const x = Number(params.get("x"));
  if (Number.isFinite(x) && x > 0) {
    state.wren.x = x;
    state.wren.targetX = x;
  }
  if (params.get("facing") === "-1") state.wren.facing = -1;

  const hoverId = params.get("hover");
  if (hoverId) {
    const h = hotspotById(hoverId);
    if (h) {
      state.hover = h.id;
      state.mouse.x = h.x + h.w / 2;
      state.mouse.y = h.y + 26;
    }
  }

  const line = params.get("line");
  if (line) say(params.get("who") || "Wren", line);

  if (params.get("still") === "1") {
    state.still = true;
    state.time = 3.7;               // a flattering fixed moment for sparkles
  }
  state.flags.introDone = params.get("title") !== "1";
  return true;
}
