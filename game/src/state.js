// state.js — the whole game state in one place: scene, inventory, story flags,
// dialogue queue and Wren's walk. Everything else reads or nudges this object.

export const W = 1280;
export const H = 720;
export const SCENE_H = 600;          // painted scene height; inventory strip below
export const STRIP_Y = SCENE_H;      // inventory strip top edge

export function freshState() {
  return {
    scene: "cove",                   // cove | hut | grotto
    time: 0,                         // seconds, drives water, sparkles, bobbing
    still: false,                    // frozen clock (screenshot staging)
    wren: { x: 640, targetX: 640, facing: 1, walking: false, pending: null },
    inventory: [],                   // item ids, in pick-up order
    selected: null,                  // item id armed for use-on
    hover: null,                     // hotspot id under the cursor
    mouse: { x: 0, y: 0 },
    dialogue: [],                    // queue of { who, text }
    dialogueShownAt: 0,
    flags: {
      metCrab: false, fedCrab: false, crabClue: false,
      tookFlask: false, tookTrowel: false, tookGrapes: false,
      dugKey: false, hutUnlocked: false, readRecipe: false,
      tookAnise: false, drawerOpen: false, tookMatches: false,
      stoveLit: false, addedWater: false, addedAnise: false,
      brewed: false, won: false, introDone: false,
    },
    toast: null,                     // { text, until } small floating note
    muted: false,
  };
}

export const state = freshState();

export function resetGame() {
  const keepMuted = state.muted;
  Object.assign(state, freshState());
  state.muted = keepMuted;
}

export function has(item) { return state.inventory.includes(item); }

export function give(item) {
  if (!has(item)) state.inventory.push(item);
}

export function take(item) {
  state.inventory = state.inventory.filter((i) => i !== item);
  if (state.selected === item) state.selected = null;
}

export function say(who, text) {
  state.dialogue.push({ who, text });
  if (state.dialogue.length === 1) state.dialogueShownAt = state.time;
}

export function sayLines(lines) {
  for (const [who, text] of lines) say(who, text);
}

export function advanceDialogue() {
  state.dialogue.shift();
  state.dialogueShownAt = state.time;
}

export function toast(text) {
  state.toast = { text, until: state.time + 2.6 };
}

// The one-line objective shown in the inventory strip, derived from flags so
// it always points at the next story beat without spoiling the solution.
export function currentObjective() {
  const f = state.flags;
  if (f.won) return "Dawn has come to the cove. Thank you for playing.";
  if (has("elixir")) return "Carry the dawn elixir to the sleeping stone turtle.";
  if (f.addedWater && f.addedAnise) return "Everything is in the cauldron. Stir it.";
  if (f.stoveLit) return "Brew: moonwater and star-anise into the cauldron.";
  if (f.hutUnlocked) return "Light the stove and brew the dawn elixir.";
  if (has("key")) return "Unlock the alchemist's hut on the cliff path.";
  if (has("moonwater")) return "Moonwater bottled. Now find a way into the hut.";
  if (f.crabClue) return "Dig where the shells make an X, Captain said.";
  if (f.metCrab && !f.fedCrab) return "Captain Barnacle is hungry for sea grapes.";
  return "Brew a dawn elixir before the tide turns. Explore the cove.";
}
