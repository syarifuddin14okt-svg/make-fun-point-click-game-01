// story.js — every puzzle, conversation and scene change. interact() is the
// one door: main.js walks Wren to a hotspot, then calls it with the armed
// inventory item (or null for a plain click). Puzzles follow the story:
// the crab's clue, the recipe book's order, the mural's promise.

import { state, has, give, take, say, sayLines, toast } from "./state.js";
import { playCue } from "./audio.js";

const WREN = "Wren";
const CRAB = "Captain Barnacle";
const NARRATOR = "";

export function introDialogue() {
  sayLines([
    [NARRATOR, "The tide is out, the moon is up, and the stone turtle has slept through a hundred dawns."],
    [WREN, "Tonight I brew the dawn elixir and wake her. First: moonwater, from a tidepool that glows."],
    [WREN, "Click a sparkling hotspot to walk there. Click an inventory item, then a hotspot, to use it."],
  ]);
}

function goTo(scene, x) {
  state.scene = scene;
  state.wren.x = x;
  state.wren.targetX = x;
  state.wren.pending = null;
  playCue("step");
}

function pickup(item, flag, lines) {
  state.flags[flag] = true;
  give(item);
  playCue("pickup");
  sayLines(lines);
}

// Plain-click and use-on logic per hotspot id. Returns nothing; speaks via say().
export function interact(id, item) {
  const f = state.flags;
  switch (id) {
    // ---------- the cove ----------
    case "tidepool": {
      if (item === "flask") {
        take("flask"); give("moonwater"); playCue("splash");
        sayLines([
          [WREN, "In you go. The pool lights the flask from inside, like bottled moonrise."],
          [NARRATOR, "You have a flask of moonwater."],
        ]);
      } else if (item) {
        say(WREN, "No. The tidepool only wants the flask — anything else would spoil the glow.");
      } else if (has("moonwater")) {
        say(WREN, "The pool is dimmer now. It gave what it could; the rest is for the little fish.");
      } else {
        say(WREN, "It glows like spilled starlight. Moonwater — exactly what the recipe asks for. I need my flask.");
      }
      break;
    }
    case "flask-rock":
      pickup("flask", "tookFlask", [[WREN, "My empty flask, right where I left it. Corked, clean, and thirsty."]]);
      break;
    case "trowel-sand":
      pickup("trowel", "tookTrowel", [[WREN, "Master Pell's brass trowel. He buries everything and maps nothing."]]);
      break;
    case "sea-grapes":
      pickup("grapes", "tookGrapes", [[WREN, "Sea grapes. Salty, squeaky, and somebody's favourite. I know a captain who'd trade gossip for these."]]);
      break;
    case "shell-x": {
      if (f.dugKey) { say(WREN, "Just a hole now, and a very smug X of shells."); break; }
      if (item === "trowel" && f.crabClue) {
        f.dugKey = true; give("key"); playCue("pickup");
        sayLines([
          [WREN, "Digging where the Captain said… clink. Brass!"],
          [NARRATOR, "You dug up the hut's brass key."],
          [WREN, "Master Pell, you predictable old mole."],
        ]);
      } else if (item === "trowel") {
        say(WREN, "I could dig here, but the whole beach is X-shaped if you squint. Someone local must know where Pell buried the key.");
      } else if (f.crabClue) {
        say(WREN, "The Captain swore the key sleeps under this X. I need the brass trowel to dig it up.");
      } else {
        say(WREN, "Shells arranged in an X. Deliberate. Someone's marker — but whose, and for what?");
      }
      break;
    }
    case "crab": {
      if (item === "grapes") {
        take("grapes"); f.fedCrab = true; f.crabClue = true; playCue("chime");
        sayLines([
          [CRAB, "SEA GRAPES. Wren, you glorious land-lubber. Sit. Eat. Well — watch me eat."],
          [CRAB, "Now. Pell buried the hut key under an X of shells, past the trowel. Saw him do it. Twice. He checks on it."],
          [WREN, "Thank you, Captain. Dig at the shell X with the trowel. Got it."],
          [CRAB, "And Wren — I'll remember this. Captains always do."],
        ]);
      } else if (item) {
        say(CRAB, "Keep your " + item + ", sailor. A captain dines on sea grapes or not at all.");
      } else if (!f.metCrab) {
        f.metCrab = true;
        sayLines([
          [CRAB, "Halt! Who goes there — oh. Wren. The apprentice. Still locked out of Pell's hut, I see."],
          [WREN, "Captain Barnacle. You wouldn't happen to know where he hid the key this time?"],
          [CRAB, "I might. But a captain's memory runs on sea grapes, and mine is running on empty."],
          [WREN, "Sea grapes. The green beads on the rocks. On it."],
        ]);
      } else if (!f.fedCrab) {
        say(CRAB, "Sea grapes, Wren. Green beads, on the wet rocks. Then my memory sails again.");
      } else if (!has("key") && !f.hutUnlocked) {
        say(CRAB, "Still digging, eh? Shell X, trowel, key. Even Pell could follow that map — he drew it.");
      } else if (!f.won) {
        say(CRAB, "You fed me when I was empty, so hear this free: the turtle dreams of dawn. Brew it warm, pour it slow.");
      } else {
        say(CRAB, "DAWN! You did it, Wren! First sunrise in a hundred years and I had front-row sand!");
      }
      break;
    }
    case "hut-door": {
      if (f.hutUnlocked) { goTo("hut", 220); say(WREN, "In we go. Mind the smell of star-anise and old socks."); }
      else if (item === "key") {
        f.hutUnlocked = true; playCue("unlock");
        goTo("hut", 220);
        sayLines([
          [NARRATOR, "The brass key turns like it never left."],
          [WREN, "Master Pell's hut. Cauldron, stove, and everything the recipe needs."],
        ]);
      } else if (has("key")) {
        say(WREN, "Locked, but the brass key is in my pocket. Click the key, then the door.");
      } else {
        say(WREN, "Locked. Pell hides the key somewhere on the beach every single night. Somewhere… marked.");
      }
      break;
    }
    case "grotto-arch":
      goTo("grotto", 1120);
      say(has("elixir")
        ? [WREN, "The grotto. The elixir is glowing brighter — she knows it's coming."]
        : [WREN, "The sleeping grotto. Mind your step; the crystals hum if you rush."]);
      break;

    // ---------- the hut ----------
    case "recipe-book":
      f.readRecipe = true; playCue("page");
      sayLines([
        [NARRATOR, "Pell's handwriting: “DAWN ELIXIR — light the stove. Moonwater in. Star-anise in. Stir, and think of morning.”"],
        [WREN, "Light, pour, spice, stir. Even I can't ruin that. Probably."],
      ]);
      break;
    case "anise-jar":
      pickup("anise", "tookAnise", [[WREN, "Star-anise. Eight points each, like tiny brown stars. The recipe's spice."]]);
      break;
    case "drawer": {
      if (!f.drawerOpen) {
        f.drawerOpen = true; playCue("drawer");
        say(WREN, "Cutlery, string, three buttons… and matches. Pell, you beautiful hoarder.");
      } else if (!f.tookMatches) {
        pickup("matches", "tookMatches", [[WREN, "Matches, dry as a sermon. Now the stove can wake up."]]);
      } else {
        say(WREN, "Nothing left but buttons. The buttons know what they did.");
      }
      break;
    }
    case "firebox": {
      if (item === "matches" && !f.stoveLit) {
        f.stoveLit = true; playCue("fire");
        sayLines([
          [WREN, "One match… catch… yes! The stove remembers being a stove."],
          [NARRATOR, "The cauldron warms. Moonwater and star-anise, in that order — or any order, Pell isn't watching."],
        ]);
      } else if (f.stoveLit) {
        say(WREN, "Warm and crackling. The cauldron is ready for moonwater and star-anise.");
      } else if (has("matches")) {
        say(WREN, "Cold ash. I have matches — click them, then the firebox.");
      } else {
        say(WREN, "Cold ash and yesterday's embers. I need matches. Pell keeps them somewhere kitchen-ish.");
      }
      break;
    }
    case "cauldron": {
      if (f.brewed) { say(WREN, "Empty, and faintly golden. It did its one job beautifully."); break; }
      if (item === "moonwater") {
        if (!f.stoveLit) { say(WREN, "Into a cold cauldron? The recipe says light the stove first. Pell underlined it. Twice."); break; }
        take("moonwater"); give("flask"); f.addedWater = true; playCue("splash");
        say(WREN, "Moonwater in. It steams silver. Now the star-anise, if I have it.");
      } else if (item === "anise") {
        if (!f.stoveLit) { say(WREN, "Spice in a cold pot is just soup ingredients. Light the stove first."); break; }
        if (!f.addedWater) { say(WREN, "Anise first would scorch. Moonwater first — the recipe is very smug about the order."); break; }
        take("anise"); f.addedAnise = true; playCue("splash");
        say(WREN, "Star-anise in. Eight tiny stars, dissolving. Now stir, and think of morning.");
      } else if (item) {
        say(WREN, "That does not go in the dawn elixir. Pell would rise from his nap to stop me.");
      } else if (f.addedWater && f.addedAnise) {
        f.brewed = true; give("elixir"); playCue("brew");
        sayLines([
          [WREN, "Stirring… thinking of morning… toast. Sunrises. Captain Barnacle in a tiny hat—"],
          [NARRATOR, "The cauldron blooms gold. You bottle the dawn elixir."],
          [WREN, "It worked. To the grotto — pour it slow over the stone turtle."],
        ]);
      } else if (!f.stoveLit) {
        say(WREN, "A cold copper cauldron. The recipe: light the stove, moonwater, star-anise, stir.");
      } else {
        const missing = [!f.addedWater && "moonwater", !f.addedAnise && "star-anise"].filter(Boolean).join(" and ");
        say(WREN, "Bubbling and waiting. It still needs " + missing + ".");
      }
      break;
    }
    case "round-window":
      say(WREN, "The cove below, the moon above, and a crab doing stretches. Nearly time.");
      break;
    case "hut-exit":
      goTo("cove", 1060);
      say(WREN, "Back to the cove. The tide is holding its breath.");
      break;

    // ---------- the grotto ----------
    case "stone-turtle": {
      if (f.won) { say(WREN, "She's awake, she's warm, and she's looking at the sunrise like an old friend."); break; }
      if (item === "elixir") {
        take("elixir"); f.won = true; playCue("win");
        sayLines([
          [WREN, "Slowly, like the Captain said. Dawn, meet turtle. Turtle, meet dawn."],
          [NARRATOR, "Gold runs over stone. The great shell sighs, cracks its crust of a hundred years, and opens two ancient, delighted eyes."],
          [WREN, "Good morning. You've missed a few, but this one's a good one."],
        ]);
        toast("The stone turtle wakes. Dawn comes to the cove.");
      } else if (item) {
        say(WREN, "No. She sleeps through everything except dawn itself — brewed, bottled, poured slow.");
      } else if (has("elixir")) {
        say(WREN, "The elixir is warm in my hand. Click it, then her shell. Pour slow, the Captain said.");
      } else {
        say(WREN, "A turtle the size of a rowboat, asleep in stone for a hundred years. Only a dawn elixir can wake her — the mural says so.");
      }
      break;
    }
    case "crystals":
      playCue("crystal");
      say(WREN, "They hum a chord when the lantern light hits them. The grotto is tuning itself for morning.");
      break;
    case "mural":
      sayLines([
        [NARRATOR, "Painted long ago: a small figure pours gold over a stone turtle, and the sun climbs out of the sea."],
        [WREN, "Moonwater, star-anise, a lit stove, a slow pour. The whole recipe, in pictures."],
      ]);
      break;
    case "grotto-pool":
      say(WREN, "Black and perfectly still. It reflects the crystals, not me. Rude, but beautiful.");
      break;
    case "grotto-exit":
      goTo("cove", 240);
      say(WREN, "Back out to the cove" + (f.won ? " — and look at that sky." : "."));
      break;
    default:
      say(WREN, "Hm.");
  }
  state.selected = null;
}

// Clicking an inventory item: first click arms it, clicking it again examines.
export function clickItem(id) {
  if (state.selected === id) {
    state.selected = null;
    const blurbs = {
      flask: "Empty, corked, thirsty. Tidepools fear it.",
      moonwater: "It glows faintly and smells of cold stars.",
      trowel: "Brass, sturdy, recently sandy.",
      grapes: "Squeaky green beads. Captain-grade.",
      key: "Brass, sandy, hut-shaped destiny.",
      anise: "Eight points. Smells like warm December.",
      matches: "Three left. The stove only needs one.",
      elixir: "Warm gold light in a bottle. Handle like morning.",
    };
    say(WREN, blurbs[id] || "Interesting.");
  } else {
    state.selected = id;
    playCue("select");
  }
}
