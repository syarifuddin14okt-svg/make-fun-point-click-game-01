// scenes.js — the three painted places and every clickable hotspot in them.
// A hotspot: id, label (hover), rect, walkX (where Wren stands to use it),
// sparkle anchor, and visible(state) for things that leave once taken.

import { state } from "./state.js";

const always = () => true;

export const SCENES = {
  cove: {
    name: "Moonlit Cove",
    baseline: 532,               // Wren's feet on the sand
    scale: 1.14,
    hotspots: [
      { id: "grotto-arch", label: "Dark grotto", x: 24, y: 250, w: 168, h: 250, walkX: 215, spark: [110, 330], visible: always },
      { id: "tidepool", label: "Glowing tidepool", x: 205, y: 445, w: 300, h: 105, walkX: 360, spark: [355, 480], visible: always },
      { id: "sea-grapes", label: "Sea grapes", x: 520, y: 330, w: 105, h: 95, walkX: 565, spark: [572, 368], visible: () => !state.flags.tookGrapes },
      { id: "flask-rock", label: "Empty flask", x: 648, y: 372, w: 66, h: 82, walkX: 655, spark: [681, 398], visible: () => !state.flags.tookFlask },
      { id: "trowel-sand", label: "Brass trowel", x: 742, y: 452, w: 76, h: 72, walkX: 760, spark: [780, 478], visible: () => !state.flags.tookTrowel },
      { id: "shell-x", label: "X of shells", x: 838, y: 492, w: 150, h: 62, walkX: 905, spark: [913, 518], visible: () => !state.flags.dugKey },
      { id: "crab", label: "Captain Barnacle", x: 1006, y: 428, w: 140, h: 105, walkX: 975, spark: [1076, 452], visible: always },
      { id: "hut-door", label: "Alchemist's hut", x: 1088, y: 238, w: 128, h: 196, walkX: 1095, spark: [1152, 330], visible: always },
    ],
  },
  hut: {
    name: "The Alchemist's Hut",
    baseline: 540,
    scale: 1.06,
    hotspots: [
      { id: "recipe-book", label: "Recipe book", x: 92, y: 252, w: 150, h: 150, walkX: 250, spark: [167, 318], visible: always },
      { id: "anise-jar", label: "Star-anise jar", x: 300, y: 238, w: 96, h: 120, walkX: 345, spark: [348, 282], visible: () => !state.flags.tookAnise },
      { id: "cauldron", label: "Copper cauldron", x: 520, y: 300, w: 250, h: 200, walkX: 645, spark: [645, 360], visible: always },
      { id: "firebox", label: "Stove firebox", x: 565, y: 492, w: 160, h: 66, walkX: 645, spark: [645, 520], visible: always },
      { id: "drawer", label: "Kitchen drawer", x: 880, y: 378, w: 196, h: 96, walkX: 965, spark: [978, 418], visible: always },
      { id: "round-window", label: "Round window", x: 1052, y: 128, w: 172, h: 172, walkX: 1090, spark: [1138, 205], visible: always },
      { id: "hut-exit", label: "Back to the cove", x: 18, y: 500, w: 190, h: 78, walkX: 150, spark: [90, 532], visible: always },
    ],
  },
  grotto: {
    name: "The Sleeping Grotto",
    baseline: 545,
    scale: 1,
    hotspots: [
      { id: "crystals", label: "Singing crystals", x: 92, y: 300, w: 190, h: 230, walkX: 300, spark: [185, 385], visible: always },
      { id: "stone-turtle", label: "Stone turtle", x: 420, y: 315, w: 450, h: 235, walkX: 645, spark: [645, 385], visible: always },
      { id: "mural", label: "Mural of the dawn", x: 918, y: 140, w: 262, h: 185, walkX: 1020, spark: [1049, 225], visible: always },
      { id: "grotto-pool", label: "Still black pool", x: 905, y: 468, w: 300, h: 92, walkX: 1010, spark: [1055, 505], visible: always },
      { id: "grotto-exit", label: "Back to the cove", x: 1150, y: 300, w: 118, h: 250, walkX: 1135, spark: [1205, 410], visible: always },
    ],
  },
};

export function visibleHotspots() {
  return SCENES[state.scene].hotspots.filter((h) => h.visible());
}

export function hotspotAt(x, y) {
  const list = visibleHotspots();
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

export function hotspotById(id) {
  for (const scene of Object.values(SCENES)) {
    const found = scene.hotspots.find((h) => h.id === id);
    if (found) return found;
  }
  return null;
}
