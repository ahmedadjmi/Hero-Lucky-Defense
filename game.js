"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // src/asset.ts
  var asset = (p) => globalThis.__ASSETS?.[p] ?? p;

  // src/data.ts
  var RARITIES = [
    { name: "Common", color: "#c4cdd9", glow: "#ffffff", sell: 8, odds: 0.7 },
    { name: "Rare", color: "#3d9bff", glow: "#9fd0ff", sell: 20, odds: 0.245 },
    { name: "Epic", color: "#b45cff", glow: "#e2bcff", sell: 50, odds: 0.05 },
    { name: "Legendary", color: "#ffb300", glow: "#ffe28a", sell: 120, odds: 5e-3 },
    { name: "Mythic", color: "#ff4f7b", glow: "#ffb3c6", sell: 300, odds: 0 }
    // crafted from recipes only
  ];
  var RARITY_MARK = [
    { letter: "C", shape: "circle" },
    { letter: "R", shape: "diamond" },
    { letter: "E", shape: "triangle" },
    { letter: "L", shape: "star" },
    { letter: "M", shape: "hex" }
  ];
  var HEROES = [
    // ---------- Common ----------
    {
      id: "squire",
      name: "Ash Squire",
      rarity: 0,
      role: "Swordsman",
      lore: "A rookie blade who trains at dawn.",
      dmg: 14,
      rate: 1.1,
      range: 150,
      proj: "slash",
      projSpeed: 520,
      skill: { name: "Whirl Cut", desc: "Spins into a blade storm: 3\xD7 damage in an area.", every: 6, kind: "whirl", mult: 3, r: 55 }
    },
    {
      id: "spark",
      name: "Spark Pupil",
      rarity: 0,
      role: "Mage",
      lore: "First-year student. Explodes things by accident.",
      dmg: 10,
      rate: 0.9,
      range: 170,
      proj: "spark",
      projSpeed: 420,
      splash: 40,
      skill: { name: "Spark Burst", desc: "Fires 5 sparks at 5 foes, 2\xD7 damage each.", every: 7, kind: "burst", mult: 2, n: 5 }
    },
    {
      id: "acolyte",
      name: "Bone Acolyte",
      rarity: 0,
      role: "Necromancer",
      lore: "Carries a lantern skull that whispers.",
      dmg: 9,
      rate: 1,
      range: 165,
      proj: "skull",
      projSpeed: 380,
      slow: { pct: 0.2, dur: 1.2 },
      skill: { name: "Bone Rain", desc: "Skulls rain down: 2\xD7 damage and a 40% slow.", every: 7, kind: "rain", mult: 2, r: 65, slow: { pct: 0.4, dur: 2 } }
    },
    // ---------- Rare ----------
    {
      id: "gravekid",
      name: "Graveyard Kid",
      rarity: 1,
      role: "Grave caller",
      lore: "Skips class to wake the graveyard. The graveyard adores him.",
      dmg: 20,
      rate: 1.2,
      range: 180,
      proj: "rot",
      projSpeed: 460,
      slow: { pct: 0.25, dur: 1 },
      skill: { name: "Grave Grasp", desc: "Grave hands burst up under the monsters for 3.5 s: they slow them by 50% and hurt every monster in reach.", every: 8, kind: "horde", mult: 1.2, r: 40, pool: { life: 3.5, slow: 0.5 } }
    },
    {
      id: "archer",
      name: "Wisp Archer",
      rarity: 1,
      role: "Archer",
      lore: "Her arrows are guided by forest wisps.",
      dmg: 22,
      rate: 2,
      range: 230,
      proj: "arrow",
      projSpeed: 760,
      skill: { name: "Arrow Storm", desc: "A volley from the sky: 4\xD7 damage in an area.", every: 6, kind: "rain", mult: 4, r: 60 }
    },
    {
      id: "warden",
      name: "Rune Warden",
      rarity: 1,
      role: "Guardian",
      lore: "Rune shield, iron will.",
      dmg: 32,
      rate: 0.9,
      range: 160,
      proj: "rune",
      projSpeed: 480,
      stun: { chance: 0.15, dur: 0.6 },
      skill: { name: "Rune Prison", desc: "Locks foes in runes: 2\xD7 damage and a 1.5 s stun.", every: 8, kind: "prison", mult: 2, r: 65, stun: 1.5 }
    },
    {
      id: "binder",
      name: "Grave Binder",
      rarity: 1,
      role: "Necromancer",
      lore: "Binds restless souls with a chained tome.",
      dmg: 16,
      rate: 1,
      range: 190,
      proj: "chain",
      projSpeed: 500,
      dot: { dps: 22, dur: 3 },
      skill: { name: "Soul Chains", desc: "Chains 6 foes together with a heavy curse.", every: 7, kind: "chains", mult: 1.5, n: 6, burn: { mult: 1.5, dur: 4 } }
    },
    {
      id: "ironwolf",
      name: "Iron Fang",
      rarity: 1,
      role: "Beast summon",
      lore: "An armored wolf spirit bound by an old pact.",
      creature: true,
      dmg: 26,
      rate: 1.4,
      range: 170,
      proj: "fang",
      projSpeed: 620,
      skill: { name: "Pack Howl", desc: "Nearby heroes attack 25% faster for 4 s. Several howls don't stack.", every: 9, kind: "howl", mult: 0, r: 110, haste: { pct: 0.25, dur: 4 } }
    },
    {
      id: "golem",
      name: "Moss Golem",
      rarity: 0,
      role: "Construct",
      lore: "A ruin guardian that woke up covered in moss.",
      creature: true,
      dmg: 22,
      rate: 0.75,
      range: 160,
      proj: "rock",
      projSpeed: 420,
      splash: 35,
      skill: { name: "Quake", desc: "Slams the ground: 2.5\xD7 damage and a 1 s stun.", every: 8, kind: "quake", mult: 2.5, r: 80, stun: 1 }
    },
    // ---------- Epic ----------
    {
      id: "weaver",
      name: "Bone Weaver",
      rarity: 2,
      role: "Undead spider",
      lore: "Spins webs from the threads of old graves.",
      creature: true,
      dmg: 50,
      rate: 1.3,
      range: 200,
      proj: "venom",
      projSpeed: 520,
      dot: { dps: 30, dur: 3 },
      skill: { name: "Web Grave", desc: "Webs an area: 2\xD7 damage, a 1.5 s hold and strong venom.", every: 7, kind: "web", mult: 2, r: 80, stun: 1.5, burn: { mult: 1.2, dur: 4 } }
    },
    {
      id: "duelist",
      name: "Eclipse Duelist",
      rarity: 2,
      role: "Twin blades",
      lore: "Strikes twice before the shadow falls.",
      dmg: 70,
      rate: 1.6,
      range: 170,
      proj: "moon",
      projSpeed: 640,
      crit: { chance: 0.3, mult: 2.5 },
      skill: { name: "Eclipse", desc: "Six shadow cuts on one foe: 6\xD7 damage.", every: 6, kind: "eclipse", mult: 6 }
    },
    {
      id: "frost",
      name: "Frost Archmage",
      rarity: 2,
      role: "Archmage",
      lore: "Reborn with all her old spells intact.",
      dmg: 55,
      rate: 0.8,
      range: 210,
      proj: "ice",
      projSpeed: 420,
      splash: 70,
      slow: { pct: 0.35, dur: 1.5 },
      skill: { name: "Blizzard", desc: "Freezes an area: 3\xD7 damage and a 1.2 s freeze.", every: 8, kind: "blizzard", mult: 3, r: 95, stun: 1.2 }
    },
    {
      id: "summoner",
      name: "Pact Summoner",
      rarity: 2,
      role: "Summoner",
      lore: "Her fox spirit hunts three foes at once.",
      dmg: 48,
      rate: 1.2,
      range: 220,
      proj: "spirit",
      projSpeed: 560,
      chain: 2,
      skill: { name: "Foxfire Pack", desc: "Three fox spirits hunt for 3\xD7 damage each.", every: 7, kind: "fox", mult: 3, n: 3 }
    },
    {
      id: "wyvern",
      name: "Ember Wyvern",
      rarity: 2,
      role: "Drake summon",
      lore: "Small, armored and very easily annoyed.",
      creature: true,
      dmg: 58,
      rate: 1,
      range: 200,
      proj: "fire",
      projSpeed: 480,
      splash: 50,
      dot: { dps: 20, dur: 2 },
      skill: { name: "Flame Breath", desc: "Breathes fire: 3\xD7 damage and a strong burn.", every: 7, kind: "breath", mult: 3, r: 85, burn: { mult: 1, dur: 3 } }
    },
    {
      id: "paladin",
      name: "Oathbound Armor",
      rarity: 2,
      role: "Living armor",
      lore: "An empty suit of armor that kept its oath.",
      creature: true,
      dmg: 85,
      rate: 0.9,
      range: 180,
      proj: "holy",
      projSpeed: 560,
      skill: { name: "Judgment", desc: "A pillar of light hits the toughest foe for 10\xD7.", every: 8, kind: "judgment", mult: 10 }
    },
    // ---------- Legendary ----------
    {
      id: "captain",
      name: "Bone Captain",
      rarity: 3,
      role: "Undead commander",
      lore: "Died holding the line. Still holding it.",
      creature: true,
      dmg: 175,
      rate: 1,
      range: 200,
      proj: "cleave",
      projSpeed: 600,
      splash: 50,
      skill: { name: "Rift Cleaver", desc: "His sword grows huge and cleaves the ground: a glowing rift splits the road and cuts every monster along it for 3.5\xD7 damage.", every: 8, kind: "bonearc", mult: 3.5, w: 40 }
    },
    {
      id: "sovereign",
      name: "Grave Sovereign",
      rarity: 3,
      role: "Necro lord",
      lore: "Commands a tide of shades from beyond.",
      dmg: 150,
      rate: 1,
      range: 240,
      proj: "shade",
      projSpeed: 520,
      chain: 4,
      dot: { dps: 90, dur: 3 },
      skill: { name: "Shade Tide", desc: "A wave of shades: 3\xD7 damage and a curse on everything in range.", every: 9, kind: "tide", mult: 3, burn: { mult: 1, dur: 4 } }
    },
    {
      id: "sage",
      name: "Starfall Sage",
      rarity: 3,
      role: "Archmage",
      lore: "Calls stars down from a forbidden sky.",
      dmg: 300,
      rate: 0.5,
      range: 260,
      proj: "star",
      projSpeed: 700,
      splash: 110,
      stun: { chance: 0.25, dur: 0.8 },
      skill: { name: "Starfall", desc: "Five meteors: 3\xD7 damage each, with a stun.", every: 9, kind: "meteor", mult: 3, n: 5, r: 75, stun: 0.6 }
    },
    {
      id: "reaper",
      name: "Moon Reaper",
      rarity: 3,
      role: "Reaper",
      lore: "Her scythe harvests what is already fading.",
      dmg: 190,
      rate: 1.3,
      range: 190,
      proj: "scythe",
      projSpeed: 620,
      splash: 55,
      execute: 0.12,
      skill: { name: "Harvest Moon", desc: "A moon rises over the biggest group and a giant scythe swings out of it: 3\xD7 damage, and monsters below 25% are reaped instantly.", every: 8, kind: "harvest", mult: 3, r: 115, execute: 0.25 }
    },
    {
      id: "phoenix",
      name: "Dawn Phoenix",
      rarity: 3,
      role: "Firebird summon",
      lore: "Every time it falls, it rises brighter.",
      creature: true,
      dmg: 170,
      rate: 1.1,
      range: 230,
      proj: "fire",
      projSpeed: 560,
      splash: 60,
      dot: { dps: 60, dur: 2 },
      skill: { name: "Rebirth Blaze", desc: "A ring of fire: 3\xD7 damage and a burn on everything in range.", every: 10, kind: "blaze", mult: 3, burn: { mult: 1.2, dur: 3 } }
    },
    {
      id: "dragon",
      name: "Tempest Dragon",
      rarity: 3,
      role: "Dragon summon",
      lore: "Sleeps in storm clouds. Wakes up loud.",
      creature: true,
      dmg: 160,
      rate: 1.2,
      range: 240,
      proj: "bolt",
      projSpeed: 900,
      chain: 2,
      skill: { name: "Thunderstorm", desc: "8 lightning strikes, 3\xD7 damage each.", every: 9, kind: "thunder", mult: 3, n: 8, stun: 0.4 }
    }
  ];
  HEROES.push(
    {
      id: "archon",
      name: "Ossuary Archon",
      rarity: 4,
      role: "Mythic necromancer",
      lore: "Headmaster of a school that teaches the dead to fight.",
      creature: true,
      dmg: 520,
      rate: 1.1,
      range: 260,
      proj: "shade",
      projSpeed: 560,
      chain: 4,
      dot: { dps: 260, dur: 3 },
      skill: {
        name: "Army of the Grave",
        desc: "Bone hands erupt along the road for 2.5 s and curse every monster in range: 3\xD7 damage.",
        every: 8,
        kind: "archon",
        mult: 3,
        pool: { n: 5, life: 2.5 },
        burn: { mult: 1, dur: 4 }
      }
    },
    {
      id: "leviathan",
      name: "Sky Leviathan",
      rarity: 4,
      role: "Mythic storm beast",
      lore: "An armored whale that swims through thunderclouds.",
      creature: true,
      dmg: 560,
      rate: 1.2,
      range: 270,
      proj: "fin",
      projSpeed: 820,
      splash: 58,
      skill: { name: "Cataclysm", desc: "12 lightning strikes for 3\xD7 damage, and every monster is slowed by 40%.", every: 9, kind: "cataclysm", mult: 3, n: 12, stun: 0.4 }
    },
    {
      id: "monkeyking",
      name: "Monkey King",
      rarity: 4,
      role: "Mythic staff master",
      lore: "The little bandit grew up, stole a staff from the sea, and now calls himself Great Sage.",
      creature: true,
      dmg: 600,
      rate: 1.15,
      range: 260,
      proj: "staff",
      projSpeed: 640,
      splash: 50,
      skill: { name: "Sky-Pillar Staff", desc: "His staff appears over the biggest group of monsters, grows as tall as a tower and slams straight down: 4\xD7 damage and a 1.2 s stun around the impact.", every: 9, kind: "giantstaff", mult: 4, stun: 1.2, r: 120 }
    }
  );

  HEROES.push(
    // ---------- Rare (new roster) ----------
    {
      id: "shadowhunter",
      name: "Umbral Hunter",
      rarity: 1,
      role: "Shade hunter",
      lore: "Once the weakest hunter in town. Now his shadow hunts with him.",
      dmg: 22,
      rate: 1,
      range: 180,
      proj: "shade",
      projSpeed: 520,
      projCol: "#9b6bff",
      slow: { pct: 0.15, dur: 1 },
      skill: { name: "Rise", desc: "A ring of ghosts haunts a spot on the road for 3 s, hitting every monster that passes through.", every: 7, kind: "shadowrise", mult: 1.2, r: 40, pool: { life: 3 } }
    },
    {
      id: "alchemist",
      name: "Blood Alchemist",
      rarity: 1,
      role: "Poison brewer",
      lore: "Every flask is a recipe. Most of his recipes are poison.",
      dmg: 20,
      rate: 1,
      range: 175,
      proj: "flask",
      projSpeed: 440,
      projCol: "#ff5d73",
      dot: { dps: 10, dur: 3 },
      skill: { name: "Toxic Flask", desc: "Throws a flask of his worst recipe: 2\xD7 damage and a heavy poison on everything in the splash.", every: 7, kind: "flask", mult: 2, r: 65, burn: { mult: 1.2, dur: 4 } }
    },
    // ---------- Epic (new roster) ----------
    {
      id: "foxshaman",
      name: "Spirit Fox Shaman",
      rarity: 2,
      role: "Talisman summoner",
      lore: "Her paper seals bind foes together, so one's pain is everyone's.",
      dmg: 52,
      rate: 1.2,
      range: 220,
      proj: "spirit",
      projSpeed: 560,
      chain: 1,
      skill: { name: "Charm Seals", desc: "Seals 3 foes together for 4 s: 2\xD7 damage now, and half of any damage one takes is shared with the others.", every: 7, kind: "seals", mult: 2, n: 3, dur: 4 }
    },
    {
      id: "bastion",
      name: "Iron Bastion",
      rarity: 2,
      role: "Shield vanguard",
      lore: "His shield has never been lowered. Not once.",
      dmg: 62,
      rate: 0.85,
      range: 155,
      proj: "rune",
      projSpeed: 520,
      projCol: "#9bb8ff",
      splash: 45,
      stun: { chance: 0.15, dur: 0.6 },
      skill: { name: "Aegis Slam", desc: "Slams his shield down: 2.5\xD7 damage in an area and a 1.2 s stun.", every: 8, kind: "aegis", mult: 2.5, r: 75, stun: 1.2 }
    },
    {
      id: "forgemaster",
      name: "Rune Forgemaster",
      rarity: 1,
      role: "Relic smith",
      lore: "Hammers runes into anything that stands still long enough.",
      dmg: 30,
      rate: 0.95,
      range: 175,
      proj: "fire",
      projSpeed: 520,
      splash: 50,
      skill: { name: "Temper Anvil", desc: "Tempers nearby heroes' weapons: they deal 25% more damage for 4 s. Several anvils don't stack.", every: 10, kind: "anvil", mult: 0, r: 120, temper: { pct: 0.25, dur: 4 } }
    },
    // ---------- Legendary (new roster) ----------
    {
      id: "abyssal",
      name: "Abyssal Sovereign",
      rarity: 3,
      role: "Rift cult lord",
      lore: "Something older than the dead answers when he calls.",
      dmg: 150,
      rate: 1,
      range: 240,
      proj: "shade",
      projSpeed: 560,
      chain: 3,
      dot: { dps: 70, dur: 3 },
      skill: { name: "Rift Maw", desc: "Opens a rift that drags monsters back along the road, then bites: 3.2\xD7 damage in an area.", every: 9, kind: "maw", mult: 3.2, r: 95, pull: 70 }
    },
    {
      id: "tyrant",
      name: "Dragonic Tyrant",
      rarity: 3,
      role: "Dragon-blood heir",
      lore: "Half king, half dragon, fully out of patience.",
      dmg: 165,
      rate: 1.1,
      range: 230,
      proj: "fire",
      projSpeed: 560,
      projCol: "#ff6b2b",
      splash: 65,
      dot: { dps: 45, dur: 2 },
      skill: { name: "Tyrant Roar", desc: "A fiery roar: 3.5\xD7 damage in a cone, and monsters flee backward for 1.2 s.", every: 8, kind: "roar", mult: 3.5, r: 85, fear: 1.2 }
    },
    {
      id: "heavenfist",
      name: "Heaven's Fist",
      rarity: 3,
      role: "Martial arts master",
      lore: "Trained until his punch could be seen from the sky.",
      dmg: 140,
      rate: 1.6,
      range: 160,
      proj: "fist",
      projSpeed: 600,
      projCol: "#ffd84a",
      pierce: true,
      skill: { name: "Heaven Crushing Fist", desc: "A giant golden fist falls on the wave for 3\xD7 damage in a wide area, then a second fist smashes the strongest boss for 6\xD7. Attacks ignore armor.", every: 8, kind: "fist", mult: 3, r: 100, bossMult: 6, stun: 0.5 }
    },
    {
      id: "legion",
      name: "Shadow Legion",
      rarity: 3,
      role: "Ashen commander",
      lore: "Leads from the front. His knights never stopped marching.",
      dmg: 170,
      rate: 1.05,
      range: 215,
      proj: "cleave",
      projSpeed: 560,
      splash: 55,
      skill: { name: "Shadow Strike", desc: "Shadows rise behind 7 different monsters and slash each one for 3\xD7 damage.", every: 8, kind: "shadowstrike", mult: 3, n: 7 }
    },
    // ---------- Mythic (new roster) ----------
    {
      id: "calamity",
      name: "Calamity Beast",
      rarity: 4,
      role: "World-ending monster",
      lore: "When it wakes, the sky goes red and the ground forgets its shape.",
      creature: true,
      dmg: 580,
      rate: 1.1,
      range: 250,
      proj: "fire",
      projSpeed: 600,
      projCol: "#ff4a3a",
      splash: 70,
      dot: { dps: 150, dur: 2 },
      skill: { name: "Cataclysmic Roar", desc: "A meteor claw slams the wave for 3.5\xD7 damage, and every monster is slowed by 40%.", every: 9, kind: "claw", mult: 3.5, r: 115 }
    },
    {
      id: "swordgod",
      name: "Astral Sword God",
      rarity: 4,
      role: "Sword-realm sovereign",
      lore: "A thousand swords answer him. None has ever missed.",
      dmg: 560,
      rate: 1.3,
      range: 260,
      proj: "sword",
      projSpeed: 760,
      projCol: "#c8d8ff",
      crit: { chance: 0.25, mult: 2 },
      skill: { name: "Thousand Blades", desc: "A flock of flying swords rises around him and dives into the wave: 12 swords, 3\xD7 damage each.", every: 8, kind: "swords", mult: 3, n: 12 }
    },
    {
      id: "eternity",
      name: "Sovereign of Eternity",
      rarity: 4,
      role: "Celestial arbiter",
      lore: "The dawn does not end while she watches.",
      dmg: 600,
      rate: 1,
      range: 270,
      proj: "holy",
      projSpeed: 640,
      splash: 60,
      skill: { name: "Edict of Dawn", desc: "A golden seal opens in the sky and a wall of light sweeps across the whole map: 4.5\xD7 damage and a 1.5 s stun on every monster it passes.", every: 10, kind: "edict", mult: 4.5, stun: 1.5 }
    }
  );
  HEROES.push(
    {
      id: "monkey",
      name: "Banana Bandit",
      rarity: 1,
      role: "Jungle trickster",
      lore: "Stole a whole banana cart and never looked back.",
      creature: true,
      dmg: 22,
      rate: 1.4,
      range: 170,
      proj: "banana",
      projSpeed: 520,
      chain: 1,
      skill: { name: "Banana Barrage", desc: "Throws 6 bananas for 2\xD7 damage each. Their peels stay on the road for 4 s and stun the next monster that slips on one for 0.8 s.", every: 7, kind: "bananas", mult: 2, n: 6, peel: { life: 4, stun: 0.8 } }
    },
    {
      id: "cyber",
      name: "Cyber Vanguard",
      rarity: 2,
      role: "Cyborg gunner",
      lore: "Half of him was rebuilt after the last war. The new half does the shooting.",
      creature: true,
      dmg: 60,
      rate: 1.1,
      range: 220,
      proj: "plasma",
      projSpeed: 620,
      pierce: true,
      skill: { name: "Overcharge", desc: "Charges the arm cannon, then fires a rail beam in a straight line: 3\xD7 damage and a 1 s stun on every monster it crosses. Attacks ignore armor.", every: 8, kind: "overcharge", mult: 3, stun: 1, w: 22 }
    },
    {
      id: "mechrider",
      name: "Mech Rider",
      rarity: 3,
      role: "Mech pilot",
      lore: "Built this walker from scrap at nine years old. It has never lost a fight.",
      creature: true,
      dmg: 150,
      rate: 1,
      range: 230,
      proj: "rocket",
      projSpeed: 480,
      splash: 45,
      skill: { name: "Missile Storm", desc: "Fires 10 missiles that rain on the wave. Each one blasts a small area for 2.5\xD7 damage.", every: 9, kind: "missilestorm", mult: 2.5, n: 10, r: 40 }
    },
    {
      id: "ninja",
      name: "Shuriken Shinobi",
      rarity: 3,
      role: "Shadow ninja",
      lore: "Nobody has ever seen him throw. They only see the wave fall.",
      creature: true,
      dmg: 135,
      rate: 1.25,
      range: 240,
      proj: "shuriken",
      projSpeed: 700,
      chain: 2,
      skill: { name: "Giant Shuriken", desc: "Throws a giant shuriken that flies along the whole road and slices every monster in the wave for 2.5\xD7 damage.", every: 10, kind: "giantshuriken", mult: 2.5 }
    }
  );
  // Balance pass: damage multipliers from a measured test (3 copies alone vs. a full road, skills,
  // splash, minions and burns included). Weak heroes are raised; only extreme outliers are trimmed,
  // because that test favors area damage. Burn damage (dot) scales with the same factor.
  var BALANCE = {
    spark: 0.85, acolyte: 1.4,
    gravekid: 0.49, shadowhunter: 0.64,  ironwolf: 1.35, alchemist: 1.35, binder: 1.56,
    frost: 0.52,  paladin: 1.65, cyber: 1.15, duelist: 1.2,
    sage: 0.55, tyrant: 0.85, reaper: 1.3, abyssal: 1.59, dragon: 1.92, heavenfist: 2.25,
    archon: 0.45, eternity: 0.64, calamity: 2, swordgod: 1.82, bastion: 0.9, leviathan: 1.4
  };
  for (const h of HEROES) {
    const k = BALANCE[h.id];
    if (!k) continue;
    h.dmg = Math.round(h.dmg * k);
    if (h.dot) h.dot = { ...h.dot, dps: Math.round(h.dot.dps * k) };
  }
  var RECIPES = [
    { mythic: "archon", needs: ["captain", "gravekid", "weaver"] },
    { mythic: "calamity", needs: ["tyrant", "wyvern", "ironwolf"] },
    { mythic: "swordgod", needs: ["duelist", "reaper", "archer"] },
    { mythic: "eternity", needs: ["phoenix", "paladin", "sage"] },
    { mythic: "leviathan", needs: ["dragon", "wyvern", "ironwolf"] },
    { mythic: "monkeyking", needs: ["monkey", "cyber", "heavenfist"] }
  ];
  var recipeFor = (id) => RECIPES.find((r) => r.mythic === id);
  var NECRO = ["acolyte", "binder", "gravekid", "weaver", "sovereign", "reaper", "captain", "archon", "shadowhunter", "alchemist", "abyssal", "legion"];
  var HOLY = ["squire", "warden", "paladin", "phoenix", "sage", "bastion", "swordgod", "eternity"];
  var WILD = ["monkey", "cyber", "mechrider", "ninja", "monkeyking"];
  var factionOf = (id) => NECRO.includes(id) ? "necro" : HOLY.includes(id) ? "holy" : WILD.includes(id) ? "wild" : "neutral";
  var FACTIONS = {
    necro: { name: "Necro", color: "#7dff9a", need: 3, bonus: "Slain monsters may burst into soul fire that hurts the monsters around them (20%)" },
    holy: { name: "Holy", color: "#ffe07a", need: 3, bonus: "+20% damage to bosses for every hero" },
    wild: { name: "Wild", color: "#ffa04a", need: 3, bonus: "+15% attack speed for every hero" },
    neutral: { name: "Neutral", color: "#c9bfe6", need: 0, bonus: "" }
  };
  var HERO_BY_ID = Object.fromEntries(HEROES.map((h) => [h.id, h]));
  var heroesOfRarity = (r) => HEROES.filter((h) => h.rarity === r);
  var MONSTERS = {
    // Verdant Meadow
    ghoul: { id: "ghoul", name: "Ghoul Pup", hp: 1, speed: 58, size: 13, weight: 1, gold: 2, stones: 0 },
    bat: { id: "bat", name: "Grave Bat", hp: 0.7, speed: 92, size: 12, weight: 1, gold: 2, stones: 0 },
    imp: { id: "imp", name: "Ember Imp", hp: 1, speed: 72, size: 13, weight: 1, gold: 2, stones: 0 },
    knight: { id: "knight", name: "Rust Knight", hp: 2.1, speed: 44, size: 15, weight: 1, gold: 3, stones: 0 },
    wraith: { id: "wraith", name: "Mist Wraith", hp: 1.3, speed: 78, size: 14, weight: 1, gold: 2, stones: 0 },
    // Frostpeak
    snowslime: { id: "snowslime", name: "Snow Slime", hp: 1, speed: 60, size: 13, weight: 1, gold: 2, stones: 0 },
    yeti: { id: "yeti", name: "Yeti Cub", hp: 2.4, speed: 42, size: 16, weight: 1, gold: 3, stones: 0, armor: 0.25 },
    // Ember Wastes
    magmaslime: { id: "magmaslime", name: "Magma Slime", hp: 1.1, speed: 56, size: 13, weight: 1, gold: 2, stones: 0, regen: 0.03 },
    salamander: { id: "salamander", name: "Salamander", hp: 0.9, speed: 105, size: 13, weight: 1, gold: 2, stones: 0 },
    // Sunken Crypt
    bogslime: { id: "bogslime", name: "Bog Slime", hp: 1.1, speed: 58, size: 13, weight: 1, gold: 2, stones: 0 },
    skeleton: { id: "skeleton", name: "Rattle Bones", hp: 1.4, speed: 66, size: 14, weight: 1, gold: 2, stones: 0, regen: 0.04 },
    toad: { id: "toad", name: "Crypt Toad", hp: 2.6, speed: 40, size: 16, weight: 1, gold: 3, stones: 0, armor: 0.3 },
    // Void Rift
    voidslime: { id: "voidslime", name: "Void Slime", hp: 1.3, speed: 62, size: 13, weight: 1, gold: 2, stones: 0, regen: 0.03, armor: 0.15 },
    voideye: { id: "voideye", name: "Rift Eye", hp: 1, speed: 110, size: 13, weight: 1, gold: 2, stones: 0 },
    // Bosses
    colossus: { id: "colossus", name: "Bone Colossus", hp: 17.6, speed: 34, size: 30, weight: 20, gold: 50, stones: 2, boss: true },
    lich: { id: "lich", name: "Lich Warden", hp: 17.6, speed: 38, size: 28, weight: 20, gold: 50, stones: 2, boss: true },
    abyss: { id: "abyss", name: "Abyss Lord", hp: 18.7, speed: 36, size: 32, weight: 20, gold: 60, stones: 3, boss: true },
    frostgiant: { id: "frostgiant", name: "Frost Giant", hp: 19.8, speed: 30, size: 32, weight: 20, gold: 55, stones: 2, boss: true, armor: 0.2 },
    magmatitan: { id: "magmatitan", name: "Magma Titan", hp: 18.7, speed: 32, size: 32, weight: 20, gold: 60, stones: 3, boss: true, regen: 4e-3 },
    herald: { id: "herald", name: "Void Herald", hp: 20.9, speed: 40, size: 30, weight: 20, gold: 70, stones: 3, boss: true, armor: 0.15, regen: 3e-3 }
  };
  var MAPS = [
    {
      id: "meadow",
      name: "Courtyard & Grove",
      blurb: "The Lucky Courtyard at the tower's foot and the Whispering Grove that grew around it.",
      traits: "Slimes, wisps, critters and moss golems",
      hpMult: 1,
      crystalMult: 1,
      goal: 15,
      normal: ["ghoul", "bat", "imp", "knight", "wraith"],
      bosses: ["colossus", "lich", "abyss"],
      theme: {
        grass: ["#7fd05a", "#4fae45"],
        pathEdge: "#a07a4a",
        path: "#e9cf98",
        tiles: ["#f3e2bd", "#ead5a8"],
        platform: "#c9a774",
        deco: "tree",
        ambient: "fireflies",
        portal: ["#f6e0ff", "#c79bff", "#8f5cff"]
      }
    },
    {
      id: "frost",
      name: "Bathhouse & Bazaar",
      blurb: "The Sunken Bathhouse and the Sunlit Bazaar. Yetis shrug off weak hits.",
      traits: "Armored crabs and turtles \xB7 desert raiders",
      hpMult: 1.7,
      crystalMult: 1.5,
      goal: 18,
      normal: ["snowslime", "yeti", "bat", "wraith", "snowslime"],
      bosses: ["frostgiant", "lich", "frostgiant"],
      theme: {
        grass: ["#e8f4ff", "#bcd8f0"],
        pathEdge: "#7fa6c9",
        path: "#d6ecff",
        tiles: ["#f4fbff", "#e0eefa"],
        platform: "#9cbcd9",
        deco: "pine",
        ambient: "snow",
        portal: ["#ffffff", "#9fe2ff", "#3d9bff"]
      }
    },
    {
      id: "ember",
      name: "Pit & Grotto",
      blurb: "The Smelting Pit and the Prism Grotto below it. Slimes reform and salamanders sprint.",
      traits: "Lava slimes \xB7 fast salamanders \xB7 crystal golems",
      hpMult: 2.2,
      crystalMult: 2,
      goal: 20,
      normal: ["magmaslime", "salamander", "imp", "knight", "salamander"],
      bosses: ["magmatitan", "abyss", "magmatitan"],
      theme: {
        grass: ["#5a3a3a", "#3a2228"],
        pathEdge: "#2a1414",
        path: "#8a5a3a",
        tiles: ["#f0c9a0", "#e3b78a"],
        platform: "#7a3a2a",
        deco: "rock",
        ambient: "embers",
        portal: ["#fff0a0", "#ff8a2a", "#c43b2e"]
      }
    },
    {
      id: "crypt",
      name: "Foundry & Sanctum",
      blurb: "The Brass Foundry and the Cloud Sanctum above it. The bones keep putting themselves back together.",
      traits: "Clockwork guards \xB7 sky lions and spirits",
      hpMult: 2.9,
      crystalMult: 2.5,
      goal: 22,
      normal: ["bogslime", "skeleton", "toad", "ghoul", "wraith"],
      bosses: ["lich", "colossus", "lich"],
      theme: {
        grass: ["#3f6b5e", "#24443c"],
        pathEdge: "#1e2e2a",
        path: "#6f8a7a",
        tiles: ["#d8e6d8", "#c4d6c6"],
        platform: "#4a6a5a",
        deco: "tomb",
        ambient: "bubbles",
        portal: ["#d0ffe8", "#7fd6c8", "#2f6a66"]
      }
    },
    {
      id: "void",
      name: "Crypt & Altar",
      blurb: "The Lantern Crypt and the Starlight Altar at the top of the tower. Everything here is armored, fast or both.",
      traits: "Liches, gargoyles and star beasts \xB7 endless",
      hpMult: 3.2,
      crystalMult: 3,
      goal: 25,
      normal: ["voidslime", "voideye", "skeleton", "wraith", "voideye"],
      bosses: ["herald", "abyss", "herald"],
      theme: {
        grass: ["#2a1f4a", "#140e28"],
        pathEdge: "#0a0618",
        path: "#4a3a7a",
        tiles: ["#e2d6ff", "#d0c0f4"],
        platform: "#3a2a6a",
        deco: "crystal",
        ambient: "stars",
        portal: ["#ffffff", "#d1a6ff", "#a35cff"]
      }
    }
  ];
  var MAP_BY_ID = Object.fromEntries(MAPS.map((m) => [m.id, m]));
  var START_HEROES = ["squire", "spark", "acolyte", "archer", "warden", "duelist", "frost", "sage"];
  var HERO_LEVEL_BONUS = 0.05;
  var HERO_LEVEL_SPEED = 0.03;
  var CFG = {
    startGold: 120,
    startStones: 3,
    summonBase: 20,
    summonStep: 1,
    waveTime: 22,
    spawnCount: 22,
    spawnInterval: 0.45,
    bossEvery: 5,
    maxWeight: 100,
    hpBase: 32,
    hpGrowth: 1.215,
    waveBonus: (w) => 16 + w * 2,
    upgradeCost: (lvl) => 50 + lvl * 50,
    upgradeBonus: 0.12,
    // Lucky roll: [stone cost, rarity, success chance]
    lucky: [
      { cost: 1, rarity: 2, chance: 0.5 },
      { cost: 2, rarity: 3, chance: 0.25 }
    ]
  };
  var BW = 450;
  var BH = 500;
  var PATH = { x0: 34, y0: 34, x1: 416, y1: 466, w: 44 };
  var COLS = 4;
  var ROWS = 5;
  var CELL = 72;
  var CW = 72;
  var CH = 72;
  var GX = (BW - COLS * 72) / 2;
  var GY = (BH - ROWS * 72) / 2;
  var US = 1;
  function setGrid(gx, gy, cw, ch) {
    GX = gx;
    GY = gy;
    CW = cw;
    CH = ch;
    CELL = Math.min(cw, ch);
    US = Math.min(1.05, CELL / 72 * 1.28);
  }
  var MAX_STACK = 3;

  // src/bestiary.ts
  var BASE = {
    slime: { hp: 1, speed: 58, size: 13 },
    ghost: { hp: 1.3, speed: 78, size: 14 },
    bat: { hp: 0.7, speed: 92, size: 12 },
    imp: { hp: 1, speed: 72, size: 13 },
    knight: { hp: 2.1, speed: 44, size: 15, armor: 0.2 },
    beast: { hp: 2.4, speed: 42, size: 16, armor: 0.15 },
    lizard: { hp: 0.9, speed: 105, size: 13 },
    toad: { hp: 2.6, speed: 40, size: 16, armor: 0.3 },
    eye: { hp: 1, speed: 110, size: 13 },
    bones: { hp: 1.4, speed: 66, size: 14, regen: 0.04 },
    giant: { hp: 18, speed: 32, size: 31 },
    caster: { hp: 18, speed: 38, size: 29 }
  };
  var O = "#2a1f33";
  var FAMILIES = [
    {
      id: "ruins",
      chapter: 0,
      second: "caster",
      secondName: "Rune Warden",
      bossStats: { hp: 17.6, gold: 50, stones: 2 },
      mod: () => {
      },
      rows: [
        ["Moss Slime", "slime", "slime", "#7ed957", "#c8f5a0", "#3f8a32", "#5ff0e8", O],
        ["Ruin Wisp", "wisp", "ghost", "#4fd8e0", "#c8fbff", "#1f6a7a", "#5ff0e8"],
        ["Gargoyle Hatchling", "gargoyle", "knight", "#8a8f99", "#b8bcc4", "#5a5f6a", "#ff5a5a"],
        ["Vine Goblin", "goblin", "imp", "#7fb85a", "#c8e89a", "#5a3a24", "#3f7a32", "#ffe14a", "club"],
        ["Moss Bear", "beast", "beast", "#8a6a48", "#c9a883", "#5a3f26", "#6fae4a"],
        ["Rubble Lizard", "drake", "lizard", "#5fb85a", "#c8e89a", "#3f7a32", "#a9a28c"],
        ["Rune Golem", "golem", "toad", "#8a8f99", "#b8bcc4", "#5a5f6a", "#5ff0e8"],
        ["Ancient Watcher", "watcher", "eye", "#8a8f99", "#b8bcc4", "#5a5f6a", "#3fb0d0"],
        ["Old Bones", "bones", "bones", "#3a3040", "#f4efe2", "#3a3040", "#7fffc0"],
        ["Moss Golem", "toad", "toad", "#7fa66a", "#c8e0a8", "#4a6a3a", "#8a94aa"]
      ],
      boss: ["Ruin Colossus", "golem", "toad", "#8a8f99", "#b8bcc4", "#5a5f6a", "#5ff0e8", O, "moss"]
    },
    {
      id: "flora",
      chapter: 0,
      second: "giant",
      secondName: "Elder Treant",
      bossStats: { hp: 17.6, gold: 50, stones: 2, regen: 2e-3 },
      mod: (a, d) => {
        if (a === "slime" || a === "beast") d.regen = 0.02;
      },
      rows: [
        ["Sprout Pixie", "pixie", "bat", "#7fdc5a", "#ffe0c8", "#3f8a32", "#c8ffb0"],
        ["Spore Sprite", "mushroom", "slime", "#6fcf5a", "#f4ead2", "#3f7a32", "#d8ffb0"],
        ["Bramble Hedgehog", "hedgehog", "knight", "#a07a52", "#e8d0b0", "#5a3f26", "#6fae4a"],
        ["Thorn Imp", "imp", "imp", "#c43b3b", "#ffb0a0", "#6a1a1a", "#3f8a32", "#ffe14a"],
        ["Bark Centaur", "centaur", "ghost", "#8a5a32", "#e8c49a", "#4a2a18", "#d8b07a"],
        ["Mossback Boar", "boar", "beast", "#8a5a4a", "#c9a08a", "#4a2a24", "#6fae4a"],
        ["Leaf Drake", "drake", "lizard", "#5fbf4a", "#c8f0a0", "#2f7a2a", "#9fe86a", O, "wings"],
        ["Toadstool Shaman", "mushroom", "bones", "#e8463c", "#f4ead2", "#8a2a24", "#7dffb0", O, "shaman"],
        ["Root Ent", "ent", "beast", "#7a5a3a", "#a8865a", "#4a3420", "#6fcf5a", "#ffe07a"],
        ["Thornback Boar", "bat", "beast", "#d77ab8", "#ffd0ec", "#8a3a7a", "#7dffb0", "#fff7a0"]
      ],
      boss: ["Spore Queen", "pixie", "bat", "#b07ae8", "#ffe0c8", "#6a3ab0", "#e8b0ff", O, "queen"]
    },
    {
      id: "aqua",
      chapter: 1,
      second: "caster",
      secondName: "Deep Siren",
      bossStats: { hp: 19, gold: 55, stones: 2, regen: 3e-3 },
      mod: (a, d) => {
        if (a === "slime" || a === "ghost") d.regen = 0.03;
      },
      rows: [
        ["Bubble Jelly", "jelly", "slime", "#8fd8ff", "#e0f6ff", "#3a8ab0", "#c8a0ff"],
        ["Tide Wraith", "hood", "ghost", "#3a8ab0", "#8fd8ff", "#14304a", "#8fe8ff"],
        ["Coral Crab", "crab", "toad", "#ff6a4a", "#ffc0a0", "#a8302a", "#ffd0a0"],
        ["Seahorse Imp", "seahorse", "lizard", "#3fa0d8", "#a8e0ff", "#1f5a8a", "#ffd36a"],
        ["Triton Guard", "warrior", "knight", "#3a8ab0", "#ffe0c8", "#1f5a7a", "#ffd36a", O, "helm:triton,weapon:trident"],
        ["Walrus Cub", "walrus", "beast", "#a8785a", "#e0c0a0", "#6a4a32", "#fff8e8"],
        ["Newt Darter", "drake", "lizard", "#3fb8c8", "#c8f4f8", "#1f6a7a", "#ffb347"],
        ["Shell Turtle", "turtle", "toad", "#5a9a4a", "#c8e0a0", "#2f5a2a", "#8fbf6a"],
        ["Deep Kraken", "octopus", "ghost", "#4a6ad8", "#a8c0ff", "#24347a", "#ffe07a"],
        ["Coral Turtle", "slime", "toad", "#5fc8e8", "#d8fbff", "#1f5a7a", "#8fe8ff", O]
      ],
      boss: ["Tide Leviathan", "serpent", "lizard", "#3a8ab0", "#d8f4ff", "#1f4a6a", "#7fe8ff", O, "shark"]
    },
    {
      id: "sand",
      chapter: 1,
      second: "giant",
      secondName: "Sphinx Guardian",
      bossStats: { hp: 19.8, gold: 55, stones: 2, armor: 0.2 },
      mod: (a, d) => {
        if (a === "lizard" || a === "bat") d.speed *= 1.15;
        if (a === "toad") d.armor = 0.35;
      },
      rows: [
        ["Dune Beetle", "beetle", "knight", "#8a5a2a", "#c9a06a", "#4a2a14", "#e8b23a"],
        ["Sand Spirit", "wisp", "ghost", "#e8c07a", "#fff0c8", "#8a5a2a", "#ffd36a"],
        ["Dust Bat", "bat", "bat", "#a8784a", "#e8c8a0", "#6a4a2a", "#ffd36a", "#c43b4e"],
        ["Scarab Imp", "imp", "imp", "#2f8a8a", "#8fd8c8", "#1a4a4a", "#e8b23a", "#ffe14a"],
        ["Anubian Warrior", "warrior", "knight", "#e8b23a", "#2a2430", "#8a5a2a", "#3f7ad8", O, "helm:jackal,weapon:spear"],
        ["Sand Wyrm", "serpent", "lizard", "#d8a24a", "#fff0c8", "#8a5a2a", "#c86a2a"],
        ["Desert Fennec", "fox", "eye", "#f0c890", "#fff4e0", "#a8784a", "#ffb0a0"],
        ["Sphinx Cub", "lion", "beast", "#e8b45a", "#fff0c8", "#8a5a2a", "#3f6ad8", O, "nemes"],
        ["Mummy Priest", "mummy", "bones", "#e8dcc0", "#fff8e8", "#a89a7a", "#ffd36a"],
        ["Gold Scarab", "toad", "knight", "#d8954a", "#f4d498", "#6a3a1a", "#e8b23a"]
      ],
      boss: ["Sun Pharaoh", "caster", "ghost", "#e8b23a", "#c9845a", "#3f5ad8", "#ffd36a", O, "nemes"]
    },
    {
      id: "forge",
      chapter: 2,
      second: "giant",
      secondName: "Forge Colossus",
      bossStats: { hp: 18.7, gold: 60, stones: 3, regen: 4e-3 },
      mod: (a, d) => {
        if (a === "slime") d.regen = 0.03;
        if (a === "knight") d.armor = 0.3;
        if (a === "imp") d.speed *= 1.1;
      },
      rows: [
        ["Magma Slag", "slime", "slime", "#4a2a2a", "#ff8a2a", "#ff5a2a", "#ff8a2a", "#ffe07a"],
        ["Smoke Wraith", "hood", "ghost", "#6a6a74", "#a8a8b0", "#24242a", "#ff8a2a"],
        ["Ember Bat", "bat", "bat", "#c43b2e", "#ffb347", "#5a1a14", "#ff8a2a", "#ffe07a"],
        ["Fire Salamander", "drake", "lizard", "#ff7a2a", "#ffd36a", "#a8302a", "#ffe07a", O, "flame"],
        ["Iron Knight", "warrior", "knight", "#8a94aa", "#c9d4e8", "#4a5060", "#e8463c", O, "helm:plume,weapon:sword"],
        ["Ash Hound", "wolf", "lizard", "#4a4a50", "#7a7a84", "#24242a", "#ff8a2a"],
        ["Pyros Basilisk", "drake", "imp", "#c43b2e", "#ffb347", "#6a1a14", "#ffd36a", O, "crest,flame"],
        ["Furnace Golem", "golem", "toad", "#8a5a3a", "#c08a5a", "#4a2a1a", "#ff8a2a", O, "furnace"],
        ["Forge Fiend", "fiend", "ghost", "#5a2a2a", "#8a3a2a", "#2a1414", "#ff8a2a", "#ffe07a"],
        ["Anvil Golem", "toad", "toad", "#5a5a66", "#8a8a94", "#2a2a30", "#ff8a2a"]
      ],
      boss: ["Cinder Tyrant", "fiend", "ghost", "#3a1a1a", "#6a2a1a", "#1a0a0a", "#ff5a2a", "#ffe07a", "tyrant"]
    },
    {
      id: "crystal",
      chapter: 2,
      second: "giant",
      secondName: "Crystal Colossus",
      bossStats: { hp: 18.7, gold: 60, stones: 3, armor: 0.15 },
      mod: (a, d) => {
        if (a === "knight" || a === "beast" || a === "toad" || a === "bones") d.armor = (d.armor ?? 0) + 0.1;
      },
      rows: [
        ["Gem Slime", "slime", "slime", "#b07aff", "#e8d0ff", "#6a3ab0", "#c47aff", O],
        ["Prism Wisp", "wisp", "ghost", "#5fc8ff", "#e0f8ff", "#2a6ab0", "#9fe8ff"],
        ["Shard Bat", "bat", "bat", "#6a5ab8", "#c8b8ff", "#3a2a7a", "#7fe8ff", "#7fe8ff"],
        ["Geode Imp", "imp", "imp", "#8a5ad8", "#d8c0ff", "#4a2a8a", "#7fe8ff", "#ffe07a"],
        ["Crystal Knight", "warrior", "knight", "#7a8ad8", "#d8e0ff", "#3a3a8a", "#5fe8ff", O, "helm:plume,weapon:sword"],
        ["Quartz Bear", "beast", "beast", "#eef2ff", "#ffffff", "#a8b0c8", "#9fe8ff"],
        ["Glint Lizard", "drake", "lizard", "#8a6ad8", "#d8c8ff", "#4a3a8a", "#c47aff"],
        ["Amethyst Golem", "golem", "toad", "#8a5ad8", "#c8a0ff", "#4a2a8a", "#e8d0ff"],
        ["Shard Golem", "golem", "bones", "#a8c0e8", "#e8f4ff", "#5a6a9a", "#5fe8ff", O, "crystal"],
        ["Sapphire Golem", "eye", "toad", "#9a7aff", "#e8dcff", "#3a2a6a", "#5fd8e8"]
      ],
      boss: ["Crystal Archon", "caster", "ghost", "#6a8ad8", "#e0e8ff", "#2a3a7a", "#5fe8ff", O, "crystal"]
    },
    {
      id: "clock",
      chapter: 3,
      second: "giant",
      secondName: "Clockwork Colossus",
      bossStats: { hp: 17.6, gold: 50, stones: 2, armor: 0.15 },
      mod: (a, d) => {
        d.armor = Math.max(d.armor ?? 0, 0.15);
        d.speed *= 0.92;
      },
      rows: [
        ["Oil Slime", "slime", "slime", "#4a4458", "#9a9ab4", "#24202e", "#ffc84a", "#ffe07a"],
        ["Steam Ghost", "ghost", "ghost", "#d8d8de", "#f4f4f6", "#5a5a66", "#ffc84a"],
        ["Cog Bat", "bat", "bat", "#6a6a74", "#c8964a", "#3a3a44", "#ffc84a", "#ffc84a"],
        ["Springwork Goblin", "goblin", "imp", "#7fa85a", "#c8e09a", "#5a3a1a", "#c8964a", "#ffe14a", "goggles"],
        ["Brass Guard", "warrior", "knight", "#c8964a", "#ffe0a0", "#6a4a1a", "#e8463c", O, "helm:plume,weapon:axe"],
        ["Iron Bear", "beast", "beast", "#8a6a4a", "#c9a883", "#5a3f26", "#c8964a"],
        ["Wind-up Lizard", "drake", "lizard", "#5fb85a", "#c8e89a", "#2f7a2a", "#c8964a", O, "key"],
        ["Boiler Golem", "golem", "toad", "#a8763a", "#e0b070", "#5a3a1a", "#ff8a2a", O, "boiler"],
        ["Chrono Sentinel", "warrior", "bones", "#7a7f8a", "#c8ccd4", "#3a3f4a", "#ffc84a", O, "helm:visor,weapon:spear"],
        ["Copper Golem", "eye", "toad", "#c8964a", "#ffe0a0", "#5a3a1a", "#7fe8ff"]
      ],
      boss: ["Chrono Tinker", "goblin", "imp", "#7fa85a", "#c8e09a", "#5a3a1a", "#ffc84a", "#ffe14a", "tinker"]
    },
    {
      id: "celestial",
      chapter: 3,
      second: "giant",
      secondName: "Sky Guardian",
      bossStats: { hp: 17.6, gold: 50, stones: 2, regen: 3e-3 },
      mod: (a, d) => {
        if (a === "ghost" || a === "bat") d.speed *= 1.1;
        if (a === "bones" || a === "knight") d.regen = 0.02;
      },
      rows: [
        ["Cloud Spirit", "cloud", "slime", "#ffffff", "#e8f4ff", "#a8c0e0", "#ffd35a"],
        ["Halo Wisp", "wisp", "ghost", "#ffd36a", "#fff8d0", "#c89a2a", "#ffe08a", O, "halo"],
        ["Seraph Bird", "bird", "bat", "#ffffff", "#e8eef8", "#8aa0c8", "#ffb02e"],
        ["Cherub Imp", "pixie", "imp", "#ffffff", "#ffd8c0", "#c8b8a0", "#e8f4ff", O, "cherub"],
        ["Gilded Guard", "warrior", "knight", "#e8b23a", "#fff0b0", "#8a6a1a", "#e8463c", O, "helm:plume,weapon:sword"],
        ["Jade Lion", "lion", "beast", "#5fbf8a", "#c8f0d8", "#2f7a5a", "#2f8a5a", O, "jade"],
        ["Sun Qilin", "lion", "lizard", "#e8a23a", "#ffe0a0", "#8a5a1a", "#4fbf98", O, "qilin"],
        ["Jade Dragonling", "serpent", "ghost", "#4fbf6a", "#d8f4c8", "#2a7a3a", "#e8b23a", O, "dragon"],
        ["Celestial Monk", "monk", "bones", "#e8783a", "#ffd8b8", "#8a3a1a", "#ffe08a"],
        ["Gold Lion", "eye", "beast", "#f2c96a", "#fff3d0", "#8a6a2a", "#ffb02e"]
      ],
      boss: ["Sky Sovereign", "caster", "ghost", "#f4f0e6", "#ffe0c8", "#4fbf98", "#e8b23a", O, "crown"]
    },
    {
      id: "shadow",
      chapter: 4,
      second: "giant",
      secondName: "Shadow Colossus",
      bossStats: { hp: 20.9, gold: 70, stones: 3, armor: 0.15, regen: 3e-3 },
      mod: (a, d) => {
        if (a === "slime" || a === "ghost" || a === "bones") d.regen = 0.03;
        if (a === "eye") d.speed *= 1.1;
      },
      rows: [
        ["Shade Slime", "slime", "slime", "#3a3050", "#8a7ab0", "#1a1430", "#c47aff", "#f07aff"],
        ["Night Wraith", "hood", "ghost", "#3a3050", "#8a7ab0", "#14101e", "#f07aff"],
        ["Gloom Bat", "bat", "bat", "#4a3a6a", "#a890e0", "#2a1f40", "#c47aff", "#f07aff"],
        ["Hex Imp", "imp", "imp", "#7a4ab0", "#c8a0f0", "#3a1a5a", "#f07aff", "#ffe07a"],
        ["Dark Knight", "warrior", "knight", "#3a3448", "#8a84a0", "#1a1424", "#ff4a4a", O, "helm:horns,weapon:sword"],
        ["Shadow Hound", "wolf", "lizard", "#2a2434", "#5a5070", "#141018", "#ff4a4a"],
        ["Gloom Lizard", "drake", "imp", "#6a5aa8", "#b8a8e8", "#3a2a6a", "#b06cff"],
        ["Gargoyle Fiend", "gargoyle", "beast", "#5a5068", "#8a809a", "#2a2434", "#f07aff"],
        ["Grave Bones", "bones", "bones", "#3a3050", "#e8e4f0", "#3a3050", "#c47aff"],
        ["Stone Gargoyle", "eye", "beast", "#6a58a8", "#b8a0f0", "#1a1430", "#f07aff"]
      ],
      boss: ["Night Lich", "caster", "ghost", "#4a3a7a", "#e8e4f0", "#1a1430", "#c47aff", O, "skull"]
    },
    {
      id: "astral",
      chapter: 4,
      second: "giant",
      secondName: "Star Colossus",
      bossStats: { hp: 20.9, gold: 70, stones: 3, armor: 0.15, regen: 3e-3 },
      mod: (a, d) => {
        d.armor = (d.armor ?? 0) + 0.1;
        if (a === "slime" || a === "ghost") d.regen = 0.02;
      },
      rows: [
        ["Nebula Blob", "slime", "slime", "#8a5ae8", "#e0c8ff", "#4a2a9a", "#ff7ad8", O],
        ["Comet Wisp", "comet", "ghost", "#5fa8ff", "#e0f0ff", "#2a4a9a", "#9fe8ff"],
        ["Star Bat", "bat", "bat", "#3a3a8a", "#ffd36a", "#1a1a4a", "#9fd0ff", "#ffe08a"],
        ["Meteor Imp", "imp", "imp", "#c84a3a", "#ffb08a", "#6a1a14", "#ffb347", "#ffe07a"],
        ["Astral Knight", "warrior", "knight", "#5a5ab0", "#c0c8ff", "#2a2a6a", "#c47aff", O, "helm:plume,weapon:sword"],
        ["Cosmic Beast", "wolf", "beast", "#2a2a6a", "#6a6ac8", "#14143a", "#ff7ad8", O, "cosmic"],
        ["Comet Lizard", "drake", "lizard", "#3fa8d8", "#c8f0ff", "#1f5a8a", "#ffd36a", O, "flame"],
        ["Moon Toad", "toad", "toad", "#5a8ad8", "#c8dcff", "#2a4a8a", "#c0c8e0"],
        ["Galaxy Eye", "vortex", "eye", "#8a5ae8", "#ffd0f0", "#2a1a5a", "#ff7ad8"],
        ["Sun Toad", "bones", "toad", "#2a2a5a", "#d8e0ff", "#2a2a5a", "#9fd0ff"]
      ],
      boss: ["Void Overlord", "octopus", "ghost", "#4a2a7a", "#b08aff", "#1a0e30", "#f07aff", O, "overlord"]
    }
  ];
  var OLD_AVG = [1.22, 1.28, 1.2, 1.48, 1.2];
  var OLD_SHAPES = /* @__PURE__ */ new Set(["slime", "ghost", "bat", "imp", "knight", "beast", "toad", "eye", "bones"]);
  var LOOKS = {};
  var BOARD_MONSTERS = {};
  var MON_MAIN_COLOR = {};
  var toLook = (r) => OLD_SHAPES.has(r[1]) ? { arch: r[1], acc: "none", pal: { main: r[3], light: r[4], dark: r[5], alt: r[5], glow: r[6], metal: r[6], eye: r[7] ?? O } } : { shape: r[1], b: r[3], l: r[4], d: r[5], a: r[6], e: r[7], v: r[8] };
  for (const f of FAMILIES) {
    const avg = f.rows.reduce((s2, r) => s2 + BASE[r[2]].hp, 0) / f.rows.length, hpK = OLD_AVG[f.chapter] / avg;
    const normal = f.rows.map((r, i) => {
      const id = `${f.id}_${i}`, b = BASE[r[2]];
      const d = { id, name: r[0], hp: b.hp, speed: b.speed, size: b.size, weight: 1, gold: b.hp > 2 ? 3 : 2, stones: 0, armor: b.armor, regen: b.regen };
      f.mod(r[2], d);
      d.hp = +(d.hp * hpK).toFixed(3);
      if (!d.armor) delete d.armor;
      if (!d.regen) delete d.regen;
      MONSTERS[id] = d;
      LOOKS[id] = toLook(r);
      MON_MAIN_COLOR[id] = r[3];
      return id;
    });
    const bid = `${f.id}_boss`;
    MONSTERS[bid] = { id: bid, name: f.boss[0], hp: 18, speed: 34, size: 31, weight: 20, gold: 50, stones: 2, boss: true, ...f.bossStats };
    LOOKS[bid] = toLook(f.boss);
    MON_MAIN_COLOR[bid] = f.boss[3];
    const SECOND_ROW = { ruins: 6, flora: 8, aqua: 8, sand: 7, forge: 7, crystal: 8, clock: 7, celestial: 5, shadow: 7, astral: 5 };
    const sr = f.rows[SECOND_ROW[f.id]];
    const sid = `${f.id}_${f.second}`, sb = BASE[f.second], pal = { main: sr[3], light: sr[4], dark: sr[5], alt: sr[5], glow: sr[6], metal: sr[6], eye: O };
    MONSTERS[sid] = { id: sid, name: f.secondName, hp: sb.hp, speed: sb.speed, size: sb.size, weight: 20, gold: 50, stones: 2, boss: true, ...f.bossStats };
    LOOKS[sid] = { arch: f.second, acc: "none", pal };
    MON_MAIN_COLOR[sid] = f.boss[3];
    BOARD_MONSTERS[f.id] = { normal, bosses: [bid, sid] };
  }
  var FACE = {
    ruins: "FFFFFLFFFF",
    flora: "FFLFFLLFFF",
    aqua: "FFFLFLLLFL",
    sand: "LFFFFLFFFF",
    forge: "FFFLFLLFFF",
    crystal: "FFFFFLLFFF",
    clock: "FFFFFFLFFF",
    celestial: "FFLFFLLLFF",
    shadow: "FFFFFLLFFF",
    astral: "FRFFFLLLFF"
  };
  var VARIANT = {
    ruins: { tenth: [6, 70], second: [7, 0] },
    flora: { tenth: [5, -40], second: [8, 0] },
    aqua: { tenth: [7, 150], second: [8, 60] },
    sand: { tenth: [0, 25], second: [7, 0] },
    forge: { tenth: [7, -20], second: [7, 0] },
    crystal: { tenth: [7, -60], second: [8, 0] },
    clock: { tenth: [7, -25], second: [7, 0] },
    celestial: { tenth: [5, -110], second: [6, 0] },
    shadow: { tenth: [7, 200], second: [7, 0] },
    astral: { tenth: [7, 170], second: [5, 0] }
  };
  var SRC = {};
  for (const f of FAMILIES) {
    const face2 = (i) => FACE[f.id][i];
    for (let i = 0; i < 9; i++) SRC[`${f.id}_${i}`] = { file: `${f.id}_${i}`, hue: 0, face: face2(i) };
    SRC[`${f.id}_boss`] = { file: `${f.id}_boss`, hue: 0, face: face2(9) };
    const v2 = VARIANT[f.id];
    SRC[`${f.id}_9`] = { file: `${f.id}_${v2.tenth[0]}`, hue: v2.tenth[1], face: face2(v2.tenth[0]) };
    SRC[`${f.id}_${f.second}`] = { file: `${f.id}_${v2.second[0]}`, hue: v2.second[1], face: face2(v2.second[0]) };
  }
  var SPRITE_IDS = Object.keys(SRC);
  var SPRITES = {};
  var SPRITE_FRONT = {};
  function preloadSprites(base = "assets/monsters/") {
    if (typeof Image === "undefined") return Promise.resolve();
    loadBossSheets();
    const files = [...new Set(Object.values(SRC).map((x) => x.file))], imgs2 = {};
    return Promise.all(files.map((fn) => new Promise((res) => {
      const im = new Image();
      im.onload = () => {
        imgs2[fn] = im;
        res();
      };
      im.onerror = () => res();
      im.src = asset(base + fn + ".png");
    }))).then(() => {
      for (const [id, sp] of Object.entries(SRC)) {
        const im = imgs2[sp.file];
        if (!im) continue;
        const cv2 = document.createElement("canvas");
        cv2.width = im.width;
        cv2.height = im.height;
        const c = cv2.getContext("2d");
        if (sp.face === "L") {
          c.translate(im.width, 0);
          c.scale(-1, 1);
        }
        if (sp.hue) c.filter = `hue-rotate(${sp.hue}deg) saturate(1.1)`;
        c.drawImage(im, 0, 0);
        SPRITES[id] = cv2;
        SPRITE_FRONT[id] = sp.face === "F";
      }
    });
  }

  // src/board.ts
  var BOARDS = {
    ruins: {
      id: "ruins",
      name: "Lucky Courtyard",
      road: [110, 150, 835, 952],
      ch: 78,
      inner: [214, 258, 744, 850],
      portal: [104, 108],
      portalCol: "#5ff0e8",
      lift: 0,
      anims: [{ k: "flame", p: [[920, 178], [920, 762], [28, 812], [757, 1022]], col: "#ffb347" }, { k: "motes", kind: "firefly", n: 12 }]
    },
    flora: {
      id: "flora",
      name: "Whispering Grove",
      road: [110, 150, 835, 952],
      ch: 78,
      inner: [214, 258, 744, 850],
      portal: [104, 108],
      portalCol: "#7dff6a",
      lift: 0,
      anims: [{ k: "glow", p: [[920, 180], [28, 812], [757, 1022]], col: "#ff8a6a", r: 30 }, { k: "motes", kind: "firefly", n: 18 }]
    },
    aqua: {
      id: "aqua",
      name: "Sunken Bathhouse",
      road: [110, 150, 835, 952],
      ch: 78,
      inner: [214, 258, 744, 850],
      portal: [104, 108],
      portalCol: "#6fe2ff",
      lift: 0,
      anims: [{ k: "ripple", p: [[40, 300], [915, 250], [905, 820], [40, 880], [300, 330], [650, 330], [300, 790], [660, 800]] }, { k: "motes", kind: "bubble", n: 12 }]
    },
    sand: {
      id: "sand",
      name: "Sunlit Bazaar",
      road: [110, 150, 835, 952],
      ch: 78,
      inner: [214, 258, 744, 850],
      portal: [104, 108],
      portalCol: "#ffd36a",
      lift: 0,
      anims: [{ k: "flame", p: [[20, 385], [925, 700]], col: "#ffb347" }, { k: "motes", kind: "dust", n: 20 }]
    },
    forge: {
      id: "forge",
      name: "Smelting Pit",
      road: [110, 150, 835, 952],
      ch: 78,
      inner: [214, 258, 744, 850],
      portal: [104, 108],
      portalCol: "#ff9a3a",
      lift: 0.05,
      anims: [{ k: "glow", p: [[18, 370], [18, 720], [935, 330], [935, 720], [890, 985], [60, 985], [880, 110], [690, 40]], col: "#ff8a2a", r: 45 }, { k: "motes", kind: "ember", n: 22 }]
    },
    crystal: {
      id: "crystal",
      name: "Prism Grotto",
      road: [110, 150, 835, 952],
      ch: 78,
      inner: [214, 258, 744, 850],
      portal: [104, 108],
      portalCol: "#c47aff",
      lift: 0.05,
      anims: [{ k: "glow", p: [[240, 60], [860, 70], [30, 700], [925, 700], [80, 990], [870, 990]], col: "#b98aff", r: 45 }, { k: "motes", kind: "spark", n: 18 }]
    },
    clock: {
      id: "clock",
      name: "Brass Foundry",
      road: [110, 150, 835, 952],
      ch: 78,
      inner: [214, 258, 744, 850],
      portal: [104, 108],
      portalCol: "#ffc84a",
      lift: 0,
      anims: [{ k: "steam", p: [[300, 30], [905, 380], [905, 760]] }, { k: "motes", kind: "dust", n: 12 }]
    },
    celestial: {
      id: "celestial",
      name: "Cloud Sanctum",
      road: [110, 150, 835, 952],
      ch: 78,
      inner: [214, 258, 744, 850],
      portal: [104, 108],
      portalCol: "#ffe08a",
      lift: 0,
      anims: [{ k: "clouds" }, { k: "motes", kind: "gold", n: 16 }]
    },
    shadow: {
      id: "shadow",
      name: "Lantern Crypt",
      road: [110, 150, 835, 952],
      ch: 78,
      inner: [214, 258, 744, 850],
      portal: [104, 108],
      portalCol: "#b06cff",
      lift: 0.05,
      anims: [{ k: "flame", p: [[28, 380], [925, 380], [28, 720], [925, 720], [218, 1010], [735, 1010], [218, 40], [735, 40]], col: "#c47aff" }, { k: "motes", kind: "wisp", n: 12 }]
    },
    astral: {
      id: "astral",
      name: "Starlight Altar",
      road: [110, 150, 835, 952],
      ch: 78,
      inner: [214, 258, 744, 850],
      portal: [104, 108],
      portalCol: "#c79bff",
      lift: 0.05,
      anims: [{ k: "motes", kind: "star", n: 36 }]
    }
  };
  BOARDS.wasteland = {
    id: "wasteland",
    name: "After Annihilation",
    road: [110, 150, 835, 952],
    ch: 78,
    inner: [214, 258, 744, 850],
    portal: [104, 108],
    portalCol: "#b06bff",
    lift: 0,
    anims: [{ k: "flame", p: [[920, 178], [920, 762], [28, 812], [757, 1022], [233, 640], [718, 778]], col: "#ff9a3a" }, { k: "glow", p: [[640, 330], [300, 765], [565, 820], [720, 450]], col: "#ff5a1a", r: 34 }, { k: "motes", kind: "ember", n: 26 }]
  };
  var CHAPTER_BOARDS = [["ruins", "flora"], ["aqua", "sand"], ["forge", "crystal"], ["clock", "celestial"], ["shadow", "astral"]];
  function levelBoard(L) {
    return L.board ?? boardFor(L.chapter, L.kind, L.num);
  }
  function boardFor(chapter, kind, num) {
    const pair = CHAPTER_BOARDS[Math.max(0, Math.min(4, chapter))];
    if (kind === "treasure") return pair[0];
    if (kind === "elite" || kind === "endless") return pair[1];
    return num <= 4 ? pair[0] : pair[1];
  }
  var VIEW = { k: BW / 950, ox: 0, oy: 0 };
  var ROUTE = rectRoute(34, 34, 416, 466, 0);
  var SEGS = [];
  var LOOP = 0;
  var PORTAL = { x: 34, y: 34 };
  var CUR = null;
  buildSegs();
  function rectRoute(x0, y0, x1, y1, c) {
    if (c <= 0) return [{ x: x0, y: y0 }, { x: x1, y: y0 }, { x: x1, y: y1 }, { x: x0, y: y1 }];
    return [
      { x: x0 + c, y: y0 },
      { x: x1 - c, y: y0 },
      { x: x1, y: y0 + c },
      { x: x1, y: y1 - c },
      { x: x1 - c, y: y1 },
      { x: x0 + c, y: y1 },
      { x: x0, y: y1 - c },
      { x: x0, y: y0 + c }
    ];
  }
  function buildSegs() {
    SEGS = [];
    let at = 0;
    ROUTE.forEach((p, i) => {
      const q = ROUTE[(i + 1) % ROUTE.length], dx = q.x - p.x, dy = q.y - p.y, len = Math.hypot(dx, dy);
      SEGS.push({ x: p.x, y: p.y, dx: dx / len, dy: dy / len, len, at });
      at += len;
    });
    LOOP = at;
  }
  function setBoard(id) {
    const b = id ? BOARDS[id] : null;
    CUR = b;
    if (!b) {
      VIEW = { k: BW / 950, ox: 0, oy: 0 };
      ROUTE = rectRoute(34, 34, 416, 466, 0);
      PORTAL = { x: 34, y: 34 };
      setGrid(81, 70, 72, 72);
      buildSegs();
      return;
    }
    const m = 85, [rx0, ry0, rx1, ry1] = b.road;
    const vx0 = rx0 - m, vy0 = ry0 - m, vx1 = rx1 + m, vy1 = ry1 + m;
    const k = BW / 950;
    void vy0;
    void vy1;
    let ox = BW / 2 - (vx0 + vx1) / 2 * k, oy = BH / 2 - (vy0 + vy1) / 2 * k;
    ox = Math.min(0, Math.max(BW - 950 * k, ox));
    oy = Math.min(0, Math.max(BH - 1056 * k, oy));
    VIEW = { k, ox, oy };
    const X = (x) => x * k + ox, Y = (y) => y * k + oy;
    ROUTE = rectRoute(X(rx0), Y(ry0), X(rx1), Y(ry1), b.ch * k);
    PORTAL = { x: X(b.portal[0]), y: Y(b.portal[1]) };
    const [ix0, iy0, ix1, iy1] = b.inner, cw = (ix1 - ix0) / 4 * k, chh = (iy1 - iy0) / 5 * k;
    setGrid(X(ix0), Y(iy0) - chh * 0.08, cw, chh);
    buildSegs();
  }
  function routePos(d) {
    d = (d % LOOP + LOOP) % LOOP;
    let lo = 0, hi = SEGS.length - 1;
    while (lo < hi) {
      const mid = lo + hi + 1 >> 1;
      if (SEGS[mid].at <= d) lo = mid;
      else hi = mid - 1;
    }
    const s2 = SEGS[lo], u = d - s2.at, x = s2.x + s2.dx * u, y = s2.y + s2.dy * u;
    const dir = Math.abs(s2.dx) > 0.2 ? Math.sign(s2.dx) : x > BW / 2 ? 1 : -1;
    return { x, y, dir };
  }
  var imgs = {};
  function preloadBoards(base = "assets/maps/") {
    return Promise.all([preloadSprites(), ...Object.keys(BOARDS).map((id) => new Promise((res) => {
      const im = new Image();
      im.onload = () => {
        imgs[id] = im;
        res();
      };
      im.onerror = () => res();
      im.src = asset(base + id + ".jpg");
    }))]);
  }
  var cache = /* @__PURE__ */ new Map();
  function boardCanvas(id, dpr2) {
    const im = imgs[id], b = BOARDS[id];
    if (!im || !b) return null;
    const key = id + "@" + dpr2;
    let cv2 = cache.get(key);
    if (cv2) return cv2;
    if (CUR?.id !== id) setBoard(id);
    cv2 = document.createElement("canvas");
    cv2.width = Math.round(BW * dpr2);
    cv2.height = Math.round(BH * dpr2);
    const c = cv2.getContext("2d");
    c.scale(dpr2, dpr2);
    c.imageSmoothingQuality = "high";
    c.drawImage(im, VIEW.ox, VIEW.oy, 950 * VIEW.k, 1056 * VIEW.k);
    if (b.lift > 0) {
      c.globalCompositeOperation = "screen";
      c.fillStyle = `rgba(255,255,255,${b.lift})`;
      c.fillRect(0, 0, BW, BH);
      c.globalCompositeOperation = "source-over";
    }
    cache.set(key, cv2);
    return cv2;
  }
  var TAU = Math.PI * 2;
  function glowAt(c, x, y, r, col, a) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(1, "rgba(0,0,0,0)");
    c.globalAlpha = a;
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
    c.globalAlpha = 1;
  }
  var hash = (n) => {
    const x = Math.sin(n * 127.1) * 43758.5453;
    return x - Math.floor(x);
  };
  function drawBoardAnim(c, t2, low) {
    const b = CUR;
    if (!b) return;
    const { k, ox, oy } = VIEW, X = (x) => x * k + ox, Y = (y) => y * k + oy;
    c.save();
    c.globalCompositeOperation = "lighter";
    {
      const px = PORTAL.x, py = PORTAL.y, R2 = 26;
      glowAt(c, px, py, R2 * 1.6, b.portalCol, 0.35 + Math.sin(t2 * 2) * 0.1);
      c.strokeStyle = b.portalCol;
      c.lineWidth = 2;
      for (let j = 0; j < 3; j++) {
        c.globalAlpha = 0.35 - j * 0.08;
        c.beginPath();
        for (let a = 0; a < 7; a += 0.25) {
          const r = a * 2.6 + j * 3;
          c.lineTo(px + Math.cos(a + t2 * 2.2 + j * 2) * r, py + Math.sin(a + t2 * 2.2 + j * 2) * r * 0.9);
        }
        c.stroke();
      }
      c.globalAlpha = 1;
    }
    for (const a of b.anims) {
      if (a.k === "flame") a.p.forEach(([x0, y0], i) => {
        const x = X(x0), y = Y(y0), f = 0.7 + Math.sin(t2 * 11 + i * 3) * 0.15 + Math.sin(t2 * 17 + i) * 0.1;
        glowAt(c, x, y, 24 * f, a.col, 0.45 * f);
        if (!low) for (let j = 0; j < 3; j++) {
          const ph = (t2 * 0.9 + j / 3 + hash(i)) % 1;
          c.globalAlpha = (1 - ph) * 0.9;
          c.fillStyle = a.col;
          c.beginPath();
          c.arc(x + Math.sin(ph * 9 + i + j) * 4, y - 6 - ph * 22, 1.4 * (1 - ph) + 0.4, 0, TAU);
          c.fill();
        }
        c.globalAlpha = 1;
      });
      if (a.k === "glow") a.p.forEach(([x0, y0], i) => glowAt(c, X(x0), Y(y0), (a.r ?? 40) * k * 1.6, a.col, 0.18 + 0.14 * Math.sin(t2 * 1.6 + i * 1.7)));
      if (a.k === "ripple" && !low) a.p.forEach(([x0, y0], i) => {
        const x = X(x0), y = Y(y0);
        for (let j = 0; j < 2; j++) {
          const ph = (t2 * 0.45 + i * 0.37 + j * 0.5) % 1;
          c.globalAlpha = (1 - ph) * 0.45;
          c.strokeStyle = "#d8fbff";
          c.lineWidth = 1.2;
          c.beginPath();
          c.ellipse(x, y, 4 + ph * 18, (4 + ph * 18) * 0.42, 0, 0, TAU);
          c.stroke();
        }
        c.globalAlpha = 1;
      });
      if (a.k === "steam" && !low) {
        c.globalCompositeOperation = "source-over";
        a.p.forEach(([x0, y0], i) => {
          const x = X(x0), y = Y(y0);
          for (let j = 0; j < 4; j++) {
            const ph = (t2 * 0.35 + j / 4 + hash(i + 3)) % 1;
            c.globalAlpha = Math.sin(ph * Math.PI) * 0.32;
            c.fillStyle = "#f2f2f2";
            c.beginPath();
            c.arc(x + Math.sin(ph * 5 + j) * 6, y - ph * 40, 4 + ph * 10, 0, TAU);
            c.fill();
          }
        });
        c.globalAlpha = 1;
        c.globalCompositeOperation = "lighter";
      }
      if (a.k === "clouds") {
        c.globalCompositeOperation = "source-over";
        for (let j = 0; j < 4; j++) {
          const sp = 6 + j * 3, x = (t2 * sp + j * 140) % (BW + 160) - 80, y = j % 2 ? 14 + j * 8 : BH - 20 - j * 6;
          c.globalAlpha = 0.55;
          c.fillStyle = "#ffffff";
          for (const [dx, dy, r] of [[-14, 2, 12], [0, -4, 15], [15, 1, 12], [5, 6, 12]]) {
            c.beginPath();
            c.arc(x + dx, y + dy, r, 0, TAU);
            c.fill();
          }
        }
        c.globalAlpha = 1;
        c.globalCompositeOperation = "lighter";
      }
      if (a.k === "motes" && !low) {
        for (let i = 0; i < a.n; i++) {
          const h1 = hash(i * 3.1 + 1), h2 = hash(i * 7.3 + 2), h3 = hash(i * 1.7 + 5);
          let x = h1 * BW, y = h2 * BH, r = 1.4, col = "#ffffff", al = 0.7;
          switch (a.kind) {
            case "firefly":
              x += Math.sin(t2 * 0.7 + i) * 14;
              y += Math.cos(t2 * 0.6 + i * 2) * 10;
              col = "#d6ff7a";
              al = 0.4 + 0.5 * Math.max(0, Math.sin(t2 * 2 + i * 3));
              r = 1.8;
              break;
            case "dust":
              x = (h1 * BW + t2 * (14 + h3 * 16)) % BW;
              y += Math.sin(t2 + i) * 6;
              col = "#fff0c8";
              al = 0.35;
              r = 1.2;
              break;
            case "ember": {
              const ph = (t2 * (0.12 + h3 * 0.1) + h2) % 1;
              y = BH * (1 - ph);
              x += Math.sin(t2 * 2 + i) * 8;
              col = "#ffb347";
              al = 0.8 * (1 - ph);
              r = 1.6;
              break;
            }
            case "bubble": {
              const ph = (t2 * (0.08 + h3 * 0.06) + h2) % 1;
              y = BH * (1 - ph);
              x += Math.sin(t2 * 1.5 + i) * 5;
              col = "#d8fbff";
              al = 0.5 * (1 - ph);
              r = 1.8;
              c.globalAlpha = al;
              c.strokeStyle = col;
              c.lineWidth = 1;
              c.beginPath();
              c.arc(x, y, r + 1, 0, TAU);
              c.stroke();
              continue;
            }
            case "spark":
              col = i % 2 ? "#c47aff" : "#7fe8ff";
              al = Math.max(0, Math.sin(t2 * 2.5 + i * 2.3));
              r = 1.6;
              break;
            case "star":
              al = 0.25 + 0.75 * Math.max(0, Math.sin(t2 * 1.8 + i * 1.9));
              r = 1 + h3;
              break;
            case "wisp":
              x += Math.sin(t2 * 0.4 + i) * 20;
              y -= (t2 * 6 + i * 30) % 60;
              col = "#c9a0ff";
              al = 0.35;
              r = 2.2;
              break;
            case "gold":
              x += Math.sin(t2 * 0.5 + i) * 10;
              y += Math.cos(t2 * 0.4 + i) * 8;
              col = "#ffe08a";
              al = 0.3 + 0.5 * Math.max(0, Math.sin(t2 * 2 + i * 2));
              r = 1.6;
              break;
          }
          c.globalAlpha = al;
          c.fillStyle = col;
          c.beginPath();
          c.arc(x, y, r, 0, TAU);
          c.fill();
          if (a.kind === "star" && r > 1.6) {
            c.fillRect(x - 4, y - 0.4, 8, 0.8);
            c.fillRect(x - 0.4, y - 4, 0.8, 8);
          }
        }
        c.globalAlpha = 1;
      }
    }
    c.restore();
  }

  // src/economy.ts
  var TIER_ODDS = [
    [0.9, 0.1, 0],
    [0.7, 0.28, 0.02],
    [0.45, 0.45, 0.1],
    [0.25, 0.55, 0.2],
    [0.1, 0.5, 0.4]
  ];
  var DROP = {
    eliteChance: 0.03,
    elitePerWave: 2,
    eliteHp: 3,
    eliteSpeed: 1.15,
    eliteDropChance: 0.6,
    bossCrystals: [3, 6],
    sigilChance: 0.1,
    sigilPity: 12,
    // guaranteed after 12 boss kills without one
    coreChance: 0.08,
    corePity: 15
    // Mythic Core: Void Rift bosses only
  };
  // ---------- gems: the one currency. Unlock heroes and level them up with it ----------
  // a drop is rolled as before (small, medium or big) and pays this many gems
  var GEM_DROP = [3, 15, 75];
  // bosses sometimes drop a big gem pile; chapter 5 bosses an even bigger one
  var GEM_PILE = 150, GEM_HOARD = 400;
  // unlock price by rarity (commons are free); a mythic must also be crafted once in a run
  var UNLOCK_GEMS = [0, 200, 350, 850, 2e3];
  // price of each level, from Lv 0->1 up to Lv 9->10, the same for every hero
  var LEVEL_GEMS = [25, 35, 50, 60, 75, 105, 135, 225, 300, 375];
  function unlockCost(heroId) {
    const r = HERO_BY_ID[heroId].rarity;
    return r === 0 ? null : { gems: UNLOCK_GEMS[r] };
  }
  var HERO_LEVEL_MAX = 10;
  function levelCost(heroId, lvl) {
    return { gems: LEVEL_GEMS[Math.min(lvl, HERO_LEVEL_MAX - 1)] };
  }
  var BONUS_TEXT = {
    nosell: "Don't sell any hero",
    nolucky: "No lucky rolls",
    nolegend: "No Legendary heroes"
  };
  // the last wave of level N is as strong as wave 4 + 2N: an even step up to the chapter boss
  var WAVES = [6, 7, 8, 9, 10, 11, 12, 15];
  var OFFSET = [0, 1, 2, 3, 4, 5, 6, 5];
  var BONUSES = ["nosell", "nolucky", "nolegend"];
  var REWARDS = { "1-3": "gravekid", "1-6": "binder", "1-8": "summoner" };
  // chapter bosses also give a hero you don't own yet, of this rarity, the first time you beat them
  var BOSS_GIFTS = { "2-8": 2, "3-8": 3, "4-8": 3, "5-8": 3 };
  function giftHero(p, levelId) {
    const r = BOSS_GIFTS[levelId];
    if (r === void 0 || (p.bossGifts ??= []).includes(levelId)) return null;
    const left = HEROES.filter((h) => h.rarity === r && !p.heroes.includes(h.id));
    p.bossGifts.push(levelId);
    if (!left.length) return null;
    const id = left[Math.floor(Math.random() * left.length)].id;
    p.heroes.push(id);
    return id;
  }
  var STAR_GATE = [0, 10, 26, 44, 62];
  var LEVELS = [];
  MAPS.forEach((m, c) => {
    const ch = c + 1;
    for (let i = 1; i <= 8; i++) {
      const id = `${ch}-${i}`;
      LEVELS.push({
        id,
        chapter: c,
        mapId: m.id,
        kind: i === 8 ? "boss" : "level",
        num: i,
        label: id,
        waves: WAVES[i - 1],
        offset: OFFSET[i - 1],
        elite: DROP.eliteChance,
        dropBoost: 1,
        tierShift: 0,
        hpBonus: 1,
        bonus: BONUSES[(i + c) % 3],
        reward: REWARDS[id],
        after: i > 1 ? `${ch}-${i - 1}` : c > 0 ? `${c}-8` : null
      });
      if (i === 3) LEVELS.push({
        id: `${ch}-T`,
        chapter: c,
        mapId: m.id,
        kind: "treasure",
        num: 0,
        label: "Treasure",
        waves: 8,
        offset: 3,
        elite: 0.15,
        dropBoost: 1 / DROP.eliteDropChance,
        tierShift: 0,
        hpBonus: 1,
        bonus: null,
        after: id
      });
      if (i === 6) LEVELS.push({
        id: `${ch}-E`,
        chapter: c,
        mapId: m.id,
        kind: "elite",
        num: 0,
        label: "Elite",
        waves: 10,
        offset: 6,
        elite: 0.05,
        dropBoost: 1.2,
        tierShift: 1,
        hpBonus: 1.25,
        bonus: null,
        after: id
      });
    }
    LEVELS.push({
      id: `${ch}-X`,
      chapter: c,
      mapId: m.id,
      kind: "endless",
      num: 0,
      label: "Endless",
      waves: 0,
      offset: 0,
      elite: DROP.eliteChance,
      dropBoost: 1,
      tierShift: 0,
      hpBonus: 1,
      bonus: null,
      after: `${ch}-8`
    });
  });
  LEVELS.push({
    id: "ANH",
    chapter: 4,
    mapId: MAPS[4].id,
    board: "wasteland",
    annih: true,
    kind: "endless",
    num: 0,
    label: "Annihilation",
    waves: 0,
    offset: 0,
    elite: DROP.eliteChance,
    dropBoost: 1.5,
    tierShift: 1,
    hpBonus: 1,
    bonus: null,
    after: "5-8"
  });
  var LEVEL_BY_ID = Object.fromEntries(LEVELS.map((l) => [l.id, l]));
  var chapterLevels = (c) => LEVELS.filter((l) => l.chapter === c && !l.annih);
  var MAX_STARS_PER_CHAPTER = 24;
  var CHEST = {
    firstRolls: 6,
    repeatRolls: 2,
    starBonusRolls: 2
    /* first 3-star */
  };
  function rollTier(chapter, shift = 0, rnd2 = Math.random) {
    const o = TIER_ODDS[chapter];
    let r = rnd2(), t2 = 0;
    for (; t2 < 2; t2++) {
      if (r < o[t2]) break;
      r -= o[t2];
    }
    return Math.min(2, t2 + shift);
  }
  var amountFor = (tier, rnd2 = Math.random) => tier === 0 ? 2 + Math.floor(rnd2() * 3) : 1;
  // gems paid by one drop roll (the chest adds one to a small roll)
  var gemRoll = (chapter, shift, chest = false) => {
    const tier = rollTier(chapter, shift);
    return { tier, n: (amountFor(tier) + (chest && tier === 0 ? 1 : 0)) * GEM_DROP[tier] };
  };

  // src/game.ts
  var game_exports = {};
  __export(game_exports, {
    STATE_VERSION: () => STATE_VERSION,
    addLoot: () => addLoot,
    banner: () => banner,
    boardFull: () => boardFull,
    bossAlive: () => bossAlive,
    bossTimeLeft: () => bossTimeLeft,
    canMerge: () => canMerge,
    cellAt: () => cellAt,
    cellCenter: () => cellCenter,
    craft: () => craft,
    dmgMult: () => dmgMult,
    dropCell: () => dropCell,
    fmt: () => fmt,
    isBossWave: () => isBossWave,
    luckyRoll: () => luckyRoll,
    merge: () => merge,
    mergeBlock: () => mergeBlock,
    newGame: () => newGame,
    pathPos: () => pathPos,
    placeHero: () => placeHero,
    poolOf: () => poolOf,
    projColor: () => projColor,
    recipeReady: () => recipeReady,
    rollRarity: () => rollRarity,
    runHp: () => runHp,
    scriptedSummon: () => scriptedSummon,
    sell: () => sell,
    snd: () => snd,
    spawnAlly: () => spawnAlly,
    summon: () => summon,
    summonCost: () => summonCost,
    toast: () => toast,
    unitOffset: () => unitOffset,
    update: () => update,
    upgrade: () => upgrade,
    vfx: () => vfx,
    waveHp: () => waveHp,
    weight: () => weight
  });
  var STATE_VERSION = 8;
  function vfx(s2, e) {
    if (s2.vfx.length < 80) s2.vfx.push(e);
  }
  function snd(s2, name) {
    if (s2.sounds.length < 24) s2.sounds.push(name);
  }
  var pathPos = routePos;
  function cellCenter(i) {
    const c = i % COLS, r = Math.floor(i / COLS);
    return { x: GX + c * CW + CW / 2, y: GY + r * CH + CH / 2 };
  }
  function cellAt(x, y) {
    const c = Math.floor((x - GX) / CW), r = Math.floor((y - GY) / CH);
    if (c < 0 || r < 0 || c >= COLS || r >= ROWS) return -1;
    return r * COLS + c;
  }
  function unitOffset(n, k) {
    const o = n === 1 ? { x: 0, y: 2, s: 1.2 } : n === 2 ? { x: k === 0 ? -14 : 14, y: 3, s: 0.98 } : [{ x: 0, y: -9, s: 0.86 }, { x: -16, y: 11, s: 0.86 }, { x: 16, y: 11, s: 0.86 }][k];
    return { x: o.x * US, y: o.y * US, s: o.s * US };
  }
  function newGame(setup = { levelId: "1-1", pool: [], heroLv: {}, best: 0, pity: 0, corePity: 0 }) {
    const best = setup.best, L = LEVEL_BY_ID[setup.levelId] ?? LEVEL_BY_ID["1-1"];
    const board = levelBoard(L);
    setBoard(board);
    return {
      board,
      monOff: L.kind === "level" || L.kind === "boss" ? (L.num - 1) % 4 * 2 + (L.num > 4 ? 1 : 0) : 3,
      mapId: L.mapId,
      pool: [...setup.pool],
      heroLv: { ...setup.heroLv },
      unlockedMaps: [],
      levelId: L.id,
      chapter: L.chapter,
      maxWaves: L.waves,
      offset: L.offset,
      eliteChance: L.elite,
      dropBoost: L.dropBoost,
      tierShift: L.tierShift,
      hpBonus: L.hpBonus,
      annih: !!L.annih,
      extra: 0,
      elitesThisWave: 0,
      loot: { gems: 0 },
      pity: setup.pity,
      corePity: setup.corePity,
      peakWeight: 0,
      flags: { sold: false, lucky: false, legend: false },
      won: false,
      events: [],
      bannerQ: [],
      allies: [],
      fac: { necro: 0, holy: 0, wild: 0 },
      sounds: [],
      tutorial: false,
      merges: 0,
      loseReason: null,
      bossWarned: false,
      vfx: [],
      time: 0,
      wave: 0,
      waveT: 3,
      spawnLeft: 0,
      spawnT: 0,
      gold: CFG.startGold,
      stones: CFG.startStones,
      summons: 0,
      kills: 0,
      cells: Array.from({ length: COLS * ROWS }, () => ({ units: [] })),
      monsters: [],
      projs: [],
      fx: [],
      nextId: 1,
      upg: [0, 0],
      over: false,
      started: false,
      toast: null,
      best,
      version: STATE_VERSION,
      strikes: [],
      shake: 0,
      banner: null,
      flash: null
    };
  }
  var summonCost = (s2) => CFG.summonBase + s2.summons * CFG.summonStep;
  var weight = (s2) => s2.monsters.reduce((a, m) => a + MONSTERS[m.type].weight * (m.child ? 0.5 : 1), 0);
  // ---------- special monster traits: from mid-game, each normal wave has one trait on ~35% of its monsters ----------
  var TRAITS = {
    shield: { name: "Shielded", color: "#7ad8ff", desc: "a bubble blocks the first 2 hits" },
    flying: { name: "Flying", color: "#e8f4ff", desc: "area attacks deal half damage" },
    steadfast: { name: "Steadfast", color: "#ffa04a", desc: "can't be slowed, stuns are halved" },
    split: { name: "Splitter", color: "#9dff7a", desc: "splits in 2 when it dies" }
  };
  var TRAIT_ORDER = ["shield", "flying", "steadfast", "split"];
  function traitFor(s2, w) {
    if (isBossWave(w)) return null;
    const eff = s2.annih ? w : w + s2.offset;
    if (eff < (s2.annih ? 8 : 9)) return null;
    return TRAIT_ORDER[(w + (LEVEL_BY_ID[s2.levelId]?.chapter ?? 0)) % TRAIT_ORDER.length];
  }
  var isBossWave = (w) => w > 0 && w % CFG.bossEvery === 0;
  // Boss moves: every map boss casts one move every few seconds, with a warning first.
  // hpK lowers the boss's health so the fight stays about as hard as before.
  var BOSS_ABIL = {
    stone: { every: 11, warn: 0.9, hpK: 0.9, desc: "takes half damage for 3 s" },
    shell: { every: 11, warn: 0.9, hpK: 0.86, desc: "a barrier soaks 4% of its health" },
    heal: { every: 11, warn: 1, hpK: 0.86, desc: "heals 6% and nearby monsters 20%" },
    rewind: { every: 11, warn: 1, hpK: 0.88, desc: "undoes the last 3 s of damage (max 10%)" },
    summon: { every: 11, warn: 1, hpK: 1, desc: "calls 3 minions behind it" },
    slam: { every: 10, warn: 1.3, hpK: 0.96, cells: 1, desc: "stuns heroes on the marked cross" },
    breath: { every: 10, warn: 1.3, hpK: 0.96, cells: 1, desc: "hits the heroes on the marked row" },
    storm: { every: 10, warn: 1.3, hpK: 0.96, cells: 1, desc: "hits 3 marked hero cells" },
    drain: { every: 10, warn: 1.3, hpK: 0.98, cells: 1, desc: "marked heroes lose half their skill charge" },
    phase: { every: 10, warn: 0.9, hpK: 0.92, desc: "can't be hurt for 1.5 s" }
  };
  var BOSS_MOVES = {
    ruins_boss: ["stone", "Stone Skin", "#c8ccd6"],
    ruins_caster: ["heal", "Rune Mend", "#7dffd8"],
    flora_boss: ["summon", "Spore Brood", "#b8ff6a"],
    flora_giant: ["stone", "Bark Skin", "#c8a57a"],
    aqua_boss: ["slam", "Tidal Crash", "#5fd0ff", "stun"],
    aqua_caster: ["drain", "Siren Song", "#ff8ad8", "drain"],
    sand_boss: ["heal", "Sun Blessing", "#ffd86a"],
    sand_giant: ["storm", "Sand Curse", "#ffc06a", "blind"],
    forge_boss: ["breath", "Flame Breath", "#ff6a2a", "burn"],
    forge_giant: ["slam", "Anvil Slam", "#ffa04a", "stun"],
    crystal_boss: ["shell", "Crystal Shell", "#9fe8ff"],
    crystal_giant: ["stone", "Quartz Skin", "#d8b8ff"],
    clock_boss: ["rewind", "Rewind", "#ffd84a"],
    clock_giant: ["summon", "Gear Swarm", "#ffc84a"],
    celestial_boss: ["storm", "Thunder Call", "#fff07a", "stun"],
    celestial_giant: ["shell", "Star Shell", "#fff6c8"],
    shadow_boss: ["drain", "Soul Drain", "#c47aff", "drain"],
    shadow_giant: ["summon", "Shadow Brood", "#9a7aff"],
    astral_boss: ["phase", "Void Phase", "#b06bff"],
    astral_giant: ["breath", "Star Breath", "#8ab8ff", "blind"]
  };
  // Painted boss sheets (assets/bosses/<id>.webp, see tools/bosses/README.md). List an id here once its sheet
  // is in the folder; a boss without a sheet keeps its drawn look.
  var BOSS_SHEET_IDS = Object.keys(BOSS_MOVES);
  // [feet line, body height, body width, when each walk frame starts (0 to 1)], from tools/bosses/import_sheet.py
  var BOSS_FIT = {
    clock_boss: [0.957, 0.918, 0.604, [0, 0.117, 0.302, 0.482, 0.516, 0.609, 0.779, 0.949]],
    flora_boss: [0.920, 0.838, 0.816, [0, 0.078, 0.266, 0.378, 0.471, 0.597, 0.768, 0.961]],
    aqua_boss: [0.930, 0.775, 0.863, [0, 0.097, 0.322, 0.496, 0.669, 0.810, 0.926, 0.963]],
    celestial_boss: [0.943, 0.721, 0.709, [0, 0.132, 0.332, 0.479, 0.531, 0.650, 0.828, 0.965]],
    astral_boss: [0.918, 0.789, 0.781, [0, 0.156, 0.316, 0.485, 0.563, 0.732, 0.863, 0.977]],
    forge_boss: [0.949, 0.805, 0.793, [0, 0.068, 0.202, 0.418, 0.514, 0.699, 0.769, 0.960]],
    sand_boss: [0.934, 0.779, 0.848, [0, 0.138, 0.223, 0.428, 0.607, 0.737, 0.894, 0.950]],
    ruins_boss: [0.953, 0.822, 0.820, [0, 0.073, 0.230, 0.350, 0.481, 0.557, 0.745, 0.860]],
    crystal_boss: [0.934, 0.756, 0.805, [0, 0.195, 0.394, 0.506, 0.598, 0.694, 0.809, 0.908]],
    shadow_boss: [0.936, 0.822, 0.793, [0, 0.123, 0.280, 0.440, 0.530, 0.646, 0.784, 0.937]],
    ruins_caster: [0.918, 0.705, 0.869, [0, 0.191, 0.397, 0.512, 0.539, 0.673, 0.854, 0.966]],
    flora_giant: [0.961, 0.910, 0.758, [0, 0.146, 0.309, 0.440, 0.475, 0.610, 0.789, 0.929]],
    aqua_caster: [0.932, 0.783, 0.838, [0, 0.174, 0.357, 0.494, 0.542, 0.688, 0.807, 0.955]],
    sand_giant: [0.922, 0.799, 0.826, [0, 0.123, 0.355, 0.441, 0.522, 0.641, 0.754, 0.856]],
    forge_giant: [0.949, 0.855, 0.766, [0, 0.183, 0.358, 0.477, 0.524, 0.710, 0.876, 0.974]],
    crystal_giant: [0.957, 0.865, 0.811, [0, 0.102, 0.278, 0.400, 0.433, 0.618, 0.776, 0.967]],
    clock_giant: [0.965, 0.902, 0.768, [0, 0.149, 0.349, 0.480, 0.530, 0.683, 0.865, 0.925]],
    celestial_giant: [0.943, 0.795, 0.852, [0, 0.165, 0.294, 0.431, 0.492, 0.670, 0.819, 0.940]],
    shadow_giant: [0.945, 0.832, 0.814, [0, 0.142, 0.344, 0.475, 0.508, 0.631, 0.814, 0.968]],
    astral_giant: [0.959, 0.879, 0.789, [0, 0.163, 0.344, 0.452, 0.501, 0.669, 0.853, 0.960]]
  };
  var BOSS_SHEETS = {};
  // Battlefield boss sheets (assets/bosses/bf, tools/bosses/BATTLEFIELD.md): 1-8 walk, 9-10 basic attack,
  // 11-12 move, 13 hurt, 14-16 defeat. Numbers from tools/bosses/import_bf_sheet.py
  var BF_BOSS_FIT = {
    ruins_boss: [0.934, 0.82, 0.811, [0, 0.054, 0.225, 0.397, 0.522, 0.664, 0.807, 0.973]],
    ruins_caster: [0.922, 0.752, 0.893, [0, 0.099, 0.303, 0.466, 0.502, 0.604, 0.803, 0.907]],
    flora_boss: [0.939, 0.846, 0.809, [0, 0.081, 0.145, 0.303, 0.426, 0.496, 0.56, 0.794]],
    flora_giant: [0.957, 0.9, 0.74, [0, 0.148, 0.34, 0.471, 0.504, 0.642, 0.828, 0.967]],
    aqua_boss: [0.918, 0.748, 0.84, [0, 0.176, 0.393, 0.451, 0.504, 0.675, 0.902, 0.958]],
    aqua_caster: [0.926, 0.789, 0.848, [0, 0.046, 0.218, 0.396, 0.445, 0.491, 0.726, 0.954]],
    sand_boss: [0.926, 0.785, 0.85, [0, 0.075, 0.304, 0.456, 0.52, 0.582, 0.786, 0.935]],
    sand_giant: [0.93, 0.811, 0.826, [0, 0.027, 0.115, 0.302, 0.45, 0.601, 0.729, 0.836]],
    forge_boss: [0.951, 0.805, 0.812, [0, 0.047, 0.22, 0.33, 0.458, 0.553, 0.742, 0.86]],
    forge_giant: [0.947, 0.877, 0.801, [0, 0.141, 0.357, 0.496, 0.532, 0.728, 0.881, 0.964]]
  };
  var BF_BOSS_SHEETS = {};
  var curMon = null;
  function loadBossSheets() {
    if (typeof Image === "undefined") return;
    for (const id of BOSS_SHEET_IDS) {
      const im = new Image();
      im.onload = () => BOSS_SHEETS[id] = im;
      im.src = `assets/bosses/${id}.webp`;
    }
    for (const id of Object.keys(BF_BOSS_FIT)) {
      const im = new Image();
      im.onload = () => BF_BOSS_SHEETS[id] = im;
      im.src = `assets/bosses/bf/${id}.webp`;
    }
  }
  // one frame of a boss sheet, feet on the ground point; the sheet faces right
  function bossFrame(c, im, frame, flash, id, next = -1, mix = 0, fit = BOSS_FIT[id]) {
    const [bot, hgt, wid] = fit ?? [0.906, 0.78, 0.7], cell = im.width / 4;
    // the body is 32 units tall, but no wider than 40
    const f = Math.min(32 / hgt, 40 / wid) / cell, sx = frame % 4 * cell, sy = Math.floor(frame / 4) * cell;
    const draw = (fr = frame) => c.drawImage(im, fr % 4 * cell, Math.floor(fr / 4) * cell, cell, cell, -cell / 2 * f, 15 - cell * bot * f, cell * f, cell * f);
    draw();
    if (next >= 0 && mix > 0.02) {
      // blend into the next walk frame so the steps flow instead of snapping
      const a = c.globalAlpha;
      c.globalAlpha = a * mix;
      draw(next);
      c.globalAlpha = a;
    }
    if (flash) {
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = 0.5;
      draw();
      c.globalAlpha = 1;
      c.globalCompositeOperation = "source-over";
    }
  }
  // one walk cycle (8 frames) per this many px of road, so the feet keep pace with the ground
  var BOSS_STRIDE = 48;
  function bossSheetFrame(m, t2, id) {
    if (m?.castT > 0) return [m.castT > 0.18 ? 10 : 11, -1, 0];
    if (m?.mvWarn) return [1 - Math.max(0, m.mvT) / BOSS_ABIL[m.mv].warn < 0.5 ? 8 : 9, -1, 0];
    // each frame holds for as long as its pose needs, then dissolves quickly into the next
    const st = BOSS_FIT[id]?.[3] ?? [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875];
    const ph = (m ? m.dist / BOSS_STRIDE : t2 * 0.7) % 1;
    let k = 7;
    while (k > 0 && st[k] > ph) k--;
    const end = k < 7 ? st[k + 1] : 1, u = (ph - st[k]) / Math.max(1e-3, end - st[k]);
    const q = Math.min(1, Math.max(0, (u - 0.6) / 0.4));
    return [k, (k + 1) % 8, q * q * (3 - 2 * q)];
  }
  // the frame a Battlefield boss shows: [frame, next walk frame, blend]
  function bfBossFrame(m, t2, id) {
    if (!m) return bossSheetFrame(null, t2, id);
    const t = bf.t, since = (k) => m[k] === void 0 ? 9 : t - m[k];
    if (m.deadAt !== void 0) {
      const a = since("deadAt");
      return [a < 0.18 ? 12 : a < 0.45 ? 13 : a < 0.8 ? 14 : 15, -1, 0];
    }
    if (m.mvWarn) return [10, -1, 0];
    if (since("mvCastAt") < 0.55) return [11, -1, 0];
    if (since("atkAt") < 0.42) return [since("atkAt") < 0.13 ? 8 : 9, -1, 0];
    if (since("hurtAt") < 0.22) return [12, -1, 0];
    if (since("movedAt") > 0.2) return [0, -1, 0];
    const st = BF_BOSS_FIT[id][3], ph = m.dist / BOSS_STRIDE % 1;
    let k = 7;
    while (k > 0 && st[k] > ph) k--;
    const end = k < 7 ? st[k + 1] : 1, u = (ph - st[k]) / Math.max(1e-3, end - st[k]);
    const q = Math.min(1, Math.max(0, (u - 0.6) / 0.4));
    return [k, (k + 1) % 8, q * q * (3 - 2 * q)];
  }
  // what a cell move does to the heroes it hits
  var BOSS_STATUS = {
    stun: { label: "STUN", t: 2, desc: "stop for 2 s" },
    burn: { label: "BURN", t: 3, desc: "attack at half speed for 3 s" },
    blind: { label: "BLIND", t: 3, desc: "see half as far for 3 s" },
    drain: { label: "DRAIN", t: 0, desc: "lose half their skill charge" }
  };
  function bossMoveDesc(type) {
    const [kind, , , st] = BOSS_MOVES[type];
    if (!st) return BOSS_ABIL[kind].desc;
    const where = kind === "slam" ? "the marked cross" : kind === "breath" ? "the marked row" : kind === "storm" ? "3 marked cells" : "the marked cross";
    return `heroes on ${where} ${BOSS_STATUS[st].desc}`;
  }
  var bossMove = (s2, type) => s2.annih ? null : BOSS_MOVES[type] ?? null;
  // which hero cells a move hits: the most valuable cross or row, or 3 random cells
  function bossCells(s2, kind) {
    const val = (i) => s2.cells[i].units.reduce((a, u) => a + 1 + HERO_BY_ID[u.hero].rarity, 0);
    const used = s2.cells.map((c, i) => i).filter((i) => s2.cells[i].units.length);
    if (!used.length) return [];
    if (kind === "storm") return used.sort(() => Math.random() - 0.5).slice(0, 3);
    let best = null, bv = -1;
    const groups = kind === "breath" ? [...Array(ROWS)].map((_, r) => [...Array(COLS)].map((_, c) => r * COLS + c)) : used.map((i) => {
      const c = i % COLS, r = Math.floor(i / COLS);
      return [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => c + a >= 0 && c + a < COLS && r + b >= 0 && r + b < ROWS).map(([a, b]) => (r + b) * COLS + c + a);
    });
    for (const g of groups) {
      const v = g.reduce((a, i) => a + val(i), 0) + Math.random() * 0.5;
      if (v > bv) {
        bv = v;
        best = g;
      }
    }
    return best;
  }
  function bossTick(s2, m, dt) {
    if (m.stoneT > 0) m.stoneT -= dt;
    if (m.phaseT > 0) m.phaseT -= dt;
    if (m.castT > 0) m.castT -= dt;
    if (m.shellT > 0 && (m.shellT -= dt) <= 0) m.barrier = 0;
    if (m.mv === "rewind") {
      (m.hist ??= []).push([s2.time, m.hp]);
      while (m.hist.length > 1 && m.hist[0][0] < s2.time - 3) m.hist.shift();
    }
    const A = BOSS_ABIL[m.mv];
    const held = m.stunT > 0 || m.liftT > 0 || m.fearT > 0;
    if (held && m.mvWarn) {
      // a stun during the warning interrupts the move: the marks go away and the next one comes sooner
      m.mvWarn = false;
      m.mvCells = null;
      m.mvT = A.every * 0.5;
      if (s2.fx.length < 130) s2.fx.push({ kind: "text", x: m.x, y: m.y - 46, t: 0, life: 1, text: "Interrupted!", color: "#ffffff" });
      return;
    }
    // a stunned boss can't cast: its timer waits
    if (held || m.hp <= 0) return;
    m.mvT -= dt;
    if (!m.mvWarn && m.mvT <= A.warn) {
      m.mvWarn = true;
      m.mvCells = A.cells ? bossCells(s2, m.mv) : null;
      {
        const [, name, color] = BOSS_MOVES[m.type];
        s2.fx.push({ kind: "text", x: m.x, y: m.y - 46, t: 0, life: A.warn + 0.9, text: name, color });
      }
      snd(s2, "dark");
    }
    if (m.mvT > 0) return;
    m.mvWarn = false;
    m.mvT = A.every;
    castBossMove(s2, m);
    m.mvCells = null;
  }
  function castBossMove(s2, m) {
    const [kind, name, color, status] = BOSS_MOVES[m.type];
    m.castT = 0.36;
    (s2.bfx ??= []).push({ k: kind, st: status, x: m.x, y: m.y, id: m.id, t: 0, life: kind === "stone" ? 3 : kind === "phase" ? 1.5 : 0.9, color, cells: m.mvCells });
    if (s2.bfx.length > 12) s2.bfx.shift();
    switch (kind) {
      case "stone":
        m.stoneT = 3;
        snd(s2, "quake");
        break;
      case "shell":
        m.barrier = m.barrierMax = m.maxHp * 0.04;
        m.shellT = 6;
        snd(s2, "aegis");
        break;
      case "heal":
        m.hp = Math.min(m.maxHp, m.hp + m.maxHp * 0.06);
        for (const o of s2.monsters) if (o !== m && o.hp > 0 && (o.x - m.x) ** 2 + (o.y - m.y) ** 2 < 80 * 80) o.hp = Math.min(o.maxHp, o.hp + o.maxHp * 0.2);
        snd(s2, "holy");
        break;
      case "rewind": {
        const old = m.hist?.[0]?.[1] ?? m.hp;
        if (old > m.hp) m.hp = Math.min(old, m.hp + m.maxHp * 0.1);
        m.hist = [];
        snd(s2, "redo");
        break;
      }
      case "summon": {
        const cyc = BOARD_MONSTERS[s2.board]?.normal ?? MAP_BY_ID[s2.mapId].normal;
        for (let k = 0; k < 3; k++) {
          const type = cyc[k % cyc.length], d = Math.max(0, m.dist - 20 * (k + 1)), p = pathPos(d);
          const hp = runHp(s2) * MONSTERS[type].hp * 0.5;
          s2.monsters.push({ id: s2.nextId++, type, hp, maxHp: hp, speed: MONSTERS[type].speed, dist: d, slowT: 0, slowPct: 0, stunT: 0.4, dotT: 0, dotDps: 0, hitFlash: 0, x: p.x, y: p.y, dir: p.dir, minion: true });
          s2.fx.push({ kind: "boom", x: p.x, y: p.y, t: 0, life: 0.4, r: 18, color });
        }
        snd(s2, "rise");
        break;
      }
      case "slam":
      case "breath":
      case "storm":
        for (const i of m.mvCells ?? []) {
          const cl = s2.cells[i];
          if (status === "burn") cl.burnT = 3;
          else if (status === "blind") {
            cl.blindT = 3;
            BOSS_MOVES_COLOR_CACHE[i] = m.type === "sand_giant" ? "#8a6638" : "#d8e4ff";
          }
          else cl.dazeT = 2;
        }
        s2.shake = Math.max(s2.shake, 0.25);
        snd(s2, kind === "storm" ? "thunder" : kind === "breath" ? "breath" : "quake");
        break;
      case "drain":
        {
          const hit = (m.mvCells ?? []).filter((i) => s2.cells[i].units.length);
          for (const i of hit) for (const u of s2.cells[i].units) u.mana = Math.max(0, (u.mana ?? 0) - 50);
          if (hit.length && s2.fx.length < 130) {
            const ps = hit.map(cellCenter), x = ps.reduce((a, p) => a + p.x, 0) / ps.length, y = Math.min(...ps.map((p) => p.y));
            s2.fx.push({ kind: "text", x, y: y - 30, t: 0, life: 1.1, text: "-50% skill charge", color: "#7fd8ff" });
          }
        }
        snd(s2, "dark");
        break;
      case "phase":
        m.phaseT = 1.5;
        snd(s2, "eclipse");
        break;
    }
  }
  function toast(s2, text) {
    s2.toast = { text, t: 1.8 };
  }
  function banner(s2, text, color) {
    if (s2.banner && s2.banner.t < s2.banner.life * 0.6) s2.bannerQ.push({ text, color });
    else s2.banner = { text, color, t: 0, life: 1.5 };
  }
  function poolOf(s2, r) {
    const all = heroesOfRarity(r);
    const own = all.filter((h) => s2.pool.includes(h.id));
    return own.length ? own : all;
  }
  function pick(a) {
    return a[Math.floor(Math.random() * a.length)];
  }
  function rollRarity() {
    let r = Math.random();
    for (let i = 0; i < RARITIES.length; i++) {
      r -= RARITIES[i].odds;
      if (r <= 0) return i;
    }
    return 0;
  }
  function placeHero(s2, heroId, prefer = -1) {
    let idx = -1;
    if (prefer >= 0 && s2.cells[prefer].units.length === 0) idx = prefer;
    if (idx < 0) idx = s2.cells.findIndex((c) => c.units.length > 0 && c.units.length < MAX_STACK && c.units[0].hero === heroId);
    if (idx < 0) idx = s2.cells.findIndex((c) => c.units.length === 0);
    if (idx < 0) return -1;
    s2.cells[idx].units.push({ hero: heroId, cd: 0.5 + Math.random() * 0.5, anim: 0, mana: Math.random() * 30, cast: 0, haste: 0, pop: 0.5 });
    const p = cellCenter(idx);
    const r = HERO_BY_ID[heroId].rarity;
    if (r === 3) s2.flags.legend = true;
    snd(s2, ["summon", "rare", "epic", "legendary", "mythic"][r] ?? "summon");
    s2.fx.push({ kind: "summon", x: p.x, y: p.y, t: 0, life: 0.6, color: RARITIES[r].color });
    if (r >= 2) s2.fx.push({ kind: "skill", sub: "beam", x: p.x, y: p.y + 20, t: 0, life: 0.9, color: RARITIES[r].glow, r: 30 });
    if (r >= 3) vfx(s2, { k: "reveal", hero: heroId });
    return idx;
  }
  function boardFull(s2, heroId) {
    return !s2.cells.some((c) => c.units.length === 0 || heroId && c.units.length < MAX_STACK && c.units[0].hero === heroId);
  }
  function scriptedSummon(s2, heroId, cell) {
    const cost = summonCost(s2);
    if (s2.gold < cost) s2.gold = cost;
    if (placeHero(s2, heroId, cell) < 0) return null;
    s2.gold -= cost;
    s2.summons++;
    return heroId;
  }
  function summon(s2) {
    const cost = summonCost(s2);
    if (s2.gold < cost) {
      toast(s2, "Not enough gold");
      snd(s2, "fail");
      return null;
    }
    const r = rollRarity();
    const hero = pick(poolOf(s2, r));
    if (placeHero(s2, hero.id) < 0) {
      toast(s2, "Board is full: merge or sell");
      return null;
    }
    s2.gold -= cost;
    s2.summons++;
    if (r >= 2) toast(s2, `${RARITIES[r].name}! ${hero.name}`);
    return hero.id;
  }
  function luckyRoll(s2, opt) {
    const o = CFG.lucky[opt];
    if (s2.stones < o.cost) {
      toast(s2, "Not enough luck stones");
      return null;
    }
    if (boardFull(s2)) {
      toast(s2, "Board is full: merge or sell");
      return null;
    }
    s2.stones -= o.cost;
    s2.flags.lucky = true;
    if (Math.random() < o.chance) {
      const hero = pick(poolOf(s2, o.rarity));
      placeHero(s2, hero.id);
      toast(s2, `Lucky! ${hero.name}`);
      snd(s2, "lucky");
      return true;
    }
    toast(s2, "No luck this time\u2026");
    snd(s2, "fail");
    return false;
  }
  function canMerge(s2, i) {
    const c = s2.cells[i];
    return c.units.length === MAX_STACK && HERO_BY_ID[c.units[0].hero].rarity < 3;
  }
  function mergeBlock(s2, i) {
    const c = s2.cells[i];
    if (!c.units.length) return "";
    if (HERO_BY_ID[c.units[0].hero].rarity >= 3) return "This hero is already at the top rank";
    return `Need ${MAX_STACK} to merge (${c.units.length}/${MAX_STACK})`;
  }
  function merge(s2, i) {
    if (!canMerge(s2, i)) return null;
    const r = HERO_BY_ID[s2.cells[i].units[0].hero].rarity + 1;
    vfx(s2, { k: "merge", cell: i, hero: s2.cells[i].units[0].hero });
    s2.cells[i].units = [];
    const hero = pick(poolOf(s2, r));
    placeHero(s2, hero.id, i);
    const p = cellCenter(i);
    s2.fx.push({ kind: "merge", x: p.x, y: p.y, t: 0, life: 0.8, color: RARITIES[r].color });
    toast(s2, `Merged into ${hero.name}`);
    snd(s2, "merge");
    s2.merges++;
    return hero.id;
  }
  function sell(s2, i) {
    const c = s2.cells[i];
    if (!c.units.length) return;
    const def = HERO_BY_ID[c.units[0].hero];
    c.units.pop();
    s2.flags.sold = true;
    s2.gold += RARITIES[def.rarity].sell;
    snd(s2, "sell");
  }
  function dropCell(s2, a, b) {
    if (a === b || a < 0 || b < 0) return;
    const A = s2.cells[a], B = s2.cells[b];
    if (A.units.length && B.units.length && A.units[0].hero === B.units[0].hero && B.units.length < MAX_STACK) {
      while (A.units.length && B.units.length < MAX_STACK) B.units.push(A.units.pop());
      const p = cellCenter(b);
      s2.fx.push({ kind: "summon", x: p.x, y: p.y, t: 0, life: 0.5, color: RARITIES[HERO_BY_ID[B.units[0].hero].rarity].color });
      if (canMerge(s2, b)) toast(s2, "Ready to merge!");
      snd(s2, "stack");
      return;
    }
    s2.cells[a] = B;
    s2.cells[b] = A;
  }
  function recipeReady(s2, mythic) {
    const r = RECIPES.find((x) => x.mythic === mythic);
    return !!r && r.needs.every((id) => s2.cells.some((c) => c.units.length && c.units[0].hero === id));
  }
  function craft(s2, mythic) {
    const r = RECIPES.find((x) => x.mythic === mythic);
    if (!r || !recipeReady(s2, mythic)) {
      toast(s2, "Missing ingredients");
      snd(s2, "fail");
      return false;
    }
    const taken = [];
    for (const id of r.needs) {
      let best = -1;
      s2.cells.forEach((c, i) => {
        if (c.units.length && c.units[0].hero === id && (best < 0 || c.units.length < s2.cells[best].units.length)) best = i;
      });
      s2.cells[best].units.pop();
      taken.push({ cell: best, hero: id });
    }
    const home = taken.find((t2) => s2.cells[t2.cell].units.length === 0)?.cell ?? -1;
    if (placeHero(s2, mythic, home) < 0) {
      for (const t2 of taken) s2.cells[t2.cell].units.push({ hero: t2.hero, cd: 0.5, anim: 0, mana: 0, cast: 0, haste: 0 });
      toast(s2, "Board is full");
      return false;
    }
    if (!s2.pool.includes(mythic)) {
      s2.pool.push(mythic);
      s2.events.push({ type: "hero", id: mythic });
    }
    return true;
  }
  var GEM_COLOR = "#3fd4ff";
  function dropGems(s2, x, y, rolls, bonusShift = 0) {
    let got = 0, top = 0;
    for (let i = 0; i < rolls; i++) {
      const g = gemRoll(s2.chapter, s2.tierShift + bonusShift);
      got += g.n;
      top = Math.max(top, g.tier);
      vfx(s2, { k: "drop", x, y, color: GEM_COLOR, tier: g.tier });
    }
    s2.loot.gems += got;
    if (s2.fx.length < 140) s2.fx.push({ kind: "coin", x, y: y - 18, t: 0, life: 1, text: `+${got}\u{1F48E}` });
    if (top >= 2) toast(s2, `Big gem drop! +${got}`);
    snd(s2, "crystal");
  }
  function bossDrops(s2, x, y) {
    const [a, b] = DROP.bossCrystals;
    dropGems(s2, x, y, a + Math.floor(Math.random() * (b - a + 1)));
    // now and then a boss leaves a whole pile of gems (pity keeps the wait short)
    if (Math.random() < DROP.sigilChance * s2.dropBoost || s2.pity + 1 >= DROP.sigilPity) {
      s2.loot.gems += GEM_PILE;
      s2.pity = 0;
      banner(s2, `Gem pile! +${GEM_PILE}`, GEM_COLOR);
      snd(s2, "unlock");
      vfx(s2, { k: "drop", x, y, color: GEM_COLOR, tier: 3 });
    } else s2.pity++;
    if (s2.mapId === "void") {
      if (Math.random() < DROP.coreChance * s2.dropBoost || s2.corePity + 1 >= DROP.corePity) {
        s2.loot.gems += GEM_HOARD;
        s2.corePity = 0;
        banner(s2, `Gem hoard! +${GEM_HOARD}`, RARITIES[4].color);
        snd(s2, "mythic");
        vfx(s2, { k: "drop", x, y, color: RARITIES[4].color, tier: 4 });
      } else s2.corePity++;
    }
  }
  var bossAlive = (s2) => s2.monsters.some((m) => MONSTERS[m.type].boss && m.hp > 0);
  function bossTimeLeft(s2) {
    if (!bossAlive(s2)) return null;
    const w = s2.wave + s2.extra, wavesUntil = CFG.bossEvery - w % CFG.bossEvery;
    return Math.max(0, s2.waveT + (wavesUntil - 1) * CFG.waveTime);
  }
  function upgrade(s2, g) {
    const cost = CFG.upgradeCost(s2.upg[g]);
    if (s2.gold < cost) {
      toast(s2, "Not enough gold");
      return false;
    }
    s2.gold -= cost;
    s2.upg[g]++;
    snd(s2, "upgrade");
    return true;
  }
  function rateOf(s2, def) {
    return def.rate * (1 + HERO_LEVEL_SPEED * (s2.heroLv[def.id] || 0)) * (s2.fac?.wild >= FACTIONS.wild.need ? 1.15 : 1);
  }
  function dmgMult(s2, def) {
    return (1 + CFG.upgradeBonus * s2.upg[def.rarity < 2 ? 0 : 1]) * (1 + HERO_LEVEL_BONUS * (s2.heroLv[def.id] || 0));
  }
  function startWave(s2) {
    const map = MAP_BY_ID[s2.mapId];
    if (s2.maxWaves && s2.wave >= s2.maxWaves) {
      s2.extra++;
      s2.waveT = CFG.waveTime;
      if (isBossWave(s2.wave + s2.extra) && bossAlive(s2)) {
        s2.over = true;
        s2.loseReason = "boss";
      }
      return;
    }
    if (isBossWave(s2.wave + 1) && bossAlive(s2)) {
      s2.over = true;
      s2.loseReason = "boss";
      s2.best = Math.max(s2.best, s2.wave);
      return;
    }
    s2.bossWarned = false;
    s2.wave++;
    s2.waveT = CFG.waveTime;
    s2.gold += CFG.waveBonus(s2.wave);
    s2.elitesThisWave = 0;
    if (isBossWave(s2.wave)) {
      const bl = BOARD_MONSTERS[s2.board]?.bosses ?? map.bosses;
      const boss = s2.annih ? annihBoss(s2.wave) : bl[(s2.wave / CFG.bossEvery - 1) % bl.length];
      s2.waveTrait = null;
      spawn(s2, boss);
      s2.spawnLeft = 6;
      vfx(s2, { k: "bossin", type: boss });
      s2.shake = 0.5;
      s2.flash = { color: "rgba(255,60,80,", t: 0.4 };
      snd(s2, "boss");
    } else {
      s2.spawnLeft = CFG.spawnCount;
      s2.waveTrait = traitFor(s2, s2.wave);
      if (s2.waveTrait) toast(s2, `${TRAITS[s2.waveTrait].name} monsters: ${TRAITS[s2.waveTrait].desc}`);
      banner(s2, s2.annih ? annihBanner(s2.wave) : s2.maxWaves && s2.wave === s2.maxWaves ? "Final wave!" : `Wave ${s2.wave}`, s2.annih ? "#c58bff" : "#ffc83a");
      snd(s2, "wave");
    }
    s2.spawnT = 0.6;
  }
  function waveHp(w) {
    return CFG.hpBase * Math.pow(CFG.hpGrowth, w - 1) + w * 6;
  }
  // every monster and boss has 20% more health, on every level and mode
  var MONSTER_HP_BOOST = 1.2;
  var runHp = (s2) => MONSTER_HP_BOOST * waveHp(s2.wave + s2.offset) * MAP_BY_ID[s2.mapId].hpMult * s2.hpBonus * (s2.annih ? annihHard(s2.wave) : 1);
  // After Annihilation vs normal Endless: +20% at wave 1, +30% by wave 30, +50% from wave 50
  function annihHard(w) {
    return w <= 30 ? 1.2 + 0.1 * Math.max(0, w - 1) / 29 : w <= 50 ? 1.3 + 0.2 * (w - 30) / 20 : 1.5;
  }
  function spawn(s2, type) {
    const def = MONSTERS[type];
    const elite = !def.boss && s2.elitesThisWave < DROP.elitePerWave && Math.random() < s2.eliteChance;
    if (elite) s2.elitesThisWave++;
    const mv = def.boss ? bossMove(s2, type) : null;
    const hp = runHp(s2) * def.hp * (elite ? DROP.eliteHp : 1) * (mv ? BOSS_ABIL[mv[0]].hpK : 1);
    const p = pathPos(0);
    s2.monsters.push({
      elite,
      id: s2.nextId++,
      type,
      hp,
      maxHp: hp,
      speed: def.speed * (elite ? DROP.eliteSpeed : 1),
      dist: 0,
      slowT: 0,
      slowPct: 0,
      stunT: 0,
      dotT: 0,
      dotDps: 0,
      hitFlash: 0,
      x: p.x,
      y: p.y,
      dir: 1,
      ...mv ? { mv: mv[0], mvT: 5 } : {}
    });
    if (s2.waveTrait && !def.boss && Math.random() < 0.35) {
      const m = s2.monsters[s2.monsters.length - 1];
      m.trait = s2.waveTrait;
      if (m.trait === "shield") m.shield = 2;
    }
  }
  // After Annihilation: each wave mixes 2 infected races; bigger monsters join as waves go on
  function annihRaces(w) {
    const n = INF_RACES.length, a = (w * 3 + Math.floor(w / 10)) % n;
    return [a, (a + 3 + w % 7) % n];
  }
  function annihBanner(w) {
    const [a, b] = annihRaces(w), nm = (i) => INF_RACES[i][1].replace("Infected ", "");
    return `Wave ${w}: ${nm(a)} & ${nm(b)}`;
  }
  function annihBoss(w) {
    const race = INF_RACES[annihRaces(w)[0]][0];
    return w % 10 === 0 ? `inf_${race}_dragon` : `inf_${race}_mid${Math.floor(w / 10) % 2}`;
  }
  function normalType(s2) {
    if (s2.annih) {
      const [a, b] = annihRaces(s2.wave), race = INF_RACES[Math.random() < 0.5 ? a : b][0];
      const top = Math.min(4, 1 + Math.floor(s2.wave / 3));
      return `inf_${race}_${Math.floor(Math.random() * (top + 1))}`;
    }
    const cyc = BOARD_MONSTERS[s2.board]?.normal ?? MAP_BY_ID[s2.mapId].normal, w = s2.wave;
    const main = cyc[(w - 1 + (s2.monOff ?? 0)) % cyc.length];
    if (w < 3 || Math.random() < 0.7) return main;
    return cyc[((s2.monOff ?? 0) + Math.floor(Math.random() * Math.min(cyc.length, 1 + Math.floor(w / 2)))) % cyc.length];
  }
  function findTarget(s2, x, y, range) {
    let best = null;
    const r2 = range * range;
    for (const m of s2.monsters) {
      const dx = m.x - x, dy = m.y - y;
      if (dx * dx + dy * dy <= r2 && (!best || m.dist > best.dist)) best = m;
    }
    return best;
  }
  // normal attacks: the monster furthest along the road that the shots already flying at it won't kill,
  // so attacks spread down the wave instead of all landing on the leader
  function findAttackTarget(s2, x, y, range, incoming) {
    let best = null, lead = null;
    const r2 = range * range;
    for (const m of s2.monsters) {
      if (m.hp <= 0) continue;
      const dx = m.x - x, dy = m.y - y;
      if (dx * dx + dy * dy > r2) continue;
      if (!lead || m.dist > lead.dist) lead = m;
      if ((incoming.get(m.id) ?? 0) < m.hp + (m.shield ?? 0) * 1e9 && (!best || m.dist > best.dist)) best = m;
    }
    return best ?? lead;
  }
  function nearestFoe(s2, x, y, r) {
    let best = null, bd = r * r;
    for (const m of s2.monsters) {
      if (m.hp <= 0) continue;
      const d = (m.x - x) ** 2 + (m.y - y) ** 2;
      if (d < bd) {
        bd = d;
        best = m;
      }
    }
    return best;
  }
  function damage(s2, m, d, def, showNum, crit = false, eff) {
    if (m.hp <= 0) return;
    const mdef = MONSTERS[m.type];
    if (m.shield > 0) {
      m.shield--;
      m.hitFlash = 0.12;
      if (s2.fx.length < 120) s2.fx.push({ kind: "text", x: m.x, y: m.y - 24, t: 0, life: 0.6, text: m.shield ? "block" : "pop!", color: "#7ad8ff" });
      return;
    }
    if (m.phaseT > 0) {
      if (showNum && s2.fx.length < 120 && Math.random() < 0.3) s2.fx.push({ kind: "text", x: m.x, y: m.y - 24, t: 0, life: 0.5, text: "miss", color: "#c8a8ff" });
      return;
    }
    if (m.trait === "flying" && s2.aoeHit) d *= 0.5;
    if (mdef.armor && !def.pierce) d *= 1 - mdef.armor;
    if (m.stoneT > 0) d *= 0.5;
    if (m.barrier > 0) {
      const soak = Math.min(m.barrier, d);
      m.barrier -= soak;
      d -= soak;
      if (m.barrier <= 0) {
        m.shellT = 0;
        if (s2.fx.length < 120) s2.fx.push({ kind: "text", x: m.x, y: m.y - 30, t: 0, life: 0.7, text: "shell broken!", color: "#ffffff" });
      }
      if (d <= 0) {
        m.hitFlash = 0.12;
        return;
      }
    }
    if (mdef.boss && s2.fac.holy >= FACTIONS.holy.need) d *= 1.2;
    if (def.eliteBonus && m.elite) d *= 1 + def.eliteBonus;
    if (m.shredT > 0) d *= 1 + m.shredPct;
    m.hp -= d;
    if (m.sealT > 0 && !s2.sharing) {
      s2.sharing = true;
      for (const o of s2.monsters) if (o !== m && o.sealT > 0 && o.sealId === m.sealId && o.hp > 0) damage(s2, o, d * 0.5, ALLY_EFF_DEF, false, false, {});
      s2.sharing = false;
    }
    m.hitFlash = 0.12;
    const boss = !!MONSTERS[m.type].boss;
    const slow = m.trait === "steadfast" ? null : eff ? eff.slow : def.slow;
    if (slow) {
      const pct = boss ? slow.pct / 2 : slow.pct;
      if (pct >= m.slowPct || m.slowT <= 0) {
        m.slowPct = pct;
        m.slowT = slow.dur;
      }
    }
    const stun = eff ? eff.stun : def.stun && Math.random() < def.stun.chance ? def.stun.dur : 0;
    if (stun) m.stunT = Math.max(m.stunT, (boss ? stun / 2 : stun) * (m.trait === "steadfast" ? 0.5 : 1));
    const dot = eff ? eff.dot : def.dot && { dps: def.dot.dps * dmgMult(s2, def), dur: def.dot.dur };
    if (dot) {
      if (dot.dps >= m.dotDps || m.dotT <= 0) {
        m.dotDps = dot.dps;
        m.dotT = dot.dur;
      }
    }
    const execute = eff ? eff.execute : def.execute;
    if (execute && !boss && m.hp > 0 && m.hp < m.maxHp * execute) {
      m.hp = 0;
      s2.fx.push({ kind: "text", x: m.x, y: m.y - 22, t: 0, life: 0.8, text: "REAP", color: "#e9d8ff" });
    }
    if (showNum && s2.fx.length < 120)
      s2.fx.push({
        kind: "num",
        x: m.x + (Math.random() * 10 - 5),
        y: m.y - 18,
        t: 0,
        life: 0.7,
        text: fmt(d),
        color: crit ? "#ffcc33" : "#ffffff"
      });
  }
  function inRange(s2, x, y, r) {
    return s2.monsters.filter((m) => m.hp > 0 && (m.x - x) ** 2 + (m.y - y) ** 2 <= r * r);
  }
  function area(s2, x, y, r, d, def, eff) {
    let first = true;
    s2.aoeHit = true;
    for (const m of inRange(s2, x, y, r)) {
      damage(s2, m, d, def, first, first, eff);
      first = false;
    }
    s2.aoeHit = false;
  }
  function castSkill(s2, i, def, t2) {
    const n0 = s2.fx.length;
    castSkillDrawn(s2, i, def, t2);
    const spec = SKILL_SHEET[def.id];
    if (spec && !spec.blade && skillSheet(def.id)) useSkillSheet(s2, i, def, spec, n0);
  }
  function castSkillDrawn(s2, i, def, t2) {
    const sk = def.skill, cp = cellCenter(i), col = RARITIES[def.rarity].glow;
    const base = def.dmg * dmgMult(s2, def) * (s2.temperNow ?? 1), D = base * sk.mult;
    const eff = {
      stun: sk.stun,
      slow: sk.slow,
      execute: sk.execute,
      dot: sk.burn && { dps: base * sk.burn.mult, dur: sk.burn.dur }
    };
    let ly = cp.y - 34;
    for (let guard = 0; guard < 6 && s2.fx.some((f) => f.kind === "text" && f.t < 0.9 && Math.abs(f.x - cp.x) < 80 && Math.abs(f.y - ly) < 15); guard++) ly -= 16;
    // only legendary and mythic skills show their name, at most 2 at a time, so a big fight stays readable
    if (def.rarity >= 3 && s2.fx.filter((f) => f.kind === "text" && f.skillName && f.t < 0.9).length < 2)
      s2.fx.push({ kind: "text", x: cp.x, y: ly, t: 0, life: 1.1, text: sk.name, color: col, skillName: 1 });
    snd(s2, "skill:" + sk.kind);
    const fx = (sub, x, y, life, extra = {}) => s2.fx.push({ kind: "skill", sub, x, y, t: 0, life, r: sk.r, sx: cp.x, sy: cp.y, color: col, ...extra });
    const later = (delay, x, y, r, target, boom) => s2.strikes.push({ t: delay, x, y, r, dmg: D, hero: def.id, eff, target, boom });
    const foes = inRange(s2, cp.x, cp.y, def.range);
    const pickN = (n, repeat = false) => {
      const a = [...foes].sort((p, q) => q.dist - p.dist);
      const out = [];
      for (let k = 0; k < n && a.length; k++) out.push(repeat ? a[Math.floor(Math.random() * a.length)] : a[k % a.length]);
      return out;
    };
    // the spot in range with the most monsters around it
    const packOf = (r) => foes.reduce((best, m) => {
      const n = foes.filter((o) => (o.x - m.x) ** 2 + (o.y - m.y) ** 2 < r * r).length;
      return n > best.n ? { m, n } : best;
    }, { m: t2, n: 0 }).m;
    // a marker drawn on each monster a skill touches, so every hit is easy to see
    const mark = (ms, style, delay, life, color) => {
      for (const m of ms.slice(0, 12)) s2.fx.push({ kind: "skill", sub: "mark", style, mid: m.id, x: m.x, y: m.y, t: -delay, life, color, seed: Math.random() * 9 });
    };
    // a glowing area on the road and a burst on each monster inside it
    const zone = (x, y, r, color, delay, life = 0.7, style = "burst") => {
      s2.fx.push({ kind: "skill", sub: "zone", x, y, r, t: -delay, life, color });
      mark(inRange(s2, x, y, r), style, delay, 0.6, color);
    };
    // a glow and rising arrows on every hero a buff reaches
    const buffed = (r, color, power = false) => s2.cells.forEach((c3, j) => {
      const q = cellCenter(j);
      if (!c3.units.length || (q.x - cp.x) ** 2 + (q.y - cp.y) ** 2 > r * r) return;
      s2.fx.push({ kind: "skill", sub: "hasted", x: q.x, y: q.y, t: -0.05 * j % 0.3, life: 0.8, color, power });
    });
    switch (sk.kind) {
      case "whirl":
        t2 = packOf(sk.r);
        fx("whirl", t2.x, t2.y, 0.55);
        later(0.15, t2.x, t2.y, sk.r);
        zone(t2.x, t2.y, sk.r, "#ff9a3a", 0.1, 0.55, "slash");
        break;
      case "prison":
        t2 = packOf(sk.r);
        fx("prison", t2.x, t2.y, 1.2);
        later(0.25, t2.x, t2.y, sk.r);
        zone(t2.x, t2.y, sk.r, "#5ab8ff", 0.2, 1.2, "cage");
        break;
      case "blizzard":
        fx("blizzard", t2.x, t2.y, 1.3);
        later(0.3, t2.x, t2.y, sk.r);
        break;
      case "harvest": {
        // a moon rises over the biggest group in range and a giant scythe swings out of it across the group
        let aim = t2, an = -1;
        for (const m of foes) {
          let n = 0;
          for (const o of foes) if ((o.x - m.x) ** 2 + (o.y - m.y) ** 2 < sk.r * sk.r) n++;
          if (n > an) an = n, aim = m;
        }
        const souls = inRange(s2, aim.x, aim.y, sk.r).slice(0, 8).flatMap((m) => [m.x, m.y]);
        fx("harvest", aim.x, aim.y, 1.15, { souls });
        later(0.44, aim.x, aim.y, sk.r);
        s2.strikes.push({ t: 0.44, x: aim.x, y: aim.y, r: 0, dmg: 0, hero: def.id, eff, shake: 0.25 });
        break;
      }
      case "quake":
        t2 = packOf(sk.r);
        fx("quake", t2.x, t2.y, 0.8);
        later(0.1, t2.x, t2.y, sk.r);
        zone(t2.x, t2.y, sk.r, "#8fd04a", 0.05, 0.8);
        s2.shake = Math.max(s2.shake, 0.3);
        break;
      case "breath":
        fx("breath", t2.x, t2.y, 0.8);
        later(0.3, t2.x, t2.y, sk.r);
        break;
      case "rain":
        t2 = packOf(sk.r);
        fx("rain", t2.x, t2.y, 0.8, { item: def.proj });
        later(0.5, t2.x, t2.y, sk.r);
        zone(t2.x, t2.y, sk.r, def.proj === "skull" ? "#9dff7a" : "#7fe0ff", 0.42, 0.7);
        break;
      case "eclipse":
        fx("eclipse", t2.x, t2.y, 0.7);
        later(0.4, t2.x, t2.y, 0, t2.id);
        s2.fx.push({ kind: "skill", sub: "zone", x: t2.x, y: t2.y, r: 34, t: 0, life: 0.8, color: "#ff5a7a" });
        mark([t2], "slash", 0.35, 0.6, "#ff5a7a");
        break;
      case "burst":
      case "fox":
        for (const m of pickN(sk.n)) s2.projs.push({
          id: s2.nextId++,
          kind: sk.kind === "fox" ? "spirit" : def.proj,
          x: cp.x,
          y: cp.y - 10,
          target: m.id,
          hero: def.id,
          dmg: D,
          crit: true,
          speed: def.projSpeed * 1.2,
          age: 0,
          big: true
        });
        fx("ring", cp.x, cp.y, 0.5, { r: 34 });
        for (const m of pickN(sk.n)) mark([m], "burst", Math.hypot(m.x - cp.x, m.y - cp.y) / (def.projSpeed * 1.2), 0.5, sk.kind === "fox" ? "#7fd0ff" : "#ffe14a");
        break;
      case "chains": {
        const ts = pickN(sk.n);
        fx("chains", cp.x, cp.y, 0.8, { pts: ts.flatMap((m) => [m.x, m.y]) });
        mark(ts, "flame", 0.05, 0.9, "#b46bff");
        ts.forEach((m, k) => damage(s2, m, D, def, k === 0, k === 0, eff));
        break;
      }
      case "tide":
      case "blaze":
        fx(sk.kind, cp.x, cp.y, 0.9, { r: def.range });
        later(0.35, cp.x, cp.y, def.range);
        mark(foes, "flame", 0.25, 0.75, sk.kind === "blaze" ? "#ff8a2a" : "#9b5bff");
        s2.shake = Math.max(s2.shake, 0.25);
        break;
      case "meteor":
        pickN(sk.n, true).forEach((m, k) => {
          const delay = 0.15 * k;
          s2.fx.push({ kind: "skill", sub: "meteor", x: m.x, y: m.y, t: -delay, life: 0.55, color: col });
          later(0.55 + delay, m.x, m.y, sk.r, void 0, "#ffd36a");
        });
        s2.shake = Math.max(s2.shake, 0.6);
        break;
      case "thunder": {
        const ts = pickN(sk.n, true);
        fx("thunder", cp.x, cp.y, 1.1, { pts: ts.flatMap((m) => [m.x, m.y]) });
        ts.forEach((m, k) => damage(s2, m, D, def, k < 3, true, eff));
        s2.flash = { color: "rgba(230,240,255,", t: 0.2 };
        s2.shake = Math.max(s2.shake, 0.25);
        break;
      }
      case "judgment": {
        const big = foes.reduce((a, m) => m.hp > a.hp ? m : a, t2);
        fx("beam", big.x, big.y, 0.8, { r: 40, color: "#ffe07a" });
        s2.fx.push({ kind: "skill", sub: "zone", x: big.x, y: big.y, r: 42, t: -0.3, life: 0.7, color: "#ffe07a" });
        mark([big], "burst", 0.38, 0.6, "#ffe07a");
        later(0.4, big.x, big.y, 0, big.id, "#ffe07a");
        s2.shake = Math.max(s2.shake, 0.2);
        break;
      }
      case "horde": {
        // grave hands hold the pack: an area on the road that hurts and slows for a few seconds
        t2 = packOf(sk.r);
        const pl = sk.pool;
        addPool(s2, def, t2.x, t2.y, sk.r, pl.life, D * 1.9, pl.slow);
        s2.fx.push({ kind: "skill", sub: "rise", x: t2.x, y: t2.y, t: 0, life: pl.life + 0.3, color: "#9dff7a" });
        break;
      }
      case "legion": {
        const mn = sk.minions;
        for (let k = 0; k < mn.n; k++) {
          const d0 = t2.dist + 40 + k * 24;
          spawnAlly(s2, sk.kind === "legion" ? "soldier" : "zombie", d0, mn.life, D, mn.slow ?? 0);
          const p = pathPos(d0);
          s2.fx.push({ kind: "skill", sub: "rise", x: p.x, y: p.y, t: -k * 0.12, life: 0.7, color: sk.kind === "legion" ? "#6ff0e0" : "#9dff7a" });
          s2.fx.push({ kind: "skill", sub: "zone", x: p.x, y: p.y, r: 26, t: -k * 0.12, life: 0.8, color: "#9dff7a" });
        }
        break;
      }
      case "bonearc": {
        // his sword grows and swings, and a rift splits the straight side of the road holding the most monsters
        const all = s2.monsters.filter((m) => m.hp > 0);
        const segOf = (m) => {
          const d = (m.dist % LOOP + LOOP) % LOOP;
          let k = 0;
          while (k < SEGS.length - 1 && SEGS[k + 1].at <= d) k++;
          return k;
        };
        const count = new Map();
        for (const m of all) count.set(segOf(m), (count.get(segOf(m)) ?? 0) + 1);
        const g = SEGS[[...count.entries()].sort((p, q) => q[1] - p[1])[0]?.[0] ?? segOf(t2)];
        const rx = g.x - g.dx * 20, ry = g.y - g.dy * 20, dist = g.len + 40, ang = Math.atan2(g.dy, g.dx);
        const sang = Math.atan2(g.y + g.dy * g.len / 2 - cp.y, g.x + g.dx * g.len / 2 - cp.x);
        const start = 0.5, speed = 1600, w = sk.w, once = new Set();
        fx("bonearc", cp.x, cp.y, start + dist / speed + 0.75, { ang, sang, rx, ry, dist, speed, start, w, seed: Math.random() * 99 });
        s2.strikes.push({ t: start, x: cp.x, y: cp.y, r: 0, dmg: 0, hero: def.id, eff, shake: 0.35 });
        for (let k = 0; k < 8; k++) {
          const a0 = dist * k / 8, a1 = dist * (k + 1) / 8;
          s2.strikes.push({ t: start + a1 / speed, x: rx + g.dx * a0, y: ry + g.dy * a0, r: 0, dmg: D, hero: def.id, eff, once, line: { x2: rx + g.dx * a1, y2: ry + g.dy * a1, w }, boom: "#6ff0e0" });
        }
        break;
      }
      case "shadowstrike": {
        // shadows rise behind several different monsters, spread along the wave, and slash each one
        const list = [...foes].sort((p, q) => q.dist - p.dist), n = Math.min(sk.n, list.length);
        for (let k = 0; k < n; k++) {
          const m = list[Math.floor(k * list.length / n)], d = 0.1 * k;
          s2.fx.push({ kind: "skill", sub: "shadowstrike", x: m.x, y: m.y, mid: m.id, t: -d, life: 0.8, r: 22, color: "#9b6bff", side: k % 2 ? 1 : -1 });
          s2.strikes.push({ t: d + 0.34, x: m.x, y: m.y, r: 0, dmg: D, hero: def.id, eff, target: m.id });
        }
        break;
      }
      case "web":
        fx("web", t2.x, t2.y, 1.6);
        later(0.2, t2.x, t2.y, sk.r);
        break;
      case "archon": {
        // bone hands erupt in a line along the road ahead of the monsters
        for (let k = 0; k < sk.pool.n; k++) {
          const p = pathPos(Math.max(0, t2.dist + 20 - k * 26));
          addPool(s2, def, p.x, p.y, 28, sk.pool.life, D, 0, k * 0.1);
          s2.fx.push({ kind: "skill", sub: "rise", x: p.x, y: p.y, t: -k * 0.1, life: sk.pool.life + 0.3, color: "#b46bff" });
        }
        fx("tide", cp.x, cp.y, 0.9, { r: def.range });
        later(0.35, cp.x, cp.y, def.range);
        s2.shake = Math.max(s2.shake, 0.3);
        break;
      }

      case "shadowrise": {
        // a ring of ghosts haunts the busiest spot of the road
        t2 = packOf(sk.r);
        addPool(s2, def, t2.x, t2.y, sk.r, sk.pool.life, D);
        s2.fx.push({ kind: "skill", sub: "rise", x: t2.x, y: t2.y, t: 0, life: sk.pool.life + 0.3, color: "#9b6bff" });
        break;
      }
      case "domain": {
        const mn = sk.minions;
        for (let k = 0; k < mn.n; k++) {
          const d0 = t2.dist + 36 + k * 22;
          spawnAlly(s2, sk.kind === "domain" ? "shadow" : "wisp", d0, mn.life, sk.kind === "domain" ? D * 0.5 : D);
          const p = pathPos(d0);
          s2.fx.push({ kind: "skill", sub: "rise", x: p.x, y: p.y, t: -k * 0.1, life: 0.7, color: "#9b6bff" });
          if (sk.kind === "shadowrise") s2.fx.push({ kind: "skill", sub: "zone", x: p.x, y: p.y, r: 26, t: -k * 0.1, life: 0.8, color: "#9b6bff" });
        }
        if (sk.kind === "domain") {
          fx("tide", cp.x, cp.y, 0.9, { r: def.range });
          later(0.35, cp.x, cp.y, def.range);
          s2.shake = Math.max(s2.shake, 0.3);
        }
        break;
      }
      case "redo":
        fx("redo", t2.x, t2.y, 0.8);
        later(0.15, t2.x, t2.y, 0, t2.id);
        later(0.45, t2.x, t2.y, 0, t2.id, "#d8ecff");
        break;
      case "pylon": {
        s2.turrets ??= [];
        if (s2.turrets.length >= 6) s2.turrets.shift();
        const p = pathPos(Math.max(0, t2.dist - 30));
        const ox = p.x + (cp.x > p.x ? 26 : -26), oy = p.y + 10;
        s2.turrets.push({ id: s2.nextId++, x: ox, y: oy, life: sk.life, maxLife: sk.life, dmg: D, r: sk.r, hitT: 0.3, hero: def.id, zap: null });
        fx("ring", ox, oy, 0.5, { r: 30, color: "#ffd86b" });
        s2.fx.push({ kind: "skill", sub: "zone", x: ox, y: oy, r: sk.r, t: 0, life: 0.9, color: "#ffd86b" });
        break;
      }
      case "flask": {
        s2.fx.push({ kind: "skill", sub: "flask", x: t2.x, y: t2.y, sx: cp.x, sy: cp.y - 12, t: 0, life: 1.4, r: sk.r, color: "#ff5d73" });
        later(0.45, t2.x, t2.y, sk.r, void 0, "#7dff9a");
        break;
      }
      case "crescent":
        fx("crescent", t2.x, t2.y, 0.7, { color: "#bff6ff" });
        later(0.2, t2.x, t2.y, sk.r);
        break;
      case "seals": {
        const ts = pickN(sk.n);
        const sid = s2.nextId++;
        for (const m of ts) {
          m.sealT = sk.dur;
          m.sealId = sid;
        }
        fx("seals", cp.x, cp.y, sk.dur, { ids: ts.map((m) => m.id) });
        ts.forEach((m, k) => damage(s2, m, D, def, k === 0, k === 0, eff));
        break;
      }
      case "aegis":
        fx("quake", t2.x, t2.y, 0.8);
        fx("ring", t2.x, t2.y, 0.6, { r: sk.r, color: "#9bb8ff" });
        later(0.1, t2.x, t2.y, sk.r, void 0, "#dfe8f5");
        zone(t2.x, t2.y, sk.r, "#9bb8ff", 0.05, 0.8);
        s2.shake = Math.max(s2.shake, 0.3);
        break;
      case "starslash": {
        const weak = foes.reduce((a, m) => m.hp < a.hp ? m : a, t2);
        fx("starslash", weak.x, weak.y, 0.8);
        later(0.35, weak.x, weak.y, 0, weak.id, "#ffe999");
        break;
      }
      case "miasma":
        fx("miasma", t2.x, t2.y, 1.6);
        later(0.25, t2.x, t2.y, sk.r);
        for (const m of inRange(s2, t2.x, t2.y, sk.r)) {
          m.shredT = sk.shred.dur;
          m.shredPct = sk.shred.pct;
        }
        break;
      case "anvil": {
        fx("anvil", cp.x, cp.y, 1);
        buffed(sk.r, "#ff7a2a", true);
        s2.cells.forEach((c, j) => {
          const q = cellCenter(j);
          if ((q.x - cp.x) ** 2 + (q.y - cp.y) ** 2 > sk.r ** 2) return;
          c.units.forEach((u) => u.temper = sk.temper.dur);
        });
        break;
      }
      case "maw": {
        t2 = packOf(sk.r);
        fx("maw", t2.x, t2.y, 1.1);
        mark(inRange(s2, t2.x, t2.y, sk.r), "rift", 0.1, 0.9, "#b46bff");
        for (const m of inRange(s2, t2.x, t2.y, sk.r)) m.dist = Math.max(0, m.dist - (MONSTERS[m.type].boss ? sk.pull / 2 : sk.pull));
        later(0.5, t2.x, t2.y, sk.r, void 0, "#b46bff");
        s2.shake = Math.max(s2.shake, 0.3);
        break;
      }
      case "roar": {
        fx("breath", t2.x, t2.y, 0.8);
        fx("howl", cp.x, cp.y, 0.8, { color: "#ff6b2b" });
        later(0.3, t2.x, t2.y, sk.r);
        for (const m of inRange(s2, t2.x, t2.y, sk.r + 20)) m.fearT = MONSTERS[m.type].boss ? sk.fear / 2 : sk.fear;
        s2.shake = Math.max(s2.shake, 0.35);
        break;
      }
      case "stasis":
        t2 = packOf(sk.r);
        fx("stasis", t2.x, t2.y, 1.6);
        mark(inRange(s2, t2.x, t2.y, sk.r), "clock", 0.1, 1.5, "#7fd0ff");
        for (const m of inRange(s2, t2.x, t2.y, sk.r)) m.stunT = Math.max(m.stunT, MONSTERS[m.type].boss ? sk.stun / 2 : sk.stun);
        s2.strikes.push({ t: 1.2, x: t2.x, y: t2.y, r: sk.r, dmg: D, hero: def.id, eff: {}, boom: "#bfe8ff" });
        break;
      case "fist": {
        const pack = foes.reduce((best, m) => {
          const n = foes.filter((o) => (o.x - m.x) ** 2 + (o.y - m.y) ** 2 < sk.r * sk.r).length;
          return n > best.n ? { m, n } : best;
        }, { m: t2, n: 0 }).m;
        s2.fx.push({ kind: "skill", sub: "fist", x: pack.x, y: pack.y, t: 0, life: 1, r: sk.r, color: "#ffd84a" });
        later(0.45, pack.x, pack.y, sk.r, void 0, "#ffd84a");
        const bosses = s2.monsters.filter((m) => m.hp > 0 && MONSTERS[m.type].boss);
        const big = bosses.length ? bosses.reduce((a, m) => m.hp > a.hp ? m : a) : foes.reduce((a, m) => m.hp > a.hp ? m : a, t2);
        if (big && big !== pack) {
          s2.fx.push({ kind: "skill", sub: "fist", x: big.x, y: big.y, t: -0.45, life: 1, r: 45, color: "#ffb03a" });
          s2.strikes.push({ t: 0.9, x: big.x, y: big.y, r: 0, dmg: base * sk.bossMult, hero: def.id, eff: { stun: sk.stun }, target: big.id, boom: "#ffb03a" });
        }
        s2.shake = Math.max(s2.shake, 0.5);
        break;
      }
      case "rewind": {
        s2.flash = { color: "rgba(255,231,160,", t: 0.35 };
        for (const m of s2.monsters) m.dist = Math.max(0, m.dist - (MONSTERS[m.type].boss ? sk.push / 2 : sk.push));
        s2.waveT += sk.delay;
        fx("rewind", cp.x, cp.y, 1.2, { r: def.range });
        mark(s2.monsters.filter((m) => m.hp > 0), "rewind", 0, 1, "#ffd86a");
        t2 = packOf(sk.r);
        fx("claw", t2.x, t2.y, 0.9, { r: sk.r, gold: true });
        later(0.4, t2.x, t2.y, sk.r, void 0, "#ffe7a0");
        s2.fx.push({ kind: "text", x: cp.x, y: cp.y - 52, t: 0, life: 1.2, text: `+${sk.delay}s`, color: "#ffe7a0" });
        break;
      }
      case "claw": {
        t2 = packOf(sk.r);
        fx("claw", t2.x, t2.y, 0.9);
        later(0.4, t2.x, t2.y, sk.r, void 0, "#ff4a3a");
        mark(inRange(s2, t2.x, t2.y, sk.r), "slash", 0.4, 0.6, "#ff4a3a");
        for (const m of s2.monsters) {
          m.slowPct = Math.max(m.slowPct, MONSTERS[m.type].boss ? 0.2 : 0.4);
          m.slowT = Math.max(m.slowT, 2.5);
        }
        s2.flash = { color: "rgba(255,90,60,", t: 0.3 };
        s2.shake = Math.max(s2.shake, 0.6);
        break;
      }
      case "swords": {
        const ts = pickN(sk.n, true);
        const pts = ts.map((m, k) => {
          const delay = 0.55 + k * 0.06;
          later(delay, m.x, m.y, 0, m.id, k % 3 === 0 ? "#c8d8ff" : void 0);
          return [m.x, m.y, delay];
        });
        s2.fx.push({ kind: "skill", sub: "swords", x: cp.x, y: cp.y - 10, t: 0, life: 0.55 + sk.n * 0.06 + 0.25, pts, color: "#c8d8ff" });
        break;
      }
      case "bananas": {
        const ts = pickN(sk.n, true);
        const pts = ts.map((m, k) => {
          const delay = 0.35 + k * 0.07;
          later(delay, m.x, m.y, 0, m.id, k % 2 ? void 0 : "#ffd83a");
          mark([m], "burst", delay, 0.5, "#ffd83a");
          return [m.x, m.y, delay];
        });
        s2.fx.push({ kind: "skill", sub: "bananas", x: cp.x, y: cp.y - 12, t: 0, life: 0.35 + sk.n * 0.07 + 0.15, pts, color: "#ffd83a" });
        s2.peels ??= [];
        const seen = /* @__PURE__ */ new Set();
        for (const m of ts) {
          if (seen.has(m.id) || seen.size >= 3) continue;
          seen.add(m.id);
          const d = m.dist + 22, p = pathPos(d);
          s2.peels.push({ id: s2.nextId++, dist: d, x: p.x, y: p.y, life: sk.peel.life, stun: sk.peel.stun, rot: Math.random() * 6, delay: 0.5 });
        }
        if (s2.peels.length > 9) s2.peels.splice(0, s2.peels.length - 9);
        break;
      }
      case "bubbletrap": {
        const pack = foes.reduce((best, m) => {
          const n = foes.filter((o) => (o.x - m.x) ** 2 + (o.y - m.y) ** 2 < sk.r * sk.r).length;
          return n > best.n ? { m, n } : best;
        }, { m: t2, n: 0 }).m;
        const ts = inRange(s2, pack.x, pack.y, sk.r).sort((p, q) => q.dist - p.dist).slice(0, sk.n);
        ts.forEach((m, k) => {
          const d = MONSTERS[m.type].boss ? sk.dur / 2 : sk.dur;
          m.liftT = d;
          m.liftMax = d;
          later(d, m.x, m.y, 0, m.id, k === 0 ? "#bfe8ff" : void 0);
        });
        fx("bubbletrap", pack.x, pack.y, sk.dur + 0.35, { r: sk.r, ids: ts.map((m) => m.id), color: "#bfe8ff" });
        break;
      }
      case "overcharge": {
        const ang = Math.atan2(t2.y - cp.y, t2.x - cp.x), L = 720;
        const ex = cp.x + Math.cos(ang) * L, ey = cp.y + Math.sin(ang) * L;
        s2.fx.push({ kind: "skill", sub: "overcharge", x: cp.x + Math.cos(ang) * 14, y: cp.y - 4 + Math.sin(ang) * 14, ex, ey, t: 0, life: 1.05, r: sk.w, color: "#6ff7ff" });
        s2.strikes.push({ t: 0.5, x: cp.x, y: cp.y, r: 0, dmg: D, hero: def.id, eff, line: { x2: ex, y2: ey, w: sk.w }, boom: "#bff" });
        s2.shake = Math.max(s2.shake, 0.2);
        break;
      }
      case "slippers": {
        const ts = [...foes].sort((p, q) => q.hp - p.hp).slice(0, sk.n);
        while (ts.length && ts.length < sk.n) ts.push(ts[ts.length % ts.length]);
        const pts = ts.map((m, k) => {
          const delay = 0.4 + k * 0.12;
          later(delay, m.x, m.y, 0, m.id, "#ff9a3a");
          mark([m], "burst", delay, 0.55, "#ff9a3a");
          return [m.x, m.y, delay];
        });
        s2.fx.push({ kind: "skill", sub: "slippers", x: cp.x + 10, y: cp.y - 14, t: 0, life: 0.4 + sk.n * 0.12 + 0.1, pts, color: "#ff9a3a" });
        break;
      }
      case "bigspit": {
        const pack = foes.reduce((best, m) => {
          const n = foes.filter((o) => (o.x - m.x) ** 2 + (o.y - m.y) ** 2 < sk.r * sk.r).length;
          return n > best.n ? { m, n } : best;
        }, { m: t2, n: 0 }).m;
        fx("bigspit", pack.x, pack.y, 1.1, { r: sk.r, color: "#8fdcff" });
        later(0.45, pack.x, pack.y, sk.r, void 0, "#bfe8ff");
        break;
      }
      case "giantshuriken": {
        // flies along the road from the front of the wave all the way around, hitting each monster once
        const lead = s2.monsters.filter((m) => m.hp > 0).reduce((a, m) => !a || m.dist > a.dist ? m : a, null) ?? t2;
        const start = lead.dist + 30;
        s2.blades ??= [];
        s2.blades.push({ sx: cp.x + 10, sy: cp.y - 12, t: 0, fly: 0.3, dist: start, end: start - LOOP, speed: LOOP / 1.6, dmg: D, hero: def.id, eff, hit: new Set(), spin: 0 });
        s2.shake = Math.max(s2.shake, 0.2);
        break;
      }
      case "giantstaff": {
        // the staff appears in the sky over the biggest group of monsters, grows, and slams straight down on it
        const all = s2.monsters.filter((m) => m.hp > 0), R = sk.r;
        let best = t2, bn = -1, roomy = null, rn = -1;
        for (const m of all) {
          let n = 0;
          for (const o of all) if ((o.x - m.x) ** 2 + (o.y - m.y) ** 2 < R * R) n++;
          if (n > bn) bn = n, best = m;
          // prefer a spot with space above it, so the whole staff can be seen
          if (m.y > 300 && n > rn) rn = n, roomy = m;
        }
        if (roomy && rn >= bn * 0.6) best = roomy;
        s2.fx.push({ kind: "skill", sub: "giantstaff", x: best.x, y: best.y, t: 0, life: 1.4, r: R, color: "#ffcf4a" });
        s2.strikes.push({ t: 0.66, x: best.x, y: best.y, r: R, dmg: D, hero: def.id, eff, stun: sk.stun, shake: 0.45, boom: "#ffcf4a" });
        break;
      }
      case "missilestorm": {
        const ts = pickN(sk.n, true);
        const pts = ts.map((m, k) => {
          const delay = 0.55 + k * 0.07;
          s2.strikes.push({ t: delay, x: m.x, y: m.y, r: sk.r, dmg: D, hero: def.id, eff, target: m.id, boom: "#ff9a3a" });
          return [m.x, m.y, delay];
        });
        s2.fx.push({ kind: "skill", sub: "missiles", x: cp.x + 8, y: cp.y - 14, t: 0, life: 0.55 + sk.n * 0.07 + 0.1, pts, color: "#ff9a3a" });
        s2.shake = Math.max(s2.shake, 0.25);
        break;
      }
      case "daybreak": {
        s2.flash = { color: "rgba(255,240,190,", t: 0.45 };
        s2.shake = Math.max(s2.shake, 0.3);
        for (const m of s2.monsters.slice(0, 10)) s2.fx.push({ kind: "skill", sub: "beam", x: m.x, y: m.y, t: 0, life: 0.8, r: 22, color: "#fff3c0" });
        for (const m of [...s2.monsters]) damage(s2, m, D, def, MONSTERS[m.type].boss === true, true, eff);
        break;
      }
      case "sunrise": {
        // a sun rises over the middle of the map and sends a ray of light to every monster
        const SX = BW / 2, SY = 135, all = s2.monsters.filter((m) => m.hp > 0);
        fx("sunrise", SX, SY, 1.5, { ids: all.map((m) => m.id), hx: cp.x, hy: cp.y });
        all.forEach((m, k) => s2.strikes.push({ t: 0.55 + (k % 6) * 0.03, x: m.x, y: m.y, r: 0, dmg: D, hero: def.id, eff, target: m.id, boom: "#ffe07a" }));
        s2.strikes.push({ t: 0.55, x: SX, y: SY, r: 0, dmg: 0, hero: def.id, eff: {}, shake: 0.3 });
        break;
      }
      case "edict": {
        // a golden seal opens over her, then a wall of light sweeps the map from left to right
        const x0 = -30, x1 = BW + 30, t0 = 0.45, dur = 0.9;
        fx("edict", cp.x, cp.y, t0 + dur + 0.5, { x0, x1, t0, dur });
        for (const m of s2.monsters) if (m.hp > 0) s2.strikes.push({ t: t0 + dur * Math.max(0, Math.min(1, (m.x - x0) / (x1 - x0))), x: m.x, y: m.y, r: 0, dmg: D, hero: def.id, eff, target: m.id, boom: "#fff3c0" });
        s2.strikes.push({ t: t0, x: cp.x, y: cp.y, r: 0, dmg: 0, hero: def.id, eff: {}, shake: 0.25 });
        break;
      }
      case "cataclysm": {
        const ts = pickN(sk.n, true);
        fx("thunder", cp.x, cp.y, 1.3, { pts: ts.flatMap((m) => [m.x, m.y]) });
        ts.forEach((m, k) => damage(s2, m, D, def, k < 3, true, eff));
        for (const m of s2.monsters) {
          m.slowPct = Math.max(m.slowPct, MONSTERS[m.type].boss ? 0.2 : 0.4);
          m.slowT = Math.max(m.slowT, 2);
        }
        s2.flash = { color: "rgba(200,230,255,", t: 0.3 };
        s2.shake = Math.max(s2.shake, 0.4);
        break;
      }
      case "howl": {
        fx("howl", cp.x, cp.y, 1);
        buffed(sk.r, "#ff8a3a");
        s2.cells.forEach((c, j) => {
          const q = cellCenter(j);
          if ((q.x - cp.x) ** 2 + (q.y - cp.y) ** 2 > sk.r ** 2) return;
          c.units.forEach((u) => {
            u.haste = sk.haste.dur;
            u.hasteP = sk.haste.pct;
          });
        });
        break;
      }
    }
  }
  // an area a skill leaves on the road: every 0.5 s it hurts (and maybe slows) every monster inside
  function addPool(s2, def, x, y, r, life, dmg, slow = 0, delay = 0) {
    s2.pools ??= [];
    s2.pools.push({ def, x, y, r, life, dmg, slow, tick: delay + 0.15 });
  }
  function updatePools(s2, dt) {
    if (!s2.pools?.length) return;
    for (const p of s2.pools) {
      p.life -= dt;
      p.tick -= dt;
      if (p.tick > 0) continue;
      p.tick += 0.5;
      inRange(s2, p.x, p.y, p.r).forEach((m, k) => damage(s2, m, p.dmg, p.def, k === 0, false, p.slow ? { slow: { pct: p.slow, dur: 0.7 } } : void 0));
    }
    s2.pools = s2.pools.filter((p) => p.life > 0);
  }
  function spawnAlly(s2, kind, dist, life, dmg, slow = 0) {
    if (s2.allies.length >= 12) s2.allies.shift();
    const p = pathPos(dist);
    s2.allies.push({ id: s2.nextId++, kind, dist, x: p.x, y: p.y, dir: -p.dir, life, maxLife: life, dmg, slow, hitT: 0 });
  }
  var ALLY_EFF_DEF = HERO_BY_ID["acolyte"];
  function updateAllies(s2, dt) {
    if (!s2.allies.length) return;
    for (const a of s2.allies) {
      a.life -= dt;
      a.dist -= (a.kind === "zombie" ? 28 : a.kind === "wisp" ? 40 : 46) * dt;
      const p = pathPos(a.dist);
      a.x = p.x;
      a.y = p.y;
      a.dir = -p.dir;
      a.hitT -= dt;
      if (a.hitT > 0) continue;
      const near = s2.monsters.filter((m) => m.hp > 0 && (m.x - a.x) ** 2 + (m.y - a.y) ** 2 < 22 * 22);
      if (!near.length) continue;
      a.hitT = 0.4;
      near.forEach((m, k) => damage(
        s2,
        m,
        a.dmg,
        ALLY_EFF_DEF,
        k === 0,
        false,
        { slow: a.slow ? { pct: a.slow, dur: 0.6 } : void 0 }
      ));
      s2.fx.push({ kind: "spark", x: a.x, y: a.y - 6, t: 0, life: 0.25, color: a.kind === "zombie" ? "#9dff7a" : a.kind === "wisp" || a.kind === "shadow" ? "#b48cff" : "#6ff0e0" });
    }
    s2.allies = s2.allies.filter((a) => {
      if (a.life > 0) return true;
      s2.fx.push({ kind: "boom", x: a.x, y: a.y, t: 0, life: 0.35, r: 14, color: "#d8ffe8" });
      return false;
    });
  }
  function updateTurrets(s2, dt) {
    if (!s2.turrets?.length) return;
    for (const tu of s2.turrets) {
      tu.life -= dt;
      tu.hitT -= dt;
      if (tu.zap) tu.zap.t -= dt;
      if (tu.hitT > 0) continue;
      const near = inRange(s2, tu.x, tu.y, tu.r);
      if (!near.length) continue;
      const m = near.reduce((a, b) => b.dist > a.dist ? b : a);
      tu.hitT = 0.5;
      tu.zap = { x: m.x, y: m.y, t: 0.15 };
      damage(s2, m, tu.dmg, HERO_BY_ID[tu.hero], true, false, {});
      s2.fx.push({ kind: "spark", x: m.x, y: m.y, t: 0, life: 0.25, color: "#ffd86b" });
    }
    s2.turrets = s2.turrets.filter((tu) => {
      if (tu.life > 0) return true;
      s2.fx.push({ kind: "boom", x: tu.x, y: tu.y, t: 0, life: 0.35, r: 16, color: "#ffd86b" });
      return false;
    });
  }
  function updateBlades(s2, dt) {
    if (!s2.blades?.length) return;
    for (const b of s2.blades) {
      b.t += dt;
      b.spin += dt * 24;
      if (b.t < b.fly) continue;
      const prev = b.dist;
      b.dist = Math.max(b.end, b.dist - b.speed * dt);
      const p = pathPos(b.dist);
      b.x = p.x;
      b.y = p.y;
      const def = HERO_BY_ID[b.hero];
      for (const m of s2.monsters) {
        if (m.hp <= 0 || b.hit.has(m.id)) continue;
        // monster dist taken modulo the loop so laps do not matter
        let d = m.dist - b.dist;
        d = ((d % LOOP) + LOOP) % LOOP;
        const sweep = prev - b.dist + 18;
        if (d < sweep || LOOP - d < 18) {
          b.hit.add(m.id);
          s2.aoeHit = true;
          damage(s2, m, b.dmg, def, b.hit.size <= 6, true, b.eff);
          s2.aoeHit = false;
          if (s2.fx.length < 110) s2.fx.push({ kind: "spark", x: m.x, y: m.y, t: 0, life: 0.3, color: "#e6eef8" });
        }
      }
    }
    s2.blades = s2.blades.filter((b) => b.dist > b.end);
  }
  function updatePeels(s2, dt) {
    if (!s2.peels?.length) return;
    for (const pl of s2.peels) {
      if (pl.delay > 0) {
        pl.delay -= dt;
        continue;
      }
      pl.life -= dt;
      if (pl.life <= 0) continue;
      const m = s2.monsters.find((mm) => mm.hp > 0 && mm.trait !== "flying" && !(mm.stunT > 0) && !(mm.liftT > 0) && Math.abs(mm.dist - pl.dist) < 10);
      if (!m) continue;
      m.stunT = Math.max(m.stunT, MONSTERS[m.type].boss ? pl.stun / 2 : pl.stun);
      m.slipT = 0.5;
      pl.life = 0;
      s2.fx.push({ kind: "text", x: m.x, y: m.y - 26, t: 0, life: 0.8, text: "slip!", color: "#ffd83a" });
      s2.fx.push({ kind: "spark", x: m.x, y: m.y, t: 0, life: 0.3, color: "#ffd83a" });
    }
    s2.peels = s2.peels.filter((p) => p.life > 0);
  }
  function countFactions(s2) {
    let necro = 0, holy = 0, wild = 0;
    for (const c of s2.cells) for (const u of c.units) {
      const f = factionOf(u.hero);
      if (f === "necro") necro++;
      else if (f === "holy") holy++;
      else if (f === "wild") wild++;
    }
    const was = s2.fac;
    if (necro >= FACTIONS.necro.need && was.necro < FACTIONS.necro.need) {
      toast(s2, "Necro bonus active: the dead rise for you");
      snd(s2, "faction");
    }
    if (holy >= FACTIONS.holy.need && was.holy < FACTIONS.holy.need) {
      toast(s2, "Holy bonus active: +20% boss damage");
      snd(s2, "faction");
    }
    if (wild >= FACTIONS.wild.need && (was.wild ?? 0) < FACTIONS.wild.need) {
      toast(s2, "Wild bonus active: +15% attack speed");
      snd(s2, "faction");
    }
    s2.fac = { necro, holy, wild };
  }
  function runStrikes(s2, dt) {
    if (!s2.strikes.length) return;
    const keep = [];
    for (const k of s2.strikes) {
      k.t -= dt;
      if (k.t > 0) {
        keep.push(k);
        continue;
      }
      const def = HERO_BY_ID[k.hero];
      if (k.target !== void 0) {
        const m = s2.monsters.find((mm) => mm.id === k.target);
        if (m) {
          if (k.r) area(s2, m.x, m.y, k.r, k.dmg, def, k.eff);
          else damage(s2, m, k.dmg, def, true, true, k.eff);
          if (k.boom) s2.fx.push({ kind: "boom", x: m.x, y: m.y, t: 0, life: 0.4, r: k.r || 40, color: k.boom });
        }
      } else if (k.line) {
        const { x2, y2, w } = k.line, vx = x2 - k.x, vy = y2 - k.y, L2 = vx * vx + vy * vy || 1;
        let shown = 0;
        for (const m of [...s2.monsters]) {
          if (m.hp <= 0) continue;
          const q = Math.max(0, Math.min(1, ((m.x - k.x) * vx + (m.y - k.y) * vy) / L2));
          const dx = m.x - (k.x + vx * q), dy = m.y - (k.y + vy * q);
          if (dx * dx + dy * dy > (w + (MONSTERS[m.type].size ?? 10)) ** 2) continue;
          if (k.once) {
            if (k.once.has(m.id)) continue;
            k.once.add(m.id);
          }
          s2.aoeHit = true;
          damage(s2, m, k.dmg, def, shown < 4, true, k.eff);
          s2.aoeHit = false;
          shown++;
          if (k.boom) s2.fx.push({ kind: "spark", x: m.x, y: m.y, t: 0, life: 0.3, color: k.boom });
        }
      } else {
        area(s2, k.x, k.y, k.r, k.dmg, def, k.eff);
        if (k.boom) s2.fx.push({ kind: "boom", x: k.x, y: k.y, t: 0, life: 0.45, r: k.r, color: k.boom });
        if (k.stun)
          for (const m of inRange(s2, k.x, k.y, k.r)) m.stunT = Math.max(m.stunT, (MONSTERS[m.type].boss ? k.stun / 2 : k.stun) * (m.trait === "steadfast" ? 0.5 : 1));
        if (k.shake) s2.shake = Math.max(s2.shake, k.shake);
      }
    }
    s2.strikes = keep;
  }
  function hit(s2, p, target) {
    const def = HERO_BY_ID[p.hero];
    damage(s2, target, p.dmg, def, true, p.crit);
    // heroes with an attack sheet show its impact frames instead of the drawn hit effects
    const sheetHit = !!ATTACK_SIZE[def.id];
    if (sheetHit) s2.fx.push({ kind: "atk", hero: def.id, x: target.x, y: target.y - 4, t: 0, life: 0.34, size: attackHitSize(def) * fxTier(def.id).atk * (p.big ? 1.3 : 1) });
    else vfx(s2, { k: "hit", x: target.x, y: target.y, color: projColor(p.kind), crit: p.crit, big: !!p.big || def.rarity >= 3 });
    if (!sheetHit && p.kind === "fin") s2.fx.push({ kind: "skill", sub: "bite", x: target.x, y: target.y - 4, t: 0, life: 0.6, r: def.splash ?? 40, color: "#5ab8ff" });
    if (!sheetHit && p.kind === "bolt") s2.fx.push({ kind: "skill", sub: "zaphit", x: target.x, y: target.y, t: 0, life: 0.3, r: def.rarity >= 4 ? 30 : 22, color: "#2a9cff" });
    if (def.splash) {
      if (!sheetHit && p.kind !== "fin") s2.fx.push({ kind: "boom", x: target.x, y: target.y, t: 0, life: 0.35, r: def.splash, color: projColor(p.kind) });
      const r2 = def.splash * def.splash;
      for (const m of s2.monsters) {
        if (m === target) continue;
        const dx = m.x - target.x, dy = m.y - target.y;
        if (dx * dx + dy * dy <= r2) {
          s2.aoeHit = true;
          damage(s2, m, p.dmg * 0.7, def, false);
          s2.aoeHit = false;
        }
      }
    } else if (!sheetHit) {
      s2.fx.push({ kind: "spark", x: target.x, y: target.y, t: 0, life: 0.25, color: projColor(p.kind) });
    }
    if (def.chain) {
      let from = target;
      const hitIds = /* @__PURE__ */ new Set([target.id]);
      let d = p.dmg;
      for (let k = 0; k < def.chain; k++) {
        d *= 0.8;
        let next = null, bd = 130 * 130;
        for (const m of s2.monsters) {
          if (hitIds.has(m.id) || m.hp <= 0) continue;
          const dx = m.x - from.x, dy = m.y - from.y, dd = dx * dx + dy * dy;
          if (dd < bd) {
            bd = dd;
            next = m;
          }
        }
        if (!next) break;
        hitIds.add(next.id);
        s2.fx.push({ kind: "spark", x: next.x, y: next.y, t: 0, life: 0.3, color: projColor(p.kind) });
        if (p.kind === "bolt") {
          s2.fx.push({ kind: "skill", sub: "zap", x: from.x, y: from.y, x2: next.x, y2: next.y, t: 0, life: 0.28, seed: next.id, color: "#2a9cff" });
          s2.fx.push({ kind: "skill", sub: "zaphit", x: next.x, y: next.y, t: 0, life: 0.26, r: 16, color: "#2a9cff" });
        }
        damage(s2, next, d, def, false);
        from = next;
      }
    }
  }
  function projColor(kind) {
    return {
      slash: "#e8f1ff",
      spark: "#ffd84a",
      skull: "#9dff9a",
      arrow: "#b7ff7a",
      rune: "#6fd2ff",
      chain: "#c08bff",
      moon: "#ff5d73",
      ice: "#9ff0ff",
      spirit: "#ff9a3c",
      shade: "#b46bff",
      star: "#fff3a0",
      scythe: "#e6d4ff",
      fang: "#e8f1ff",
      rock: "#b9b59a",
      fire: "#ff8a2a",
      holy: "#ffe07a",
      bolt: "#5ab8ff",
      fin: "#7fd8ff",
      cleave: "#6ff0e0",
      rot: "#9dff7a",
      venom: "#7dff9a",
      flask: "#ff5d73",
      fist: "#ffd84a",
      banana: "#ffd83a",
      slipper: "#ff9ec4",
      staff: "#ffcf4a",
      spit: "#8fdcff",
      shuriken: "#e6eef8",
      bubble: "#bfe8ff",
      plasma: "#6ff7ff",
      rocket: "#ff9a3a",
      sword: "#c8d8ff"
    }[kind] ?? "#fff";
  }
  function fmt(n) {
    if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
    if (n >= 1e4) return Math.round(n / 1e3) + "K";
    if (n >= 1e3) return (n / 1e3).toFixed(1) + "K";
    return String(Math.round(n));
  }
  function update(s2, dt) {
    if (s2.over || !s2.started) return;
    s2.time += dt;
    if (s2.toast) {
      s2.toast.t -= dt;
      if (s2.toast.t <= 0) s2.toast = null;
    }
    if (s2.banner && (s2.banner.t += dt) > s2.banner.life) s2.banner = null;
    if (!s2.banner && s2.bannerQ.length) {
      const b = s2.bannerQ.shift();
      s2.banner = { ...b, t: 0, life: 1.6 };
    }
    if (s2.flash && (s2.flash.t -= dt) <= 0) s2.flash = null;
    if (s2.shake > 0) s2.shake -= dt;
    if (!s2.tutorial) s2.waveT -= dt;
    if (s2.waveT <= 0) startWave(s2);
    if (s2.spawnLeft > 0) {
      s2.spawnT -= dt;
      if (s2.spawnT <= 0) {
        spawn(s2, normalType(s2));
        s2.spawnLeft--;
        s2.spawnT = CFG.spawnInterval;
      }
    }
    for (const m of s2.monsters) {
      if (m.dotT > 0) {
        m.dotT -= dt;
        m.hp -= m.dotDps * dt;
      }
      if (m.mv) bossTick(s2, m, dt);
      const rg = MONSTERS[m.type].regen;
      if (rg && m.hp > 0) m.hp = Math.min(m.maxHp, m.hp + m.maxHp * rg * dt);
      if (m.hitFlash > 0) m.hitFlash -= dt;
      let sp = m.speed;
      if (m.shredT > 0) m.shredT -= dt;
      if (m.sealT > 0) m.sealT -= dt;
      if (m.slipT > 0) m.slipT -= dt;
      if (m.liftT > 0) {
        m.liftT -= dt;
        sp = 0;
      } else if (m.fearT > 0) {
        m.fearT -= dt;
        sp = -m.speed * 0.8;
        if (m.dist + sp * dt < 0) sp = 0;
      } else if (m.stunT > 0) {
        m.stunT -= dt;
        sp = 0;
      } else if (m.slowT > 0) {
        m.slowT -= dt;
        sp *= 1 - m.slowPct;
      }
      m.dist += sp * dt;
      const p = pathPos(m.dist);
      m.x = p.x;
      m.y = p.y;
      m.dir = p.dir;
    }
    countFactions(s2);
    // damage already flying at each monster, so heroes don't all pile onto one that is about to die
    const incoming = new Map();
    for (const p of s2.projs) incoming.set(p.target, (incoming.get(p.target) ?? 0) + p.dmg);
    s2.cells.forEach((c, i) => {
      if (c.burnT > 0) c.burnT -= dt;
      if (c.blindT > 0) c.blindT -= dt;
      if (!c.units.length) {
        if (c.dazeT > 0) c.dazeT -= dt;
        return;
      }
      const def = HERO_BY_ID[c.units[0].hero];
      const cp = cellCenter(i);
      const spd = 1 + HERO_LEVEL_SPEED * (s2.heroLv[def.id] || 0);
      if (c.dazeT > 0 && (c.dazeT -= dt) > 0) {
        for (const u of c.units) {
          if (u.anim > 0) u.anim -= dt * spd;
          if (u.cast > 0) u.cast -= dt;
        }
        return;
      }
      for (const u of c.units) {
        if (u.anim > 0) u.anim -= dt * spd;
        if (u.pop && u.pop > 0) u.pop -= dt;
        if (u.cast > 0) u.cast -= dt;
        if (u.haste > 0) u.haste -= dt;
        if (u.temper > 0) u.temper -= dt;
        if (u.skillAt > 0 && (u.skillAt -= dt) <= 0) {
          // the sprite reached its release pose: the skill fires now
          const tg = findTarget(s2, cp.x, cp.y, c.blindT > 0 ? def.range * 0.5 : def.range);
          if (tg) {
            s2.temperNow = u.skillTemper ?? 1;
            castSkill(s2, i, def, tg);
            s2.temperNow = 1;
          } else u.mana = 100;
        }
        u.cd -= c.burnT > 0 ? dt * 0.5 : dt;
        if (u.cd > 0) continue;
        const t2 = findAttackTarget(s2, cp.x, cp.y, c.blindT > 0 ? def.range * 0.5 : def.range, incoming);
        if (!t2) {
          u.cd = 0.05;
          continue;
        }
        u.cd = 1 / (rateOf(s2, def) * (u.haste > 0 ? 1 + (u.hasteP ?? 0.25) : 1));
        u.anim = 0.18;
        {
          const dx = t2.x - cp.x, dy = t2.y - cp.y, dl = Math.hypot(dx, dy) || 1;
          u.ax = dx / dl;
          u.ay = dy / dl;
        }
        const sprite = SPRITE_HEROES[def.id], wait = sprite ? hitDelay(u) : 0;
        // melee swipe beside the hero (heroes with an attack sheet throw their slash instead)
        if (!ATTACK_SIZE[def.id] && ["slash", "cleave", "moon", "scythe", "fang", "fist", "sword"].includes(def.proj)) {
          const e = { k: "swipe", x: cp.x + u.ax * 14, y: cp.y + u.ay * 14, ax: u.ax, ay: u.ay, color: def.projCol ?? projColor(def.proj) };
          if (wait > 0) (s2.later ??= []).push({ t: wait, e });
          else vfx(s2, e);
        }
        u.mana += 100 / (rateOf(s2, def) * def.skill.every);
        if (u.mana >= 100) {
          u.mana = 0;
          u.cast = castTime(def.id);
          vfx(s2, { k: "charge", cell: i, color: RARITIES[def.rarity].glow });
          if (def.rarity >= 3) vfx(s2, { k: "cutin", hero: def.id });
          if (sprite) {
            // the skill waits for the release pose of the sheet
            u.skillAt = skillDelay();
            u.skillTemper = u.temper > 0 ? 1.25 : 1;
            continue;
          }
          s2.temperNow = u.temper > 0 ? 1.25 : 1;
          castSkill(s2, i, def, t2);
          s2.temperNow = 1;
          continue;
        }
        let d = def.dmg * dmgMult(s2, def) * (u.temper > 0 ? 1.25 : 1);
        let crit = false;
        if (def.crit && Math.random() < def.crit.chance) {
          d *= def.crit.mult;
          crit = true;
        }
        if (def.critStack) {
          if (Math.random() < (u.critBuild ?? 0)) {
            d *= def.critStack.mult;
            crit = true;
            u.critBuild = 0;
          } else u.critBuild = Math.min(def.critStack.max, (u.critBuild ?? 0) + def.critStack.per);
        }
        if (def.twin) {
          d *= 0.6;
          const lp = sprite ? launchPoint(s2, i, u, cp) : { x: cp.x + 8, y: cp.y - 4 };
          s2.projs.push({ id: s2.nextId++, kind: def.proj, col: def.projCol, x: lp.x, y: lp.y + 6, target: t2.id, hero: def.id, dmg: d, crit, speed: def.projSpeed * 0.92, age: 0, wait: wait + 0.06 });
        }
        const lp = sprite && def.proj !== "star" ? launchPoint(s2, i, u, cp) : null;
        const sx = def.proj === "star" ? t2.x - 40 : lp ? lp.x : cp.x, sy = def.proj === "star" ? t2.y - 260 : lp ? lp.y : cp.y - 10;
        s2.projs.push({
          id: s2.nextId++,
          kind: def.proj,
          col: def.projCol,
          x: sx,
          y: sy,
          target: t2.id,
          hero: def.id,
          dmg: d,
          crit,
          speed: def.projSpeed,
          age: 0,
          wait
        });
        incoming.set(t2.id, (incoming.get(t2.id) ?? 0) + d * (def.twin ? 2 : 1));
      }
    });
    // swipes held back for a sprite's hit frame
    if (s2.later?.length) s2.later = s2.later.filter((l) => {
      if ((l.t -= dt) > 0) return true;
      vfx(s2, l.e);
      return false;
    });
    runStrikes(s2, dt);
    updateAllies(s2, dt);
    updatePools(s2, dt);
    updateTurrets(s2, dt);
    updatePeels(s2, dt);
    updateBlades(s2, dt);
    const byId = new Map(s2.monsters.map((m) => [m.id, m]));
    s2.projs = s2.projs.filter((p) => {
      if (p.wait > 0) {
        // still in the hero's hand until the hit frame; pick a new target if this one died
        if ((p.wait -= dt) > 0) return true;
        const was = byId.get(p.target);
        if (!was || was.hp <= 0) {
          const nt = findTarget(s2, p.x, p.y, 320);
          if (!nt) return false;
          p.target = nt.id;
        }
      }
      let t2 = byId.get(p.target);
      p.age += dt;
      if (!t2 || t2.hp <= 0) {
        // the target died in flight: turn to the closest monster, or finish the flight where it fell
        t2 = nearestFoe(s2, p.lx ?? p.x, p.ly ?? p.y, 90);
        if (t2) p.target = t2.id;
        else {
          if (p.lx === void 0) return false;
          const dx = p.lx - p.x, dy = p.ly - p.y, d = Math.hypot(dx, dy), step2 = p.speed * dt;
          if (d <= step2 + 8) {
            if (ATTACK_SIZE[p.hero]) s2.fx.push({ kind: "atk", hero: p.hero, x: p.lx, y: p.ly - 4, t: 0, life: 0.34, size: attackHitSize(HERO_BY_ID[p.hero]) * fxTier(p.hero).atk * 0.8 });
            return false;
          }
          p.x += dx / d * step2;
          p.y += dy / d * step2;
          return p.age < 3;
        }
      }
      p.lx = t2.x;
      p.ly = t2.y;
      const dx = t2.x - p.x, dy = t2.y - p.y, d = Math.hypot(dx, dy), step2 = p.speed * dt;
      if (d <= step2 + 8) {
        hit(s2, p, t2);
        return false;
      }
      p.x += dx / d * step2;
      p.y += dy / d * step2;
      return p.age < 3;
    });
    const splits = [];
    s2.monsters = s2.monsters.filter((m) => {
      if (m.hp > 0) return true;
      const def = MONSTERS[m.type];
      if (m.trait === "split" && !m.child) {
        for (const off of [-10, 10]) {
          const d2 = Math.max(0, m.dist + off), q = pathPos(d2);
          splits.push({ ...m, id: s2.nextId++, trait: null, child: true, hp: m.maxHp * 0.35, maxHp: m.maxHp * 0.35, dist: d2, x: q.x, y: q.y, elite: false, dotT: 0, stunT: 0.3, hitFlash: 0 });
        }
        if (s2.fx.length < 130) s2.fx.push({ kind: "text", x: m.x, y: m.y - 24, t: 0, life: 0.7, text: "split!", color: "#9dff7a" });
      }
      const g = m.minion ? 1 : def.gold + Math.floor(s2.wave / 6);
      vfx(s2, { k: "die", x: m.x, y: m.y, type: m.type, gold: g });
      s2.gold += g;
      if (s2.fx.length < 140) s2.fx.push({ kind: "coin", x: m.x, y: m.y - 6, t: 0, life: 0.8, text: `+${g}` });
      s2.stones += def.stones;
      s2.kills++;
      if (!def.boss && s2.fac.necro >= FACTIONS.necro.need && Math.random() < 0.2) {
        // soul fire bursts from the fallen monster and hurts the ones around it
        const burst = runHp(s2) * 0.6;
        inRange(s2, m.x, m.y, 40).forEach((o, k) => o !== m && damage(s2, o, burst, ALLY_EFF_DEF, k < 2));
        s2.fx.push({ kind: "boom", x: m.x, y: m.y, t: 0, life: 0.4, r: 26, color: "#7dff9a" });
        snd(s2, "rise");
      }
      snd(s2, def.boss ? "bosskill" : "coin");
      if (m.elite && Math.random() < DROP.eliteDropChance * s2.dropBoost) dropGems(s2, m.x, m.y, 1 + Math.floor(Math.random() * 2));
      if (def.boss) bossDrops(s2, m.x, m.y);
      if (def.boss && BOSS_SHEETS[m.type]) (s2.bfx ??= []).push({ k: "death", type: m.type, x: m.x, y: m.y, dir: m.dir, t: 0, life: 0.6 });
      if (def.boss) {
        toast(s2, `Boss defeated! +${def.stones} luck stones`);
        s2.fx.push({ kind: "merge", x: m.x, y: m.y, t: 0, life: 0.9, color: "#ffd34a" });
      } else {
        s2.fx.push({ kind: "boom", x: m.x, y: m.y, t: 0, life: 0.3, r: 16, color: "#ffffff" });
      }
      return false;
    });
    if (splits.length) s2.monsters.push(...splits);
    s2.fx = s2.fx.filter((f) => (f.t += dt) < f.life);
    if (s2.bfx) s2.bfx = s2.bfx.filter((f) => (f.t += dt) < f.life);
    const btl = bossTimeLeft(s2);
    if (btl !== null && btl < 20 && !s2.bossWarned) {
      s2.bossWarned = true;
      toast(s2, "Defeat the boss before the next one arrives!");
      snd(s2, "boss");
    }
    const wNow = weight(s2);
    if (wNow > s2.peakWeight) s2.peakWeight = wNow;
    if (!s2.over && s2.maxWaves && s2.wave >= s2.maxWaves && s2.spawnLeft === 0 && s2.monsters.length === 0) {
      s2.over = true;
      s2.won = true;
      s2.loseReason = null;
      banner(s2, "Victory!", "#7dff6a");
      snd(s2, "clear");
    }
    if (!s2.over && wNow >= CFG.maxWeight) {
      s2.over = true;
      s2.loseReason = "road";
      s2.best = Math.max(s2.best, s2.wave);
    }
  }

  // src/ldstyle.ts
  var TAU2 = Math.PI * 2;
  var INK = "#1d1530";
  var LW = 2.2;
  function toon(c, path, base, shade, x0, y0, x1, y1, cut = 0.6) {
    path();
    const g = c.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, base);
    g.addColorStop(cut, base);
    g.addColorStop(cut + 1e-3, shade);
    g.addColorStop(1, shade);
    c.fillStyle = g;
    c.fill();
    c.lineJoin = "round";
    c.strokeStyle = INK;
    c.lineWidth = LW;
    c.stroke();
  }
  function oval(c, x, y, rx, ry, base, shade, cut = 0.62) {
    toon(c, () => {
      c.beginPath();
      c.ellipse(x, y, rx, ry, 0, 0, TAU2);
    }, base, shade, x - rx * 0.5, y - ry, x + rx * 0.5, y + ry, cut);
  }
  function gloss(c, x, y, rx, ry, a = 0.75) {
    c.save();
    c.globalAlpha = a;
    c.fillStyle = "#fff";
    c.beginPath();
    c.ellipse(x, y, rx, ry, -0.5, 0, TAU2);
    c.fill();
    c.restore();
  }
  function flat(c, x, y, rx, ry, fill, stroke = true) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, TAU2);
    c.fillStyle = fill;
    c.fill();
    if (stroke) {
      c.strokeStyle = INK;
      c.lineWidth = LW;
      c.stroke();
    }
  }
  function poly(c, pts, fill, stroke = true) {
    c.beginPath();
    for (let i = 0; i < pts.length; i += 2) i ? c.lineTo(pts[i], pts[i + 1]) : c.moveTo(pts[i], pts[i + 1]);
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    if (stroke) {
      c.lineJoin = "round";
      c.strokeStyle = INK;
      c.lineWidth = LW;
      c.stroke();
    }
  }
  function eyes(c, x, y, gap, r, look, iris = INK) {
    for (const s2 of [-1, 1]) {
      flat(c, x + s2 * gap, y, r, r * 1.15, "#fff");
      c.beginPath();
      c.ellipse(x + s2 * gap + look * r * 0.4, y + r * 0.2, r * 0.5, r * 0.6, 0, 0, TAU2);
      c.fillStyle = iris;
      c.fill();
      c.beginPath();
      c.arc(x + s2 * gap + look * r * 0.4 - r * 0.18, y - r * 0.05, r * 0.2, 0, TAU2);
      c.fillStyle = "#fff";
      c.fill();
    }
  }
  function glowEyes(c, x, y, gap, r, col, look) {
    c.save();
    c.shadowColor = col;
    c.shadowBlur = 8;
    for (const s2 of [-1, 1]) {
      c.beginPath();
      c.ellipse(x + s2 * gap + look * 0.8, y, r, r * 1.2, 0, 0, TAU2);
      c.fillStyle = col;
      c.fill();
    }
    c.restore();
    for (const s2 of [-1, 1]) {
      c.beginPath();
      c.arc(x + s2 * gap + look * 0.8 - r * 0.3, y - r * 0.4, r * 0.35, 0, TAU2);
      c.fillStyle = "#fff";
      c.fill();
    }
  }
  function mouth(c, x, y, w, kind = "smile") {
    c.strokeStyle = INK;
    c.lineWidth = 1.6;
    c.lineCap = "round";
    c.beginPath();
    if (kind === "o") {
      c.ellipse(x, y, w * 0.4, w * 0.5, 0, 0, TAU2);
      c.fillStyle = "#5a1f2e";
      c.fill();
      c.stroke();
      return;
    }
    c.arc(x, y - w * 0.4, w, 0.35, Math.PI - 0.35);
    c.stroke();
    if (kind === "fang" || kind === "grin") {
      poly(c, [x - w * 0.5, y + w * 0.5, x - w * 0.25, y + w * 1.1, x, y + w * 0.55], "#fff", false);
      if (kind === "grin") poly(c, [x, y + w * 0.55, x + w * 0.25, y + w * 1.1, x + w * 0.5, y + w * 0.5], "#fff", false);
    }
  }
  function blush(c, x, y, gap) {
    c.save();
    c.globalAlpha = 0.45;
    for (const s2 of [-1, 1]) {
      c.beginPath();
      c.ellipse(x + s2 * gap, y, 2.6, 1.5, 0, 0, TAU2);
      c.fillStyle = "#ff7a9a";
      c.fill();
    }
    c.restore();
  }
  function feet(c, y, gap, t2, col, shade, r = 3.4) {
    const st = Math.sin(t2 * 10);
    oval(c, -gap, y - Math.max(0, st) * 2.5, r * 1.2, r, col, shade);
    oval(c, gap, y - Math.max(0, -st) * 2.5, r * 1.2, r, col, shade);
  }
  function moss(c, x, y, w) {
    for (let i = 0; i < 4; i++) {
      const xx = x - w / 2 + (i + 0.5) * w / 4;
      flat(c, xx, y - i % 2 * 1.2, w / 5, w / 7, i % 2 ? "#7fd05a" : "#5fae45", false);
    }
    c.beginPath();
    c.moveTo(x - w / 2, y + 1);
    c.quadraticCurveTo(x, y - w / 3.4, x + w / 2, y + 1);
    c.strokeStyle = INK;
    c.lineWidth = 1.4;
    c.stroke();
  }
  function rune(c, x, y, s2, col, t2) {
    c.save();
    c.translate(x, y);
    c.scale(s2, s2);
    c.shadowColor = col;
    c.shadowBlur = 6 + Math.sin(t2 * 4) * 3;
    c.strokeStyle = col;
    c.lineWidth = 1.6;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(0, -4);
    c.lineTo(0, 4);
    c.moveTo(-3, -1.5);
    c.lineTo(0, 1);
    c.lineTo(3, -1.5);
    c.stroke();
    c.restore();
  }
  var RUINS_LD = {
    // 1 Moss Slime: hopping jelly with a moss cap and a tiny flower
    ruins_0(c, t2, d) {
      const h = Math.abs(Math.sin(t2 * 6)), sq = 1 - h * 0.12;
      c.save();
      c.translate(0, 12);
      c.scale(1 + (1 - h) * 0.12, sq);
      c.translate(0, -12);
      toon(c, () => {
        c.beginPath();
        c.moveTo(-15, 12);
        c.bezierCurveTo(-17, -12, 17, -12, 15, 12);
        c.quadraticCurveTo(0, 15, -15, 12);
        c.closePath();
      }, "#8ee05a", "#5fb83f", -6, -10, 6, 13, 0.58);
      gloss(c, -7, -3, 4, 2.4);
      moss(c, 1, -6.5, 15);
      flat(c, 6, -9, 2, 2, "#ffe07a");
      flat(c, 6, -9, 0.8, 0.8, "#ff8a4a", false);
      eyes(c, 1 + d * 1.5, 2, 5, 3.2, d);
      mouth(c, 1 + d * 1.5, 8, 2.4);
      blush(c, 1 + d * 1.5, 6.5, 9);
      c.restore();
    },
    // 2 Ruin Wisp: floating teal flame, no feet
    ruins_1(c, t2, d) {
      const f = Math.sin(t2 * 12) * 1.5, bob = Math.sin(t2 * 4) * 2;
      c.translate(0, -4 + bob);
      c.save();
      c.shadowColor = "#5ff0e8";
      c.shadowBlur = 14;
      toon(c, () => {
        c.beginPath();
        c.moveTo(-1 + d, -19 - f);
        c.quadraticCurveTo(8, -9, 12, 0);
        c.bezierCurveTo(14, 13, -14, 13, -12, 0);
        c.quadraticCurveTo(-9, -8, -1 + d, -19 - f);
        c.closePath();
      }, "#6ff6ee", "#2fb8c8", -6, -16, 6, 12, 0.55);
      c.restore();
      flat(c, 0, 4, 7, 6.5, "#d8fffb", false);
      gloss(c, -6, -4, 2.6, 1.6);
      eyes(c, d * 1.5, 2, 4.2, 2.8, d);
      mouth(c, d * 1.5, 7.5, 1.8, "o");
    },
    // 3 Gargoyle Hatchling: round stone chick with flapping bat wings and nubby horns
    ruins_2(c, t2, d) {
      const w = Math.sin(t2 * 14) * 0.35;
      for (const s2 of [-1, 1]) {
        c.save();
        c.translate(s2 * 10, -2);
        c.rotate(s2 * (0.35 + w));
        poly(c, [0, 0, s2 * 13, -8, s2 * 11, 0, s2 * 14, 4, s2 * 6, 6], "#7a8090");
        c.restore();
      }
      feet(c, 12, 5, t2, "#8a909c", "#6a707c");
      oval(c, 0, 2, 12, 11, "#a7adb8", "#868c98");
      poly(c, [-7, -8, -9, -16, -3, -10], "#c9ced6");
      poly(c, [7, -8, 9, -16, 3, -10], "#c9ced6");
      gloss(c, -6, -4, 3, 1.8);
      eyes(c, d * 1.5, 0, 4.4, 3, d, "#c43b4e");
      mouth(c, d * 1.5, 6.5, 2.2, "fang");
      c.strokeStyle = "#6a707c";
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(-9, 6);
      c.lineTo(-6, 9);
      c.moveTo(8, -3);
      c.lineTo(10, 0);
      c.stroke();
    },
    // 4 Vine Goblin: big ears, leaf cap, little club
    ruins_3(c, t2, d) {
      const sw = Math.sin(t2 * 10) * 0.25;
      feet(c, 13, 4.5, t2, "#5a3a24", "#3f2818", 3);
      oval(c, 0, 7, 8, 7, "#7a5a3a", "#5a3f26");
      c.strokeStyle = "#3f8a32";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(-8, 7);
      c.quadraticCurveTo(0, 10, 8, 7);
      c.stroke();
      c.save();
      c.translate(10 * d || 10, 6);
      c.rotate((d >= 0 ? -0.5 : 0.5) + sw);
      c.fillStyle = "#8a6a48";
      c.strokeStyle = INK;
      c.lineWidth = 1.8;
      c.beginPath();
      c.roundRect(-2, -14, 4, 14, 2);
      c.fill();
      c.stroke();
      oval(c, 0, -15, 3.6, 4, "#a07a52", "#7a5a3a");
      c.restore();
      for (const s2 of [-1, 1]) poly(c, [s2 * 8, -6, s2 * 19, -11, s2 * 9, 0], "#8fcf5a");
      oval(c, 0, -4, 10.5, 9.5, "#8fcf5a", "#68a843");
      gloss(c, -5, -9, 3, 1.6);
      toon(c, () => {
        c.beginPath();
        c.ellipse(0, -12, 9, 4, 0, Math.PI, 0);
        c.closePath();
      }, "#5fae45", "#3f8a32", -4, -16, 4, -11);
      eyes(c, d * 1.5, -4, 4, 2.9, d, "#7a4a10");
      mouth(c, d * 1.5, 2, 2.4, "grin");
    },
    // 5 Moss Bear: round brown cub with mossy back
    ruins_4(c, t2, d) {
      feet(c, 13, 6, t2, "#7a5a3a", "#5a3f26", 3.8);
      oval(c, 0, 3, 13, 12, "#9a7450", "#77573a");
      for (const s2 of [-1, 1]) {
        oval(c, s2 * 9, -9, 4.4, 4.4, "#9a7450", "#77573a");
        flat(c, s2 * 9, -9, 2.2, 2.2, "#d9b48a", false);
      }
      moss(c, 0, -9, 14);
      oval(c, d * 1.5, 5, 6, 4.6, "#e8cfa8", "#d4b48a");
      flat(c, d * 1.5, 3.4, 2.2, 1.6, INK, false);
      gloss(c, -7, -3, 3, 1.8);
      eyes(c, d * 1.5, -2, 4.6, 2.6, d);
      mouth(c, d * 1.5, 7.5, 1.8);
    },
    // 6 Rubble Lizard: chubby lizard seen from the front, tail swishing behind, stone plates on its back
    ruins_5(c, t2, d) {
      const sw = Math.sin(t2 * 8) * 4;
      c.beginPath();
      c.moveTo(-4 * d, 8);
      c.quadraticCurveTo(-16 * d, 6 + sw * 0.3, -19 * d, -2 + sw);
      c.strokeStyle = INK;
      c.lineWidth = 7.2;
      c.lineCap = "round";
      c.stroke();
      c.strokeStyle = "#6cc45a";
      c.lineWidth = 4.6;
      c.stroke();
      feet(c, 13, 6, t2, "#5aa84a", "#3f8a32", 3.6);
      oval(c, 0, 4, 11, 10, "#7fd56a", "#59b04a");
      flat(c, 0, 7, 6.5, 5, "#e8f5c8", false);
      for (const [x, y] of [[-7, -2], [7, -2]]) poly(c, [x - 3, y + 2, x, y - 3, x + 3, y + 2], "#a9a28c");
      for (const x of [-4, 0, 4]) poly(c, [x + d * 2 - 2, -14, x + d * 2, -19 + Math.abs(x) * 0.4, x + d * 2 + 2, -14], "#a9a28c");
      oval(c, d * 2, -8, 10.5, 7.5, "#7fd56a", "#59b04a");
      oval(c, d * 4.5, -4, 7.5, 4.2, "#8fe07a", "#6cc45a");
      flat(c, d * 4.5 - 2, -5.5, 0.8, 0.6, INK, false);
      flat(c, d * 4.5 + 2, -5.5, 0.8, 0.6, INK, false);
      gloss(c, -4 + d * 2, -12, 3, 1.4);
      eyes(c, d * 2, -11, 5.2, 2.7, d);
      c.strokeStyle = INK;
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(d * 4.5 - 5, -2.6);
      c.quadraticCurveTo(d * 4.5, -0.6, d * 4.5 + 5, -2.6);
      c.stroke();
    },
    // 7 Rune Golem: rounded stone block with a glowing rune on its chest
    ruins_6(c, t2, d) {
      const sw = Math.sin(t2 * 10) * 1.5;
      feet(c, 14, 6, t2, "#6e7480", "#555a66", 4);
      for (const s2 of [-1, 1]) oval(c, s2 * 14, 4 + s2 * sw, 4.6, 6, "#8a909c", "#6e7480");
      toon(c, () => {
        c.beginPath();
        c.roundRect(-11, -6, 22, 19, 7);
      }, "#a7adb8", "#868c98", -5, -6, 5, 13);
      rune(c, 0, 4, 1, "#5ff0e8", t2);
      moss(c, -4, -6, 9);
      toon(c, () => {
        c.beginPath();
        c.roundRect(-8, -17, 16, 12, 5);
      }, "#b8bec8", "#959ba6", -4, -17, 4, -5);
      gloss(c, -4, -14, 2.6, 1.4);
      glowEyes(c, d * 1.5, -11, 3.6, 1.8, "#5ff0e8", d);
    },
    // 8 Ancient Watcher: floating stone ring with one big eye, pebbles orbiting
    ruins_7(c, t2, d) {
      const bob = Math.sin(t2 * 3) * 2;
      c.translate(0, -3 + bob);
      for (let i = 0; i < 3; i++) {
        const a = t2 * 1.6 + i * 2.1, x = Math.cos(a) * 19, y = Math.sin(a) * 7;
        if (Math.sin(a) < 0) oval(c, x, y, 2, 1.7, "#a7adb8", "#868c98");
      }
      oval(c, 0, 0, 13, 13, "#a7adb8", "#868c98");
      for (let i = 0; i < 8; i++) {
        const a = i * TAU2 / 8;
        c.strokeStyle = "#6e7480";
        c.lineWidth = 1.4;
        c.beginPath();
        c.moveTo(Math.cos(a) * 10, Math.sin(a) * 10);
        c.lineTo(Math.cos(a) * 12.4, Math.sin(a) * 12.4);
        c.stroke();
      }
      flat(c, 0, 0, 8.6, 8.6, "#fff");
      c.save();
      c.shadowColor = "#5ff0e8";
      c.shadowBlur = 8;
      c.beginPath();
      c.arc(d * 2.2, 0.5, 5, 0, TAU2);
      c.fillStyle = "#3fd0d8";
      c.fill();
      c.restore();
      c.beginPath();
      c.arc(d * 2.2, 0.5, 2.4, 0, TAU2);
      c.fillStyle = INK;
      c.fill();
      c.beginPath();
      c.arc(d * 2.2 - 1.6, -1.4, 1.2, 0, TAU2);
      c.fillStyle = "#fff";
      c.fill();
      gloss(c, -7, -7, 2.4, 1.4);
      for (let i = 0; i < 3; i++) {
        const a = t2 * 1.6 + i * 2.1, x = Math.cos(a) * 19, y = Math.sin(a) * 7;
        if (Math.sin(a) >= 0) oval(c, x, y, 2, 1.7, "#a7adb8", "#868c98");
      }
    },
    // 9 Old Bones: big round skull, tiny rib body, clacking jaw
    ruins_8(c, t2, d) {
      feet(c, 14, 4.5, t2, "#f4efe2", "#d8d0bc", 3);
      for (const s2 of [-1, 1]) {
        c.strokeStyle = INK;
        c.lineWidth = 4.4;
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(s2 * 6, 4);
        c.lineTo(s2 * 10, 9 + Math.sin(t2 * 10 + s2) * 2);
        c.stroke();
        c.strokeStyle = "#f4efe2";
        c.lineWidth = 2.4;
        c.stroke();
      }
      toon(c, () => {
        c.beginPath();
        c.roundRect(-6, 1, 12, 11, 4);
      }, "#f4efe2", "#d8d0bc", -3, 1, 3, 12);
      c.strokeStyle = "#b8ae98";
      c.lineWidth = 1.2;
      for (const y of [4, 7, 10]) {
        c.beginPath();
        c.moveTo(-4, y);
        c.lineTo(4, y);
        c.stroke();
      }
      oval(c, 0, -8, 11, 10, "#fbf7ec", "#e0d8c4");
      gloss(c, -5, -13, 3, 1.6);
      for (const s2 of [-1, 1]) {
        flat(c, s2 * 4.4 + d * 1.2, -8, 3.2, 3.6, "#2a2238", false);
        c.save();
        c.shadowColor = "#7fffc0";
        c.shadowBlur = 6;
        c.beginPath();
        c.arc(s2 * 4.4 + d * 1.8, -8, 1.4, 0, TAU2);
        c.fillStyle = "#7fffc0";
        c.fill();
        c.restore();
      }
      flat(c, d * 1, -2.5, 1.2, 1, "#2a2238", false);
      for (const x of [-2.5, 0, 2.5]) {
        c.strokeStyle = INK;
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(x + d, 0);
        c.lineTo(x + d, 2);
        c.stroke();
      }
    },
    // 10 Moss Golem: the golem's overgrown cousin
    ruins_9(c, t2, d) {
      feet(c, 14, 6, t2, "#5a8a4a", "#3f6a32", 4);
      for (const s2 of [-1, 1]) oval(c, s2 * 14, 4 + s2 * Math.sin(t2 * 10) * 1.5, 4.6, 6, "#6fa85a", "#4f8a3f");
      toon(c, () => {
        c.beginPath();
        c.roundRect(-11, -8, 22, 21, 8);
      }, "#8fc46a", "#6aa04a", -5, -8, 5, 13);
      moss(c, 0, -8, 20);
      flat(c, -8, 8, 2.2, 2.2, "#ffe07a");
      flat(c, 7, 9, 1.8, 1.8, "#ff9ab8");
      toon(c, () => {
        c.beginPath();
        c.roundRect(-7 + d, -4, 14, 9, 4);
      }, "#b8bec8", "#959ba6", -3, -4, 3, 5);
      c.save();
      c.shadowColor = "#ffe07a";
      c.shadowBlur = 6;
      for (const sx of [-1, 1]) {
        c.beginPath();
        c.ellipse(sx * 3 + d * 1.5, 0, 1.6, 1.9, 0, 0, TAU2);
        c.fillStyle = "#ffe07a";
        c.fill();
      }
      c.restore();
      gloss(c, -6, -5, 3, 1.6);
    },
    // Boss: Ruin Colossus, a towering mossy golem with a rune core and a stone crown
    ruins_boss(c, t2, d) {
      const sw = Math.sin(t2 * 6) * 2;
      feet(c, 15, 7, t2 * 0.7, "#6e7480", "#555a66", 4.6);
      for (const s2 of [-1, 1]) {
        oval(c, s2 * 16, 2 + s2 * sw, 6, 8, "#8a909c", "#6e7480");
        moss(c, s2 * 16, -5 + s2 * sw, 9);
      }
      toon(c, () => {
        c.beginPath();
        c.roundRect(-13, -9, 26, 23, 8);
      }, "#a7adb8", "#868c98", -6, -9, 6, 14);
      c.save();
      c.shadowColor = "#5ff0e8";
      c.shadowBlur = 12 + Math.sin(t2 * 3) * 5;
      flat(c, 0, 3, 5, 5, "#5ff0e8");
      c.restore();
      rune(c, 0, 3, 0.9, "#ffffff", t2);
      moss(c, -2, -9, 16);
      toon(c, () => {
        c.beginPath();
        c.roundRect(-9, -21, 18, 13, 5);
      }, "#b8bec8", "#959ba6", -4, -21, 4, -8);
      poly(c, [-8, -21, -7, -27, -4, -23, 0, -29, 4, -23, 7, -27, 8, -21], "#c9ced6");
      glowEyes(c, d * 1.5, -15, 4, 2, "#5ff0e8", d);
      gloss(c, -6, -4, 3.4, 1.8);
    },
    // Boss: Rune Warden, a hooded stone sage carrying floating rune tablets
    ruins_caster(c, t2, d) {
      const bob = Math.sin(t2 * 3) * 1.6;
      for (let i = 0; i < 3; i++) {
        const a = t2 * 1.2 + i * 2.1;
        c.save();
        c.translate(Math.cos(a) * 18, -6 + Math.sin(a) * 5);
        toon(c, () => {
          c.beginPath();
          c.roundRect(-3, -4, 6, 8, 1.5);
        }, "#b8bec8", "#959ba6", -2, -4, 2, 4);
        rune(c, 0, 0, 0.5, "#5ff0e8", t2);
        c.restore();
      }
      c.translate(0, bob);
      toon(c, () => {
        c.beginPath();
        c.moveTo(-13, 14);
        c.quadraticCurveTo(-12, -4, 0, -6);
        c.quadraticCurveTo(12, -4, 13, 14);
        c.closePath();
      }, "#5a7a6a", "#40584c", -6, -6, 6, 14);
      rune(c, 0, 6, 1, "#5ff0e8", t2);
      toon(c, () => {
        c.beginPath();
        c.moveTo(-12, -2);
        c.quadraticCurveTo(-13, -22, 0, -23);
        c.quadraticCurveTo(13, -22, 12, -2);
        c.quadraticCurveTo(0, 2, -12, -2);
        c.closePath();
      }, "#6e9a82", "#4f7a64", -6, -23, 6, 0);
      flat(c, 0, -10, 8, 7, "#2a3a34", false);
      glowEyes(c, d * 1.2, -10, 3.4, 1.8, "#5ff0e8", d);
      moss(c, 0, -20, 12);
      c.strokeStyle = INK;
      c.lineWidth = 3.6;
      c.beginPath();
      c.moveTo(14 * (d || 1), 14);
      c.lineTo(15 * (d || 1), -14);
      c.stroke();
      c.strokeStyle = "#8a6a48";
      c.lineWidth = 2;
      c.stroke();
      c.save();
      c.shadowColor = "#5ff0e8";
      c.shadowBlur = 10;
      flat(c, 15 * (d || 1), -17, 3.6, 3.6, "#5ff0e8");
      c.restore();
    }
  };
  var hexN = (h) => parseInt(h.slice(1), 16);
  function mix(h, k, to = 0) {
    const n = hexN(h);
    const f = (v2) => Math.round(v2 + (to - v2) * k);
    const r = f(n >> 16 & 255), g = f(n >> 8 & 255), b = f(n & 255);
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  var dk = (h, k = 0.22) => mix(h, k, 0);
  var lt = (h, k = 0.45) => mix(h, k, 255);
  var v = (sp, f) => (sp[4] ?? "").split(",").includes(f);
  function wingPair(c, base, t2, y = -2, span = 13) {
    const w = Math.sin(t2 * 14) * 0.35;
    for (const s2 of [-1, 1]) {
      c.save();
      c.translate(s2 * 9, y);
      c.rotate(s2 * (0.35 + w));
      poly(c, [0, 0, s2 * span, -8, s2 * (span - 2), 0, s2 * (span + 1), 4, s2 * 6, 6], base);
      c.restore();
    }
  }
  function featherWings(c, base, t2, y = -2) {
    const w = Math.sin(t2 * 12) * 0.3;
    for (const s2 of [-1, 1]) {
      c.save();
      c.translate(s2 * 9, y);
      c.rotate(s2 * (0.3 + w));
      oval(c, s2 * 7, -3, 8, 4.5, base, dk(base, 0.12));
      oval(c, s2 * 5, 1, 6, 3.4, base, dk(base, 0.12));
      c.restore();
    }
  }
  function horns(c, col, y = -9, gap = 6, h = 7) {
    poly(c, [-gap - 1, y + 2, -gap - 3, y - h, -gap + 3, y], col);
    poly(c, [gap + 1, y + 2, gap + 3, y - h, gap - 3, y], col);
  }
  function halo(c, y, t2) {
    c.save();
    c.shadowColor = "#ffe08a";
    c.shadowBlur = 8;
    c.strokeStyle = "#ffd35a";
    c.lineWidth = 2.2;
    c.beginPath();
    c.ellipse(0, y + Math.sin(t2 * 3) * 0.8, 7, 2.2, 0, 0, TAU2);
    c.stroke();
    c.restore();
  }
  function sparkle(c, x, y, r, col) {
    c.fillStyle = col;
    c.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, rr3 = i % 2 ? r * 0.35 : r;
      c.lineTo(x + Math.cos(a) * rr3, y + Math.sin(a) * rr3);
    }
    c.closePath();
    c.fill();
  }
  function staff(c, d, orb, t2) {
    const x = 14 * (d >= 0 ? 1 : -1);
    c.strokeStyle = INK;
    c.lineWidth = 3.6;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x, 13);
    c.lineTo(x + d, -14);
    c.stroke();
    c.strokeStyle = "#8a6a48";
    c.lineWidth = 2;
    c.stroke();
    c.save();
    c.shadowColor = orb;
    c.shadowBlur = 10 + Math.sin(t2 * 4) * 3;
    flat(c, x + d, -17, 3.8, 3.8, orb);
    c.restore();
  }
  function drawLD(c, t2, d, sp) {
    const [shape, B, A] = sp, S2 = dk(B), L = sp[3] ?? lt(B);
    switch (shape) {
      case "slime": {
        const h = Math.abs(Math.sin(t2 * 6));
        c.save();
        c.translate(0, 12);
        c.scale(1 + (1 - h) * 0.12, 1 - h * 0.12);
        c.translate(0, -12);
        toon(c, () => {
          c.beginPath();
          c.moveTo(-15, 12);
          c.bezierCurveTo(-17, -12, 17, -12, 15, 12);
          c.quadraticCurveTo(0, 15, -15, 12);
          c.closePath();
        }, B, S2, -6, -10, 6, 13, 0.58);
        gloss(c, -7, -3, 4, 2.4);
        if (v(sp, "lava")) {
          for (const [x, y, r] of [[-8, 6, 2.2], [9, 4, 1.8], [-3, -5, 1.6]]) {
            c.save();
            c.shadowColor = A;
            c.shadowBlur = 6;
            flat(c, x, y, r, r, A, false);
            c.restore();
          }
        }
        if (v(sp, "gem")) {
          poly(c, [-2, -10, 2, -16, 6, -10, 2, -7], A);
        }
        if (v(sp, "star")) {
          sparkle(c, -8, 5, 2.6, A);
          sparkle(c, 9, -2, 2, A);
        }
        if (v(sp, "oil")) {
          flat(c, 10, 10, 2, 3, B);
        }
        if (v(sp, "horns")) horns(c, A, -6, 6, 6);
        eyes(c, 1 + d * 1.5, 2, 5, 3.1, d, v(sp, "glow") ? A : INK);
        mouth(c, 1 + d * 1.5, 8, 2.4);
        blush(c, 1 + d * 1.5, 6.5, 9);
        c.restore();
        break;
      }
      case "wisp": {
        const f = Math.sin(t2 * 12) * 1.5;
        c.translate(0, -4 + Math.sin(t2 * 4) * 2);
        c.save();
        c.shadowColor = A;
        c.shadowBlur = 14;
        toon(c, () => {
          c.beginPath();
          c.moveTo(-1 + d, -19 - f);
          c.quadraticCurveTo(8, -9, 12, 0);
          c.bezierCurveTo(14, 13, -14, 13, -12, 0);
          c.quadraticCurveTo(-9, -8, -1 + d, -19 - f);
          c.closePath();
        }, B, S2, -6, -16, 6, 12, 0.55);
        c.restore();
        flat(c, 0, 4, 7, 6.5, L, false);
        gloss(c, -6, -4, 2.6, 1.6);
        eyes(c, d * 1.5, 2, 4.2, 2.8, d);
        mouth(c, d * 1.5, 7.5, 1.8, "o");
        if (v(sp, "halo")) halo(c, -20, t2);
        break;
      }
      case "hood": {
        c.translate(0, -2 + Math.sin(t2 * 4) * 1.5);
        toon(c, () => {
          c.beginPath();
          c.moveTo(-12, -2);
          c.quadraticCurveTo(-13, -19, 0, -19);
          c.quadraticCurveTo(13, -19, 12, -2);
          for (let i = 0; i <= 4; i++) c.lineTo(12 - i * 6, 13 + (i % 2 ? -4 : 0) + Math.sin(t2 * 6 + i) * 1.5);
          c.closePath();
        }, B, S2, -6, -19, 6, 13, 0.6);
        flat(c, d * 1.2, -7, 7.5, 6.5, dk(B, 0.6), false);
        glowEyes(c, d * 1.2, -7, 3.2, 1.8, A, d);
        gloss(c, -6, -14, 3, 1.6);
        for (const s2 of [-1, 1]) oval(c, s2 * 12, 3 + Math.sin(t2 * 6 + s2) * 1.5, 3, 3.4, B, S2);
        break;
      }
      case "bat": {
        c.translate(0, -3 + Math.sin(t2 * 7) * 2);
        wingPair(c, A, t2, -1, 15);
        oval(c, 0, 1, 11, 10, B, S2);
        for (const s2 of [-1, 1]) poly(c, [s2 * 4, -7, s2 * 8, -15, s2 * 9, -5], B);
        flat(c, d * 1.5, 4, 6, 4.5, L, false);
        gloss(c, -5, -4, 2.6, 1.4);
        eyes(c, d * 1.5, -1, 4.2, 2.6, d, sp[4]?.includes("red") ? "#c43b4e" : INK);
        mouth(c, d * 1.5, 5, 2, "fang");
        if (v(sp, "gear")) {
          c.save();
          c.translate(0, -11);
          c.rotate(t2 * 2);
          c.beginPath();
          for (let i = 0; i < 16; i++) {
            const r = i % 2 ? 3.4 : 4.8, a = i * Math.PI / 8;
            c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          }
          c.closePath();
          c.fillStyle = "#c8964a";
          c.fill();
          c.strokeStyle = INK;
          c.lineWidth = 1.2;
          c.stroke();
          c.restore();
        }
        if (v(sp, "star")) sparkle(c, 0, -12, 3.4, "#ffe08a");
        break;
      }
      case "imp": {
        c.beginPath();
        c.moveTo(-8 * (d || 1), 8);
        c.quadraticCurveTo(-18 * (d || 1), 6 + Math.sin(t2 * 6) * 3, -16 * (d || 1), -2);
        c.strokeStyle = INK;
        c.lineWidth = 3.6;
        c.lineCap = "round";
        c.stroke();
        c.strokeStyle = S2;
        c.lineWidth = 2;
        c.stroke();
        poly(c, [-16 * (d || 1), -2, -19 * (d || 1), -6, -13 * (d || 1), -5], S2);
        if (v(sp, "wings")) wingPair(c, dk(B, 0.35), t2, 0, 11);
        feet(c, 13, 5, t2, S2, dk(B, 0.4), 3.2);
        oval(c, 0, 2, 11.5, 11, B, S2);
        flat(c, d, 6, 6, 4.5, L, false);
        horns(c, A, -7, 6, 8);
        gloss(c, -6, -4, 3, 1.6);
        eyes(c, d * 1.5, -1, 4.4, 2.9, d, "#7a2a10");
        mouth(c, d * 1.5, 5, 2.4, "grin");
        break;
      }
      case "cherub": {
        featherWings(c, "#ffffff", t2, -2);
        feet(c, 13, 4, t2, L, dk(L, 0.12), 3);
        oval(c, 0, 6, 8, 7, "#ffffff", "#e0e8f4");
        oval(c, 0, -5, 10, 9.5, L, dk(L, 0.1));
        for (const [x, y] of [[-7, -11], [-3, -13], [2, -13.5], [6, -11]]) flat(c, x, y, 3.2, 3, A);
        halo(c, -17, t2);
        eyes(c, d * 1.5, -4, 4, 2.6, d);
        mouth(c, d * 1.5, 1, 1.8);
        blush(c, d * 1.5, -0.5, 7.5);
        break;
      }
      case "goblin": {
        feet(c, 13, 4.5, t2, dk(A, 0.35), dk(A, 0.55), 3);
        oval(c, 0, 7, 8, 7, A, dk(A, 0.25));
        if (v(sp, "wrench")) {
          c.save();
          c.translate(11 * (d || 1), 4);
          c.rotate(-0.5 * (d || 1));
          c.fillStyle = "#9aa0ac";
          c.strokeStyle = INK;
          c.lineWidth = 1.6;
          c.beginPath();
          c.roundRect(-1.6, -13, 3.2, 13, 1.5);
          c.fill();
          c.stroke();
          flat(c, 0, -14, 3.6, 2.8, "#9aa0ac");
          c.restore();
        }
        for (const s2 of [-1, 1]) poly(c, [s2 * 8, -6, s2 * 19, -11, s2 * 9, 0], B);
        oval(c, 0, -4, 10.5, 9.5, B, S2);
        gloss(c, -5, -9, 3, 1.6);
        eyes(c, d * 1.5, -4, 4, 2.9, d, "#7a4a10");
        mouth(c, d * 1.5, 2, 2.4, "grin");
        if (v(sp, "goggles")) {
          for (const s2 of [-1, 1]) {
            flat(c, s2 * 4 + d * 1.5, -11, 3.3, 2.8, "#9fe8ff");
          }
          c.strokeStyle = INK;
          c.lineWidth = 2;
          c.beginPath();
          c.moveTo(-10, -11);
          c.lineTo(10, -11);
          c.stroke();
        }
        if (v(sp, "tophat")) {
          toon(c, () => {
            c.beginPath();
            c.roundRect(-6, -24, 12, 10, 2);
          }, "#5a3a24", "#3f2818", -3, -24, 3, -14);
          flat(c, 0, -14, 10, 2.4, "#5a3a24");
          flat(c, 0, -17, 6, 1.6, "#e8b23a", false);
        }
        break;
      }
      case "bear": {
        feet(c, 13, 6, t2, S2, dk(B, 0.4), 3.8);
        oval(c, 0, 3, 13, 12, B, S2);
        for (const s2 of [-1, 1]) {
          oval(c, s2 * 9, -9, 4.4, 4.4, B, S2);
          flat(c, s2 * 9, -9, 2.2, 2.2, L, false);
        }
        if (v(sp, "armor")) {
          toon(c, () => {
            c.beginPath();
            c.roundRect(-9, 4, 18, 8, 3);
          }, "#9aa0ac", "#7a808c", -4, 4, 4, 12);
          for (const x of [-5, 0, 5]) flat(c, x, 8, 1, 1, "#e8eaf0", false);
        }
        if (v(sp, "crystal")) {
          c.save();
          c.shadowColor = A;
          c.shadowBlur = 8;
          poly(c, [-6, -10, -4, -17, -1, -10], A);
          poly(c, [2, -10, 5, -19, 7, -10], A);
          c.restore();
        }
        oval(c, d * 1.5, 4, 6, 4.6, L, dk(L, 0.1));
        flat(c, d * 1.5, 2.4, 2.2, 1.6, INK, false);
        gloss(c, -7, -3, 3, 1.8);
        eyes(c, d * 1.5, -3, 4.6, 2.6, d);
        mouth(c, d * 1.5, 6.5, 1.8);
        break;
      }
      case "lizard": {
        const sw = Math.sin(t2 * 8) * 4, dd = d || 1;
        c.beginPath();
        c.moveTo(-4 * dd, 8);
        c.quadraticCurveTo(-16 * dd, 6 + sw * 0.3, -19 * dd, -2 + sw);
        c.strokeStyle = INK;
        c.lineWidth = 7.2;
        c.lineCap = "round";
        c.stroke();
        c.strokeStyle = B;
        c.lineWidth = 4.6;
        c.stroke();
        if (v(sp, "flame")) {
          c.save();
          c.shadowColor = A;
          c.shadowBlur = 8;
          poly(c, [-19 * dd, -2 + sw, -23 * dd, -9 + sw, -18 * dd, -6 + sw, -17 * dd, -12 + sw, -15 * dd, -3 + sw], A, false);
          c.restore();
        }
        if (v(sp, "key")) {
          c.strokeStyle = INK;
          c.lineWidth = 2.4;
          c.beginPath();
          c.moveTo(-8 * dd, 2);
          c.lineTo(-13 * dd, -3);
          c.stroke();
          flat(c, -14 * dd, -5, 3.4, 2.4, "#c8964a");
        }
        if (v(sp, "wings")) wingPair(c, A, t2, 0, 11);
        feet(c, 13, 6, t2, S2, dk(B, 0.4), 3.6);
        oval(c, 0, 4, 11, 10, B, S2);
        flat(c, 0, 7, 6.5, 5, L, false);
        const cr = v(sp, "crest") ? A : "#a9a28c";
        for (const x of [-4, 0, 4]) poly(c, [x + d * 2 - 2, -14, x + d * 2, -19 + Math.abs(x) * 0.4, x + d * 2 + 2, -14], cr);
        oval(c, d * 2, -8, 10.5, 7.5, B, S2);
        oval(c, d * 4.5, -4, 7.5, 4.2, lt(B, 0.15), B);
        flat(c, d * 4.5 - 2, -5.5, 0.8, 0.6, INK, false);
        flat(c, d * 4.5 + 2, -5.5, 0.8, 0.6, INK, false);
        gloss(c, -4 + d * 2, -12, 3, 1.4);
        eyes(c, d * 2, -11, 5.2, 2.7, d);
        c.strokeStyle = INK;
        c.lineWidth = 1.5;
        c.beginPath();
        c.moveTo(d * 4.5 - 5, -2.6);
        c.quadraticCurveTo(d * 4.5, -0.6, d * 4.5 + 5, -2.6);
        c.stroke();
        break;
      }
      case "golem": {
        const sw = Math.sin(t2 * 10) * 1.5;
        feet(c, 14, 6, t2, S2, dk(B, 0.4), 4);
        for (const s2 of [-1, 1]) oval(c, s2 * 14, 4 + s2 * sw, 4.6, 6, S2, dk(B, 0.35));
        toon(c, () => {
          c.beginPath();
          c.roundRect(-11, -6, 22, 19, 7);
        }, B, S2, -5, -6, 5, 13);
        if (v(sp, "furnace")) {
          c.fillStyle = "#2a1414";
          c.strokeStyle = INK;
          c.lineWidth = 1.6;
          c.beginPath();
          c.roundRect(-6, 0, 12, 8, 2);
          c.fill();
          c.stroke();
          c.save();
          c.shadowColor = A;
          c.shadowBlur = 10;
          c.fillStyle = A;
          c.fillRect(-5, 3 + Math.sin(t2 * 9), 10, 4 - Math.sin(t2 * 9));
          c.restore();
          for (const x of [-2.5, 0, 2.5]) {
            c.strokeStyle = INK;
            c.lineWidth = 1;
            c.beginPath();
            c.moveTo(x, 0);
            c.lineTo(x, 8);
            c.stroke();
          }
        } else if (v(sp, "boiler")) {
          flat(c, 0, 4, 5, 5, "#f4ecd8");
          c.strokeStyle = INK;
          c.lineWidth = 1.2;
          c.beginPath();
          c.moveTo(0, 4);
          c.lineTo(2.5 + Math.sin(t2 * 3), 1.5);
          c.stroke();
          c.save();
          c.globalAlpha = 0.6;
          flat(c, 10, -16 - t2 * 8 % 5, 3, 3, "#ffffff", false);
          c.restore();
          toon(c, () => {
            c.beginPath();
            c.roundRect(8, -14, 4, 8, 1);
          }, "#9aa0ac", "#7a808c", 9, -14, 11, -6);
        } else if (v(sp, "cosmic")) {
          for (const [x, y] of [[-6, 0], [4, 6], [6, -2]]) sparkle(c, x, y, 2.4, "#fff");
        } else {
          c.save();
          c.shadowColor = A;
          c.shadowBlur = 8 + Math.sin(t2 * 4) * 3;
          flat(c, 0, 4, 3.6, 3.6, A);
          c.restore();
        }
        if (v(sp, "crystal")) {
          c.save();
          c.shadowColor = A;
          c.shadowBlur = 8;
          poly(c, [-11, -4, -14, -13, -7, -5], A);
          poly(c, [11, -4, 15, -14, 7, -5], A);
          c.restore();
        }
        toon(c, () => {
          c.beginPath();
          c.roundRect(-8, -17, 16, 12, 5);
        }, lt(B, 0.12), B, -4, -17, 4, -5);
        if (v(sp, "crystal")) {
          c.save();
          c.shadowColor = A;
          c.shadowBlur = 8;
          poly(c, [-3, -16, 0, -24, 3, -16], A);
          c.restore();
        }
        if (v(sp, "crown")) poly(c, [-7, -17, -6, -23, -3, -19, 0, -25, 3, -19, 6, -23, 7, -17], "#ffd35a");
        gloss(c, -4, -14, 2.6, 1.4);
        glowEyes(c, d * 1.5, -11, 3.6, 1.8, A, d);
        break;
      }
      case "bones": {
        feet(c, 14, 4.5, t2, B, dk(B, 0.12), 3);
        for (const s2 of [-1, 1]) {
          c.strokeStyle = INK;
          c.lineWidth = 4.4;
          c.lineCap = "round";
          c.beginPath();
          c.moveTo(s2 * 6, 4);
          c.lineTo(s2 * 10, 9 + Math.sin(t2 * 10 + s2) * 2);
          c.stroke();
          c.strokeStyle = B;
          c.lineWidth = 2.4;
          c.stroke();
        }
        toon(c, () => {
          c.beginPath();
          c.roundRect(-6, 1, 12, 11, 4);
        }, B, dk(B, 0.12), -3, 1, 3, 12);
        oval(c, 0, -8, 11, 10, lt(B, 0.3), dk(B, 0.08));
        gloss(c, -5, -13, 3, 1.6);
        for (const s2 of [-1, 1]) {
          flat(c, s2 * 4.4 + d * 1.2, -8, 3.2, 3.6, "#2a2238", false);
          c.save();
          c.shadowColor = A;
          c.shadowBlur = 6;
          c.beginPath();
          c.arc(s2 * 4.4 + d * 1.8, -8, 1.4, 0, TAU2);
          c.fillStyle = A;
          c.fill();
          c.restore();
        }
        flat(c, d, -2.5, 1.2, 1, "#2a2238", false);
        for (const x of [-2.5, 0, 2.5]) {
          c.strokeStyle = INK;
          c.lineWidth = 1;
          c.beginPath();
          c.moveTo(x + d, 0);
          c.lineTo(x + d, 2);
          c.stroke();
        }
        break;
      }
      case "pixie": {
        c.translate(0, -3 + Math.sin(t2 * 5) * 2);
        c.save();
        c.globalAlpha = 0.75;
        for (const s2 of [-1, 1]) {
          const w = Math.sin(t2 * 16) * 0.3;
          c.save();
          c.translate(s2 * 5, -4);
          c.rotate(s2 * (0.4 + w));
          flat(c, s2 * 7, -3, 7.5, 4.5, A);
          flat(c, s2 * 5, 3, 5, 3, A);
          c.restore();
        }
        c.restore();
        poly(c, [-6, 13, -4, 3, 4, 3, 6, 13], B);
        oval(c, 0, -5, 8.5, 8.5, L, dk(L, 0.1));
        c.save();
        c.rotate(-0.5);
        oval(c, -2, -15, 5, 2.4, B, S2);
        c.restore();
        c.save();
        c.rotate(0.5);
        oval(c, 3, -15, 5, 2.4, S2, dk(B, 0.4));
        c.restore();
        if (v(sp, "queen")) poly(c, [-6, -12, -6, -19, -3, -15, 0, -20, 3, -15, 6, -19, 6, -12], "#ffd35a");
        eyes(c, d * 1.2, -4.5, 3.4, 2.4, d);
        mouth(c, d * 1.2, 0, 1.6);
        blush(c, d * 1.2, -1.5, 6.5);
        break;
      }
      case "mushroom": {
        if (v(sp, "shaman")) staff(c, d, A, t2);
        feet(c, 14, 4.5, t2, L, dk(L, 0.15), 3);
        oval(c, 0, 6, 8, 8, L, dk(L, 0.12));
        toon(c, () => {
          c.beginPath();
          c.moveTo(-15, -1);
          c.quadraticCurveTo(-14, -18, 0, -18);
          c.quadraticCurveTo(14, -18, 15, -1);
          c.quadraticCurveTo(0, 3, -15, -1);
          c.closePath();
        }, B, S2, -6, -18, 6, 1, 0.6);
        for (const [x, y, r] of [[-8, -8, 2.4], [-1, -13, 2], [6, -7, 2.6], [10, -12, 1.5], [-11, -3, 1.4]]) flat(c, x, y, r, r, "#fff8e8", false);
        gloss(c, -6, -13, 3, 1.4);
        eyes(c, d * 1.2, 5, 3.2, 2.2, d);
        mouth(c, d * 1.2, 9.5, 1.6);
        break;
      }
      case "hedgehog": {
        for (let i = 0; i < 12; i++) {
          const a = -Math.PI + 0.1 + i * 0.27;
          poly(c, [Math.cos(a) * 9, Math.sin(a) * 9, Math.cos(a + 0.12) * 17, Math.sin(a + 0.12) * 16, Math.cos(a + 0.26) * 9, Math.sin(a + 0.26) * 9], i % 3 ? S2 : A, false);
        }
        c.beginPath();
        for (let i = 0; i < 12; i++) {
          const a = -Math.PI + 0.1 + i * 0.27;
          c.lineTo(Math.cos(a + 0.12) * 17, Math.sin(a + 0.12) * 16);
        }
        c.strokeStyle = INK;
        c.lineWidth = 1.4;
        c.stroke();
        feet(c, 13, 5, t2, dk(B, 0.4), dk(B, 0.55), 3);
        oval(c, 0, 3, 12, 11, B, S2);
        oval(c, d * 1.5, 5, 7.5, 6.5, L, dk(L, 0.1));
        flat(c, d * 2.5, 6, 2, 1.5, INK, false);
        eyes(c, d * 1.5, 0, 4, 2.4, d);
        mouth(c, d * 2.5, 9.5, 1.5);
        break;
      }
      case "deer": {
        for (const s2 of [-1, 1]) {
          c.strokeStyle = INK;
          c.lineWidth = 3.2;
          c.lineCap = "round";
          c.beginPath();
          c.moveTo(s2 * 4, -14);
          c.lineTo(s2 * 8, -24);
          c.moveTo(s2 * 6.5, -20);
          c.lineTo(s2 * 11, -21);
          c.stroke();
          c.strokeStyle = A;
          c.lineWidth = 1.6;
          c.stroke();
        }
        feet(c, 14, 5, t2, dk(B, 0.4), dk(B, 0.55), 3);
        oval(c, 0, 6, 10, 8, B, S2);
        for (const [x, y] of [[-5, 5], [4, 8], [0, 3]]) flat(c, x, y, 1.2, 1.2, "#fff4e0", false);
        for (const s2 of [-1, 1]) poly(c, [s2 * 6, -9, s2 * 15, -12, s2 * 9, -5], B);
        oval(c, 0, -6, 9, 8.5, B, S2);
        oval(c, d * 1.5, -2, 5, 3.6, L, dk(L, 0.1));
        flat(c, d * 1.5, -3.4, 1.8, 1.3, INK, false);
        gloss(c, -4, -11, 2.4, 1.3);
        eyes(c, d * 1.5, -7, 4, 2.6, d);
        break;
      }
      case "boar": {
        feet(c, 14, 7, t2, dk(B, 0.4), dk(B, 0.55), 3.6);
        oval(c, 0, 3, 14, 11, B, S2);
        c.save();
        c.beginPath();
        c.ellipse(0, -4, 12, 6, 0, Math.PI, 0);
        c.fillStyle = A;
        c.fill();
        c.restore();
        for (const s2 of [-1, 1]) poly(c, [s2 * 6, -6, s2 * 12, -12, s2 * 10, -3], B);
        oval(c, d * 1.5, 5, 6.5, 4.6, L, dk(L, 0.15));
        flat(c, d * 1.5 - 2, 5, 1.1, 1.5, INK, false);
        flat(c, d * 1.5 + 2, 5, 1.1, 1.5, INK, false);
        for (const s2 of [-1, 1]) poly(c, [d * 1.5 + s2 * 5, 8, d * 1.5 + s2 * 8, 2, d * 1.5 + s2 * 7, 9], "#fff8e8");
        eyes(c, d * 1.5, -2, 5, 2.3, d);
        gloss(c, -8, -3, 3, 1.6);
        break;
      }
      case "ent": {
        const sw = Math.sin(t2 * 5) * 2;
        for (const s2 of [-1, 1]) {
          c.strokeStyle = INK;
          c.lineWidth = 4.6;
          c.lineCap = "round";
          c.beginPath();
          c.moveTo(s2 * 9, -2);
          c.lineTo(s2 * 16, -9 + s2 * sw);
          c.stroke();
          c.strokeStyle = S2;
          c.lineWidth = 2.8;
          c.stroke();
        }
        feet(c, 14, 5, t2, dk(B, 0.3), dk(B, 0.5), 3.6);
        toon(c, () => {
          c.beginPath();
          c.roundRect(-10, -8, 20, 22, 7);
        }, B, S2, -5, -8, 5, 14);
        for (const x of [-5, 1, 6]) {
          c.strokeStyle = S2;
          c.lineWidth = 1.2;
          c.beginPath();
          c.moveTo(x, -4);
          c.lineTo(x + 1, 11);
          c.stroke();
        }
        for (const [x, y, r] of [[-8, -12, 7], [0, -17, 8], [8, -12, 7]]) oval(c, x, y, r, r * 0.85, A, dk(A, 0.2));
        flat(c, d * 1.5, 0, 7, 5.6, dk(B, 0.45), false);
        glowEyes(c, d * 1.5, -0.5, 3, 1.7, L, d);
        flat(c, d * 1.5, 6, 2.4, 1.6, dk(B, 0.6), false);
        break;
      }
      case "jelly": {
        c.translate(0, -4 + Math.sin(t2 * 3) * 2);
        for (let i = 0; i < 5; i++) {
          const x = -8 + i * 4;
          c.beginPath();
          c.moveTo(x, 4);
          c.quadraticCurveTo(x + Math.sin(t2 * 6 + i) * 4, 10, x, 17);
          c.strokeStyle = INK;
          c.lineWidth = 3.6;
          c.lineCap = "round";
          c.stroke();
          c.strokeStyle = A;
          c.lineWidth = 2;
          c.stroke();
        }
        toon(c, () => {
          c.beginPath();
          c.moveTo(-14, 5);
          c.quadraticCurveTo(-14, -15, 0, -15);
          c.quadraticCurveTo(14, -15, 14, 5);
          c.quadraticCurveTo(0, 8, -14, 5);
          c.closePath();
        }, B, S2, -6, -15, 6, 7, 0.62);
        gloss(c, -6, -9, 4, 2);
        eyes(c, d * 1.5, -3, 4.4, 2.8, d);
        mouth(c, d * 1.5, 2.5, 1.8);
        blush(c, d * 1.5, 1, 8.5);
        break;
      }
      case "crab": {
        const cl = Math.sin(t2 * 6) * 2;
        for (const s2 of [-1, 1]) for (let i = 0; i < 3; i++) {
          c.strokeStyle = INK;
          c.lineWidth = 3.4;
          c.lineCap = "round";
          c.beginPath();
          c.moveTo(s2 * (6 + i * 3), 8);
          c.lineTo(s2 * (11 + i * 3), 14);
          c.stroke();
          c.strokeStyle = S2;
          c.lineWidth = 1.6;
          c.stroke();
        }
        for (const s2 of [-1, 1]) {
          c.strokeStyle = INK;
          c.lineWidth = 4.4;
          c.beginPath();
          c.moveTo(s2 * 9, 0);
          c.lineTo(s2 * 14, -6);
          c.stroke();
          c.strokeStyle = B;
          c.lineWidth = 2.6;
          c.stroke();
          oval(c, s2 * 15, -10 + s2 * cl * 0.5, 5.5, 5, B, S2);
          poly(c, [s2 * 15, -10 + s2 * cl * 0.5, s2 * 21, -14, s2 * 19, -7], L);
        }
        oval(c, 0, 4, 13, 9, B, S2);
        gloss(c, -6, 0, 3.6, 1.8);
        flat(c, 0, 8, 7, 3, L, false);
        for (const s2 of [-1, 1]) {
          c.strokeStyle = INK;
          c.lineWidth = 1.8;
          c.beginPath();
          c.moveTo(s2 * 4, -2);
          c.lineTo(s2 * 5, -8);
          c.stroke();
        }
        eyes(c, d * 1.2, -9, 5, 2.6, d);
        mouth(c, d * 1.2, 5, 2.2);
        break;
      }
      case "seahorse": {
        c.translate(0, -2 + Math.sin(t2 * 4) * 2);
        c.beginPath();
        c.moveTo(0, 8);
        c.quadraticCurveTo(-2, 17, 5, 16);
        c.quadraticCurveTo(8, 13, 4, 11);
        c.strokeStyle = INK;
        c.lineWidth = 6.6;
        c.lineCap = "round";
        c.stroke();
        c.strokeStyle = B;
        c.lineWidth = 4.2;
        c.stroke();
        oval(c, 0, 2, 8, 9, B, S2);
        for (const y of [-1, 2, 5, 8]) {
          c.strokeStyle = L;
          c.lineWidth = 1.6;
          c.beginPath();
          c.moveTo(-4, y);
          c.lineTo(4, y);
          c.stroke();
        }
        for (const s2 of [-1, 1]) {
          c.save();
          c.translate(s2 * 8, 0);
          c.rotate(s2 * (0.4 + Math.sin(t2 * 12) * 0.3));
          oval(c, s2 * 3, 0, 3.6, 2.2, A, dk(A, 0.2));
          c.restore();
        }
        oval(c, 0, -9, 8.5, 7.5, B, S2);
        oval(c, d * 7, -7, 4.5, 2.6, B, S2);
        poly(c, [-4, -15, -1, -21, 2, -15, 5, -20, 6, -14], A);
        eyes(c, d * 1.2, -9, 3.8, 2.6, d);
        gloss(c, -4, -13, 2.2, 1.2);
        break;
      }
      case "knight": {
        const wp = v(sp, "spear") ? "spear" : v(sp, "trident") ? "trident" : v(sp, "axe") ? "axe" : "sword", dd = d >= 0 ? 1 : -1;
        c.save();
        c.translate(12 * dd, 6);
        c.rotate(-0.25 * dd);
        if (wp === "sword") {
          toon(c, () => {
            c.beginPath();
            c.moveTo(-1.6, 0);
            c.lineTo(-1.6, -17);
            c.lineTo(0, -20);
            c.lineTo(1.6, -17);
            c.lineTo(1.6, 0);
            c.closePath();
          }, "#e8ecf4", "#c4c9d4", -1, -20, 1, 0);
          c.fillStyle = A;
          c.strokeStyle = INK;
          c.lineWidth = 1.4;
          c.beginPath();
          c.roundRect(-4, -1, 8, 2.6, 1);
          c.fill();
          c.stroke();
        } else {
          c.strokeStyle = INK;
          c.lineWidth = 3.6;
          c.lineCap = "round";
          c.beginPath();
          c.moveTo(0, 8);
          c.lineTo(0, -20);
          c.stroke();
          c.strokeStyle = "#8a6a48";
          c.lineWidth = 2;
          c.stroke();
          if (wp === "spear") poly(c, [-2.4, -19, 0, -26, 2.4, -19], "#e8ecf4");
          if (wp === "trident") {
            poly(c, [-5, -20, 5, -20, 5, -18, -5, -18], A);
            for (const x of [-4, 0, 4]) poly(c, [x - 1.4, -20, x, -25, x + 1.4, -20], A);
          }
          if (wp === "axe") poly(c, [0, -19, 8, -22, 9, -12, 0, -14], "#e8ecf4");
        }
        c.restore();
        feet(c, 14, 5, t2, dk(B, 0.35), dk(B, 0.5), 3.4);
        oval(c, 0, 6, 9.5, 8, B, S2);
        flat(c, 0, 6, 3, 3, A);
        if (v(sp, "jackal")) {
          for (const s2 of [-1, 1]) poly(c, [s2 * 3, -10, s2 * 7, -24, s2 * 9, -9], L);
          oval(c, 0, -7, 9.5, 9, L, dk(L, 0.2));
          oval(c, d * 3, -3, 5.5, 3.6, L, dk(L, 0.2));
          flat(c, d * 4.5, -4.5, 1.4, 1, "#000", false);
          glowEyes(c, d * 1.5, -9, 4, 1.6, A, d);
          toon(c, () => {
            c.beginPath();
            c.ellipse(0, 0, 10, 3.4, 0, 0, Math.PI);
            c.closePath();
          }, B, S2, -4, 0, 4, 3);
        } else if (v(sp, "triton")) {
          oval(c, 0, -6, 9.5, 9, L, dk(L, 0.1));
          eyes(c, d * 1.5, -5, 3.8, 2.4, d);
          mouth(c, d * 1.5, -0.5, 1.6);
          toon(c, () => {
            c.beginPath();
            c.ellipse(0, -9, 10.2, 8, 0, Math.PI, 0);
            c.closePath();
          }, B, S2, -4, -17, 4, -9);
          poly(c, [-3, -16, 0, -24, 3, -16], A);
          for (const s2 of [-1, 1]) poly(c, [s2 * 9, -10, s2 * 15, -15, s2 * 10, -6], A);
        } else {
          toon(c, () => {
            c.beginPath();
            c.arc(0, -7, 10, Math.PI, 0);
            c.lineTo(10, 1);
            c.lineTo(-10, 1);
            c.closePath();
          }, B, S2, -4, -17, 4, 1);
          c.fillStyle = "#1a1424";
          c.strokeStyle = INK;
          c.lineWidth = 1.2;
          c.beginPath();
          c.roundRect(-7 + d, -8, 14, 4.2, 2);
          c.fill();
          c.stroke();
          glowEyes(c, d * 1.5 + d, -6, 3.2, 1.4, v(sp, "horns") ? "#ff4a5a" : "#8fe8ff", d);
          gloss(c, -5, -13, 3, 1.5);
          if (v(sp, "plume")) {
            c.beginPath();
            c.moveTo(0, -16);
            c.quadraticCurveTo(-11 * dd, -25, -15 * dd, -13);
            c.quadraticCurveTo(-8 * dd, -19, 0, -14);
            c.fillStyle = A;
            c.fill();
            c.strokeStyle = INK;
            c.lineWidth = 1.6;
            c.stroke();
          }
          if (v(sp, "horns")) horns(c, L, -12, 8, 8);
        }
        c.save();
        c.translate(-11 * dd, 6);
        toon(c, () => {
          c.beginPath();
          c.moveTo(-5, -6);
          c.lineTo(5, -6);
          c.lineTo(5, 1);
          c.quadraticCurveTo(0, 8, -5, 1);
          c.closePath();
        }, A, dk(A, 0.25), -2, -6, 2, 6);
        flat(c, 0, -1, 1.6, 1.6, "#fff", false);
        c.restore();
        break;
      }
      case "walrus": {
        feet(c, 14, 8, t2, S2, dk(B, 0.4), 4);
        oval(c, 0, 3, 14, 12, B, S2);
        gloss(c, -7, -5, 3.4, 1.8);
        eyes(c, d * 1.5, -4, 4.8, 2.4, d);
        for (const s2 of [-1, 1]) oval(c, d * 1.5 + s2 * 3.4, 3, 4, 3.4, L, dk(L, 0.12));
        flat(c, d * 1.5, 0.5, 2, 1.4, INK, false);
        for (const s2 of [-1, 1]) poly(c, [d * 1.5 + s2 * 2.4, 5, d * 1.5 + s2 * 3, 13, d * 1.5 + s2 * 4.6, 5], "#fff8e8");
        break;
      }
      case "turtle": {
        feet(c, 14, 8, t2, L, dk(L, 0.2), 3.6);
        oval(c, d * 2, -5, 7, 6.5, L, dk(L, 0.15));
        eyes(c, d * 2, -6, 3.2, 2.2, d);
        mouth(c, d * 2, -1.5, 1.6);
        toon(c, () => {
          c.beginPath();
          c.moveTo(-15, 11);
          c.quadraticCurveTo(-15, -6, 0, -6);
          c.quadraticCurveTo(15, -6, 15, 11);
          c.closePath();
        }, B, S2, -6, -6, 6, 11, 0.62);
        for (const [x, y] of [[-6, 4], [6, 4], [0, 0]]) {
          c.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = i * Math.PI / 3;
            c.lineTo(x + Math.cos(a) * 3.6, y + Math.sin(a) * 3.2);
          }
          c.closePath();
          c.fillStyle = A;
          c.fill();
          c.strokeStyle = dk(B, 0.35);
          c.lineWidth = 1;
          c.stroke();
        }
        gloss(c, -7, 0, 3, 1.5);
        break;
      }
      case "octopus": {
        const big = v(sp, "overlord");
        c.translate(0, -3 + Math.sin(t2 * 3) * 1.5);
        for (let i = 0; i < 6; i++) {
          const x = -11 + i * 4.4;
          c.beginPath();
          c.moveTo(x, 4);
          c.quadraticCurveTo(x + Math.sin(t2 * 5 + i) * 5, 11, x + (i - 2.5) * 1.6, 17);
          c.strokeStyle = INK;
          c.lineWidth = 5.4;
          c.lineCap = "round";
          c.stroke();
          c.strokeStyle = B;
          c.lineWidth = 3.4;
          c.stroke();
        }
        oval(c, 0, -4, 13, 12, B, S2);
        gloss(c, -6, -10, 3.6, 2);
        for (const [x, y] of [[-8, -6], [7, -11], [9, -2]]) flat(c, x, y, 1.4, 1.4, L, false);
        if (big) {
          toon(c, () => {
            c.beginPath();
            c.moveTo(-14, -2);
            c.quadraticCurveTo(-15, -21, 0, -21);
            c.quadraticCurveTo(15, -21, 14, -2);
            c.quadraticCurveTo(0, -11, -14, -2);
            c.closePath();
          }, dk(B, 0.4), dk(B, 0.6), -6, -21, 6, -2);
          for (const [x, y] of [[-6, -4], [0, -2], [6, -4]]) glowEyes(c, x + d, y, 0, 1.8, A, d);
        } else {
          eyes(c, d * 1.5, -3, 4.6, 3, d);
          mouth(c, d * 1.5, 3, 1.8, "o");
        }
        break;
      }
      case "fish": {
        c.translate(0, -2 + Math.sin(t2 * 4) * 2);
        poly(c, [-13, 2, -20, -6 + Math.sin(t2 * 8) * 2, -19, 9 + Math.sin(t2 * 8) * 2], dk(B, 0.1));
        poly(c, [-2, -11, 3, -19, 6, -10], dk(B, 0.1));
        oval(c, 0, 0, 14, 11, B, S2);
        flat(c, d * 2, 5, 9, 5, L, false);
        gloss(c, -6, -6, 3.6, 1.8);
        eyes(c, d * 2, -3, 5, 2.8, d, A);
        c.strokeStyle = INK;
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(d * 2 - 7, 4);
        c.quadraticCurveTo(d * 2, 8, d * 2 + 7, 4);
        c.stroke();
        for (let i = -2; i <= 2; i++) poly(c, [d * 2 + i * 2.6 - 1.2, 4.6 + Math.abs(i) * -0.4, d * 2 + i * 2.6, 7, d * 2 + i * 2.6 + 1.2, 4.6 + Math.abs(i) * -0.4], "#fff", false);
        break;
      }
      case "beetle": {
        for (const s2 of [-1, 1]) for (let i = 0; i < 3; i++) {
          c.strokeStyle = INK;
          c.lineWidth = 2.4;
          c.lineCap = "round";
          c.beginPath();
          c.moveTo(s2 * 8, 2 + i * 4);
          c.lineTo(s2 * 14, 5 + i * 4 + Math.sin(t2 * 12 + i + s2) * 1.5);
          c.stroke();
        }
        oval(c, 0, -8, 6.5, 5, dk(B, 0.4), dk(B, 0.6));
        c.strokeStyle = INK;
        c.lineWidth = 3.4;
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(d, -12);
        c.quadraticCurveTo(d * 2, -20, d * 4 + 3, -21);
        c.stroke();
        c.strokeStyle = A;
        c.lineWidth = 1.8;
        c.stroke();
        eyes(c, d * 1.2, -8, 3, 1.8, d, "#ffe07a");
        oval(c, 0, 5, 12, 10.5, B, S2);
        c.strokeStyle = INK;
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(0, -5);
        c.lineTo(0, 15);
        c.stroke();
        gloss(c, -6, 1, 3, 1.8);
        gloss(c, 5, 1, 2.4, 1.4);
        for (const [x, y] of [[-6, 8], [5, 9]]) flat(c, x, y, 1.6, 1.6, A, false);
        break;
      }
      case "serpent": {
        for (let i = 2; i >= 0; i--) oval(c, Math.sin(t2 * 6 + i) * 2, 10 - i * 6, 12 - i * 2, 5.6, B, S2);
        flat(c, 0, 6, 6, 2.4, L, false);
        if (v(sp, "dragon")) {
          for (const s2 of [-1, 1]) {
            c.strokeStyle = INK;
            c.lineWidth = 3;
            c.lineCap = "round";
            c.beginPath();
            c.moveTo(s2 * 4, -14);
            c.lineTo(s2 * 7, -22);
            c.stroke();
            c.strokeStyle = A;
            c.lineWidth = 1.6;
            c.stroke();
          }
        } else for (const x of [-4, 0, 4]) poly(c, [x - 2, -13, x, -18, x + 2, -13], A);
        oval(c, d * 1.5, -7, 10, 8, B, S2);
        oval(c, d * 3, -3, 6, 3.4, lt(B, 0.15), B);
        gloss(c, -4, -11, 2.6, 1.4);
        eyes(c, d * 1.5, -8, 4.2, 2.6, d);
        c.strokeStyle = "#e8463c";
        c.lineWidth = 1.4;
        c.beginPath();
        c.moveTo(d * 3, 0);
        c.lineTo(d * 3 + Math.sin(t2 * 10) * 1.5, 4);
        c.stroke();
        if (v(sp, "dragon")) for (const s2 of [-1, 1]) {
          c.strokeStyle = INK;
          c.lineWidth = 1.2;
          c.beginPath();
          c.moveTo(d * 3 + s2 * 4, -3);
          c.quadraticCurveTo(d * 3 + s2 * 10, -1, d * 3 + s2 * 11, 4);
          c.stroke();
        }
        break;
      }
      case "fox": {
        c.beginPath();
        c.ellipse(-11 * (d || 1), 5 + Math.sin(t2 * 6) * 1.5, 7, 4.5, -0.6 * (d || 1), 0, TAU2);
        c.fillStyle = B;
        c.fill();
        c.strokeStyle = INK;
        c.lineWidth = LW;
        c.stroke();
        flat(c, -16 * (d || 1), 8, 2.6, 2, "#fff", false);
        feet(c, 14, 4.5, t2, B, S2, 3);
        oval(c, 0, 7, 8, 7, B, S2);
        flat(c, 0, 8, 4.5, 4, L, false);
        for (const s2 of [-1, 1]) {
          poly(c, [s2 * 3, -10, s2 * 11, -25, s2 * 12, -7], B);
          poly(c, [s2 * 5, -11, s2 * 10, -21, s2 * 10.5, -9], A, false);
        }
        oval(c, 0, -5, 10, 8.5, B, S2);
        oval(c, d * 1.5, -1, 6, 4, L, dk(L, 0.08));
        flat(c, d * 2, -2.5, 1.6, 1.2, INK, false);
        eyes(c, d * 1.5, -6, 4, 2.6, d);
        gloss(c, -5, -10, 2.6, 1.3);
        break;
      }
      case "lion": {
        c.beginPath();
        c.moveTo(-8 * (d || 1), 8);
        c.quadraticCurveTo(-17 * (d || 1), 7, -16 * (d || 1), -2 + Math.sin(t2 * 6) * 2);
        c.strokeStyle = INK;
        c.lineWidth = 3.4;
        c.lineCap = "round";
        c.stroke();
        c.strokeStyle = B;
        c.lineWidth = 1.8;
        c.stroke();
        flat(c, -16 * (d || 1), -3, 2.6, 2.6, A);
        feet(c, 14, 6, t2, B, S2, 3.6);
        oval(c, 0, 7, 10, 8, B, S2);
        if (v(sp, "nemes")) {
          toon(c, () => {
            c.beginPath();
            c.moveTo(-12, 4);
            c.lineTo(-10, -16);
            c.lineTo(10, -16);
            c.lineTo(12, 4);
            c.lineTo(7, 4);
            c.lineTo(6, -5);
            c.lineTo(-6, -5);
            c.lineTo(-7, 4);
            c.closePath();
          }, A, dk(A, 0.25), -5, -16, 5, 4);
          for (const y of [-12, -8]) {
            c.strokeStyle = "#ffd35a";
            c.lineWidth = 1.6;
            c.beginPath();
            c.moveTo(-9, y);
            c.lineTo(9, y);
            c.stroke();
          }
        } else for (let i = 0; i < 11; i++) {
          const a = i * TAU2 / 11;
          oval(c, Math.cos(a) * 9.5, -5 + Math.sin(a) * 9, 4.6, 4.6, A, dk(A, 0.2));
        }
        if (v(sp, "qilin")) for (const s2 of [-1, 1]) {
          c.strokeStyle = INK;
          c.lineWidth = 3;
          c.lineCap = "round";
          c.beginPath();
          c.moveTo(s2 * 4, -13);
          c.lineTo(s2 * 7, -22);
          c.stroke();
          c.strokeStyle = "#ffe08a";
          c.lineWidth = 1.6;
          c.stroke();
        }
        oval(c, 0, -5, 8.5, 8, B, S2);
        oval(c, d * 1.5, -1, 5, 3.4, L, dk(L, 0.1));
        flat(c, d * 1.5, -2.6, 1.8, 1.3, INK, false);
        eyes(c, d * 1.5, -6, 3.6, 2.4, d, v(sp, "jade") ? "#c43b4e" : INK);
        gloss(c, -4, -10, 2.4, 1.3);
        break;
      }
      case "mummy": {
        feet(c, 14, 4.5, t2, B, S2, 3);
        for (const s2 of [-1, 1]) {
          c.strokeStyle = INK;
          c.lineWidth = 5;
          c.lineCap = "round";
          c.beginPath();
          c.moveTo(s2 * 7, 2);
          c.lineTo(s2 * 13, 5 + Math.sin(t2 * 6 + s2) * 2);
          c.stroke();
          c.strokeStyle = B;
          c.lineWidth = 3;
          c.stroke();
        }
        toon(c, () => {
          c.beginPath();
          c.roundRect(-8, -1, 16, 14, 5);
        }, B, S2, -4, -1, 4, 13);
        for (const y of [3, 6.5, 10]) {
          c.strokeStyle = S2;
          c.lineWidth = 1.2;
          c.beginPath();
          c.moveTo(-7, y);
          c.lineTo(7, y + 1.5);
          c.stroke();
        }
        oval(c, 0, -8, 10.5, 9.5, B, S2);
        for (const y of [-13, -4]) {
          c.strokeStyle = S2;
          c.lineWidth = 1.3;
          c.beginPath();
          c.moveTo(-9, y);
          c.lineTo(9, y + 1.5);
          c.stroke();
        }
        c.fillStyle = "#2a1f33";
        c.beginPath();
        c.roundRect(-7 + d, -10.5, 14, 4.6, 2);
        c.fill();
        glowEyes(c, d * 1.5, -8.2, 3, 1.4, A, d);
        gloss(c, -5, -13, 2.6, 1.3);
        break;
      }
      case "hound": {
        feet(c, 14, 6, t2, S2, dk(B, 0.4), 3.4);
        oval(c, 0, 6, 11, 8, B, S2);
        if (v(sp, "cosmic")) for (const [x, y] of [[-5, 5], [4, 8], [6, 2]]) sparkle(c, x, y, 2, "#ffffff");
        for (const s2 of [-1, 1]) poly(c, [s2 * 3, -10, s2 * 9, -21, s2 * 11, -6], B);
        oval(c, 0, -5, 10, 8.5, B, S2);
        oval(c, d * 2, 0, 6, 4, L, B);
        flat(c, d * 2.5, -1.5, 1.8, 1.4, INK, false);
        glowEyes(c, d * 1.5, -6, 4, 1.8, A, d);
        c.strokeStyle = INK;
        c.lineWidth = 1.2;
        c.beginPath();
        c.moveTo(d * 2 - 3, 2.5);
        c.lineTo(d * 2 + 3, 2.5);
        c.stroke();
        poly(c, [d * 2 - 2, 2.5, d * 2 - 1, 5, d * 2, 2.5], "#fff", false);
        poly(c, [d * 2 + 1, 2.5, d * 2 + 2, 5, d * 2 + 3, 2.5], "#fff", false);
        break;
      }
      case "fiend": {
        const big = v(sp, "tyrant");
        wingPair(c, dk(B, 0.35), t2, -2, big ? 17 : 14);
        feet(c, 14, 6, t2, dk(B, 0.3), dk(B, 0.5), 3.6);
        oval(c, 0, 3, 12.5, 12, B, S2);
        flat(c, d, 7, 6.5, 4.6, L, false);
        c.save();
        c.shadowColor = A;
        c.shadowBlur = 8;
        c.strokeStyle = A;
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(-8, 2);
        c.lineTo(-5, 7);
        c.moveTo(7, 0);
        c.lineTo(9, 5);
        c.stroke();
        c.restore();
        horns(c, "#3a2a2a", -7, 7, big ? 11 : 8);
        if (big) poly(c, [-6, -11, -5, -17, -2, -13, 0, -19, 2, -13, 5, -17, 6, -11], "#ffd35a");
        glowEyes(c, d * 1.5, -2, 4.4, 2.2, "#ffe07a", d);
        mouth(c, d * 1.5, 4, 2.6, "grin");
        break;
      }
      case "cloud": {
        c.translate(0, -3 + Math.sin(t2 * 3) * 2);
        for (const [x, y, r] of [[-9, 3, 7], [9, 3, 7], [-4, -4, 8], [5, -5, 8], [0, 5, 8]]) oval(c, x, y, r, r * 0.9, B, S2, 0.7);
        for (const [x, y, r] of [[-9, 3, 5.8], [9, 3, 5.8], [-4, -4, 6.8], [5, -5, 6.8], [0, 5, 6.8]]) flat(c, x, y - 0.6, r, r * 0.85, B, false);
        gloss(c, -4, -8, 4, 2);
        eyes(c, d * 1.5, 0, 4, 2.4, d);
        mouth(c, d * 1.5, 4, 1.8);
        blush(c, d * 1.5, 2.6, 7.5);
        sparkle(c, 12, -10, 2.4, A);
        break;
      }
      case "bird": {
        c.translate(0, -3 + Math.sin(t2 * 6) * 2);
        featherWings(c, L, t2, 0);
        oval(c, 0, 2, 11, 10, B, S2);
        for (const a of [-0.4, 0, 0.4]) {
          c.save();
          c.rotate(a);
          oval(c, 0, -12, 1.8, 4.6, A, dk(A, 0.2));
          c.restore();
        }
        poly(c, [d * 2 - 3, 1, d * 2 + 3, 1, d * 2, 6], A);
        eyes(c, d * 2, -3, 4, 2.4, d);
        gloss(c, -5, -4, 2.6, 1.4);
        for (const s2 of [-1, 1]) {
          c.strokeStyle = A;
          c.lineWidth = 2;
          c.beginPath();
          c.moveTo(s2 * 3, 11);
          c.lineTo(s2 * 4, 15);
          c.stroke();
        }
        break;
      }
      case "monk": {
        feet(c, 14, 4.5, t2, "#8a5a3a", "#6a3f26", 3);
        oval(c, 0, 6, 11, 8.5, B, S2);
        c.strokeStyle = dk(B, 0.35);
        c.lineWidth = 2.6;
        c.beginPath();
        c.moveTo(-9, 1);
        c.lineTo(9, 12);
        c.stroke();
        oval(c, 0, -6, 8.5, 8, L, dk(L, 0.12));
        for (const x of [-2, 0, 2]) flat(c, x, -11.5, 0.8, 0.8, dk(L, 0.4), false);
        c.strokeStyle = INK;
        c.lineWidth = 1.4;
        c.beginPath();
        c.arc(-3 + d, -6, 1.6, 0.2, Math.PI - 0.2);
        c.moveTo(4.6 + d, -6);
        c.arc(3 + d, -6, 1.6, 0.2, Math.PI - 0.2);
        c.stroke();
        oval(c, 0, 2, 4, 3, L, dk(L, 0.12));
        c.save();
        c.shadowColor = A;
        c.shadowBlur = 10;
        c.globalAlpha = 0.6;
        c.strokeStyle = A;
        c.lineWidth = 1.4;
        c.beginPath();
        c.arc(0, -6, 11, 0, TAU2);
        c.stroke();
        c.restore();
        break;
      }
      case "comet": {
        c.translate(0, -4 + Math.sin(t2 * 5) * 2);
        for (let i = 0; i < 3; i++) {
          c.save();
          c.globalAlpha = 0.7 - i * 0.18;
          c.strokeStyle = i % 2 ? L : A;
          c.lineWidth = 5 - i;
          c.lineCap = "round";
          c.beginPath();
          c.moveTo(-6 * (d || 1), -4 + i * 4);
          c.quadraticCurveTo(-14 * (d || 1), -6 + i * 4, -22 * (d || 1), -10 + i * 6);
          c.stroke();
          c.restore();
        }
        c.save();
        c.shadowColor = A;
        c.shadowBlur = 14;
        oval(c, 0, 0, 10, 10, B, S2);
        c.restore();
        flat(c, 0, 1, 6, 6, L, false);
        eyes(c, d * 1.5, -1, 3.6, 2.4, d);
        mouth(c, d * 1.5, 3.5, 1.6);
        break;
      }
      case "vortex": {
        c.translate(0, -3 + Math.sin(t2 * 3) * 2);
        c.save();
        c.rotate(t2 * 1.5);
        for (let i = 0; i < 3; i++) {
          c.rotate(TAU2 / 3);
          c.beginPath();
          for (let a = 0; a < 4; a += 0.2) c.lineTo(Math.cos(a) * (5 + a * 3.4), Math.sin(a) * (5 + a * 3.4));
          c.strokeStyle = INK;
          c.lineWidth = 5.4;
          c.lineCap = "round";
          c.stroke();
          c.strokeStyle = i % 2 ? B : A;
          c.lineWidth = 3.4;
          c.stroke();
        }
        c.restore();
        flat(c, 0, 0, 8, 8, dk(B, 0.4));
        flat(c, d * 1.2, 0, 5.6, 5.6, "#ffffff");
        c.save();
        c.shadowColor = A;
        c.shadowBlur = 8;
        flat(c, d * 2.2, 0.4, 3, 3, A, false);
        c.restore();
        flat(c, d * 2.2, 0.4, 1.4, 1.4, INK, false);
        break;
      }
      case "gargoyle": {
        wingPair(c, dk(B, 0.2), t2, -2, 13);
        feet(c, 12, 5, t2, S2, dk(B, 0.4));
        oval(c, 0, 2, 12, 11, B, S2);
        horns(c, L, -8, 6, 8);
        gloss(c, -6, -4, 3, 1.8);
        eyes(c, d * 1.5, 0, 4.4, 3, d, A);
        mouth(c, d * 1.5, 6.5, 2.2, "fang");
        break;
      }
      case "toad": {
        feet(c, 14, 9, t2, S2, dk(B, 0.4), 4);
        oval(c, 0, 4, 15, 10, B, S2);
        flat(c, 0, 8, 9, 5, L, false);
        for (const s2 of [-1, 1]) {
          oval(c, s2 * 7, -6, 5.4, 5.4, B, S2);
          flat(c, s2 * 7 + d, -6.4, 3.4, 3.6, "#fff");
          flat(c, s2 * 7 + d * 1.8, -6, 1.8, 2.2, INK, false);
        }
        if (v(sp, "star")) sparkle(c, 0, -10, 3.4, A);
        else if (v(sp, "sun")) {
          c.save();
          c.shadowColor = A;
          c.shadowBlur = 8;
          flat(c, 0, -9, 3, 3, A);
          c.restore();
        }
        c.strokeStyle = INK;
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(d - 8, 2);
        c.quadraticCurveTo(d, 6, d + 8, 2);
        c.stroke();
        blush(c, d, 3, 10);
        gloss(c, -8, -1, 3, 1.6);
        break;
      }
      case "caster": {
        for (let i = 0; i < 4; i++) {
          const a = t2 * 1.3 + i * 1.57;
          flat(c, Math.cos(a) * 18, -6 + Math.sin(a) * 5, 1.8, 1.8, A, false);
        }
        staff(c, d, A, t2);
        c.translate(0, Math.sin(t2 * 3) * 1.4);
        toon(c, () => {
          c.beginPath();
          c.moveTo(-13, 14);
          c.quadraticCurveTo(-12, -4, 0, -6);
          c.quadraticCurveTo(12, -4, 13, 14);
          c.closePath();
        }, B, S2, -6, -6, 6, 14);
        flat(c, 0, 4, 3, 3, A);
        if (v(sp, "skull")) {
          oval(c, 0, -10, 9, 8.5, L, dk(L, 0.1));
          for (const s2 of [-1, 1]) {
            flat(c, s2 * 3.4 + d, -10, 2.6, 3, "#2a2238", false);
            c.save();
            c.shadowColor = A;
            c.shadowBlur = 6;
            flat(c, s2 * 3.4 + d * 1.5, -10, 1.2, 1.2, A, false);
            c.restore();
          }
          toon(c, () => {
            c.beginPath();
            c.moveTo(-11, -4);
            c.quadraticCurveTo(-12, -23, 0, -23);
            c.quadraticCurveTo(12, -23, 11, -4);
            c.quadraticCurveTo(0, -17, -11, -4);
            c.closePath();
          }, dk(B, 0.3), dk(B, 0.5), -5, -23, 5, -4);
        } else {
          oval(c, 0, -10, 8.5, 8, L, dk(L, 0.1));
          eyes(c, d * 1.5, -10, 3.4, 2.2, d, v(sp, "crystal") ? A : INK);
          mouth(c, d * 1.5, -5.5, 1.5);
          if (v(sp, "nemes")) {
            toon(c, () => {
              c.beginPath();
              c.moveTo(-11, -9);
              c.lineTo(-9, -21);
              c.lineTo(9, -21);
              c.lineTo(11, -9);
              c.lineTo(10, 2);
              c.lineTo(7, -9);
              c.lineTo(-7, -9);
              c.lineTo(-10, 2);
              c.closePath();
            }, A, dk(A, 0.25), -5, -21, 5, 2);
            for (const y of [-18, -14]) {
              c.strokeStyle = "#3f5ad8";
              c.lineWidth = 1.6;
              c.beginPath();
              c.moveTo(-9, y);
              c.lineTo(9, y);
              c.stroke();
            }
          }
          if (v(sp, "crown")) {
            poly(c, [-8, -16, -8, -24, -4, -19, 0, -27, 4, -19, 8, -24, 8, -16], "#ffd35a");
            oval(c, d * 1.5, -3, 4.5, 3.6, "#f4f4f4", "#d8d8d8");
          }
          if (v(sp, "crystal")) {
            c.save();
            c.shadowColor = A;
            c.shadowBlur = 10;
            poly(c, [-7, -15, -5, -24, -2, -16], A);
            poly(c, [-2, -17, 1, -28, 4, -17], A);
            poly(c, [4, -16, 7, -24, 8, -14], A);
            c.restore();
          }
          if (v(sp, "fins")) for (const s2 of [-1, 1]) poly(c, [s2 * 8, -12, s2 * 16, -18, s2 * 10, -6], A);
        }
        break;
      }
    }
  }
  var R = (shape, base, acc, light, flags) => [shape, base, acc, light, flags];
  var LD_SPECS = {
    // Whispering Grove
    flora_0: R("pixie", "#7fdc5a", "#c8ffb0", "#ffe0c8"),
    flora_1: R("mushroom", "#7fd05a", "#d8ffb0", "#f4ead2"),
    flora_2: R("hedgehog", "#a07a52", "#6fae4a", "#f0dcc0"),
    flora_3: R("imp", "#d9463c", "#5fae45", "#ffb0a0"),
    flora_4: R("deer", "#b07a4a", "#e8d0a0", "#f0dcc0"),
    flora_5: R("boar", "#8a5a4a", "#6fae4a", "#d9b0a0"),
    flora_6: R("lizard", "#6fcf5a", "#9fe86a", "#e0f8c0", "wings"),
    flora_7: R("mushroom", "#e8463c", "#7dffb0", "#f4ead2", "shaman"),
    flora_8: R("ent", "#8a6a48", "#6fcf5a", "#ffe07a"),
    flora_9: R("boar", "#6a4a3a", "#8fcf5a", "#c9a08a"),
    flora_boss: R("pixie", "#b07ae8", "#e8c0ff", "#ffe0c8", "queen"),
    flora_giant: R("ent", "#7a5a3a", "#5fbf4a", "#ffe07a"),
    // Sunken Bathhouse
    aqua_0: R("jelly", "#8fd8ff", "#c8a0ff", "#e0f6ff"),
    aqua_1: R("hood", "#3a9ac8", "#8fe8ff"),
    aqua_2: R("crab", "#ff6a4a", "#ffd0a0", "#ffc0a0"),
    aqua_3: R("seahorse", "#3fa8e0", "#ffd36a", "#c8ecff"),
    aqua_4: R("knight", "#3a8ab0", "#ffd36a", "#ffe0c8", "triton,trident"),
    aqua_5: R("walrus", "#a8785a", "#fff8e8", "#e0c0a0"),
    aqua_6: R("lizard", "#3fc0d0", "#ffb347", "#d0f8f8"),
    aqua_7: R("turtle", "#5a9a4a", "#8fbf6a", "#c8e8a0"),
    aqua_8: R("octopus", "#5a7ae0", "#ffe07a", "#b0c8ff"),
    aqua_9: R("turtle", "#d86a5a", "#ffb0a0", "#c8e8a0"),
    aqua_boss: R("fish", "#3a8ab0", "#1d1530", "#d8f4ff"),
    aqua_caster: R("caster", "#2a7a9a", "#7fe8ff", "#c8f0ff", "fins"),
    // Sunlit Bazaar
    sand_0: R("beetle", "#9a6a32", "#e8b23a"),
    sand_1: R("hood", "#e8c07a", "#ffd36a"),
    sand_2: R("bat", "#a8784a", "#7a5432", "#e8c8a0", "red"),
    sand_3: R("imp", "#2f9a8a", "#e8b23a", "#a8e8d8"),
    sand_4: R("knight", "#e8b23a", "#3f7ad8", "#2a2430", "jackal,spear"),
    sand_5: R("serpent", "#d8a24a", "#c86a2a", "#fff0c8"),
    sand_6: R("fox", "#f0c890", "#ffb0a0", "#fff4e0"),
    sand_7: R("lion", "#e8b45a", "#3f6ad8", "#fff0c8", "nemes"),
    sand_8: R("mummy", "#e8dcc0", "#ffd36a"),
    sand_9: R("beetle", "#e8b23a", "#3fb0d0"),
    sand_boss: R("caster", "#e8b23a", "#ffd36a", "#c9845a", "nemes"),
    sand_giant: R("lion", "#d8a24a", "#3f6ad8", "#fff0c8", "nemes"),
    // Smelting Pit
    forge_0: R("slime", "#5a3a34", "#ff8a2a", void 0, "lava,glow"),
    forge_1: R("hood", "#6a6a74", "#ff8a2a"),
    forge_2: R("bat", "#c84a2e", "#5a2418", "#ffb347"),
    forge_3: R("lizard", "#ff7a2a", "#ffe07a", "#ffd36a", "flame"),
    forge_4: R("knight", "#8a94aa", "#e8463c", void 0, "plume"),
    forge_5: R("hound", "#4a4a52", "#ff8a2a", "#7a7a84"),
    forge_6: R("lizard", "#c43b2e", "#ffd36a", "#ffb347", "crest,flame"),
    forge_7: R("golem", "#9a6a4a", "#ff8a2a", void 0, "furnace"),
    forge_8: R("fiend", "#6a2a2a", "#ff8a2a", "#9a4a3a"),
    forge_9: R("golem", "#6a6a74", "#ff8a2a"),
    forge_boss: R("fiend", "#4a1a1a", "#ff5a2a", "#8a3a2a", "tyrant"),
    forge_giant: R("golem", "#7a5a4a", "#ff8a2a", void 0, "furnace,crown"),
    // Prism Grotto
    crystal_0: R("slime", "#b07aff", "#e8d0ff", void 0, "gem"),
    crystal_1: R("wisp", "#6fc8ff", "#9fe8ff", "#e0f8ff"),
    crystal_2: R("bat", "#6a5ac0", "#3a2a7a", "#c8b8ff"),
    crystal_3: R("imp", "#8a5ad8", "#7fe8ff", "#d8c0ff"),
    crystal_4: R("knight", "#7a8ad8", "#5fe8ff", void 0, "plume"),
    crystal_5: R("bear", "#eef2ff", "#9fe8ff", "#ffffff", "crystal"),
    crystal_6: R("lizard", "#9a7ae0", "#c47aff", "#e0d0ff", "crest"),
    crystal_7: R("golem", "#9a6ae0", "#e8d0ff", void 0, "crystal"),
    crystal_8: R("golem", "#a8c0e8", "#5fe8ff", void 0, "crystal"),
    crystal_9: R("golem", "#5a7ae0", "#9fe8ff", void 0, "crystal"),
    crystal_boss: R("caster", "#5a7ad8", "#5fe8ff", "#e0e8ff", "crystal"),
    crystal_giant: R("golem", "#7a9ae0", "#c47aff", void 0, "crystal,crown"),
    // Brass Foundry
    clock_0: R("slime", "#4a4458", "#ffc84a", void 0, "oil,glow"),
    clock_1: R("hood", "#e8e8ee", "#7fe8ff"),
    clock_2: R("bat", "#7a7a84", "#4a4a54", "#c8964a", "gear"),
    clock_3: R("goblin", "#7fb85a", "#8a5a2a", void 0, "goggles,wrench"),
    clock_4: R("knight", "#c8964a", "#e8463c", void 0, "plume,axe"),
    clock_5: R("bear", "#8a6a4a", "#c8964a", "#d9b48a", "armor"),
    clock_6: R("lizard", "#5fb85a", "#c8964a", "#d8f0c0", "key"),
    clock_7: R("golem", "#b8864a", "#ff8a2a", void 0, "boiler"),
    clock_8: R("knight", "#7a7f8a", "#ffc84a", void 0, "spear"),
    clock_9: R("golem", "#c87a4a", "#7fe8ff"),
    clock_boss: R("goblin", "#7fb85a", "#5a3a24", void 0, "goggles,tophat,wrench"),
    clock_giant: R("golem", "#b8864a", "#ffc84a", void 0, "boiler,crown"),
    // Cloud Sanctum
    celestial_0: R("cloud", "#ffffff", "#ffd35a"),
    celestial_1: R("wisp", "#ffd36a", "#ffe08a", "#fff8d0", "halo"),
    celestial_2: R("bird", "#ffffff", "#ffb02e", "#e8eef8"),
    celestial_3: R("cherub", "#ffffff", "#ffd35a", "#ffd8c0"),
    celestial_4: R("knight", "#e8b23a", "#e8463c", void 0, "plume"),
    celestial_5: R("lion", "#8fdcb0", "#4fbf88", "#e0f8ec", "jade"),
    celestial_6: R("lion", "#f0a83a", "#4fbf98", "#ffe8b8", "qilin"),
    celestial_7: R("serpent", "#5fcf7a", "#e8b23a", "#e0f8d0", "dragon"),
    celestial_8: R("monk", "#e8783a", "#ffe08a", "#ffd8b8"),
    celestial_9: R("lion", "#f2c96a", "#e8963a", "#fff3d0"),
    celestial_boss: R("caster", "#f4f0e6", "#e8b23a", "#ffe0c8", "crown"),
    celestial_giant: R("lion", "#f0a83a", "#4fbf98", "#ffe8b8", "qilin"),
    // Lantern Crypt
    shadow_0: R("slime", "#4a4068", "#f07aff", void 0, "horns,glow"),
    shadow_1: R("hood", "#4a3e70", "#f07aff"),
    shadow_2: R("bat", "#5a4a7a", "#33284a", "#b8a0f0", "red"),
    shadow_3: R("imp", "#8a5ac0", "#f07aff", "#d8b8f8"),
    shadow_4: R("knight", "#3e3850", "#e8463c", "#9a94b0", "horns"),
    shadow_5: R("hound", "#33293f", "#ff4a5a", "#5a5070"),
    shadow_6: R("lizard", "#7a6ab8", "#b06cff", "#d0c8f0", "crest"),
    shadow_7: R("gargoyle", "#6a6078", "#f07aff", "#9a90aa"),
    shadow_8: R("bones", "#e8e4f0", "#c47aff"),
    shadow_9: R("gargoyle", "#8a8f99", "#7fe8ff", "#b8bcc4"),
    shadow_boss: R("caster", "#4a3a7a", "#c47aff", "#e8e4f0", "skull"),
    shadow_giant: R("golem", "#4a4458", "#f07aff", void 0, "crown"),
    // Starlight Altar
    astral_0: R("slime", "#8a5ae8", "#ffe08a", void 0, "star"),
    astral_1: R("comet", "#5fa8ff", "#9fe8ff", "#e0f0ff"),
    astral_2: R("bat", "#3a3a8a", "#1e1e5a", "#ffd36a", "star"),
    astral_3: R("imp", "#c84a3a", "#ffb347", "#ffb08a"),
    astral_4: R("knight", "#5a5ab0", "#c47aff", void 0, "plume"),
    astral_5: R("hound", "#2e2e78", "#ff7ad8", "#6a6ac8", "cosmic"),
    astral_6: R("lizard", "#3fa8d8", "#ffd36a", "#c8f0ff", "flame"),
    astral_7: R("toad", "#5a8ad8", "#ffe08a", "#c8dcff", "star"),
    astral_8: R("vortex", "#8a5ae8", "#ff7ad8"),
    astral_9: R("toad", "#e8a23a", "#ffe08a", "#fff0c8", "sun"),
    astral_boss: R("octopus", "#5a3a9a", "#f07aff", "#b08aff", "overlord"),
    astral_giant: R("golem", "#3a3a8a", "#ff7ad8", void 0, "cosmic,crown")
  };

  // src/sprites.ts
  var TAU3 = Math.PI * 2;
  function ell(c, x, y, rx, ry, fill) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, TAU3);
    c.fillStyle = fill;
    c.fill();
  }
  function circ(c, x, y, r, fill) {
    ell(c, x, y, r, r, fill);
  }
  function poly2(c, pts, fill, stroke) {
    c.beginPath();
    c.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = 1.5;
      c.stroke();
    }
  }
  function line(c, x1, y1, x2, y2, col, w) {
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.strokeStyle = col;
    c.lineWidth = w;
    c.lineCap = "round";
    c.stroke();
  }
  function star(c, x, y, r, fill) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rr3 = i % 2 ? r * 0.45 : r;
      pts.push(x + Math.cos(a) * rr3, y + Math.sin(a) * rr3);
    }
    poly2(c, pts, fill);
  }
  var OUT = "#2a1f33";
  var LOOKS2 = {
    squire: { skin: "#ffd9b8", hair: "#8a5a32", outfit: "#d9643a", trim: "#f2c14e", eye: "#3a2a20", hair_style: "spiky" },
    spark: { skin: "#ffe0c4", hair: "#f6c443", outfit: "#3b8ad9", trim: "#ffe27a", eye: "#2a3a60", hair_style: "bob" },
    acolyte: { skin: "#f2e2d2", hair: "#3c4a3a", outfit: "#3f6b4c", trim: "#a8e08a", eye: "#7cff7a", hair_style: "none", hood: "#2f5a3e", glowEyes: true },
    archer: { skin: "#ffdcbf", hair: "#9ed65a", outfit: "#3e8a4f", trim: "#e9f59a", eye: "#2f4a20", hair_style: "tail" },
    warden: { skin: "#f7cfae", hair: "#6a6f80", outfit: "#4d6a9e", trim: "#9fe2ff", eye: "#20304a", hair_style: "none" },
    binder: { skin: "#eedbe8", hair: "#3a2650", outfit: "#5b3b86", trim: "#d4a6ff", eye: "#d48cff", hair_style: "none", hood: "#4a2d72", glowEyes: true },
    duelist: { skin: "#ffe3cf", hair: "#9aa0c8", outfit: "#2a2433", trim: "#ff4d6a", eye: "#ff3355", hair_style: "long" },
    frost: { skin: "#ffe9df", hair: "#8fe3ff", outfit: "#e8f6ff", trim: "#4fb8ff", eye: "#2f8fe0", hair_style: "long" },
    summoner: { skin: "#ffdcc4", hair: "#ff8a3d", outfit: "#7a3fb0", trim: "#ffcf6a", eye: "#6a2a20", hair_style: "bob" },
    sovereign: { skin: "#e8dcef", hair: "#1c1430", outfit: "#1f1630", trim: "#a35cff", eye: "#c88bff", hair_style: "spiky", glowEyes: true },
    sage: { skin: "#ffe0c8", hair: "#f4f4ff", outfit: "#2b3a8a", trim: "#ffe07a", eye: "#2a3a80", hair_style: "none" },
    gravekid: { skin: "#f3e9da", hair: "#3f5a34", outfit: "#6a7a4a", trim: "#c9e08a", eye: "#3a2a20", hair_style: "spiky" },
    reaper: { skin: "#f1e7f7", hair: "#cfc6ff", outfit: "#262040", trim: "#e2d4ff", eye: "#b9a8ff", hair_style: "long", hood: "#332a55", glowEyes: true },
    shadowhunter: { skin: "#f1e4f0", hair: "#1a1430", outfit: "#1f1a2e", trim: "#9b6bff", eye: "#b48cff", hair_style: "spiky", glowEyes: true },
    alchemist: { skin: "#f6dcd0", hair: "#9a1f2e", outfit: "#7a1f2a", trim: "#ffb0a0", eye: "#5a1020", hair_style: "spiky" },
    foxshaman: { skin: "#fff0e6", hair: "#f4f2ff", outfit: "#fff6f0", trim: "#e2384e", eye: "#e24a5e", hair_style: "long" },
    bastion: { skin: "#f2d2b6", hair: "#6a6f80", outfit: "#8a93a8", trim: "#dfe8f5", eye: "#20304a", hair_style: "none" },
    forgemaster: { skin: "#f0c8a8", hair: "#ff7a2a", outfit: "#6a4a32", trim: "#ffb04a", eye: "#3a2010", hair_style: "spiky" },
    abyssal: { skin: "#d8c8e8", hair: "#140c22", outfit: "#2a1640", trim: "#b46bff", eye: "#d08bff", hair_style: "none", hood: "#24123a", glowEyes: true },
    tyrant: { skin: "#ffd2b8", hair: "#c8281e", outfit: "#7a1f1a", trim: "#ffb03a", eye: "#ff7a1a", hair_style: "spiky", glowEyes: true },
    heavenfist: { skin: "#f3c9a4", hair: "#1c1410", outfit: "#e0772a", trim: "#d8282e", eye: "#2a1a10", hair_style: "spiky" },
    legion: { skin: "#d8d4e4", hair: "#20202a", outfit: "#1e2230", trim: "#6ff0e0", eye: "#9a6bff", hair_style: "spiky", glowEyes: true },
    swordgod: { skin: "#ffe6d8", hair: "#3a4ad0", outfit: "#1e2a6a", trim: "#c8d8ff", eye: "#7ab8ff", hair_style: "spiky", glowEyes: true },
    eternity: { skin: "#fff0e2", hair: "#ffe8a0", outfit: "#fbf6ff", trim: "#ffcf4a", eye: "#3a6ad9", hair_style: "long" }
  };
  function body(c, L, t2) {
    ell(c, -5, 17, 4, 3.2, OUT);
    ell(c, 5, 17, 4, 3.2, OUT);
    c.beginPath();
    c.moveTo(-9, 2);
    c.quadraticCurveTo(-12, 15, -11, 17);
    c.lineTo(11, 17);
    c.quadraticCurveTo(12, 15, 9, 2);
    c.closePath();
    c.fillStyle = L.outfit;
    c.fill();
    c.strokeStyle = OUT;
    c.lineWidth = 1.6;
    c.stroke();
    line(c, -10, 11, 10, 11, L.trim, 2);
    circ(c, -10, 8, 3.4, L.skin);
    circ(c, 10, 8 + Math.sin(t2 * 6) * 0.6, 3.4, L.skin);
  }
  function head(c, L, t2) {
    const hy = -9;
    if (L.hair_style === "long") {
      c.beginPath();
      c.ellipse(0, hy + 4, 14, 15, 0, 0, TAU3);
      c.fillStyle = L.hair;
      c.fill();
    }
    if (L.hair_style === "tail") {
      c.beginPath();
      c.moveTo(9, hy - 6);
      c.quadraticCurveTo(22, hy + 2 + Math.sin(t2 * 4) * 2, 14, hy + 14);
      c.quadraticCurveTo(14, hy + 2, 6, hy - 2);
      c.fillStyle = L.hair;
      c.fill();
    }
    if (L.hood) {
      c.beginPath();
      c.ellipse(0, hy + 1, 15, 15, 0, 0, TAU3);
      c.fillStyle = L.hood;
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      poly2(c, [-6, hy - 13, 0, hy - 22, 6, hy - 13], L.hood);
    }
    c.beginPath();
    c.arc(0, hy, 12, 0, TAU3);
    c.fillStyle = L.skin;
    c.fill();
    c.strokeStyle = OUT;
    c.lineWidth = 1.6;
    c.stroke();
    c.fillStyle = L.hair;
    if (L.hair_style === "spiky") {
      poly2(c, [-13, hy - 1, -12, hy - 12, -7, hy - 9, -5, hy - 16, 0, hy - 11, 5, hy - 17, 7, hy - 10, 13, hy - 13, 12, hy - 1, 6, hy - 6, 0, hy - 4, -6, hy - 6], L.hair);
    } else if (L.hair_style === "bob" || L.hair_style === "tail") {
      c.beginPath();
      c.arc(0, hy - 1, 12.5, Math.PI, 0);
      c.lineTo(12, hy + 2);
      c.quadraticCurveTo(4, hy - 7, -3, hy - 3);
      c.quadraticCurveTo(-8, hy - 6, -12, hy + 3);
      c.closePath();
      c.fill();
    } else if (L.hair_style === "long") {
      c.beginPath();
      c.arc(0, hy - 1, 12.5, Math.PI, 0);
      c.quadraticCurveTo(6, hy - 4, 0, hy - 6);
      c.quadraticCurveTo(-6, hy - 4, -12.5, hy - 1);
      c.fill();
    }
    if (L.hood) {
      c.beginPath();
      c.arc(0, hy - 2, 12.5, Math.PI * 1.05, Math.PI * 1.95);
      c.lineTo(0, hy - 5);
      c.closePath();
      c.fillStyle = L.hood;
      c.fill();
    }
    const blink = t2 % 3.7 < 0.12;
    for (const ex of [-4.6, 4.6]) {
      if (blink) {
        line(c, ex - 2, hy + 1, ex + 2, hy + 1, OUT, 1.5);
        continue;
      }
      if (L.glowEyes) {
        c.shadowColor = L.eye;
        c.shadowBlur = 6;
      }
      ell(c, ex, hy + 1, 2.4, 3.2, L.glowEyes ? L.eye : OUT);
      c.shadowBlur = 0;
      if (!L.glowEyes) {
        ell(c, ex, hy + 2, 1.6, 1.8, L.eye);
      }
      circ(c, ex + 0.8, hy - 0.4, 0.9, "#fff");
    }
    ell(c, -7.5, hy + 5, 2.2, 1.3, "rgba(255,120,140,.45)");
    ell(c, 7.5, hy + 5, 2.2, 1.3, "rgba(255,120,140,.45)");
    c.beginPath();
    c.arc(0, hy + 5.5, 1.6, 0.2, Math.PI - 0.2);
    c.strokeStyle = OUT;
    c.lineWidth = 1.2;
    c.stroke();
  }
  function zombie(c, t2, s2 = 1) {
    c.save();
    c.scale(s2, s2);
    const sw = Math.sin(t2 * 5) * 1.2;
    line(c, -3, 9, -4, 15, "#4a5a3a", 3);
    line(c, 3, 9, 4 + sw, 15, "#4a5a3a", 3);
    poly2(c, [-6, -1, 6, -1, 6, 10, -6, 10], "#7a6a9a", OUT);
    line(c, -6, 4, 6, 4, "#5a4a7a", 1.2);
    line(c, 5, 1, 13, 1 + sw, "#9ac47a", 3);
    line(c, 5, 5, 13, 5 - sw, "#9ac47a", 3);
    c.beginPath();
    c.arc(0, -7, 7.5, 0, TAU3);
    c.fillStyle = "#9ac47a";
    c.fill();
    c.strokeStyle = OUT;
    c.lineWidth = 1.4;
    c.stroke();
    line(c, -4, -12, 0, -10, OUT, 1);
    line(c, -3, -13, -3, -9, OUT, 0.8);
    circ(c, -2.5, -6, 1.8, "#fff");
    circ(c, 3, -6.5, 2.2, "#fff");
    circ(c, -2.3, -6, 0.8, OUT);
    circ(c, 3.3, -6.3, 1, OUT);
    c.beginPath();
    c.arc(1, -2.5, 2, 0.2, Math.PI - 0.2);
    c.strokeStyle = OUT;
    c.lineWidth = 1;
    c.stroke();
    c.restore();
  }
  function skelSoldier(c, t2, shield) {
    const sw = Math.sin(t2 * 8) * 1.5;
    line(c, -3, 7, -4 - sw, 14, "#efe8d6", 2.4);
    line(c, 3, 7, 4 + sw, 14, "#efe8d6", 2.4);
    poly2(c, [-5, -3, 5, -3, 4, 8, -4, 8], "#2f4a4a", OUT);
    for (const y of [0, 3]) line(c, -3, y, 3, y, "#efe8d6", 1.2);
    c.save();
    c.translate(6, 2);
    c.rotate(-0.6 + Math.sin(t2 * 6) * 0.4);
    poly2(c, [-1, 0, 1, 0, 0.8, -12, 0, -14, -0.8, -12], "#c9d4e8", OUT);
    line(c, -3, 0, 3, 0, "#6a5a3a", 2);
    c.restore();
    if (shield) {
      circ(c, -6, 3, 4.5, "#3a5a6a");
      c.strokeStyle = "#6ff0e0";
      c.lineWidth = 1.2;
      c.stroke();
    }
    circ(c, 0, -9, 6, "#f4efe2");
    c.strokeStyle = OUT;
    c.lineWidth = 1.2;
    c.stroke();
    c.shadowColor = "#6ff0e0";
    c.shadowBlur = 6;
    circ(c, -2, -9, 1.4, "#6ff0e0");
    circ(c, 2.4, -9, 1.4, "#6ff0e0");
    c.shadowBlur = 0;
  }
  var GEAR = {
    seraph: {
      back(c, t2) {
        const f = Math.sin(t2 * 3) * 0.12;
        for (const [sd, y, sc] of [[-1, -4, 1], [1, -4, 1], [-1, 6, 0.7], [1, 6, 0.7]]) {
          c.save();
          c.translate(sd * 6, y);
          c.scale(sd * sc, sc);
          c.rotate(-0.3 + f);
          c.beginPath();
          c.moveTo(0, 0);
          c.quadraticCurveTo(18, -22, 30, -12);
          c.quadraticCurveTo(24, -6, 26, 0);
          c.quadraticCurveTo(18, 0, 20, 6);
          c.quadraticCurveTo(10, 4, 0, 6);
          c.closePath();
          c.fillStyle = "#ffffff";
          c.fill();
          c.strokeStyle = "#e0c878";
          c.lineWidth = 1.4;
          c.stroke();
          c.restore();
        }
      },
      front(c, t2, a) {
        c.shadowColor = "#ffe07a";
        c.shadowBlur = 10;
        c.beginPath();
        c.ellipse(0, -25, 10, 3, 0, 0, TAU3);
        c.strokeStyle = "#ffe07a";
        c.lineWidth = 2.4;
        c.stroke();
        c.shadowBlur = 0;
        c.save();
        c.translate(13, 10);
        c.rotate(-0.15 + a * 1.4);
        line(c, 0, 8, 0, -30, "#ffcf4a", 2.4);
        c.shadowColor = "#fff3a0";
        c.shadowBlur = 10 + a * 20;
        poly2(c, [0, -40, 4, -30, 0, -26, -4, -30], "#fff8d0", "#e0b84a");
        c.shadowBlur = 0;
        c.restore();
        poly2(c, [-5, 4, 5, 4, 0, 12], "#ffcf4a");
      }
    },
    gravekid: {
      back(c) {
        line(c, -12, 14, -4, -14, "#7a5a3a", 2.4);
        poly2(c, [-6, -14, -1, -14, -2, -22, -5, -22], "#9aa3b6", OUT);
      },
      front(c, t2, a) {
        poly2(c, [-10, -18, -7, -24, -4, -19], "#6a7a4a", OUT);
        poly2(c, [4, -19, 7, -24, 10, -18], "#6a7a4a", OUT);
        c.save();
        c.translate(17 + a * 8, 6);
        zombie(c, t2, 0.75);
        c.restore();
        circ(c, 0, 6, 2.6, "#f4efe2");
        circ(c, -0.9, 5.6, 0.6, OUT);
        circ(c, 0.9, 5.6, 0.6, OUT);
      }
    },
    squire: {
      front(c, t2, a) {
        c.save();
        c.translate(12, 8);
        c.rotate(-0.6 + a * 2.2);
        poly2(c, [-1.8, 0, 1.8, 0, 1.8, -20, 0, -24, -1.8, -20], "#dfe8f5", OUT);
        line(c, -5, 0, 5, 0, "#8a5a32", 3);
        line(c, 0, 0, 0, 5, "#6a3a1a", 3);
        c.restore();
        ell(c, -10, 3, 4, 3, "#b8c2d0");
      }
    },
    spark: {
      front(c, t2, a) {
        c.save();
        c.translate(-26, 0);
        poly2(c, [12, -18, 26, -38, 40, -18], "#2f6fc0", OUT);
        line(c, 14, -19, 38, -19, "#ffe27a", 2.5);
        c.restore();
        line(c, 11, 9, 18, -6, "#8a5a32", 2.5);
        star(c, 18, -8, 4.5 + a * 10, "#ffd84a");
      }
    },
    acolyte: {
      front(c, t2, a) {
        line(c, 11, 9, 16, 0, "#4a3a2a", 2);
        c.shadowColor = "#7cff7a";
        c.shadowBlur = 8 + a * 30;
        circ(c, 17, 6 + Math.sin(t2 * 3) * 1.5, 5, "#f4f1e6");
        c.shadowBlur = 0;
        circ(c, 15.3, 5 + Math.sin(t2 * 3) * 1.5, 1.2, "#2a5a2a");
        circ(c, 18.7, 5 + Math.sin(t2 * 3) * 1.5, 1.2, "#2a5a2a");
      }
    },
    archer: {
      back(c) {
        poly2(c, [-12, -2, -6, -4, -9, 12, -14, 10], "#7a4a24", OUT);
        line(c, -11, -3, -8, -9, "#e9f59a", 2);
      },
      front(c, t2, a) {
        c.beginPath();
        c.arc(9, 6, 13, -1.2, 1.2);
        c.strokeStyle = "#7a4a24";
        c.lineWidth = 2.6;
        c.stroke();
        const pull = a * 25;
        line(c, 9 + Math.cos(-1.2) * 13, 6 + Math.sin(-1.2) * 13, 9 - pull * 0.2, 6, "#fff", 0.8);
        line(c, 9 - pull * 0.2, 6, 9 + Math.cos(1.2) * 13, 6 + Math.sin(1.2) * 13, "#fff", 0.8);
      }
    },
    warden: {
      front(c, t2, a) {
        c.beginPath();
        c.arc(0, -11, 13, Math.PI, 0);
        c.fillStyle = "#8a94aa";
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.6;
        c.stroke();
        line(c, 0, -24, 0, -28, "#9fe2ff", 3);
        c.shadowColor = "#6fd2ff";
        c.shadowBlur = 4 + a * 30;
        circ(c, -12, 9, 8.5, "#4d6a9e");
        c.shadowBlur = 0;
        c.beginPath();
        c.arc(-12, 9, 8.5, 0, TAU3);
        c.strokeStyle = "#c9d4e8";
        c.lineWidth = 2;
        c.stroke();
        poly2(c, [-12, 3.5, -8.5, 9, -12, 14.5, -15.5, 9], "#9fe2ff");
      }
    },
    binder: {
      front(c, t2, a) {
        const y = 2 + Math.sin(t2 * 2.5) * 2;
        c.save();
        c.translate(17, y);
        c.rotate(0.15);
        poly2(c, [-6, -7, 6, -7, 6, 7, -6, 7], "#3a2650", OUT);
        line(c, 0, -7, 0, 7, "#d4a6ff", 1.5);
        c.restore();
        c.setLineDash([2, 2]);
        line(c, 10, 8, 14, y + 4, "#c9c3d6", 1.6);
        c.setLineDash([]);
        if (a > 0) {
          c.shadowColor = "#c08bff";
          c.shadowBlur = 10;
          circ(c, 17, y - 10, 3, "#e2c4ff");
          c.shadowBlur = 0;
        }
      }
    },
    duelist: {
      back(c, t2, a) {
        c.save();
        c.translate(-12, 8);
        c.rotate(0.9 - a * 2);
        poly2(c, [-1.5, 0, 1.5, 0, 1.2, -18, 0, -21, -1.2, -18], "#2a2433", OUT);
        line(c, -1, -2, -1, -17, "#ff4d6a", 1);
        c.restore();
      },
      front(c, t2, a) {
        c.save();
        c.translate(12, 8);
        c.rotate(-0.9 + a * 2);
        poly2(c, [-1.5, 0, 1.5, 0, 1.2, -18, 0, -21, -1.2, -18], "#e8ecf5", OUT);
        c.restore();
        line(c, -9, 2, 9, 2, "#ff4d6a", 2.2);
        poly2(c, [-9, 2, -15, 8 + Math.sin(t2 * 5) * 2, -8, 5], "#ff4d6a");
      }
    },
    frost: {
      front(c, t2, a) {
        line(c, 13, 16, 15, -16, "#cfefff", 2.6);
        c.shadowColor = "#9ff0ff";
        c.shadowBlur = 8 + a * 30;
        poly2(c, [15, -28, 19.5, -18, 15, -12, 10.5, -18], "#bff6ff", "#4fb8ff");
        c.shadowBlur = 0;
        poly2(c, [-6, -21, -3, -27, 0, -21, 3, -27, 6, -21], "#bff6ff");
      }
    },
    summoner: {
      back(c, t2) {
        c.save();
        c.translate(0, 18);
        c.scale(1, 0.35);
        c.rotate(t2 * 0.8);
        c.beginPath();
        c.arc(0, 0, 20, 0, TAU3);
        c.strokeStyle = "rgba(255,207,106,.75)";
        c.lineWidth = 2;
        c.stroke();
        for (let i = 0; i < 6; i++) {
          const ang = i * TAU3 / 6;
          circ(c, Math.cos(ang) * 20, Math.sin(ang) * 20, 2, "#ffcf6a");
        }
        c.restore();
      },
      front(c, t2, a) {
        const fx = 19 + Math.sin(t2 * 2) * 2 + a * 10, fy = -6 + Math.cos(t2 * 2.4) * 3;
        c.shadowColor = "#ff9a3c";
        c.shadowBlur = 10;
        poly2(c, [fx - 9, fy + 2, fx - 15, fy - 4 + Math.sin(t2 * 6) * 2, fx - 13, fy + 6], "#ffcf6a");
        ell(c, fx, fy + 2, 7, 5.5, "#ff9a3c");
        c.shadowBlur = 0;
        poly2(c, [fx - 4, fy - 2, fx - 2, fy - 9, fx, fy - 3], "#ff9a3c");
        poly2(c, [fx + 1, fy - 3, fx + 4, fy - 9, fx + 5, fy - 2], "#ff9a3c");
        circ(c, fx - 2, fy + 1, 1, OUT);
        circ(c, fx + 3, fy + 1, 1, OUT);
      }
    },
    sovereign: {
      back(c, t2) {
        poly2(c, [-10, 0, -17, 19, 17, 19, 10, 0], "#140e22", OUT);
        for (let i = 0; i < 5; i++) {
          const ang = t2 * 1.2 + i * TAU3 / 5, x = Math.cos(ang) * 22, y = 4 + Math.sin(ang) * 8;
          c.globalAlpha = 0.7;
          c.shadowColor = "#a35cff";
          c.shadowBlur = 10;
          ell(c, x, y, 3.5, 5, "#8a4ae0");
          c.shadowBlur = 0;
          c.globalAlpha = 1;
        }
      },
      front(c, t2, a) {
        poly2(c, [-8, -19, -8, -26, -4, -22, 0, -28, 4, -22, 8, -26, 8, -19], "#ffcf4a", OUT);
        circ(c, 0, -22, 1.5, "#a35cff");
        if (a > 0) {
          c.shadowColor = "#a35cff";
          c.shadowBlur = 16;
          circ(c, 13, 6, 5, "#d1a6ff");
          c.shadowBlur = 0;
        }
      }
    },
    sage: {
      back(c) {
        ell(c, 0, 4, 9, 7, "#f4f4ff");
      },
      // beard behind arms
      front(c, t2, a) {
        c.beginPath();
        c.moveTo(-8, -6);
        c.quadraticCurveTo(0, 14, 8, -6);
        c.quadraticCurveTo(0, 0, -8, -6);
        c.fillStyle = "#f4f4ff";
        c.fill();
        poly2(c, [-17, -15, 17, -15, 4, -30, 10, -42, -2, -32, -10, -18], "#2b3a8a", OUT);
        star(c, -3, -23, 3, "#ffe07a");
        star(c, 6, -34, 2.2, "#ffe07a");
        line(c, 14, 17, 16, -12, "#8a5a32", 2.6);
        c.shadowColor = "#fff3a0";
        c.shadowBlur = 8 + a * 30;
        star(c, 16, -15, 6, "#ffe07a");
        c.shadowBlur = 0;
      }
    },
    reaper: {
      back(c, t2) {
        c.globalAlpha = 0.55;
        c.beginPath();
        c.arc(-6, -14, 12, 0, TAU3);
        c.fillStyle = "#e2d4ff";
        c.fill();
        c.beginPath();
        c.arc(-1, -17, 11, 0, TAU3);
        c.fillStyle = "#262040";
        c.fill();
        c.globalAlpha = 1;
      },
      front(c, t2, a) {
        c.save();
        c.translate(14, 10);
        c.rotate(0.12 + a * 3);
        line(c, 0, 8, 0, -26, "#5a4a7a", 2.6);
        c.shadowColor = "#e6d4ff";
        c.shadowBlur = 6 + a * 20;
        c.beginPath();
        c.moveTo(0, -26);
        c.quadraticCurveTo(20, -30, 24, -14);
        c.quadraticCurveTo(16, -23, 0, -21);
        c.closePath();
        c.fillStyle = "#e6d4ff";
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.2;
        c.stroke();
        c.shadowBlur = 0;
        c.restore();
      }
    }
  };

  function gBlade(c, a, x, y, len, col, hilt, w = 1.8, rest = -0.6, swing = 2.2) {
    c.save();
    c.translate(x, y);
    c.rotate(rest + a * swing);
    poly2(c, [-w, 0, w, 0, w, -len, 0, -len - 4, -w, -len], col, OUT);
    line(c, -5, 0, 5, 0, hilt, 3);
    line(c, 0, 0, 0, 5, OUT, 3);
    c.restore();
  }
  function gHelm(c, col, plume) {
    c.beginPath();
    c.arc(0, -11, 14.2, Math.PI * 1.02, Math.PI * 1.98);
    c.lineTo(14, -12);
    c.lineTo(-14, -12);
    c.closePath();
    c.fillStyle = col;
    c.fill();
    c.strokeStyle = OUT;
    c.lineWidth = 1.6;
    c.stroke();
    line(c, -13, -13, 13, -13, "#dfe8f5", 2.4);
    if (plume) poly2(c, [-2, -23, 2, -23, 6, -31, 0, -28, -6, -31], plume, OUT);
  }
  Object.assign(GEAR, {
    shadowhunter: {
      back(c, t2) {
        c.globalAlpha = 0.55;
        for (let i = 0; i < 3; i++) {
          const k = (t2 * 0.8 + i / 3) % 1;
          ell(c, -10 + i * 10, 14 - k * 26, 4 * (1 - k) + 1, 6 * (1 - k) + 1, "#7a4ad8");
        }
        c.globalAlpha = 1;
      },
      front(c, t2, a) {
        gBlade(c, a, 12, 8, 14, "#3a2a5a", "#9b6bff", 1.6);
        c.shadowColor = "#9b6bff";
        c.shadowBlur = 8;
        circ(c, -11, 6, 2.5 + Math.sin(t2 * 5), "#b48cff");
        c.shadowBlur = 0;
      }
    },
    architect: {
      front(c, t2, a) {
        ell(c, -5, -11, 4.2, 3.4, "#ffd86b");
        ell(c, 5, -11, 4.2, 3.4, "#ffd86b");
        ell(c, -5, -11, 2.6, 2.1, "#7ad0ff");
        ell(c, 5, -11, 2.6, 2.1, "#7ad0ff");
        line(c, -13, -12, 13, -12, "#5a3a1a", 1.6);
        c.save();
        c.translate(12, 8);
        c.rotate(-0.4 + a * 1.8);
        line(c, 0, 4, 0, -14, "#8a5a32", 2.4);
        poly2(c, [-5, -14, 5, -14, 5, -19, -5, -19], "#b8c2d0", OUT);
        c.restore();
        poly2(c, [-16, 2, -8, 2, -8, 12, -16, 12], "#f2e6c8", OUT);
        line(c, -14, 5, -10, 5, "#4a7ad0", 1);
        line(c, -14, 8, -10, 8, "#4a7ad0", 1);
      }
    },
    alchemist: {
      front(c, t2, a) {
        c.save();
        c.translate(13 + a * 3, 6 - a * 8);
        c.rotate(-0.3 + a * 1.5);
        ell(c, 0, 0, 5, 5.5, "#ff5d73");
        poly2(c, [-2, -5, 2, -5, 2, -10, -2, -10], "#f4efe2", OUT);
        circ(c, -1.5, -1.5, 1.4, "#ffd0d8");
        c.restore();
        ell(c, -12, 9, 3.5, 4, "#7dff9a");
        poly2(c, [-13.2, 5, -10.8, 5, -10.8, 1, -13.2, 1], "#f4efe2", OUT);
        line(c, -9, 3, 9, 3, "#5a1a24", 2);
      }
    },
    foxshaman: {
      back(c, t2) {
        for (let i = 0; i < 3; i++) {
          c.save();
          c.translate(-6 + i * 6, 12);
          c.rotate(-0.9 + i * 0.9 + Math.sin(t2 * 3 + i) * 0.15);
          ell(c, 0, 10, 4, 10, "#ffffff");
          ell(c, 0, 18, 2.4, 3, "#ffb0b8");
          c.restore();
        }
      },
      front(c, t2, a) {
        poly2(c, [-12, -16, -9, -28, -4, -19], "#ffffff", OUT);
        poly2(c, [12, -16, 9, -28, 4, -19], "#ffffff", OUT);
        poly2(c, [-10, -18, -9, -24, -6, -19], "#ffb0b8");
        poly2(c, [10, -18, 9, -24, 6, -19], "#ffb0b8");
        c.save();
        c.translate(13, 4 - a * 6);
        c.rotate(0.2 - a * 0.6);
        poly2(c, [-3.5, -9, 3.5, -9, 3.5, 9, -3.5, 9], "#ffe9b0", OUT);
        talismanGlyph(c, 2.6, 7.6);
        c.restore();
        c.shadowColor = "#7ab8ff";
        c.shadowBlur = 8;
        circ(c, -14, -2 + Math.sin(t2 * 4) * 2, 2.6, "#9fd0ff");
        c.shadowBlur = 0;
      }
    },
    bastion: {
      front(c, t2, a) {
        gHelm(c, "#a8b2c4", null);
        c.save();
        c.translate(-10 + a * 4, 7);
        ell(c, 0, 0, 8, 10, "#9bb8ff");
        c.strokeStyle = OUT;
        c.lineWidth = 1.6;
        c.beginPath();
        c.ellipse(0, 0, 8, 10, 0, 0, TAU3);
        c.stroke();
        circ(c, 0, 0, 2.6, "#dfe8f5");
        c.restore();
        c.save();
        c.translate(13, 8);
        c.rotate(-0.5 + a * 1.8);
        line(c, 0, 4, 0, -14, "#6a4a32", 2.4);
        poly2(c, [-5, -13, 5, -13, 5, -21, -5, -21], "#b8c2d0", OUT);
        c.restore();
      }
    },
    forgemaster: {
      front(c, t2, a) {
        line(c, -10, -1, 10, -1, "#3a2a1a", 1.4);
        poly2(c, [-8, 2, 8, 2, 7, 15, -7, 15], "#4a3424", OUT);
        c.save();
        // hammer rests on his shoulder side and swings outward, never across his face
        c.translate(15, 9);
        c.rotate(0.25 + a * 1.4);
        line(c, 0, 4, 0, -16, OUT, 4.2);
        line(c, 0, 4, 0, -16, "#8a5a3a", 2.6);
        poly2(c, [-7, -15, 8, -15, 8, -25, -7, -25], "#9aa3b8", OUT);
        line(c, -6, -17, 7, -17, "#6a7388", 1.4);
        circ(c, 0.5, -20, 2, "#ff8a2a");
        c.restore();
      }
    },
    abyssal: {
      back(c, t2) {
        for (let i = 0; i < 4; i++) {
          const sd = i < 2 ? -1 : 1, k = i % 2;
          c.beginPath();
          c.moveTo(sd * 8, 8);
          c.quadraticCurveTo(sd * (20 + k * 6), 4 + Math.sin(t2 * 3 + i) * 5, sd * (24 + k * 4), 18 + k * 4);
          c.strokeStyle = "#5a2a8a";
          c.lineWidth = 3.4 - k;
          c.lineCap = "round";
          c.stroke();
        }
      },
      front(c, t2, a) {
        for (const sd of [-1, 1]) {
          c.shadowColor = "#b46bff";
          c.shadowBlur = 10;
          circ(c, sd * 16, -4 + Math.sin(t2 * 3 + sd) * 2, 4 + a * 2, "#2a1640");
          ring(c, sd * 16, -4 + Math.sin(t2 * 3 + sd) * 2, 4.5 + a * 2, "#b46bff", 1.6);
          c.shadowBlur = 0;
        }
        poly2(c, [-6, -22, -3, -30, 0, -24, 3, -30, 6, -22], "#b46bff", OUT);
      }
    },
    tyrant: {
      back(c, t2) {
        const f = Math.sin(t2 * 4) * 0.1;
        for (const sd of [-1, 1]) {
          c.save();
          c.translate(sd * 6, 0);
          c.scale(sd, 1);
          c.rotate(-0.2 + f);
          poly2(c, [0, 0, 22, -16, 26, -4, 18, 0, 22, 8, 10, 6], "#9a1f1a", OUT);
          c.restore();
        }
      },
      front(c, t2, a) {
        poly2(c, [-9, -18, -14, -30, -5, -20], "#3a1a10", OUT);
        poly2(c, [9, -18, 14, -30, 5, -20], "#3a1a10", OUT);
        c.shadowColor = "#ff6b2b";
        c.shadowBlur = 10;
        gBlade(c, a, 12, 8, 22, "#ff9a4a", "#3a1a10", 2.2);
        c.shadowBlur = 0;
      }
    },
    chrono: {
      front(c, t2, a) {
        gHelm(c, "#dfe8f5", "#4fb8ff");
        gBlade(c, a, 12, 8, 21, "#eef6ff", "#4fb8ff");
        c.save();
        c.translate(-11, 7);
        circ(c, 0, 0, 6, "#fff8e0");
        ring(c, 0, 0, 6, "#4fb8ff", 1.6);
        line(c, 0, 0, Math.cos(t2 * 3) * 4, Math.sin(t2 * 3) * 4, OUT, 1.2);
        line(c, 0, 0, Math.cos(t2 * 0.5) * 2.8, Math.sin(t2 * 0.5) * 2.8, OUT, 1.2);
        c.restore();
      }
    },
    heavenfist: {
      front(c, t2, a) {
        line(c, -13, -15, 13, -15, "#d8282e", 3);
        poly2(c, [-13, -15, -19, -10 + Math.sin(t2 * 5) * 2, -17, -16], "#d8282e");
        c.shadowColor = "#ffd84a";
        c.shadowBlur = 6 + a * 14;
        ell(c, 12 + a * 8, 6, 5 + a * 2, 4.5 + a * 2, "#ffd84a");
        ell(c, -12, 7, 4.5, 4, "#f3c9a4");
        c.shadowBlur = 0;
        line(c, -9, 3, 9, 3, OUT, 2.2);
      }
    },
    legion: {
      back(c, t2) {
        for (const sd of [-1, 1]) {
          line(c, sd * 12, 16, sd * 14, -20, "#3a3a4a", 2);
          poly2(c, [sd * 14, -20, sd * 24, -16 + Math.sin(t2 * 3) * 2, sd * 24, -8 + Math.sin(t2 * 3) * 2, sd * 14, -10], "#2a2240", OUT);
        }
      },
      front(c, t2, a) {
        gBlade(c, a, 12, 8, 20, "#b8c2d0", "#6ff0e0", 2);
      }
    },
    hollowking: {
      back(c, t2) {
        c.globalAlpha = 0.6;
        for (let i = 0; i < 5; i++) {
          const ang = t2 * 1.2 + i * 1.26;
          ell(c, Math.cos(ang) * 22, 6 + Math.sin(ang) * 8, 4, 7, "#3a1a6a");
        }
        c.globalAlpha = 1;
      },
      front(c, t2, a) {
        poly2(c, [-9, -21, -7, -29, -4, -23, 0, -31, 4, -23, 7, -29, 9, -21], "#2a1a4a", "#a35cff");
        c.shadowColor = "#a35cff";
        c.shadowBlur = 12;
        gBlade(c, a, 12, 8, 22, "#4a2a7a", "#a35cff", 2);
        c.shadowBlur = 0;
      }
    },
    emperor: {
      back(c, t2) {
        poly2(c, [-10, 0, 10, 0, 14, 18, -14, 18], "#5a0f1a", OUT);
      },
      front(c, t2, a) {
        poly2(c, [-9, -20, -9, -27, -5, -23, 0, -30, 5, -23, 9, -27, 9, -20], "#ffcf4a", OUT);
        circ(c, 0, -24, 1.4, "#ff4f7b");
        gBlade(c, a, 12, 8, 24, "#fff3c0", "#ffcf4a", 2);
        c.globalAlpha = 0.3;
        ring(c, 0, -2, 20 + Math.sin(t2 * 2) * 2, "#ffe7a0", 1.4);
        c.globalAlpha = 1;
      }
    },
    swordgod: {
      back(c, t2) {
        for (let i = 0; i < 6; i++) {
          const ang = t2 * 1.6 + i * TAU3 / 6;
          c.save();
          c.translate(Math.cos(ang) * 24, -2 + Math.sin(ang) * 9);
          c.rotate(Math.sin(ang) * 0.3);
          c.shadowColor = "#7ab8ff";
          c.shadowBlur = 6;
          poly2(c, [-1.2, 6, 1.2, 6, 1.2, -6, 0, -9, -1.2, -6], "#dfe8ff", OUT);
          line(c, -3, 6, 3, 6, "#c8a040", 1.6);
          c.restore();
        }
        c.shadowBlur = 0;
      },
      front(c, t2, a) {
        c.shadowColor = "#7ab8ff";
        c.shadowBlur = 10;
        gBlade(c, a, 12, 8, 24, "#eef4ff", "#c8a040", 2);
        c.shadowBlur = 0;
      }
    },
    eternity: {
      back(c, t2) {
        const f = Math.sin(t2 * 2.5) * 0.1;
        for (const sd of [-1, 1]) {
          c.save();
          c.translate(sd * 6, -2);
          c.scale(sd, 1);
          c.rotate(-0.4 + f);
          c.beginPath();
          c.moveTo(0, 0);
          c.quadraticCurveTo(20, -26, 32, -14);
          c.quadraticCurveTo(24, -4, 26, 4);
          c.quadraticCurveTo(14, 2, 0, 8);
          c.closePath();
          c.fillStyle = "#fff6d8";
          c.fill();
          c.strokeStyle = "#e0c878";
          c.lineWidth = 1.4;
          c.stroke();
          c.restore();
        }
      },
      front(c, t2, a) {
        c.shadowColor = "#ffe07a";
        c.shadowBlur = 12;
        ring(c, 0, -25, 9, "#ffe07a", 2.4);
        c.shadowBlur = 0;
        c.save();
        c.translate(13, 10);
        c.rotate(-0.1 + a * 1.2);
        line(c, 0, 8, 0, -28, "#ffcf4a", 2.4);
        c.shadowColor = "#bfe8ff";
        c.shadowBlur = 10 + a * 20;
        circ(c, 0, -31, 4.2, "#dff4ff");
        c.restore();
      }
    }
  });
  var CREATURES = {
    calamity(c, t2, a) {
      const br = Math.sin(t2 * 3) * 1.2;
      for (const sd of [-1, 1]) {
        c.save();
        c.scale(sd, 1);
        poly2(c, [8, -4, 30, -22 + br, 30, -6, 22, 2], "#4a0f12", OUT);
        c.restore();
      }
      ell(c, -11, 17, 6, 4, "#2a0a0c");
      ell(c, 11, 17, 6, 4, "#2a0a0c");
      c.beginPath();
      c.moveTo(-16, 16);
      c.quadraticCurveTo(-20, -2, -12, -8);
      c.lineTo(12, -8);
      c.quadraticCurveTo(20, -2, 16, 16);
      c.closePath();
      c.fillStyle = "#6a1416";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.8;
      c.stroke();
      c.shadowColor = "#ff4a1a";
      c.shadowBlur = 8;
      for (let i = 0; i < 3; i++) line(c, -6 + i * 6, -2 + i * 2, -3 + i * 6, 8 + i * 2, "#ff7a2a", 1.6);
      c.shadowBlur = 0;
      ell(c, 0, -14, 15, 12, "#7a1a1a");
      c.strokeStyle = OUT;
      c.beginPath();
      c.ellipse(0, -14, 15, 12, 0, 0, TAU3);
      c.stroke();
      poly2(c, [-10, -22, -20, -38, -6, -25], "#2a1410", OUT);
      poly2(c, [10, -22, 20, -38, 6, -25], "#2a1410", OUT);
      c.shadowColor = "#ffd23a";
      c.shadowBlur = 10;
      poly2(c, [-9, -16, -3, -14, -8, -12], "#ffd23a");
      poly2(c, [9, -16, 3, -14, 8, -12], "#ffd23a");
      c.shadowBlur = 0;
      c.beginPath();
      c.moveTo(-7, -7);
      c.quadraticCurveTo(0, -3 + a * 4, 7, -7);
      c.strokeStyle = OUT;
      c.lineWidth = 2;
      c.stroke();
      poly2(c, [-4, -7, -2, -3, 0, -7], "#f4efe2");
      poly2(c, [0, -7, 2, -3, 4, -7], "#f4efe2");
      c.save();
      c.translate(17 + a * 6, 6 - a * 4);
      c.rotate(-0.4 + a * 1.4);
      ell(c, 0, 0, 6, 5, "#5a1214");
      for (let i = 0; i < 3; i++) poly2(c, [-3 + i * 3, -3, -1 + i * 3, -3, -2 + i * 3, -10], "#f4efe2", OUT);
      c.restore();
    },
    ironwolf(c, t2, a) {
      c.save();
      c.translate(-14, 4);
      c.rotate(-0.6 + Math.sin(t2 * 8) * 0.3);
      poly2(c, [0, 0, -13, -7, -4, 4], "#8a93a6", OUT);
      c.restore();
      for (const [xx, ph] of [[-9, 0], [-3, 1.5], [5, 3], [11, 4.5]]) line(c, xx, 10, xx + Math.sin(t2 * 6 + ph) * 1.2, 18, "#5f6678", 4.2);
      c.beginPath();
      c.ellipse(0, 6, 15, 9, 0, 0, TAU3);
      c.fillStyle = "#9aa3b6";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      c.beginPath();
      c.ellipse(-1, 3, 11, 7, 0, Math.PI, 0);
      c.closePath();
      c.fillStyle = "#4d6a9e";
      c.fill();
      c.stroke();
      for (const xx of [-7, -1, 5]) circ(c, xx, 0, 1.1, "#c9d4e8");
      circ(c, 12, -6, 10, "#9aa3b6");
      c.stroke();
      poly2(c, [5, -13, 7, -23, 12, -14], "#9aa3b6", OUT);
      poly2(c, [13, -14, 17, -23, 19, -12], "#9aa3b6", OUT);
      ell(c, 20, -2, 6.5, 4.5, "#c3cad8");
      c.stroke();
      circ(c, 25.5, -3.5, 1.8, OUT);
      poly2(c, [4, -12, 19, -14, 17, -7, 5, -6], "#c9d4e8", OUT);
      c.shadowColor = "#6fd2ff";
      c.shadowBlur = 8;
      circ(c, 15, -8, 2, "#6fd2ff");
      c.shadowBlur = 0;
      if (a > 0) {
        poly2(c, [18, 1, 26, 1, 22, 5 + a * 3], "#fff");
      }
    },
    golem(c, t2, a) {
      const sw = Math.sin(t2 * 2.5) * 1.5;
      line(c, -8, 14, -8, 19, "#6f7464", 6);
      line(c, 8, 14, 8, 19, "#6f7464", 6);
      c.beginPath();
      c.roundRect(-14, -7, 28, 23, 7);
      c.fillStyle = "#9a9f8c";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      ell(c, -7, -4, 7, 3.2, "#5aa84a");
      ell(c, 9, 13, 5, 2.5, "#5aa84a");
      c.shadowColor = "#6ff0ff";
      c.shadowBlur = 8 + Math.sin(t2 * 3) * 4 + a * 20;
      poly2(c, [0, 0, 5, 5, 0, 10, -5, 5], "#7ff4ff");
      c.shadowBlur = 0;
      c.beginPath();
      c.roundRect(-8, -21, 16, 14, 5);
      c.fillStyle = "#a9ae9a";
      c.fill();
      c.stroke();
      c.shadowColor = "#6ff0ff";
      c.shadowBlur = 6;
      c.fillStyle = "#7ff4ff";
      c.fillRect(-5, -16, 3.5, 2.5);
      c.fillRect(1.5, -16, 3.5, 2.5);
      c.shadowBlur = 0;
      line(c, 2, -21, 4, -26, "#4a8a3a", 1.6);
      ell(c, 6, -27, 3.5, 2, "#6fcf5a");
      circ(c, -18, 6 + sw - a * 6, 6.5, "#8a8f80");
      c.stroke();
      circ(c, 18, 6 - sw - a * 6, 6.5, "#8a8f80");
      c.stroke();
    },
    wyvern(c, t2, a) {
      const f = Math.sin(t2 * 10) * 7, hov = Math.sin(t2 * 3) * 2;
      c.translate(0, -4 + hov);
      poly2(c, [-2, -4, -22, -20 + f, -24, -6 + f * 0.4, -12, 2], "#a8302a", OUT);
      c.beginPath();
      c.moveTo(-6, 8);
      c.quadraticCurveTo(-18, 18, -24, 10);
      c.strokeStyle = OUT;
      c.lineWidth = 6;
      c.stroke();
      c.strokeStyle = "#e05a3a";
      c.lineWidth = 4;
      c.stroke();
      poly2(c, [-24, 10, -30, 6, -27, 14], "#ffcf4a", OUT);
      c.beginPath();
      c.ellipse(0, 4, 11, 9, 0, 0, TAU3);
      c.fillStyle = "#e05a3a";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      ell(c, 2, 7, 6, 5, "#ffcf6a");
      poly2(c, [-3, -3, 7, -3, 8, 5, 2, 9, -4, 5], "#ffcf4a", OUT);
      line(c, -4, 12, -4, 17, "#a8302a", 3);
      line(c, 4, 12, 4, 17, "#a8302a", 3);
      c.beginPath();
      c.ellipse(11, -9, 9, 7.5, 0, 0, TAU3);
      c.fillStyle = "#e05a3a";
      c.fill();
      c.stroke();
      poly2(c, [6, -15, 2, -24, 10, -16], "#ffe1a0", OUT);
      poly2(c, [12, -16, 12, -26, 16, -15], "#ffe1a0", OUT);
      circ(c, 14, -10, 2.4, "#fff");
      circ(c, 14.8, -10, 1.3, OUT);
      circ(c, 19, -7, 0.9, OUT);
      if (a > 0) {
        c.shadowColor = "#ff8a2a";
        c.shadowBlur = 12;
        ell(c, 24 + a * 4, -6, 5 + a * 4, 3.5, "#ffb02e");
        c.shadowBlur = 0;
      }
      poly2(c, [2, -4, 16, -22 - f, 20, -8 - f * 0.4, 8, 1], "#e05a3a", OUT);
    },
    paladin(c, t2, a) {
      const hov = Math.sin(t2 * 2.2) * 2;
      c.globalAlpha = 0.5;
      ell(c, 0, 17, 10, 3, "#ffe07a");
      c.globalAlpha = 1;
      c.translate(0, hov - 3);
      poly2(c, [-10, -4, -15, 18 + Math.sin(t2 * 3) * 1.5, 15, 18 - Math.sin(t2 * 3) * 1.5, 10, -4], "#3b6ad9", OUT);
      c.beginPath();
      c.ellipse(0, -30, 9, 2.6, 0, 0, TAU3);
      c.strokeStyle = "#ffe07a";
      c.lineWidth = 2;
      c.stroke();
      poly2(c, [-10, -4, 10, -4, 8, 12, 0, 16, -8, 12], "#e8ecf5", OUT);
      line(c, 0, -3, 0, 14, "#ffcf4a", 1.6);
      c.shadowColor = "#ffe07a";
      c.shadowBlur = 8 + a * 20;
      circ(c, 0, 3, 3, "#ffe07a");
      c.shadowBlur = 0;
      ell(c, -11, -3, 5, 4, "#d9dfeb");
      c.stroke();
      ell(c, 11, -3, 5, 4, "#d9dfeb");
      c.stroke();
      c.beginPath();
      c.arc(0, -13, 9, Math.PI, 0);
      c.lineTo(8, -6);
      c.lineTo(-8, -6);
      c.closePath();
      c.fillStyle = "#e8ecf5";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      c.fillStyle = "#1a1424";
      c.fillRect(-6, -14, 12, 2.6);
      c.fillRect(-1.3, -14, 2.6, 7);
      c.shadowColor = "#ffe07a";
      c.shadowBlur = 6;
      c.fillStyle = "#ffe07a";
      c.fillRect(-5, -13.5, 3, 1.4);
      c.fillRect(2, -13.5, 3, 1.4);
      c.shadowBlur = 0;
      c.beginPath();
      c.roundRect(-20, 2 + Math.sin(t2 * 3) * 1.5, 6, 6, 2);
      c.fillStyle = "#d9dfeb";
      c.fill();
      c.stroke();
      c.save();
      c.translate(17, 6);
      c.rotate(-0.15 + a * 1.6);
      poly2(c, [-2.5, 0, 2.5, 0, 2, -28, 0, -32, -2, -28], "#f4f6fb", OUT);
      line(c, -6, 0, 6, 0, "#ffcf4a", 3);
      line(c, 0, 0, 0, 6, "#8a5a32", 3);
      c.restore();
      c.beginPath();
      c.roundRect(14, 4, 6, 6, 2);
      c.fillStyle = "#d9dfeb";
      c.fill();
      c.stroke();
    },
    phoenix(c, t2, a) {
      const f = Math.sin(t2 * 7) * 6, hov = Math.sin(t2 * 3) * 2;
      c.translate(0, -6 + hov);
      c.shadowColor = "#ff8a2a";
      c.shadowBlur = 14;
      for (let i = 0; i < 3; i++) {
        const w = Math.sin(t2 * 6 + i) * 3;
        c.beginPath();
        c.moveTo(-2, 8);
        c.quadraticCurveTo(-10 - i * 5 + w, 18 + i * 2, -6 - i * 7, 26 + i * 2);
        c.quadraticCurveTo(-2 - i * 3, 18, 3, 9);
        c.fillStyle = ["#ffe07a", "#ffb02e", "#ff6a2a"][i];
        c.fill();
      }
      poly2(c, [-3, -2, -26, -14 + f, -20, 0, -26, 4 + f * 0.5, -6, 8], "#ff7a2a");
      poly2(c, [-4, 0, -18, -8 + f, -15, 2, -6, 6], "#ffcf4a");
      c.shadowBlur = 0;
      c.beginPath();
      c.ellipse(0, 2, 9, 11, 0, 0, TAU3);
      c.fillStyle = "#ff8a3a";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      ell(c, 2, 5, 5, 6, "#ffd36a");
      circ(c, 6, -11, 7, "#ffa03a");
      c.stroke();
      for (let i = 0; i < 3; i++) {
        const w = Math.sin(t2 * 9 + i) * 1.5;
        poly2(c, [2 + i * 3, -16, 0 + i * 3 + w, -25 + i * 2, 5 + i * 3, -17], ["#ffe07a", "#ffb02e", "#ff6a2a"][i]);
      }
      poly2(c, [12, -12, 18, -10, 12, -8], "#ffe07a", OUT);
      circ(c, 8, -12, 1.8, OUT);
      circ(c, 8.6, -12.6, 0.6, "#fff");
      c.shadowColor = "#ffb02e";
      c.shadowBlur = 10 + a * 20;
      poly2(c, [3, -2, 24, -16 - f, 20, -1, 26, 4 - f * 0.5, 6, 8], "#ff9a3a", OUT);
      c.shadowBlur = 0;
    },
    dragon(c, t2, a) {
      const hov = Math.sin(t2 * 2) * 2;
      c.globalAlpha = 0.55;
      ell(c, -4, 17, 16, 4, "#ffffff");
      ell(c, 8, 18, 10, 3.5, "#ffffff");
      c.globalAlpha = 1;
      c.translate(0, hov - 2);
      const curve = () => {
        c.beginPath();
        c.moveTo(-20, 12);
        c.bezierCurveTo(-6, 22, 20, 12, 6, 2);
        c.bezierCurveTo(-8, -6, -6, -14, 6, -15);
      };
      curve();
      c.strokeStyle = OUT;
      c.lineWidth = 12;
      c.lineCap = "round";
      c.stroke();
      curve();
      c.strokeStyle = "#3fb8a8";
      c.lineWidth = 9;
      c.stroke();
      curve();
      c.setLineDash([2, 3]);
      c.strokeStyle = "#ffe07a";
      c.lineWidth = 2.5;
      c.stroke();
      c.setLineDash([]);
      for (const [x, y] of [[-12, 13], [2, 15], [12, 8], [-1, -5]]) poly2(c, [x - 3, y - 4, x, y - 9, x + 3, y - 4], "#ffcf4a", OUT);
      poly2(c, [-22, 12, -28, 6, -27, 15], "#ffe07a", OUT);
      c.beginPath();
      c.ellipse(10, -17, 9, 7, 0.1, 0, TAU3);
      c.fillStyle = "#3fb8a8";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      ell(c, 17, -15, 4.5, 3.5, "#7fdccf");
      c.stroke();
      line(c, 6, -22, 2, -30, "#ffe07a", 2);
      line(c, 4, -26, 0, -27, "#ffe07a", 1.6);
      line(c, 11, -23, 12, -31, "#ffe07a", 2);
      line(c, 12, -27, 15, -29, "#ffe07a", 1.6);
      c.beginPath();
      c.moveTo(19, -13);
      c.quadraticCurveTo(26, -10 + Math.sin(t2 * 4) * 3, 30, -14);
      c.strokeStyle = "#ffe07a";
      c.lineWidth = 1;
      c.stroke();
      c.shadowColor = "#ffe07a";
      c.shadowBlur = 6;
      circ(c, 12, -18, 1.9, "#ffe07a");
      c.shadowBlur = 0;
      if (a > 0 || t2 % 1.7 < 0.12) {
        c.beginPath();
        c.moveTo(-14, -6);
        c.lineTo(-10, -2);
        c.lineTo(-14, 1);
        c.lineTo(-9, 6);
        c.strokeStyle = "#bfe8ff";
        c.lineWidth = 1.6;
        c.shadowColor = "#bfe8ff";
        c.shadowBlur = 8;
        c.stroke();
        c.shadowBlur = 0;
      }
    }
  };
  Object.assign(CREATURES, {
    captain(c, t2, a) {
      c.beginPath();
      c.moveTo(-10, -6);
      c.lineTo(-15, 18);
      for (let i = 0; i <= 5; i++) c.lineTo(-15 + i * 6, 18 + (i % 2 ? -4 : 0) + Math.sin(t2 * 3 + i) * 1.2);
      c.lineTo(10, -6);
      c.closePath();
      c.fillStyle = "#1f3a3a";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.4;
      c.stroke();
      line(c, -4, 10, -5, 18, "#efe8d6", 3);
      line(c, 4, 10, 5, 18, "#efe8d6", 3);
      poly2(c, [-9, -6, 9, -6, 7, 11, -7, 11], "#3a4048", OUT);
      for (const y of [-2, 2, 6]) line(c, -6, y, 6, y, "#efe8d6", 1.4);
      poly2(c, [-9, -6, 9, -6, 6, 2, -6, 2], "#4a5260", OUT);
      c.shadowColor = "#6ff0e0";
      c.shadowBlur = 8;
      poly2(c, [0, -5, 2.5, -2, 0, 1, -2.5, -2], "#6ff0e0");
      c.shadowBlur = 0;
      ell(c, -11, -5, 5, 3.5, "#4a5260");
      c.stroke();
      ell(c, 11, -5, 5, 3.5, "#4a5260");
      c.stroke();
      circ(c, 0, -14, 8, "#f4efe2");
      c.strokeStyle = OUT;
      c.lineWidth = 1.4;
      c.stroke();
      c.beginPath();
      c.arc(0, -16, 8.6, Math.PI * 1.05, Math.PI * 1.95);
      c.lineTo(5, -14);
      c.lineTo(-5, -14);
      c.closePath();
      c.fillStyle = "#3a4048";
      c.fill();
      c.stroke();
      c.beginPath();
      c.moveTo(-7, -19);
      c.quadraticCurveTo(-15, -22, -13, -30);
      c.quadraticCurveTo(-11, -23, -4, -21);
      c.fillStyle = "#d9d2c0";
      c.fill();
      c.stroke();
      c.beginPath();
      c.moveTo(7, -19);
      c.quadraticCurveTo(15, -22, 13, -30);
      c.quadraticCurveTo(11, -23, 4, -21);
      c.fill();
      c.stroke();
      c.shadowColor = "#6ff0e0";
      c.shadowBlur = 8;
      ell(c, -3, -13, 2, 2.4, "#6ff0e0");
      ell(c, 3, -13, 2, 2.4, "#6ff0e0");
      c.shadowBlur = 0;
      for (const x of [-2, 0, 2]) line(c, x, -9, x, -7.5, OUT, 0.9);
      c.save();
      c.translate(13, 6);
      c.rotate(-0.35 + a * 2.4);
      poly2(c, [-2.8, 0, 2.8, 0, 2.4, -26, 0, -31, -2.4, -26, -2.8, -20, -1.4, -18, -2.8, -15], "#b9c2d0", OUT);
      line(c, 0, -2, 0, -24, "#6ff0e0", 0.9);
      line(c, -6, 0, 6, 0, "#3a4048", 3.2);
      line(c, 0, 0, 0, 7, "#5a3a2a", 3);
      circ(c, 0, 8, 1.8, "#6ff0e0");
      c.restore();
      line(c, 9, 0, 12, 6, "#efe8d6", 2.2);
    },
    weaver(c, t2, a) {
      for (let i = 0; i < 4; i++) for (const sd of [-1, 1]) {
        const ph = Math.sin(t2 * 10 + i * 1.3 + (sd > 0 ? 1.5 : 0)) * 2;
        const bx = sd * (3 + i * 2), by = 2 + i * 1.5;
        const kx = sd * (12 + i * 2), ky = -6 + i * 3 + ph, fx = sd * (16 + i * 2.5), fy = 14 + i * 1.2;
        c.beginPath();
        c.moveTo(bx, by);
        c.lineTo(kx, ky);
        c.lineTo(fx, fy);
        c.strokeStyle = OUT;
        c.lineWidth = 3.6;
        c.stroke();
        c.strokeStyle = "#efe8d6";
        c.lineWidth = 2;
        c.stroke();
      }
      c.beginPath();
      c.ellipse(-2, 8, 11, 8, 0, 0, TAU3);
      c.fillStyle = "#2a3a2a";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.4;
      c.stroke();
      c.shadowColor = "#7dff9a";
      c.shadowBlur = 10 + Math.sin(t2 * 4) * 4 + a * 16;
      circ(c, -2, 8, 4.5, "#7dff9a");
      c.shadowBlur = 0;
      for (const x of [-9, -5, 1, 5]) {
        c.beginPath();
        c.arc(-2, 8, 10, 0, 0);
        c.moveTo(x, 1);
        c.quadraticCurveTo(x + 1, 8, x, 15);
        c.strokeStyle = "#efe8d6";
        c.lineWidth = 1.5;
        c.stroke();
      }
      c.beginPath();
      c.ellipse(2, -4, 8, 7, 0, 0, TAU3);
      c.fillStyle = "#f4efe2";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.4;
      c.stroke();
      c.shadowColor = "#7dff9a";
      c.shadowBlur = 6;
      for (const [x, y, r] of [[-1, -6, 1.8], [5, -6, 1.8], [-3, -2.5, 1.1], [7, -2.5, 1.1]]) circ(c, x, y, r, "#7dff9a");
      c.shadowBlur = 0;
      poly2(c, [0, 2, 1.5, 6 + a * 2, 2.5, 2], "#f4efe2", OUT);
      poly2(c, [3, 2, 4, 6 + a * 2, 5.5, 2], "#f4efe2", OUT);
    }
  });
  Object.assign(CREATURES, {
    archon(c, t2, a) {
      const hov = Math.sin(t2 * 2) * 2;
      c.translate(0, hov - 4);
      for (let i = 0; i < 4; i++) {
        const ang = t2 * 1.6 + i * TAU3 / 4, x = Math.cos(ang) * 22, y = -2 + Math.sin(ang) * 7;
        c.shadowColor = "#b46bff";
        c.shadowBlur = 10;
        circ(c, x, y, 3, "#d9b8ff");
        c.shadowBlur = 0;
      }
      c.beginPath();
      c.moveTo(-10, -4);
      c.lineTo(-16, 20);
      for (let i = 0; i <= 4; i++) c.lineTo(-16 + i * 8, 20 + (i % 2 ? -5 : 0) + Math.sin(t2 * 3 + i) * 1.5);
      c.lineTo(10, -4);
      c.closePath();
      c.fillStyle = "#2a1a4a";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.4;
      c.stroke();
      line(c, -12, 12, 12, 12, "#b46bff", 1.6);
      poly2(c, [-10, -4, 10, -4, 4, 6, -4, 6], "#3a2a60", OUT);
      c.shadowColor = "#b46bff";
      c.shadowBlur = 10 + a * 20;
      circ(c, 0, 1, 3, "#d9b8ff");
      c.shadowBlur = 0;
      circ(c, 0, -13, 8.5, "#f4efe2");
      c.strokeStyle = OUT;
      c.lineWidth = 1.4;
      c.stroke();
      for (let i = -2; i <= 2; i++) poly2(c, [i * 3.4 - 1.6, -19, i * 3.4, -27 - (i === 0 ? 4 : Math.abs(i) === 1 ? 1 : -2), i * 3.4 + 1.6, -19], "#e8dfc8", OUT);
      c.shadowColor = "#c88bff";
      c.shadowBlur = 8;
      ell(c, -3, -13, 2.2, 2.6, "#c88bff");
      ell(c, 3, -13, 2.2, 2.6, "#c88bff");
      c.shadowBlur = 0;
      for (const x of [-2, 0, 2]) line(c, x, -8, x, -6.5, OUT, 0.9);
      line(c, 16, 18, 15, -18, "#e8dfc8", 2.6);
      c.shadowColor = "#b46bff";
      c.shadowBlur = 14;
      c.beginPath();
      c.moveTo(15, -30 - Math.sin(t2 * 8) * 2);
      c.quadraticCurveTo(21, -22, 15, -17);
      c.quadraticCurveTo(9, -22, 15, -30 - Math.sin(t2 * 8) * 2);
      c.fillStyle = "#c88bff";
      c.fill();
      c.shadowBlur = 0;
      circ(c, 15, -18, 3, "#f4efe2");
      c.stroke();
    },
    leviathan(c, t2, a) {
      const sw = Math.sin(t2 * 2) * 2;
      c.translate(0, -4 + Math.sin(t2 * 1.6) * 2);
      c.globalAlpha = 0.85;
      for (const [x, r] of [[-12, 7], [-2, 9], [10, 7], [18, 5]]) circ(c, x, 16, r, "#cfd8ea");
      c.globalAlpha = 1;
      c.save();
      c.translate(-20, 2);
      c.rotate(Math.sin(t2 * 3) * 0.3);
      poly2(c, [0, 0, -10, -9, -7, 0, -10, 9], "#3a6a9e", OUT);
      c.restore();
      c.beginPath();
      c.moveTo(-20, 2);
      c.quadraticCurveTo(-8, -14 + sw, 12, -10);
      c.quadraticCurveTo(26, -6, 24, 4);
      c.quadraticCurveTo(14, 14, -4, 10);
      c.quadraticCurveTo(-14, 8, -20, 2);
      c.closePath();
      c.fillStyle = "#4a86c0";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      c.beginPath();
      c.moveTo(-14, 6);
      c.quadraticCurveTo(4, 14, 22, 4);
      c.lineTo(20, 7);
      c.quadraticCurveTo(2, 14, -12, 8);
      c.closePath();
      c.fillStyle = "#cfe6ff";
      c.fill();
      for (const [x, y] of [[-8, -8], [0, -11], [8, -11]]) poly2(c, [x - 4, y + 2, x, y - 4, x + 4, y + 2], "#ffcf4a", OUT);
      c.shadowColor = "#bfe8ff";
      c.shadowBlur = 8 + a * 20;
      c.beginPath();
      c.moveTo(-6, -1);
      c.lineTo(-2, 2);
      c.lineTo(-4, 4);
      c.lineTo(1, 6);
      c.strokeStyle = "#e8f6ff";
      c.lineWidth = 1.6;
      c.stroke();
      c.shadowBlur = 0;
      poly2(c, [2, 4, -4, 14, 6, 8], "#3a6a9e", OUT);
      circ(c, 17, -2, 2.6, "#fff");
      circ(c, 17.8, -2, 1.4, OUT);
      poly2(c, [12, -6, 22, -6, 20, -3, 13, -3], "#ffcf4a", OUT);
      if (a > 0 || t2 % 1.4 < 0.1) {
        c.beginPath();
        c.moveTo(8, -14);
        c.lineTo(11, -20);
        c.lineTo(8, -21);
        c.lineTo(12, -28);
        c.strokeStyle = "#ffffff";
        c.shadowColor = "#bfe8ff";
        c.shadowBlur = 10;
        c.lineWidth = 1.8;
        c.stroke();
        c.shadowBlur = 0;
      }
    }
  });
  function rarityMark(c, x, y, r, shape, letter, col) {
    c.save();
    c.translate(x, y);
    c.beginPath();
    if (shape === "circle") c.arc(0, 0, r, 0, TAU3);
    else if (shape === "diamond") {
      c.moveTo(0, -r * 1.15);
      c.lineTo(r * 1.05, 0);
      c.lineTo(0, r * 1.15);
      c.lineTo(-r * 1.05, 0);
    } else if (shape === "triangle") {
      c.moveTo(0, -r * 1.2);
      c.lineTo(r * 1.15, r * 0.85);
      c.lineTo(-r * 1.15, r * 0.85);
    } else if (shape === "star") {
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + i * Math.PI / 5, rr3 = i % 2 ? r * 0.62 : r * 1.25;
        c.lineTo(Math.cos(a) * rr3, Math.sin(a) * rr3);
      }
    } else {
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3 + Math.PI / 6;
        c.lineTo(Math.cos(a) * r * 1.15, Math.sin(a) * r * 1.15);
      }
    }
    c.closePath();
    c.fillStyle = col;
    c.fill();
    c.strokeStyle = OUT;
    c.lineWidth = 1.4;
    c.stroke();
    c.fillStyle = OUT;
    c.font = `800 ${Math.round(r * 1.15)}px Fredoka, system-ui, sans-serif`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(letter, 0, shape === "triangle" ? r * 0.2 : 0.5);
    c.restore();
  }
  function drawAlly(c, kind, x, y, dir, t2, life) {
    c.save();
    c.translate(x, y);
    c.globalAlpha = Math.min(1, life * 2);
    c.beginPath();
    c.ellipse(0, 12, 11, 3.5, 0, 0, TAU3);
    c.strokeStyle = kind === "zombie" ? "#9dff7a" : kind === "wisp" || kind === "shadow" ? "#9b6bff" : "#6ff0e0";
    c.lineWidth = 2;
    c.stroke();
    c.translate(0, -Math.abs(Math.sin(t2 * 8)) * 2);
    c.scale(dir, 1);
    if (kind === "wisp") {
      c.shadowColor = "#9b6bff";
      c.shadowBlur = 10;
      c.beginPath();
      c.moveTo(-8, 8);
      c.quadraticCurveTo(-10, -12, 0, -14);
      c.quadraticCurveTo(10, -12, 8, 8);
      for (let i = 0; i < 4; i++) c.lineTo(8 - (i + 1) * 4, 8 + (i % 2 ? -3 : 3) + Math.sin(t2 * 9 + i) * 1.5);
      c.closePath();
      c.fillStyle = "rgba(40,20,70,.92)";
      c.fill();
      c.shadowBlur = 0;
      ell(c, -3, -5, 1.8, 2.4, "#c99bff");
      ell(c, 3, -5, 1.8, 2.4, "#c99bff");
    } else if (kind === "shadow") {
      c.globalAlpha *= 0.85;
      skelSoldier(c, t2, true);
      c.globalCompositeOperation = "source-atop";
      c.fillStyle = "rgba(60,20,110,.6)";
      c.fillRect(-20, -30, 40, 50);
      c.globalCompositeOperation = "source-over";
    } else if (kind === "zombie") zombie(c, t2, 1.05);
    else skelSoldier(c, t2, kind === "soldier");
    c.restore();
  }
  function eo(c, x, y, rx, ry, fill, w = 1.6) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, TAU3);
    c.fillStyle = fill;
    c.fill();
    c.strokeStyle = OUT;
    c.lineWidth = w;
    c.stroke();
  }
  function bananaShape(c, s, col = "#ffd83a") {
    c.beginPath();
    c.moveTo(-7 * s, -2 * s);
    c.quadraticCurveTo(0, 9 * s, 7 * s, -2 * s);
    c.quadraticCurveTo(0, 1 * s, -7 * s, -2 * s);
    c.closePath();
    c.fillStyle = col;
    c.fill();
    c.strokeStyle = OUT;
    c.lineWidth = 1.2;
    c.stroke();
    line(c, 7 * s, -2 * s, 8.5 * s, -3.5 * s, "#6a4a1a", 1.6 * s);
  }
  function limb(c, x1, y1, x2, y2, col, w) {
    line(c, x1, y1, x2, y2, OUT, w + 2.4);
    line(c, x1, y1, x2, y2, col, w);
  }
  function limb3(c, x1, y1, x2, y2, x3, y3, col, w) {
    c.lineCap = "round";
    c.lineJoin = "round";
    for (const [cc, ww] of [[OUT, w + 2.4], [col, w]]) {
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.lineTo(x3, y3);
      c.strokeStyle = cc;
      c.lineWidth = ww;
      c.stroke();
    }
  }
  function spikeCuff(c, x, y, ang) {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    poly2(c, [-3, -2.2, 3, -2.2, 3, 2.2, -3, 2.2], "#2c2530", OUT);
    for (const dx of [-1.8, 0, 1.8]) poly2(c, [dx - 0.8, -2.2, dx + 0.8, -2.2, dx, -4], "#dfe4ec");
    c.restore();
  }
  // red brush-stroke script for paper talismans (drawn, so it needs no font); w/h are the paper half-size
  function talismanGlyph(c, w, h, col = "#d62a3a") {
    c.save();
    c.strokeStyle = col;
    c.fillStyle = col;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.lineWidth = Math.max(0.7, w * 0.22);
    const X = (u) => u * w, Y = (v) => v * h;
    c.beginPath();
    // top: dot and cap stroke
    c.moveTo(X(-0.1), Y(-0.86)); c.lineTo(X(0.12), Y(-0.76));
    c.moveTo(X(-0.62), Y(-0.62)); c.lineTo(X(0.62), Y(-0.66));
    // box with inner strokes
    c.moveTo(X(-0.5), Y(-0.48)); c.lineTo(X(-0.5), Y(-0.12));
    c.moveTo(X(-0.5), Y(-0.48)); c.lineTo(X(0.5), Y(-0.48)); c.lineTo(X(0.46), Y(-0.12));
    c.moveTo(X(-0.28), Y(-0.34)); c.lineTo(X(-0.12), Y(-0.24));
    c.moveTo(X(0.12), Y(-0.34)); c.lineTo(X(0.28), Y(-0.24));
    c.moveTo(X(-0.5), Y(-0.12)); c.lineTo(X(0.46), Y(-0.12));
    // long spine with sweeping side strokes
    c.moveTo(X(0), Y(-0.48)); c.lineTo(X(0.02), Y(0.62));
    c.moveTo(X(-0.6), Y(0.08)); c.lineTo(X(0.6), Y(0.04));
    c.moveTo(X(-0.05), Y(0.18)); c.quadraticCurveTo(X(-0.3), Y(0.38), X(-0.62), Y(0.46));
    c.moveTo(X(0.08), Y(0.18)); c.quadraticCurveTo(X(0.32), Y(0.36), X(0.62), Y(0.42));
    c.stroke();
    // round seal stamp at the bottom
    c.lineWidth = Math.max(0.5, w * 0.14);
    c.beginPath();
    c.arc(X(0), Y(0.8), Math.min(w * 0.36, h * 0.12), 0, Math.PI * 2);
    c.stroke();
    c.restore();
  }
  function heldBanana(c, x, y, ang, s = 1) {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    // half-peeled banana: fruit + two peel flaps
    eo(c, 0, -5.5 * s, 1.8 * s, 3.2 * s, "#fff3c4", 1);
    poly2(c, [-2.8 * s, -1 * s, -5.5 * s, -5 * s, -3.5 * s, -6.5 * s, -0.8 * s, -3 * s], "#ffd83a", OUT);
    poly2(c, [2.8 * s, -1 * s, 5.5 * s, -5 * s, 3.5 * s, -6.5 * s, 0.8 * s, -3 * s], "#ffd83a", OUT);
    poly2(c, [-2.8 * s, -1.5 * s, 2.8 * s, -1.5 * s, 1.8 * s, 3 * s, -1.8 * s, 3 * s], "#ffd83a", OUT);
    line(c, 0, 3 * s, 0, 4.5 * s, "#6a4a1a", 1.4);
    c.restore();
  }
  function slipperShape(c, s = 1, col = "#ff9ec4") {
    // pink house slipper seen from the side
    c.save();
    c.scale(s, s);
    poly2(c, [-8, 2.5, 7, 2.5, 8.8, 0.5, 8, -1.6, -6, -1.6, -8.8, 0], "#c76a92", OUT);
    c.beginPath();
    c.moveTo(-2.5, -1.4);
    c.bezierCurveTo(-1, -9, 7, -8, 8.5, -1.4);
    c.closePath();
    c.fillStyle = col;
    c.fill();
    c.strokeStyle = OUT;
    c.lineWidth = 1.1;
    c.stroke();
    for (const [dx, dy] of [[1.5, -4], [4.5, -5], [5.5, -2.6], [2.5, -2]]) circ(c, dx, dy, 0.7, "#fff");
    c.restore();
  }
  function shurikenShape(c, R, spin = 0) {
    c.save();
    c.rotate(spin);
    const pts = [];
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2;
      pts.push(Math.cos(a) * R, Math.sin(a) * R);
      const b = a + Math.PI / 4;
      pts.push(Math.cos(b) * R * 0.3, Math.sin(b) * R * 0.3);
    }
    poly2(c, pts, "#dfe6ee", OUT);
    // darker half of each blade for a beveled look
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2, b = a + Math.PI / 4;
      poly2(c, [0, 0, Math.cos(a) * R * 0.92, Math.sin(a) * R * 0.92, Math.cos(b) * R * 0.28, Math.sin(b) * R * 0.28], "#a3adbb");
    }
    circ(c, 0, 0, R * 0.2, "#5d6572");
    circ(c, 0, 0, R * 0.11, "#1d1826");
    c.restore();
  }
  Object.assign(CREATURES, {
    granny(c, t2, a) {
      const SK = "#f6d2b4", HAIR = "#d9d6e2", HD = "#a9a5b8", CARD = "#f08ab4", CD = "#c7618e", APR = "#f3e4c8";
      // dark fury aura flickering behind her
      c.globalAlpha = 0.35 + Math.sin(t2 * 5) * 0.1;
      for (let i = 0; i < 5; i++) {
        const ang = -Math.PI / 2 + (i - 2) * 0.55, fl = Math.sin(t2 * 7 + i * 1.7) * 2;
        poly2(c, [Math.cos(ang) * 11, Math.sin(ang) * 11 - 4, Math.cos(ang + 0.13) * (22 + fl), Math.sin(ang + 0.13) * (22 + fl) - 4, Math.cos(ang + 0.3) * 12, Math.sin(ang + 0.3) * 12 - 4], "#7a1f4a");
      }
      c.globalAlpha = 1;
      // legs, shoes
      const st = a * 2;
      limb(c, -3.5, 12, -4.5 - st, 16.5, SK, 3);
      limb(c, 3.5, 12, 4.5 + st, 16.5, SK, 3);
      eo(c, -5 - st, 17.8, 3.4, 1.9, "#7d3a5a", 1.2);
      eo(c, 5 + st, 17.8, 3.4, 1.9, "#7d3a5a", 1.2);
      // skirt + cardigan body
      poly2(c, [-8, 7, 8, 7, 9.5, 13, -9.5, 13], "#8a5a3c", OUT);
      eo(c, 0, 5, 8.5, 7, CARD, 1.8);
      poly2(c, [-4.5, 2, 4.5, 2, 5.5, 12, -5.5, 12], APR, OUT);
      line(c, -4.5, 6, 4.5, 6, "#d8c2a0", 0.9);
      for (const [dx, dy] of [[-6.5, 3], [6.5, 4], [-6, 8], [6.8, 9]]) circ(c, dx, dy, 0.9, "#fff");
      // head
      const hy = -9;
      eo(c, 0, hy - 12, 5.5, 4.8, HAIR, 1.6);
      ell(c, -1.5, hy - 13, 2, 1.4, "#fff");
      eo(c, 0, hy, 12, 11, HAIR, 1.8);
      c.beginPath();
      c.moveTo(-9.5, hy - 1);
      c.quadraticCurveTo(-9, hy - 6, -3, hy - 5.5);
      c.quadraticCurveTo(0, hy - 8, 3, hy - 5.5);
      c.quadraticCurveTo(9, hy - 6, 9.5, hy - 1);
      c.quadraticCurveTo(10, hy + 9, 0, hy + 9.5);
      c.quadraticCurveTo(-10, hy + 9, -9.5, hy - 1);
      c.fillStyle = SK;
      c.fill();
      // hair curls framing the face
      for (const sd of [-1, 1]) eo(c, sd * 10, hy + 2, 3, 4, HAIR, 1.3);
      line(c, -8.5, hy - 5, -3.5, hy - 6.5, HD, 0.9);
      line(c, 8.5, hy - 5, 3.5, hy - 6.5, HD, 0.9);
      // anger mark
      c.save();
      c.translate(7.5, hy - 9);
      for (let i = 0; i < 4; i++) {
        c.rotate(Math.PI / 2);
        line(c, 0.8, 0.8, 2.6, 0.8, "#e8364a", 1.2);
        line(c, 0.8, 0.8, 0.8, 2.6, "#e8364a", 1.2);
      }
      c.restore();
      // cheeks
      c.globalAlpha = 0.5;
      ell(c, -6.5, hy + 4, 2.2, 1.4, "#ff7a8a");
      ell(c, 6.5, hy + 4, 2.2, 1.4, "#ff7a8a");
      c.globalAlpha = 1;
      // glasses + angry eyes
      for (const sd of [-1, 1]) {
        ell(c, sd * 4, hy + 0.8, 1.6, 1.9, OUT);
        circ(c, sd * 4 + 0.5, hy + 0.2, 0.55, "#fff");
        c.beginPath();
        c.arc(sd * 4, hy + 0.8, 3.4, 0, TAU3);
        c.strokeStyle = "#6b4a8a";
        c.lineWidth = 1.2;
        c.stroke();
        line(c, sd * 1.4, hy - 2.5, sd * 7, hy - 4.6, OUT, 1.8);
      }
      line(c, -0.6, hy + 0.8, 0.6, hy + 0.8, "#6b4a8a", 1.1);
      // mouth: frown idle, yelling when throwing
      if (a > 0.2) {
        ell(c, 0, hy + 6.4, 2.6, 2, "#7a1f2f");
        ell(c, 0, hy + 7.3, 1.5, 0.8, "#ff7a8a");
      } else {
        c.beginPath();
        c.moveTo(-2.6, hy + 7);
        c.quadraticCurveTo(0, hy + 5.2, 2.6, hy + 7);
        c.strokeStyle = OUT;
        c.lineWidth = 1.3;
        c.stroke();
      }
      // arms
      limb(c, -7.5, 3, -10, 9, CARD, 3.2);
      circ(c, -10.4, 9.8, 2, SK);
      if (a > 0.2) {
        limb(c, 7.5, 2, 15 + a * 3, -1, CARD, 3.2);
        circ(c, 16 + a * 3, -1, 2.1, SK);
        c.globalAlpha = 0.6;
        for (let i = 0; i < 3; i++) line(c, 17 + a * 3 + i * 2, -5 + i * 3, 23 + a * 3 + i * 2, -6 + i * 3, "#ffb36b", 1);
        c.globalAlpha = 1;
      } else {
        // raised slipper, ready to throw
        const bob = Math.sin(t2 * 4) * 0.6;
        limb(c, 7.5, 2, 12, -3 + bob, CARD, 3.2);
        c.save();
        c.translate(15, -7 + bob);
        c.rotate(-0.55);
        slipperShape(c, 1.25);
        c.restore();
        circ(c, 12.2, -3.5 + bob, 2.1, SK);
      }
    },
    llama(c, t2, a) {
      const W = "#fbf3e2", WD = "#e6d8bd", IN = "#f2a7b4";
      const wool = (x, y, rx, ry, n = 10) => {
        c.beginPath();
        for (let i = 0; i < n; i++) {
          const ang = i * TAU3 / n;
          c.moveTo(x + Math.cos(ang) * rx + 3, y + Math.sin(ang) * ry);
          c.arc(x + Math.cos(ang) * rx, y + Math.sin(ang) * ry, 3, 0, TAU3);
        }
        c.lineWidth = 3.2;
        c.strokeStyle = OUT;
        c.stroke();
        c.fillStyle = W;
        c.fill();
        ell(c, x, y, rx + 0.5, ry + 0.5, W);
      };
      // legs
      const st = a * 1.5;
      for (const [x, sd] of [[-8, -1], [-3, 1], [3, -1], [8, 1]]) {
        limb(c, x, 10, x + sd * st * 0.5, 17, W, 3.4);
        eo(c, x + sd * st * 0.5, 17.8, 2.4, 1.4, "#8a6a4a", 1.1);
      }
      // tail + fluffy body
      eo(c, -13.5, 3, 3, 3.4, W, 1.4);
      wool(0, 6, 9.5, 5);
      // striped blanket on the back
      c.save();
      c.beginPath();
      c.ellipse(-3, 3.5, 6.5, 4, 0, 0, TAU3);
      c.clip();
      ["#e8364a", "#ffd23a", "#e8364a", "#ffd23a", "#e8364a"].forEach((col, i) => {
        c.fillStyle = col;
        c.fillRect(-10, -1 + i * 2, 14, 2);
      });
      c.restore();
      c.beginPath();
      c.ellipse(-3, 3.5, 6.5, 4, 0, 0, TAU3);
      c.strokeStyle = OUT;
      c.lineWidth = 1.1;
      c.stroke();
      // long neck
      eo(c, 3, -4, 5, 8, W, 1.6);
      // ears
      const hx = 3, hy = -15, puff = a > 0.2 ? 1.5 : 0;
      for (const sd of [-1, 1]) {
        c.save();
        c.translate(hx + sd * 6, hy - 8);
        c.rotate(sd * 0.3 + Math.sin(t2 * 2 + sd) * 0.05);
        eo(c, 0, -3, 2.6, 5.4, W, 1.4);
        ell(c, 0, -2.6, 1.2, 3.8, IN);
        c.restore();
      }
      // big fluffy head
      wool(hx, hy, 8.5, 7.5, 12);
      ell(c, hx, hy + 1, 8, 7, "#fffaf0");
      // fringe on top
      for (const [dx, dy] of [[-3.5, -7], [0, -8.5], [3.5, -7]]) eo(c, hx + dx, hy + dy, 3, 2.6, W, 1.2);
      // eyes
      for (const sd of [-1, 1]) {
        ell(c, hx + sd * 3.6, hy - 0.5, 2.1, 2.6, OUT);
        circ(c, hx + sd * 3.6 + 0.6, hy - 1.4, 0.85, "#fff");
      }
      // snout with puffable cheeks
      eo(c, hx + 1, hy + 5, 4.5 + puff, 3 + puff * 0.6, W, 1.2);
      line(c, hx + 1, hy + 4, hx + 1, hy + 5.3, OUT, 0.9);
      if (a > 0.2) {
        ell(c, hx + 2.4, hy + 6.4, 1.3, 1, OUT);
      } else {
        c.beginPath();
        c.moveTo(hx - 1.2, hy + 5.6);
        c.quadraticCurveTo(hx + 1, hy + 7, hx + 3.2, hy + 5.6);
        c.strokeStyle = OUT;
        c.lineWidth = 1;
        c.stroke();
        circ(c, hx + 4.4, hy + 6.4 + Math.sin(t2 * 3) * 0.4, 1, "#9fe4ff");
      }
      c.globalAlpha = 0.55;
      ell(c, hx - 5.5, hy + 3, 2, 1.3, "#ff8a9a");
      ell(c, hx + 5.5, hy + 3, 2, 1.3, "#ff8a9a");
      c.globalAlpha = 1;
      // rainbow scarf around the neck with a hanging tail
      const fl = Math.sin(t2 * 5) * 1;
      poly2(c, [-2.5, -5, 8.5, -5, 8.8, -1.6, -2.8, -1.6], "#e8364a", OUT);
      line(c, -2.3, -3.3, 8.4, -3.3, "#ffd23a", 1.1);
      poly2(c, [5.5, -2, 9, -2, 9.6 + fl, 6, 6.2 + fl, 6.4], "#e8364a", OUT);
      line(c, 6.5 + fl * 0.5, 1.5, 9.2 + fl * 0.5, 1.3, "#ffd23a", 1.1);
      line(c, 6.8 + fl * 0.8, 3.8, 9.4 + fl * 0.8, 3.6, "#ffd23a", 1.1);
      for (let i = 0; i < 3; i++) line(c, 6.6 + fl + i * 1.2, 6.3, 6.6 + fl + i * 1.2, 8, "#ffd23a", 0.9);
      // breath puff while spitting
      if (a > 0.2) {
        c.globalAlpha = 0.6;
        for (let i = 0; i < 3; i++) circ(c, hx + 8 + i * 3 + a * 3, hy + 5 - i, 1.4 - i * 0.3, "#bfe8ff");
        c.globalAlpha = 1;
      }
    },
    ninja(c, t2, a) {
      const BK = "#3a3648", BD = "#24212f", SK = "#f2c9a0", RED = "#e03a3a";
      // scarf tails flowing behind
      const fl = Math.sin(t2 * 6) * 1.8;
      poly2(c, [-5, -2, -20, -6 + fl, -18, -1 + fl, -6, 1], RED, OUT);
      poly2(c, [-5, 0, -17, 4 - fl, -14, 6 - fl, -5, 2.5], "#b52a2a", OUT);
      // legs in a wide stance
      const st = a * 2;
      limb(c, -3.5, 11, -6.5 - st, 16, BK, 3.8);
      limb(c, 3.5, 11, 6.5 + st, 16, BK, 3.8);
      line(c, -6.5 - st, 15.2, -5.5 - st, 13.2, "#cfcad8", 1.2);
      line(c, 6.5 + st, 15.2, 5.5 + st, 13.2, "#cfcad8", 1.2);
      eo(c, -7 - st, 17.6, 3.3, 1.8, BD, 1.2);
      eo(c, 7 + st, 17.6, 3.3, 1.8, BD, 1.2);
      // body + belt
      eo(c, 0, 6, 8, 6.8, BK, 1.8);
      poly2(c, [-2, 0, 2, 0, 0, 5], "#3a3648");
      poly2(c, [-8.2, 7.5, 8.2, 7.5, 8, 10, -8, 10], "#5a3a2a", OUT);
      poly2(c, [1, 8, 4, 12.5, 2, 12.8], "#5a3a2a", OUT);
      // head: black hood with a face slit
      const hy = -9;
      eo(c, 0, hy, 12, 11, BK, 1.9);
      ell(c, 0, hy + 1, 9.6, 4.2, SK);
      // red scarf knot at the neck
      poly2(c, [-9, -1.5, 9, -1.5, 8.5, 1.8, -8.5, 1.8], RED, OUT);
      // mask below the eyes
      c.beginPath();
      c.moveTo(-10.5, hy + 3);
      c.quadraticCurveTo(0, hy + 1.5, 10.5, hy + 3);
      c.quadraticCurveTo(10, hy + 10.5, 0, hy + 11);
      c.quadraticCurveTo(-10, hy + 10.5, -10.5, hy + 3);
      c.fillStyle = BD;
      c.fill();
      line(c, -6, hy + 6.5, 6, hy + 6.5, "#3a3648", 0.8);
      // determined eyes + brows
      for (const sd of [-1, 1]) {
        ell(c, sd * 4, hy + 0.6, 2, 2.2, OUT);
        circ(c, sd * 4 + 0.6, hy - 0.1, 0.75, "#fff");
        line(c, sd * 1.3, hy - 1.8, sd * 6.8, hy - 3.4, OUT, 1.9);
      }
      // hood knot tail
      poly2(c, [10, hy - 4, 16, hy - 8 + fl * 0.5, 15, hy - 2, 11, hy - 1], BK, OUT);
      // arms
      limb(c, -7, 3, -10, 9, BK, 3.2);
      circ(c, -10.5, 9.8, 2.1, SK);
      if (a > 0.2) {
        // hurling the shuriken: arm forward with a spin trail
        limb(c, 7, 2, 15 + a * 3, 0, BK, 3.2);
        circ(c, 16 + a * 3, 0, 2.2, SK);
        c.globalAlpha = 0.5;
        for (let i = 0; i < 3; i++) {
          c.beginPath();
          c.arc(4, 4, 15 + i * 3, -1.3, 0.6);
          c.strokeStyle = "#d8e0ea";
          c.lineWidth = 1;
          c.stroke();
        }
        c.globalAlpha = 1;
      } else {
        // big shuriken held in front, ready to throw
        limb(c, 7, 3, 11, 7, BK, 3.2);
        c.save();
        c.translate(14, 6);
        shurikenShape(c, 12, 0.5 + Math.sin(t2 * 1.5) * 0.05);
        c.restore();
        circ(c, 11.3, 7.4, 2.3, SK);
      }
    }
  });
  function staffShape(c, L, w) {
    // red staff with engraved gold caps; wide versions carry golden runes
    const h = w / 2, cap = Math.max(4, L * 0.15);
    c.fillStyle = OUT;
    c.fillRect(-1.2, -h - 1.2, L + 2.4, w + 2.4);
    c.fillStyle = "#a81e1e";
    c.fillRect(0, -h, L, w);
    c.fillStyle = "#d8443a";
    c.fillRect(0, -h, L, w * 0.3);
    if (w > 6) {
      c.strokeStyle = "#ffd45a";
      c.lineWidth = Math.max(0.8, w * 0.09);
      const n = Math.max(2, Math.floor((L - cap * 2) / (w * 1.4)));
      for (let i = 0; i < n; i++) {
        const x = cap + w * 0.5 + i * (L - cap * 2 - w) / n;
        c.beginPath();
        c.moveTo(x, -h * 0.5);
        c.lineTo(x + w * 0.4, -h * 0.5);
        c.lineTo(x + w * 0.15, h * 0.1);
        c.lineTo(x + w * 0.5, h * 0.5);
        c.stroke();
      }
    }
    for (const x0 of [0, L - cap]) {
      c.fillStyle = OUT;
      c.fillRect(x0 - 0.6, -h - 1.9, cap + 1.2, w + 3.8);
      c.fillStyle = "#f2b532";
      c.fillRect(x0, -h - 1.3, cap, w + 2.6);
      c.fillStyle = "#ffe48a";
      c.fillRect(x0, -h - 1.3, cap, (w + 2.6) * 0.3);
      c.fillStyle = "#a86a12";
      c.fillRect(x0 === 0 ? cap * 0.82 : x0, -h - 1.3, cap * 0.18, w + 2.6);
      c.strokeStyle = "#a86a12";
      c.lineWidth = Math.max(0.5, w * 0.1);
      const mx = x0 + cap * (x0 === 0 ? 0.4 : 0.6), d = Math.min(cap * 0.3, (w + 2) * 0.32);
      c.beginPath();
      c.moveTo(mx - d, 0);
      c.lineTo(mx, -d);
      c.lineTo(mx + d, 0);
      c.lineTo(mx, d);
      c.closePath();
      c.stroke();
    }
  }
  function captainSword(c, L) {
    // the Bone Captain's own blade lying along +x: grip, guard, steel blade with a teal rune line
    const k = L / 31;
    c.save();
    c.scale(k, k);
    line(c, -5, 0, 0, 0, OUT, 4);
    line(c, -5, 0, 0, 0, "#4a3326", 2.4);
    line(c, 0, -5, 0, 5, OUT, 3.6);
    line(c, 0, -5, 0, 5, "#d9d2c0", 2);
    poly2(c, [0, -2.8, 0, 2.8, 26, 2.4, 31, 0, 26, -2.4, 20, -2.8, 18, -1.4, 15, -2.8], "#b9c2d0", OUT);
    c.shadowColor = "#6ff0e0";
    c.shadowBlur = 6;
    line(c, 2, 0, 24, 0, "#6ff0e0", 0.9);
    c.restore();
  }
  function staffSwirl(c, L, w, t2) {
    // golden wind spiralling around a staff lying along +x
    c.save();
    c.lineCap = "round";
    for (let k = 0; k < 2; k++) {
      c.beginPath();
      for (let i = 0; i <= 40; i++) {
        const u = i / 40, x = -L * 0.04 + u * L * 1.08, y = Math.sin(u * 14 + t2 * 9 + k * Math.PI) * (w * 1.4 + 4);
        i ? c.lineTo(x, y) : c.moveTo(x, y);
      }
      c.globalAlpha = 0.55;
      c.strokeStyle = "#ffe48a";
      c.lineWidth = 2.4;
      c.stroke();
    }
    c.restore();
  }
  Object.assign(CREATURES, {
    monkeyking(c, t2, a) {
      const FUR = "#b8743a", FD = "#7e4a20", FACE = "#f3cf9e", GOLD = "#f2b532", GD = "#a86a12", RED = "#c42a24", RD = "#8a1a18";
      const bob = Math.sin(t2 * 2.2) * 1.2, atk = a > 0.2;
      // glowing golden cloud
      c.save();
      c.shadowColor = "#ffd45a";
      c.shadowBlur = 9;
      for (const [x, y, r] of [[-13, 18, 5], [-6, 19.6, 6.2], [3, 19.6, 6.2], [11, 18.4, 5], [-2, 16.2, 6], [7, 16, 4.6]]) eo(c, x, y + bob * 0.3, r, r * 0.7, "#ffe39a", 1.4);
      c.restore();
      c.beginPath();
      c.moveTo(14, 19 + bob * 0.3);
      c.quadraticCurveTo(23, 20, 21, 14.5);
      c.lineCap = "round";
      c.strokeStyle = OUT;
      c.lineWidth = 3.6;
      c.stroke();
      c.strokeStyle = "#ffe39a";
      c.lineWidth = 2;
      c.stroke();
      c.save();
      c.translate(0, bob * 0.4 - 1);
      if (atk) c.rotate(0.12);
      // red cape flowing out behind
      const fl = Math.sin(t2 * 4) * 1.5;
      poly2(c, [-7, -2, 7, -2, 17 + fl, 12, 9 + fl, 10.5, 2, 12.5, -8, 11], RD, OUT);
      poly2(c, [-6, -1.5, 6, -1.5, 14 + fl, 10, 8 + fl, 9, 1, 10.5, -6, 9.5], RED);
      // curled tail
      c.beginPath();
      c.moveTo(-6, 9);
      c.bezierCurveTo(-19, 10, -21, -2, -15, -5);
      c.quadraticCurveTo(-11, -6, -12, -2.5);
      c.strokeStyle = OUT;
      c.lineWidth = 4.4;
      c.stroke();
      c.strokeStyle = FUR;
      c.lineWidth = 2.5;
      c.stroke();
      // legs: red trousers, gold knee guards, dark boots
      const st = a * 2;
      limb(c, -3.5, 9, -5 - st, 14.5, RED, 3.6);
      limb(c, 3.5, 9, 5 + st, 14.5, RED, 3.6);
      circ(c, -4.4 - st * 0.6, 12, 1.4, GOLD);
      circ(c, 4.4 + st * 0.6, 12, 1.4, GOLD);
      eo(c, -5.6 - st, 15.8, 3.3, 1.9, "#4a2a1a", 1.2);
      eo(c, 5.6 + st, 15.8, 3.3, 1.9, "#4a2a1a", 1.2);
      // gold armored skirt flaps
      poly2(c, [-8, 5.5, 8, 5.5, 9.5, 11.5, -9.5, 11.5], GOLD, OUT);
      for (const x of [-3.2, 3.2]) line(c, x, 6, x * 1.15, 11.2, GD, 1);
      for (const x of [-6.4, 0, 6.4]) line(c, x - 1.2, 9, x + 1.2, 9, GD, 0.8);
      // red tunic and gold scale breastplate
      eo(c, 0, 1.5, 8, 6, RED, 1.8);
      poly2(c, [-5, -2.5, 5, -2.5, 4.2, 4.8, -4.2, 4.8], GOLD, OUT);
      for (const [y, n] of [[-0.6, 3], [1.6, 3], [3.6, 2]])
        for (let i = 0; i < n; i++) {
          c.beginPath();
          c.arc((i - (n - 1) / 2) * 2.6, y, 1.2, 0, Math.PI);
          c.strokeStyle = GD;
          c.lineWidth = 0.7;
          c.stroke();
        }
      // white rope belt with gold buckle
      c.fillStyle = OUT;
      c.fillRect(-8.6, 4.4, 17.2, 3);
      c.fillStyle = "#f4ecdc";
      c.fillRect(-8, 4.9, 16, 2);
      circ(c, 0, 5.9, 1.7, GOLD);
      // layered gold shoulder guards
      for (const sd of [-1, 1]) {
        eo(c, sd * 8.6, -1.4, 4.2, 3, GOLD, 1.4);
        eo(c, sd * 9.4, 0.8, 3.4, 2.3, GOLD, 1.2);
        line(c, sd * 6, -1.4, sd * 11.6, -1.4, GD, 0.8);
      }
      // red scarf knotted at the neck
      poly2(c, [-6, -4, 6, -4, 1.5, 1.2, -1.5, 1.2], RED, OUT);
      poly2(c, [0.6, -1.5, 4.5 + fl * 0.5, 3, 2, 3.4], RED, OUT);
      // head
      const hy = -10;
      // spiky fur tuft
      c.beginPath();
      c.moveTo(-9.5, hy - 3);
      c.quadraticCurveTo(-11, hy - 10, -8.5, hy - 12.5);
      c.quadraticCurveTo(-7, hy - 9, -5, hy - 9.5);
      c.quadraticCurveTo(-5, hy - 15, -1.5, hy - 16.5);
      c.quadraticCurveTo(-1, hy - 12, 1, hy - 11);
      c.quadraticCurveTo(3, hy - 16, 6.5, hy - 15);
      c.quadraticCurveTo(4.5, hy - 12, 5.5, hy - 9.5);
      c.quadraticCurveTo(9, hy - 11, 10.5, hy - 9);
      c.quadraticCurveTo(9.5, hy - 6, 9.5, hy - 3);
      c.closePath();
      c.fillStyle = FUR;
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      line(c, -6.5, hy - 9.5, -7.5, hy - 7, FD, 0.8);
      line(c, 0, hy - 12.5, -0.8, hy - 9.5, FD, 0.8);
      line(c, 5, hy - 12.5, 4.2, hy - 9.8, FD, 0.8);
      for (const sd of [-1, 1]) {
        eo(c, sd * 12.4, hy + 1.6, 3.5, 3.7, FUR, 1.5);
        ell(c, sd * 12.4, hy + 1.6, 1.9, 2.1, FACE);
      }
      eo(c, 0, hy, 11.5, 10.5, FUR, 1.9);
      line(c, -3, hy - 9, -1, hy - 6, FD, 0.9);
      line(c, 3, hy - 9.5, 2, hy - 6.4, FD, 0.9);
      // heart-shaped face
      c.beginPath();
      c.moveTo(0, hy - 3);
      c.bezierCurveTo(-5, hy - 8, -11, hy - 4, -9.6, hy + 2);
      c.quadraticCurveTo(-8, hy + 9.6, 0, hy + 9.6);
      c.quadraticCurveTo(8, hy + 9.6, 9.6, hy + 2);
      c.bezierCurveTo(11, hy - 4, 5, hy - 8, 0, hy - 3);
      c.fillStyle = FACE;
      c.fill();
      for (const sd of [-1, 1]) ell(c, sd * 6.6, hy + 3.6, 1.9, 1.1, "rgba(255,110,90,.45)");
      // golden circlet with a swirl ornament
      c.beginPath();
      c.moveTo(-11.4, hy - 4.2);
      c.quadraticCurveTo(0, hy - 9.6, 11.4, hy - 4.2);
      c.strokeStyle = OUT;
      c.lineWidth = 3.8;
      c.stroke();
      c.strokeStyle = GOLD;
      c.lineWidth = 2.3;
      c.stroke();
      for (const sd of [-1, 1]) {
        c.beginPath();
        c.arc(sd * 2.1, hy - 7.7, 1.8, sd > 0 ? Math.PI : 0, sd > 0 ? Math.PI * 2.6 : Math.PI * 1.6, sd < 0);
        c.strokeStyle = OUT;
        c.lineWidth = 2.6;
        c.stroke();
        c.strokeStyle = GOLD;
        c.lineWidth = 1.4;
        c.stroke();
      }
      circ(c, 0, hy - 6.9, 0.9, "#ffe48a");
      // big golden eyes
      for (const sd of [-1, 1]) {
        if (atk) {
          c.globalAlpha = 0.5;
          circ(c, sd * 3.9, hy + 0.8, 3.4, "#ffb02a");
          c.globalAlpha = 1;
        }
        ell(c, sd * 3.9, hy + 0.8, 2.7, 2.8, OUT);
        circ(c, sd * 3.9, hy + 0.9, 1.9, atk ? "#ffd45a" : "#f2a82a");
        circ(c, sd * 3.9, hy + 1, 0.85, atk ? "#a85a0a" : OUT);
        circ(c, sd * 3.9 + 0.8, hy, 0.65, "#fff");
        line(c, sd * 1.3, hy - 2.2, sd * 6.8, hy - (atk ? 4 : 3.3), FD, 1.7);
      }
      circ(c, -0.8, hy + 4.2, 0.45, FD);
      circ(c, 0.8, hy + 4.2, 0.45, FD);
      if (atk) {
        // gritted teeth
        c.beginPath();
        c.moveTo(-4, hy + 5.4);
        c.quadraticCurveTo(0, hy + 4.6, 4, hy + 5.4);
        c.quadraticCurveTo(3.4, hy + 8.6, 0, hy + 8.6);
        c.quadraticCurveTo(-3.4, hy + 8.6, -4, hy + 5.4);
        c.fillStyle = "#fff";
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.1;
        c.stroke();
        line(c, -3.4, hy + 6.7, 3.4, hy + 6.7, "#d8c8b8", 0.5);
      } else {
        c.beginPath();
        c.moveTo(-2.8, hy + 6);
        c.quadraticCurveTo(0.4, hy + 7.8, 3.2, hy + 5.4);
        c.strokeStyle = OUT;
        c.lineWidth = 1.2;
        c.stroke();
      }
      // arms and staff (red sleeves, gold bracers)
      const arm = (x1, y1, x2, y2) => {
        limb(c, x1, y1, x2, y2, RED, 3.4);
        circ(c, x1 + (x2 - x1) * 0.7, y1 + (y2 - y1) * 0.7, 1.6, GOLD);
      };
      if (atk) {
        // two-handed downward smash to the right
        c.save();
        c.translate(-25, -8);
        c.rotate(0.42);
        staffShape(c, 44, 3.4);
        c.restore();
        arm(-8, -0.5, -11.4, -2.2);
        arm(8, -0.5, -1.9, 2);
        circ(c, -11.4, -2.2, 2.4, FUR);
        circ(c, -1.9, 2, 2.4, FUR);
        // golden impact burst at the tip
        const tx = -25 + Math.cos(0.42) * 44, ty = -8 + Math.sin(0.42) * 44;
        c.save();
        c.globalAlpha = Math.min(1, a * 1.4);
        c.shadowColor = "#ffd45a";
        c.shadowBlur = 10;
        for (let i = 0; i < 7; i++) {
          const g = -2.4 + i * 0.55, r1 = 3, r2 = 9 + (i % 2) * 4;
          line(c, tx + Math.cos(g) * r1, ty + Math.sin(g) * r1, tx + Math.cos(g) * r2, ty + Math.sin(g) * r2, "#ffe48a", 1.4);
        }
        disc(c, tx, ty, 3.4, "#fff3c0");
        // swing trail
        c.beginPath();
        c.arc(-25, -8, 42, -0.7, 0.3);
        c.globalAlpha = 0.35 * a;
        c.strokeStyle = "#ffe48a";
        c.lineWidth = 4;
        c.stroke();
        c.restore();
      } else {
        // staff held across the body
        c.save();
        c.translate(-19, 9.5);
        c.rotate(-0.3);
        staffShape(c, 42, 3.4);
        c.restore();
        arm(-8, -0.5, -8.6, 6.4);
        arm(8, -0.5, 8, 1.6);
        circ(c, -8.6, 6.5, 2.4, FUR);
        circ(c, 8, 1.6, 2.4, FUR);
      }
      c.restore();
    }
  });
  Object.assign(CREATURES, {
    monkey(c, t2, a) {
      const BR = "#9a5f34", BD = "#7a4524", FACE = "#f2c9a0", VEST = "#c8392e";
      // tail curling behind
      c.beginPath();
      c.moveTo(-6, 12);
      c.bezierCurveTo(-22, 14, -25, -2, -18, -4);
      c.bezierCurveTo(-12, -5, -12, 2, -17, 1);
      c.lineCap = "round";
      c.strokeStyle = OUT;
      c.lineWidth = 5;
      c.stroke();
      c.strokeStyle = BR;
      c.lineWidth = 2.8;
      c.stroke();
      // legs + feet
      const st = a * 2;
      limb(c, -3.5, 11, -5 - st, 16, BR, 3.8);
      limb(c, 3.5, 11, 5 + st, 16, BR, 3.8);
      eo(c, -6 - st, 17.8, 3.6, 2, FACE, 1.2);
      eo(c, 6 + st, 17.8, 3.6, 2, FACE, 1.2);
      // body
      eo(c, 0, 7, 8, 7, BR, 1.8);
      ell(c, 0, 8, 4.8, 4.6, FACE);
      // red vest with torn hem
      poly2(c, [-8, 2, -3, 1, -3.5, 12, -5, 10.5, -6, 12.5, -7.5, 10.5, -8.5, 6], VEST, OUT);
      poly2(c, [8, 2, 3, 1, 3.5, 12, 5, 10.5, 6, 12.5, 7.5, 10.5, 8.5, 6], VEST, OUT);
      // head
      const hy = -9;
      for (const sd of [-1, 1]) {
        eo(c, sd * 13.5, hy + 1, 4.2, 4.2, BR, 1.6);
        ell(c, sd * 13.5, hy + 1, 2.3, 2.3, FACE);
      }
      eo(c, 0, hy, 13, 12, BR, 1.9);
      // hair tuft
      const sw = Math.sin(t2 * 3) * 0.6;
      poly2(c, [-7, hy - 9, -4, hy - 17 + sw, -1, hy - 11, 3, hy - 18 - sw, 4, hy - 11, 9, hy - 14 + sw, 8, hy - 8], BD, OUT);
      // face
      c.beginPath();
      c.moveTo(0, hy - 3);
      c.bezierCurveTo(-5, hy - 8, -12, hy - 4, -10, hy + 2);
      c.quadraticCurveTo(-8, hy + 10, 0, hy + 10);
      c.quadraticCurveTo(8, hy + 10, 10, hy + 2);
      c.bezierCurveTo(12, hy - 4, 5, hy - 8, 0, hy - 3);
      c.fillStyle = FACE;
      c.fill();
      // headband with tails
      const fl = Math.sin(t2 * 6) * 1.6;
      c.beginPath();
      c.moveTo(-12.6, hy - 6);
      c.quadraticCurveTo(0, hy - 10, 12.6, hy - 6);
      c.lineTo(12.4, hy - 2.5);
      c.quadraticCurveTo(0, hy - 6.5, -12.4, hy - 2.5);
      c.closePath();
      c.fillStyle = VEST;
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.4;
      c.stroke();
      circ(c, -12.5, hy - 4, 2, VEST);
      poly2(c, [-13, hy - 5, -22, hy - 9 + fl, -20, hy - 3 + fl], VEST, OUT);
      poly2(c, [-13, hy - 3, -20, hy + 1 - fl, -16, hy + 2.5 - fl], "#a82b22", OUT);
      // cheeks
      c.globalAlpha = 0.55;
      ell(c, -7.2, hy + 4, 2.4, 1.5, "#ff8a8a");
      ell(c, 7.2, hy + 4, 2.4, 1.5, "#ff8a8a");
      c.globalAlpha = 1;
      // determined eyes + brows
      for (const sd of [-1, 1]) {
        ell(c, sd * 4, hy + 0.5, 2.2, 2.6, OUT);
        circ(c, sd * 4 + 0.7, hy - 0.4, 0.8, "#fff");
        line(c, sd * 1.6, hy - 1.8, sd * 6.6, hy - 3.2, OUT, 1.8);
      }
      // mouth: smirk idle, gritted teeth when throwing
      if (a > 0.2) {
        poly2(c, [-3.4, hy + 5.4, 3.4, hy + 5.4, 3, hy + 7.8, -3, hy + 7.8], "#fff", OUT);
        line(c, -3, hy + 6.6, 3, hy + 6.6, OUT, 0.7);
      } else {
        c.beginPath();
        c.moveTo(-2.6, hy + 6);
        c.quadraticCurveTo(0.5, hy + 7.8, 3, hy + 5.4);
        c.strokeStyle = OUT;
        c.lineWidth = 1.3;
        c.stroke();
      }
      // arms
      if (a > 0.2) {
        // throwing: right arm thrust forward, banana gone
        limb(c, -7, 5, -10, 10, BR, 3.2);
        circ(c, -10.5, 10.8, 2.2, FACE);
        limb(c, 7, 4, 15 + a * 3, 1, BR, 3.2);
        circ(c, 16 + a * 3, 1, 2.3, FACE);
        c.globalAlpha = 0.6;
        for (let i = 0; i < 3; i++) {
          c.beginPath();
          c.arc(16 + a * 3, 1, 5 + i * 2.2, -0.9, -0.1);
          c.strokeStyle = "#e9e4f2";
          c.lineWidth = 0.9;
          c.stroke();
        }
        c.globalAlpha = 1;
      } else {
        // idle: hugging a banana in front
        limb(c, -7, 4, -4, 9, BR, 3.2);
        limb(c, 7, 4, 8, 9, BR, 3.2);
        c.save();
        c.translate(2, 7);
        c.rotate(-0.35);
        bananaShape(c, 1.35);
        c.restore();
        eo(c, -3.5, 9.5, 2.3, 2.3, FACE, 1.1);
        eo(c, 8.5, 9.2, 2.3, 2.3, FACE, 1.1);
      }
    },
    frog(c, t2, a) {
      c.translate(0, 3);
      c.scale(0.85, 0.85);
      const G = "#8fd16a", GD = "#5fa845", BEL = "#f6f0c4";
      const puff = a;
      // splayed back feet
      for (const sd of [-1, 1]) {
        eo(c, sd * 14, 11, 6.5, 7, G, 1.8);
        poly2(c, [sd * 11, 16.5, sd * 22, 15, sd * 23.5, 18.4, sd * 20, 17.6, sd * 19, 19.2, sd * 15.5, 18, sd * 11, 19], GD, OUT);
      }
      // round body
      c.beginPath();
      c.moveTo(0, -20);
      c.bezierCurveTo(16, -20, 19, 2, 15.5, 12);
      c.quadraticCurveTo(0, 21, -15.5, 12);
      c.bezierCurveTo(-19, 2, -16, -20, 0, -20);
      c.fillStyle = G;
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 2;
      c.stroke();
      // belly
      ell(c, 0, 8, 11.5, 9.5, BEL);
      // little arms resting on belly sides
      for (const sd of [-1, 1]) {
        limb(c, sd * 13, 2, sd * 10, 10, G, 3.4);
        eo(c, sd * 9.6, 11, 2.6, 1.8, G, 1.2);
      }
      // cheeks: blush, or puffed when blowing
      if (puff > 0.15) {
        eo(c, -10, -5, 3 + puff * 3, 3 + puff * 2.5, "#9fdc7a", 1.3);
        eo(c, 10, -5, 3 + puff * 3, 3 + puff * 2.5, "#9fdc7a", 1.3);
      }
      c.globalAlpha = 0.55;
      ell(c, -10, -4, 2.6, 1.6, "#ff8aa0");
      ell(c, 10, -4, 2.6, 1.6, "#ff8aa0");
      c.globalAlpha = 1;
      // big eyes on top
      for (const sd of [-1, 1]) {
        eo(c, sd * 7.5, -18, 6, 6, G, 1.8);
        ell(c, sd * 7.5, -18, 4.6, 4.6, "#fff");
        const bl = t2 % 4 < 0.12 ? 0.25 : 1;
        c.save();
        c.translate(sd * 7.5 + (puff > 0.15 ? -0.6 : 0.4), -17.6);
        c.scale(1, bl);
        circ(c, 0, 0, 2.4, OUT);
        circ(c, 0.8, -0.9, 0.9, "#fff");
        c.restore();
      }
      // lotus on top
      c.save();
      c.translate(0, -23);
      for (const [r, s] of [[-1.1, 0.8], [1.1, 0.8], [-0.55, 1], [0.55, 1], [0, 1.15]]) {
        c.save();
        c.rotate(r);
        c.beginPath();
        c.ellipse(0, -3 * s, 1.9, 3.6 * s, 0, 0, TAU3);
        c.fillStyle = "#ff9fcf";
        c.fill();
        c.strokeStyle = "#c85a95";
        c.lineWidth = 0.7;
        c.stroke();
        c.restore();
      }
      circ(c, 0, -1, 1.1, "#ffe07a");
      c.restore();
      if (puff > 0.15) {
        // pursed lips + big bubble + sweat
        eo(c, 7, -6, 2, 1.8, "#e86b8a", 1.1);
        const R = 3 + puff * 10;
        c.beginPath();
        c.arc(9 + R, -6, R, 0, TAU3);
        c.fillStyle = "rgba(180,228,255,.28)";
        c.fill();
        c.strokeStyle = "#cfefff";
        c.lineWidth = 1.2;
        c.stroke();
        c.beginPath();
        c.arc(9 + R, -6, R * 0.72, 3.5, 4.6);
        c.strokeStyle = "rgba(255,255,255,.95)";
        c.lineWidth = 1.4;
        c.stroke();
        poly2(c, [-15, -22, -16.6, -18.4, -13.4, -18.4], "#8fd8ff");
        ell(c, -15, -18, 1.6, 1.4, "#8fd8ff");
      } else {
        // open happy mouth with tongue out
        c.beginPath();
        c.moveTo(-6, -8);
        c.quadraticCurveTo(0, -1, 6, -8);
        c.closePath();
        c.fillStyle = "#b8324a";
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.5;
        c.stroke();
        eo(c, 1.5, -4.2, 2.4, 2, "#ff8aa0", 1);
        // small idle bubble
        const k = (t2 * 0.8) % 1;
        c.globalAlpha = 0.9 - k * 0.6;
        c.beginPath();
        c.arc(8 + k * 3, -6 - k * 6, 1.8 + k * 2, 0, TAU3);
        c.fillStyle = "rgba(170,225,255,.35)";
        c.fill();
        c.strokeStyle = "#cfefff";
        c.lineWidth = 0.9;
        c.stroke();
        c.globalAlpha = 1;
      }
    },
    cyber(c, t2, a) {
      const S = "#c3cad4", SD = "#8a94a2", SK = "#4f5866", CY = "#6ff7ff", OR = "#ff9a3a", SKIN = "#f0c8a2", HAIR = "#3fa8ff";
      // cables trailing from left arm
      c.beginPath();
      c.moveTo(-10, 4);
      c.bezierCurveTo(-16, 10, -12, 16, -19, 17);
      c.moveTo(-9, 6);
      c.bezierCurveTo(-13, 13, -8, 15, -14, 18);
      c.strokeStyle = OUT;
      c.lineWidth = 2.4;
      c.stroke();
      c.strokeStyle = "#5d6673";
      c.lineWidth = 1.2;
      c.stroke();
      // legs
      const st = a * 1.5;
      for (const sd of [-1, 1]) {
        poly2(c, [sd * 1.5, 7, sd * 6.5, 7, sd * (7 + st), 13, sd * (2 + st), 13], SD, OUT);
        eo(c, sd * (4.5 + st), 12.5, 2.6, 2.1, S, 1.2);
        poly2(c, [sd * (1 + st), 14, sd * (7.5 + st), 14, sd * (9 + st), 19, sd * (0.5 + st), 19], S, OUT);
        circ(c, sd * (4.5 + st), 12.5, 0.9, OR);
      }
      // torso armor
      poly2(c, [-7.5, -3, 7.5, -3, 8, 4, 5, 8, -5, 8, -8, 4], S, OUT);
      line(c, -5, 6, 5, 6, SD, 1.3);
      c.save();
      c.shadowColor = CY;
      c.shadowBlur = 8 + Math.sin(t2 * 5) * 3;
      eo(c, 0, 1.5, 3, 3, SK, 1.1);
      circ(c, 0, 1.5, 1.9, CY);
      c.restore();
      // shoulders
      for (const sd of [-1, 1]) {
        eo(c, sd * 9, -2, 3.6, 3.2, S, 1.4);
        circ(c, sd * 9, -2, 1.1, OR);
      }
      // left arm: fist
      poly2(c, [-12, 0, -8, 0, -8.5, 7, -12, 7], SD, OUT);
      eo(c, -10.2, 8.6, 2.6, 2.4, S, 1.2);
      // head
      const hy = -11;
      // spiky blue hair (behind)
      const sw = Math.sin(t2 * 3) * 0.5;
      poly2(c, [-10, hy, -13, hy - 8, -8, hy - 8, -10, hy - 15 + sw, -3, hy - 11, -1, hy - 19 - sw, 3, hy - 12, 8, hy - 18 + sw, 8, hy - 11, 13, hy - 12 - sw, 10, hy - 3], HAIR, OUT);
      // face
      c.beginPath();
      c.moveTo(-8.5, hy - 5);
      c.lineTo(8.5, hy - 5);
      c.lineTo(8.5, hy + 3);
      c.quadraticCurveTo(7, hy + 9, 0, hy + 9.5);
      c.quadraticCurveTo(-7, hy + 9, -8.5, hy + 3);
      c.closePath();
      c.fillStyle = SKIN;
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.7;
      c.stroke();
      // stubble
      c.beginPath();
      c.moveTo(-7.5, hy + 4);
      c.quadraticCurveTo(0, hy + 11, 7.5, hy + 4);
      c.quadraticCurveTo(0, hy + 7.5, -7.5, hy + 4);
      c.fillStyle = "rgba(120,90,80,.3)";
      c.fill();
      // hair fringe over forehead
      poly2(c, [-9, hy - 4, -6, hy - 8, -3, hy - 4, 0, hy - 9, 3, hy - 4.5, 6, hy - 8.5, 9, hy - 4, 9, hy - 7, -9, hy - 7], HAIR, OUT);
      // forehead seam
      line(c, -3, hy - 3.4, -1.5, hy - 0.8, "#c0907a", 0.8);
      // cyber headset + eyepiece on the left eye
      eo(c, -9.5, hy + 0.5, 2.6, 4, SD, 1.4);
      circ(c, -9.5, hy + 0.5, 1.2, OR);
      line(c, -9.5, hy - 3.5, -9, hy - 6, SK, 1.4);
      poly2(c, [-8.8, hy - 2, -1, hy - 2, -1, hy + 2.6, -8.8, hy + 3], SK, OUT);
      c.save();
      c.shadowColor = a > 0.2 ? CY : OR;
      c.shadowBlur = 8;
      ell(c, -4.6, hy + 0.4, 2.8, 1.8, a > 0.2 ? CY : OR);
      c.restore();
      circ(c, -5.4, hy - 0.2, 0.6, "#fff");
      // right eye + brow
      if (a > 0.2) {
        line(c, 2.5, hy + 0.2, 6, hy - 0.8, OUT, 1.6);
        line(c, 2.5, hy + 0.2, 6, hy + 1.4, OUT, 1.2);
      } else {
        ell(c, 4.3, hy + 0.6, 1.6, 2, OUT);
        circ(c, 4.8, hy, 0.6, "#fff");
      }
      line(c, 1.8, hy - 2.2, 6.8, hy - 3.2, OUT, 1.7);
      // mouth
      if (a > 0.2) {
        poly2(c, [-2.5, hy + 5, 3, hy + 5, 2.6, hy + 7, -2.2, hy + 7], "#fff", OUT);
        line(c, -2.2, hy + 6, 2.8, hy + 6, OUT, 0.6);
      } else line(c, -1.5, hy + 6, 2.5, hy + 5.4, OUT, 1.2);
      // right arm cannon
      c.save();
      c.translate(8.5, 1.5);
      c.rotate(a > 0.2 ? -0.05 : 0.5);
      poly2(c, [-2, -2.4, 4, -2.4, 4, 2.4, -2, 2.4], SD, OUT);
      poly2(c, [3, -3.6, 15, -3.6, 15, 3.6, 3, 3.6], S, OUT);
      c.save();
      c.shadowColor = CY;
      c.shadowBlur = 6;
      for (let i = 0; i < 2; i++) poly2(c, [6 + i * 4, -1.4, 8.5 + i * 4, -1.4, 8.5 + i * 4, 1.4, 6 + i * 4, 1.4], CY);
      c.shadowBlur = 8;
      poly2(c, [15, -2.6, 18, -2.6, 18, 2.6, 15, 2.6], CY, OUT);
      if (a > 0.2) {
        c.shadowBlur = 16;
        poly2(c, [18, -4 - a * 3, 25 + a * 8, 0, 18, 4 + a * 3, 21, 0], "#c8ffff");
        circ(c, 19.5, 0, 2.2 + a * 2, "#fff");
        line(c, 20, -3, 23, -8 - a * 2, "#bff", 0.9);
        line(c, 20, 3, 23, 8 + a * 2, "#bff", 0.9);
      }
      c.restore();
      c.restore();
    },
    mechrider(c, t2, a) {
      const M = "#8e97a4", MD = "#646d7a", ML = "#b3bbc6", LT = "#ffe27a", SKIN = "#f2c9a0", LEA = "#8a5a32";
      const shake = a > 0.2 ? Math.sin(t2 * 60) * 0.5 : 0;
      c.save();
      c.translate(shake, 0);
      // exhaust stack + smoke
      poly2(c, [-13, -6, -9, -6, -9, -17, -13, -17], MD, OUT);
      poly2(c, [-14, -18, -8, -18, -8, -16, -14, -16], ML, OUT);
      for (let i = 0; i < 3; i++) {
        const k = (t2 * 0.7 + i / 3) % 1;
        c.globalAlpha = 0.5 * (1 - k);
        circ(c, -11 - k * 6, -20 - k * 12, 2 + k * 3.5, "#a9a4b4");
      }
      c.globalAlpha = 1;
      // legs: chunky bent walker legs
      for (const sd of [-1, 1]) {
        const lift = Math.max(0, Math.sin(t2 * 3 + (sd > 0 ? Math.PI : 0))) * 0.8;
        poly2(c, [sd * 4, 8, sd * 12, 8, sd * 14, 13 - lift, sd * 7, 14 - lift], MD, OUT);
        eo(c, sd * 11.5, 13 - lift, 3, 2.6, ML, 1.3);
        poly2(c, [sd * 6.5, 14.5 - lift, sd * 15.5, 14.5 - lift, sd * 17, 19, sd * 5, 19], M, OUT);
        line(c, sd * 6.5, 17, sd * 16, 17, MD, 1.2);
      }
      // pilot (behind cockpit rim)
      const py = -12;
      // shoulders + arms on levers
      eo(c, 0, py + 9, 7, 4, "#7a5a3a", 1.4);
      // head with leather aviator cap
      eo(c, 0, py, 8.6, 8, SKIN, 1.6);
      c.beginPath();
      c.moveTo(-8.3, py + 2);
      c.quadraticCurveTo(-9, py - 9, 0, py - 9);
      c.quadraticCurveTo(9, py - 9, 8.3, py + 2);
      c.lineTo(6.5, py - 2);
      c.quadraticCurveTo(0, py - 5, -6.5, py - 2);
      c.closePath();
      c.fillStyle = LEA;
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.5;
      c.stroke();
      eo(c, -8.2, py + 2.5, 2, 3, LEA, 1.2);
      eo(c, 8.2, py + 2.5, 2, 3, LEA, 1.2);
      // goggles on forehead
      line(c, -7.5, py - 4, 7.5, py - 4, "#4a2e1a", 1.6);
      for (const sd of [-1, 1]) {
        eo(c, sd * 3, py - 5, 2.8, 2.6, "#5d6673", 1.2);
        circ(c, sd * 3, py - 5, 1.7, "#9fe8ff");
        circ(c, sd * 3 - 0.6, py - 5.6, 0.6, "#fff");
      }
      // face
      c.globalAlpha = 0.5;
      ell(c, -4.6, py + 2.6, 1.8, 1.1, "#ff8a8a");
      ell(c, 4.6, py + 2.6, 1.8, 1.1, "#ff8a8a");
      c.globalAlpha = 1;
      for (const sd of [-1, 1]) {
        ell(c, sd * 2.8, py + 0.4, 1.2, 1.6, OUT);
        circ(c, sd * 2.8 + 0.4, py - 0.1, 0.45, "#fff");
      }
      if (a > 0.2) {
        poly2(c, [-2, py + 3.6, 2, py + 3.6, 1.8, py + 5, -1.8, py + 5], "#fff", OUT);
      } else {
        c.beginPath();
        c.arc(0, py + 3.4, 1.8, 0.1, Math.PI - 0.1);
        c.fillStyle = "#b8324a";
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1;
        c.stroke();
      }
      // levers + hands
      line(c, -4, py + 13, -5, py + 8, "#3a3f4a", 1.6);
      line(c, 4, py + 13, 5, py + 8, "#3a3f4a", 1.6);
      circ(c, -5, py + 7.5, 1.3, "#d8302a");
      circ(c, 5, py + 7.5, 1.3, "#d8302a");
      eo(c, -5, py + 9, 1.8, 1.6, "#6e4526", 1);
      eo(c, 5, py + 9, 1.8, 1.6, "#6e4526", 1);
      // round mech pod
      c.beginPath();
      c.moveTo(-15, -3);
      c.bezierCurveTo(-20, 6, -14, 14, -6, 14);
      c.lineTo(6, 14);
      c.bezierCurveTo(14, 14, 20, 6, 15, -3);
      c.quadraticCurveTo(0, 1, -15, -3);
      c.closePath();
      c.fillStyle = M;
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.9;
      c.stroke();
      // cockpit rim
      c.beginPath();
      c.moveTo(-15, -3);
      c.quadraticCurveTo(0, 1, 15, -3);
      c.strokeStyle = MD;
      c.lineWidth = 3;
      c.stroke();
      c.strokeStyle = OUT;
      c.lineWidth = 1;
      c.stroke();
      // rivets + grille + headlights
      for (const x of [-12, -6, 6, 12]) circ(c, x, 1.5 + Math.abs(x) * 0.05, 0.7, MD);
      poly2(c, [-4, 5, 4, 5, 3.5, 9.5, -3.5, 9.5], MD, OUT);
      for (let i = 0; i < 3; i++) line(c, -3, 6.3 + i * 1.3, 3, 6.3 + i * 1.3, "#3a3f4a", 0.7);
      c.save();
      c.shadowColor = LT;
      c.shadowBlur = 10;
      for (const sd of [-1, 1]) {
        eo(c, sd * 9, 5, 2.8, 2.8, "#fff6c8", 1.2);
        circ(c, sd * 9, 5, 1.5, LT);
      }
      c.restore();
      // twin rocket cannons on the right side
      const rc = a * 2.5;
      for (const [cy, w] of [[1, 1], [8, 1.1]]) {
        c.save();
        c.translate(13 - rc, cy);
        eo(c, 0, 0, 3.6 * w, 3.6 * w, MD, 1.3);
        poly2(c, [1, -2.6 * w, 13, -2.6 * w, 13, 2.6 * w, 1, 2.6 * w], ML, OUT);
        poly2(c, [13, -3.2 * w, 16, -3.2 * w, 16, 3.2 * w, 13, 3.2 * w], MD, OUT);
        circ(c, 16, 0, 1.6 * w, "#2a2530");
        if (a > 0.2) {
          c.shadowColor = "#ff8a1a";
          c.shadowBlur = 14;
          poly2(c, [16, -4 - a * 3, 23 + a * 7, 0, 16, 4 + a * 3, 19, 0], "#ffb347");
          circ(c, 17.5, 0, 2 + a * 1.5, "#fff3c4");
          c.shadowBlur = 0;
        }
        c.restore();
      }
      c.restore();
    }
  });
  // ---------- sprite heroes: drawn from a 4x4 sprite sheet instead of code ----------
  // assets/heroes/<id>.webp: 1024x1024, 256px cells, facing right.
  // row 1 idle, row 2 normal attack, row 3 mana skill power-up, row 4 skill release and recover.
  // [feet line, body centre, launch x, launch y] in cell pixels: feet and centre measured
  // from the idle row, the launch point (weapon, hand or mouth) from the hit frame (frame 6)
  var SHEET_FIT = { abyssal: [238, 121, 227, 149], acolyte: [239, 129, 223, 150], alchemist: [239, 129, 225, 136], archer: [238, 121, 240, 148], archon: [238, 119, 227, 149], bastion: [240, 125, 211, 166], binder: [239, 118, 238, 153], calamity: [242, 119, 222, 159], captain: [240, 118, 237, 127], cyber: [241, 138, 240, 167], dragon: [238, 119, 240, 150], duelist: [239, 138, 231, 128], eternity: [240, 127, 240, 138], forgemaster: [240, 134, 235, 173], foxshaman: [242, 115, 232, 133], frost: [240, 121, 240, 137], golem: [240, 125, 231, 169], gravekid: [240, 134, 240, 184], heavenfist: [241, 126, 236, 157], ironwolf: [242, 121, 226, 162], legion: [241, 119, 232, 158], leviathan: [233, 126, 240, 122], mechrider: [242, 127, 240, 169], monkey: [225, 124, 211, 161], monkeyking: [244, 124, 218, 162], ninja: [239, 134, 234, 152], paladin: [240, 119, 235, 156], phoenix: [228, 97, 235, 155], reaper: [241, 115, 230, 158], sage: [240, 121, 240, 141], shadowhunter: [239, 132, 231, 128], sovereign: [240, 122, 233, 148], spark: [240, 120, 240, 141], squire: [240, 118, 239, 132], summoner: [245, 126, 227, 165], swordgod: [240, 123, 239, 128], tyrant: [240, 118, 239, 128], warden: [240, 126, 214, 172], weaver: [241, 124, 240, 192], wyvern: [225, 108, 236, 156] };
  var SPRITE_K = 0.23, SPRITE_CAST = 1, SPRITE_SIZE = { calamity: 1.15, weaver: 1.05 };
  var SPRITE_HEROES = {};
  for (const [id, [feet, cx, hx, hy]] of Object.entries(SHEET_FIT)) {
    const img = new Image();
    img.onload = () => refreshPortrait(id);
    img.src = `assets/heroes/${id}.webp`;
    SPRITE_HEROES[id] = { id, img, feet, cx, hx, hy, k: SPRITE_K * (SPRITE_SIZE[id] ?? 1) };
  }
  var castTime = (id) => SPRITE_HEROES[id] ? SPRITE_CAST : 0.5;
  // ---------- attack sheets: assets/attacks/<id>.webp, 4x4 cells of 256 px ----------
  // frames 1-8: the projectile in flight, pointing right (looped and turned toward the target);
  // frames 9-16: the impact, sized to the hero's splash. Number = projectile size in board px.
  var ATTACK_SIZE = { squire: 54, spark: 44, acolyte: 44, gravekid: 54, archer: 50, warden: 44, binder: 56, ironwolf: 50, golem: 44, weaver: 44, duelist: 54, frost: 44, summoner: 44, wyvern: 44, paladin: 54, captain: 54, sovereign: 44, sage: 44, reaper: 54, phoenix: 44, dragon: 60, archon: 44, leviathan: 60, monkeyking: 54, shadowhunter: 54, alchemist: 44, foxshaman: 44, bastion: 44, forgemaster: 44, abyssal: 44, tyrant: 54, heavenfist: 44, legion: 54, calamity: 54, swordgod: 54, eternity: 44, monkey: 44, cyber: 50, mechrider: 50, ninja: 44 };
  var ATTACK_SHEETS = {};
  for (const id of Object.keys(ATTACK_SIZE)) {
    const img = new Image();
    img.src = `assets/attacks/${id}.webp`;
    ATTACK_SHEETS[id] = img;
  }
  var attackSheet = (id) => {
    const img = ATTACK_SHEETS[id];
    return img && img.complete && img.naturalWidth ? img : null;
  };
  function drawAttackFrame(c, img, f, x, y, ang, size) {
    c.save();
    c.globalAlpha = 1;
    c.translate(x, y);
    if (ang) c.rotate(ang);
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = "high";
    c.drawImage(img, f % 4 * 256, (f >> 2) * 256, 256, 256, -size / 2, -size / 2, size, size);
    c.restore();
  }
  var attackHitSize = (def) => def.splash ? Math.max(48, def.splash * 2.2) : 48;
  // ---------- skill sheets: assets/skills/<id>.webp, 4x4 cells of 256 px ----------
  // frames 1-4 appear, 5-12 peak (played back and forth while the skill lasts), 13-16 fade.
  // How each hero's sheet goes on the board:
  //   sub: the drawn effect it replaces (each one of them gets a copy); also: more drawn effects to drop
  //   pts: a copy on each point of that effect; ids: a copy on each monster it lists; keep: keep the drawn one
  //   hit: seconds from the effect's start to the hit, so sheet frame 5 lands on it
  //   size: board px across the effect (else 2.2 x the skill's radius); range: the radius is that share of the hero's range
  //   line: stretched from the hero or rift start to the end
  //   dz: drop the glowing zone too; seal: Eternity's seal over the hero; the ninja's sheet rides on his blade
  var SKILL_SHEET = {
    squire: { sub: "whirl", hit: 0.15, dz: 1 },
    spark: { sub: "ring", size: 110 },
    acolyte: { sub: "rain", hit: 0.5, dz: 1 },
    gravekid: { sub: "rise", hit: 0.2, size: 80, dz: 1 },
    archer: { sub: "rain", hit: 0.5, dz: 1 },
    warden: { sub: "prison", hit: 0.25, dz: 1 },
    binder: { sub: "chains", pts: 1, keep: 1, size: 60, hit: 0.1 },
    ironwolf: { sub: "howl", size: 160, soft: 1 },
    golem: { sub: "quake", hit: 0.1, dz: 1 },
    weaver: { sub: "web", hit: 0.2 },
    duelist: { sub: "eclipse", hit: 0.4, dz: 1, size: 100 },
    frost: { sub: "blizzard", hit: 0.3 },
    summoner: { sub: "ring", size: 120 },
    wyvern: { sub: "breath", hit: 0.3 },
    paladin: { sub: "beam", hit: 0.4, dz: 1, size: 100 },
    captain: { sub: "bonearc", line: "rift" },
    sovereign: { sub: "tide", range: 0.75 },
    sage: { sub: "meteor", hit: 0.55 },
    reaper: { sub: "harvest", hit: 0.44 },
    phoenix: { sub: "blaze", range: 0.7 },
    dragon: { sub: "thunder", pts: 1, size: 90 },
    archon: { sub: "rise", hit: 0.25, size: 110, also: ["tide"] },
    leviathan: { sub: "thunder", pts: 1, size: 90 },
    monkeyking: { sub: "giantstaff", hit: 0.66 },
    shadowhunter: { sub: "rise", hit: 0.2, size: 90, dz: 1 },
    alchemist: { sub: "flask", hit: 0.45 },
    foxshaman: { sub: "seals", ids: 1, keep: 1, size: 90 },
    bastion: { sub: "quake", also: ["ring"], hit: 0.1, dz: 1 },
    forgemaster: { sub: "anvil", size: 150, soft: 1 },
    abyssal: { sub: "maw", hit: 0.5 },
    tyrant: { sub: "breath", line: "cone", hit: 0.3 },
    heavenfist: { sub: "fist", hit: 0.45 },
    legion: { sub: "shadowstrike", hit: 0.34, size: 80 },
    calamity: { sub: "claw", hit: 0.4, size: 150, dz: 1 },
    swordgod: { sub: "swords", pts: 1, size: 80 },
    eternity: { sub: "edict", seal: 1, keep: 1, size: 150 },
    monkey: { sub: "bananas", pts: 1, keep: 1, size: 60 },
    cyber: { sub: "overcharge", line: "beam", hit: 0.5 },
    mechrider: { sub: "missiles", pts: 1, keep: 1, size: 90 },
    ninja: { blade: 1, size: 60 }
  };
  // measured from each sheet (tools/skills/import_sheets.py): [cell y of the spot it hits, half width, half height] in cell px
  var SKILL_FIT = {
    abyssal: [128, 106, 116],
    acolyte: [128, 116, 99],
    alchemist: [128, 100, 116],
    bastion: [213, 114, 119],
    binder: [128, 116, 108],
    calamity: [213, 110, 119],
    captain: [128, 96, 118],
    cyber: [128, 120, 104],
    dragon: [213, 100, 119],
    duelist: [0, 0.073, 0.219, 0.376, 0.499, 0.564, 0.713, 0.869],
    eternity: [128, 95, 116],
    forgemaster: [128, 92, 116],
    frost: [0, 0.057, 0.241, 0.422, 0.477, 0.559, 0.752, 0.924],
    heavenfist: [213, 116, 119],
    ironwolf: [128, 101, 116],
    legion: [128, 116, 109],
    mechrider: [128, 101, 116],
    monkey: [128, 92, 116],
    paladin: [0, 0.069, 0.267, 0.481, 0.504, 0.563, 0.721, 0.895],
    phoenix: [128, 92, 116],
    reaper: [128, 92, 116],
    sovereign: [128, 107, 116],
    spark: [128, 111, 116],
    squire: [128, 115, 116],
    weaver: [128, 98, 116]
  };
  // how big and how bright effects may be, by the hero's rarity (common, rare, epic, legendary, mythic):
  // one: board px across a single skill effect; each: across one of several copies; n: copies at once;
  // th: thickness of a line effect; a: brightness; atk: size of normal attacks
  var FX_TIER = [
    { one: 60, each: 32, n: 3, th: 30, a: 0.74, atk: 0.72 },
    { one: 72, each: 36, n: 3, th: 36, a: 0.8, atk: 0.8 },
    { one: 90, each: 42, n: 4, th: 44, a: 0.86, atk: 0.88 },
    { one: 170, each: 58, n: 6, th: 76, a: 0.92, atk: 1 },
    { one: 210, each: 66, n: 7, th: 90, a: 1, atk: 1.08, big: 270 }
  ];
  var fxTier = (id) => FX_TIER[HERO_BY_ID[id]?.rarity ?? 0];
  var SKILL_SHEETS = {};
  for (const id of Object.keys(SKILL_SHEET)) {
    const img = new Image();
    img.src = `assets/skills/${id}.webp`;
    SKILL_SHEETS[id] = img;
  }
  var skillSheet = (id) => {
    const img = SKILL_SHEETS[id];
    return img && img.complete && img.naturalWidth ? img : null;
  };
  var SHEET_IN = 0.24, SHEET_OUT = 0.3, SHEET_LOOP = 0.6;
  // which two frames to show at time t of an effect lasting life, and how far between them
  // which two frames to show at time t of an effect lasting life, how far between them, and how visible
  // sheets whose frame 12 runs straight back into frame 5: their peak loops forward; the others play it back and forth
  var SHEET_LOOPS = { warden: 1, golem: 1, archer: 1, shadowhunter: 1, tyrant: 1, summoner: 1, foxshaman: 1, leviathan: 1, swordgod: 1, monkeyking: 1, archon: 1 };
  function sheetFrames(t, life, loops) {
    const A = Math.min(SHEET_IN, life * 0.3), F = Math.min(SHEET_OUT, life * 0.3), P = Math.max(1e-3, life - A - F);
    let q, fade = 1;
    if (t < A) q = t / A * 4;
    else if (t < A + P) {
      const m = Math.max(1, Math.round(P / SHEET_LOOP)), u = (t - A) / P;
      if (loops) {
        // m whole loops of 5..12 (12 blends back into 5), ending on frame 12
        const pos = u * (8 * m - 1), k = Math.floor(pos), a = 4 + k % 8;
        return { a, b: a === 11 ? 4 : a + 1, mix: pos - k, fade };
      }
      // forward and back (an odd number of passes), so it never jumps and always ends on frame 12
      const n = m % 2 ? m : m + 1, v = u * n, pass = Math.min(n - 1, Math.floor(v));
      let pos = (v - pass) * 7;
      if (pass % 2) pos = 7 - pos;
      q = 4 + pos;
    } else {
      const k = Math.min(1, (t - A - P) / F);
      q = 11 + k * 4.999;
      fade = 1 - k * k;
    }
    const a = Math.min(15, Math.floor(q));
    return { a, b: Math.min(15, a + 1), mix: q - Math.floor(q), fade };
  }
  function drawSheetCell(c, img, f, alpha, w, h, oy) {
    if (alpha <= 0.01) return;
    // sheets are 4x4 cells of any size (1024 or 768 px images)
    const n = img.naturalWidth / 4;
    c.globalAlpha = alpha;
    c.drawImage(img, f % 4 * n, (f >> 2) * n, n, n, -w / 2, oy, w, h);
  }
  function drawSkillSheet(c, f, s2) {
    const img = skillSheet(f.hero);
    if (!img || f.t < 0) return;
    let x = f.x, y = f.y;
    if (f.mid != null) {
      const m = s2.monsters.find((mm) => mm.id === f.mid);
      if (m) x = m.x, y = m.y, f.x = x, f.y = y;
    }
    const { a, b, mix, fade } = sheetFrames(f.t, f.life, SHEET_LOOPS[f.hero]);
    const [ay, hw, hh] = SKILL_FIT[f.hero] ?? [128, 116, 116];
    c.save();
    c.translate(x, y);
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = "high";
    let w, h, oy;
    if (f.len) {
      // a line effect: the cell runs from the start point to the end point
      c.rotate(f.ang);
      c.translate(f.len / 2, 0);
      w = f.len, h = f.th * 256 / (2 * hh), oy = -h / 2;
    } else {
      // f.size is the width of the effect itself; the spot it hits in the cell sits on (x, y)
      w = h = f.size * 256 / (2 * hw), oy = -h * ay / 256;
    }
    // fainter when many effects are on screen at once, so heroes and monsters stay visible
    const al = fade * (f.alpha ?? 1) * (f.sig ? 1 : s2.sheetCrowd ?? 1);
    drawSheetCell(c, img, a, (1 - mix * 0.5) * al, w, h, oy);
    drawSheetCell(c, img, b, mix * al, w, h, oy);
    c.restore();
  }
  // puts the hero's skill sheet on the board in place of the drawn effects its cast just added
  function useSkillSheet(s2, i, def, spec, n0) {
    const added = s2.fx.slice(n0), sk = def.skill, out = [], drop = new Set();
    const A = SHEET_IN, hold = A + (spec.hold ?? 0.42) + SHEET_OUT;
    const size0 = (f) => spec.size ?? (spec.range ? def.range * spec.range : f?.r ?? sk.r ?? 40) * 2.2;
    const add = (f, x, y, start, extra = {}) => out.push({ kind: "sheet", hero: def.id, x, y, t: -start, life: hold, size: size0(f), ...extra });
    for (const f of added) {
      if (f.kind !== "skill") continue;
      if (f.sub === "zone" && spec.dz) drop.add(f);
      if (spec.also?.includes(f.sub)) drop.add(f);
      if (f.sub !== spec.sub) continue;
      if (!spec.keep) drop.add(f);
      const delay = Math.max(0, -f.t), hit = spec.hit ?? 0, start = delay + hit - A;
      const life = Math.max(hold, f.life - Math.max(0, hit - A));
      if (spec.line === "rift") add(f, f.rx, f.ry, f.start - 0.05, { ang: f.ang, len: f.dist, th: (f.w ?? 30) * 2.2 });
      else if (spec.line === "cone") {
        const reach = sk.r ?? 80;
        add(f, f.sx, f.sy, start, { life, ang: Math.atan2(f.y - f.sy, f.x - f.sx), len: Math.hypot(f.x - f.sx, f.y - f.sy) + reach, th: reach * 1.8 });
      } else if (spec.line === "beam") add(f, f.x, f.y, start, { life, ang: Math.atan2(f.ey - f.y, f.ex - f.x), len: Math.hypot(f.ex - f.x, f.ey - f.y), th: f.r * 2.6 });
      else if (spec.pts) {
        const p = f.pts ?? [];
        if (Array.isArray(p[0])) for (const [x, y, d] of p) add(f, x, y, d + (spec.hit ?? 0) - A);
        else for (let k = 0; k + 1 < p.length; k += 2) add(f, p[k], p[k + 1], (spec.hit ?? -A * 0.6) - A + k * 0.015);
      } else if (spec.ids) {
        for (const id of f.ids ?? []) {
          const m = s2.monsters.find((mm) => mm.id === id);
          if (m) add(f, m.x, m.y, 0, { mid: id });
        }
      } else if (spec.seal) {
        f.noSeal = true;
        add(f, f.x, f.y - 58, 0, { life: f.t0 + 0.6 });
      } else add(f, f.x, f.y, start, { life, mid: f.mid });
    }
    if (drop.size) s2.fx = s2.fx.filter((f) => !drop.has(f));
    // keep effects in line with the hero's power: smaller, softer and fewer for lower rarities
    const T = fxTier(def.id);
    let shown = out;
    if (out.length > T.n) shown = Array.from({ length: T.n }, (_, k) => out[Math.round(k * (out.length - 1) / (T.n - 1))]);
    for (const o of shown) {
      if (o.len) o.th = Math.min(o.th, T.th);
      else o.size = Math.min(o.size, shown.length > 1 ? T.each : T.one);
      o.alpha = T.a * (spec.soft ? 0.6 : 1);
      // common, rare and epic effects lie on the road under the monsters
      o.under = def.rarity <= 2;
    }
    // a mythic's signature: one large copy of its effect over the thickest part of the wave,
    // bigger than any legendary's, at full strength (the small copies still mark each hit)
    if (T.big && shown.length && !spec.seal && !shown[0].len) {
      const near = (o) => out.reduce((k, q) => k + ((q.x - o.x) ** 2 + (q.y - o.y) ** 2 < 90 * 90), 0) + s2.monsters.reduce((k, m) => k + (m.hp > 0 && (m.x - o.x) ** 2 + (m.y - o.y) ** 2 < 90 * 90), 0);
      const at = out.reduce((b, o) => near(o) > near(b) ? o : b, out[0]);
      // t counts up from minus the delay: the largest t is the copy that plays first
      const start = Math.max(...shown.map((o) => o.t));
      if (shown.length === 1) Object.assign(shown[0], { size: Math.max(shown[0].size, T.big), sig: true });
      else {
        for (const o of shown) o.alpha *= 0.7;
        shown.push({ ...at, t: start - 0.06, size: T.big, alpha: 1, mid: void 0, sig: true });
      }
    }
    s2.fx.push(...shown);
  }
  // attacks and skills follow the sheet: a normal attack lands on the hit frame (frame 6)
  // and a mana skill fires on the first release frame (frame 13)
  var SPRITE_HIT = 0.28;
  var hitDelay = (u) => SPRITE_HIT * (u.sprPlay ?? SPRITE_ATTACK_PLAY);
  var skillDelay = () => SPRITE_CAST * SPRITE_POWER;
  function launchPoint(s2, i, u, cp) {
    // the weapon, hand or mouth of a sprite hero on its hit frame, in board coordinates
    const sp = SPRITE_HEROES[u.hero], cell = s2.cells[i];
    const o = unitOffset(cell.units.length, Math.max(0, cell.units.indexOf(u))), sc = o.s * 0.92;
    return { x: cp.x + o.x + (sp.hx - sp.cx) * sp.k * sc, y: cp.y + o.y + (19 + (sp.hy - sp.feet) * sp.k) * sc };
  }
  // ---------- sprite animator: turns the 16 sheet frames into smooth motion ----------
  // Each clip gives a float position along its frames; the two frames around it are
  // cross-faded near the end of each frame, a light procedural motion (lunge, swell,
  // breath) bridges the poses, and switching clips fades from the last pose drawn.
  // idle: most sheets change the whole pose between their idle frames (the spider's legs
  // step, figures shift), which reads as moving when looped. They hold the standing
  // frame and breathe instead. Sheets whose idle frames stay close loop them slowly,
  // each frame lined up on the feet and body centre ([dx, dy] in cell pixels).
  var SPRITE_IDLE = [0, 1, 2, 3, 2, 1], SPRITE_IDLE_FPS = 3, SPRITE_BREATH = 2.4;
  var SPRITE_IDLE_LOOP = {
    calamity: [[0, 0], [-0.4, -2], [1, -1], [0.8, -1]],
    duelist: [[0, 0], [-0.6, -1], [-1.6, 0], [0.4, 0]],
    legion: [[0, 0], [0.5, -1], [0.6, 1], [0.6, 0]],
    ninja: [[0, 0], [1.1, -2], [0.5, 0], [0.9, 0]],
    reaper: [[0, 0], [0.2, 0], [0, 1], [0.3, 0]],
    shadowhunter: [[0, 0], [-0.2, 0], [-1.6, 0], [0.6, 0]]
  };
  var SPRITE_HOVER = ["phoenix", "wyvern", "leviathan", "dragon", "monkeyking"];
  var SPRITE_ATTACK = 0.18, SPRITE_ATTACK_PLAY = 0.36, SPRITE_POWER = 0.4, SPRITE_FADE = 0.07;
  var smooth01 = (v2) => v2 <= 0 ? 0 : v2 >= 1 ? 1 : v2 * v2 * (3 - 2 * v2);
  var nowS = () => performance.now() / 1e3;
  // the three clips; each takes its progress and returns the frames to show, how much of
  // the next one (mix), how soft the cross-fade is, and the body motion
  function castPose(p) {
    p = clamp(p, 0, 0.9999);
    const q = p < SPRITE_POWER ? p / SPRITE_POWER * 4 : 4 + (p - SPRITE_POWER) / (1 - SPRITE_POWER) * 4;
    const i = Math.floor(q);
    const swell = p < SPRITE_POWER ? smooth01(p / SPRITE_POWER) : 1 - smooth01((p - SPRITE_POWER) / (1 - SPRITE_POWER) * 1.4);
    const kick = p >= SPRITE_POWER ? Math.max(0, 1 - (p - SPRITE_POWER) / 0.12) : 0;
    return { clip: 2, a: 8 + i, b: i < 7 ? 9 + i : SPRITE_IDLE[0], mix: q - i, soft: i === 3 ? 0 : 0.22, sx: 1 + 0.06 * swell + 0.05 * kick, sy: 1 + 0.06 * swell - 0.03 * kick, dx: 2 * kick };
  }
  function attackPose(p) {
    p = clamp(p, 0, 0.9999);
    const q = p * 4, i = Math.floor(q);
    const lunge = Math.sin(Math.min(1, p * 1.6) * Math.PI);
    return { clip: 1, a: 4 + i, b: i < 3 ? 5 + i : SPRITE_IDLE[0], mix: q - i, soft: 0.35, sx: 1 + 0.03 * lunge, sy: 1 - 0.02 * lunge, dx: 2.2 * lunge };
  }
  function idlePose(time, id) {
    time = Math.max(0, time);
    const breath = Math.sin(time / SPRITE_BREATH * Math.PI * 2);
    const dy = SPRITE_HOVER.includes(id) ? -1.6 * Math.sin(time / (SPRITE_BREATH * 1.3) * Math.PI * 2) : 0;
    const base = { clip: 0, a: 0, b: 0, mix: 0, soft: 0, sx: 1 - 0.008 * breath, sy: 1 + 0.018 * breath, dx: 0, dy };
    if (!SPRITE_IDLE_LOOP[id]) return base;
    const q = time * SPRITE_IDLE_FPS, i = Math.floor(q), n = SPRITE_IDLE.length;
    return { ...base, a: SPRITE_IDLE[i % n], b: SPRITE_IDLE[(i + 1) % n], mix: q - i, soft: 1, sx: 1 - 0.004 * breath, sy: 1 + 0.009 * breath };
  }
  // without a unit to remember state (menus, cut-ins) the game's own timers drive the clips
  var spritePose = (t2, anim, cast, id) => cast > 0 ? castPose(1 - cast / SPRITE_CAST) : anim > 0 ? attackPose(1 - anim / SPRITE_ATTACK) : idlePose(t2, id);
  function unitPose(st, t2, anim, cast, now, id) {
    // on the board each unit keeps its own clock, so an attack always plays in full
    // (the game's attack timer is short and runs faster with hero level) and idle
    // starts again from the standing pose that ends every attack and skill
    if (anim > (st.sprAnim ?? 0) + 0.01) {
      // a new attack: fast attackers get a shorter clip that fits the gap between hits
      if (st.sprHit != null) st.sprPlay = clamp((now - st.sprHit) * 0.9, 0.2, SPRITE_ATTACK_PLAY);
      st.sprHit = now;
      if (st.sprAtk == null || (now - st.sprAtk) / (st.sprPlay ?? SPRITE_ATTACK_PLAY) > 0.7) {
        if (st.sprAtk != null) st.sprRestart = true;
        st.sprAtk = now;
      }
    }
    st.sprAnim = anim;
    if (cast > 0) {
      st.sprAtk = null;
      st.sprCast = true;
      return castPose(1 - cast / SPRITE_CAST);
    }
    if (st.sprCast) {
      st.sprCast = false;
      st.sprIdle = now;
    }
    if (st.sprAtk != null) {
      const p = (now - st.sprAtk) / (st.sprPlay ?? SPRITE_ATTACK_PLAY);
      if (p < 1) return attackPose(p);
      st.sprAtk = null;
      st.sprIdle = now;
    }
    return idlePose(st.sprIdle != null ? now - st.sprIdle : t2, id);
  }
  function spriteSource(sp, px) {
    // a pre-shrunk copy of the sheet close to the size on screen: cleaner edges, cheaper draws
    const lv = px > 128 ? 0 : px > 64 ? 1 : 2;
    if (lv === 0) return [sp.img, 256];
    sp.mips ??= [];
    if (!sp.mips[lv]) {
      // halve one step at a time (1024 -> 512 -> 256) for a clean downscale
      const src = lv === 1 ? sp.img : spriteSource(sp, 120)[0], w = 2048 >> lv;
      const cv2 = document.createElement("canvas");
      cv2.width = cv2.height = w / 2;
      const c = cv2.getContext("2d");
      c.imageSmoothingEnabled = true;
      c.imageSmoothingQuality = "high";
      c.drawImage(src, 0, 0, w, w, 0, 0, w / 2, w / 2);
      sp.mips[lv] = cv2;
    }
    return [sp.mips[lv], 256 >> lv];
  }
  function spriteFrame(c, src, n, f, sp, alpha) {
    if (alpha <= 0.01) return;
    c.globalAlpha = alpha;
    const k = sp.k, o = f < 4 ? SPRITE_IDLE_LOOP[sp.id]?.[f] : null;
    c.drawImage(src, f % 4 * n, (f >> 2) * n, n, n, (-sp.cx + (o?.[0] ?? 0)) * k, (-sp.feet + (o?.[1] ?? 0)) * k, 256 * k, 256 * k);
  }
  function spritePoseDraw(c, src, n, sp, pose, alpha) {
    // the next frame only fades in over the last part of each frame (soft), so poses stay
    // crisp; big pose jumps (soft 0) cut cleanly instead of ghosting
    const m = pose.soft > 0 ? smooth01((pose.mix - 1 + pose.soft) / pose.soft) : 0;
    spriteFrame(c, src, n, pose.a, sp, alpha);
    spriteFrame(c, src, n, pose.b, sp, alpha * m);
  }
  function drawSpriteHero(c, id, sp, x, y, s2, t2, anim, aura, cast, st) {
    const now = nowS();
    const pose = st ? unitPose(st, t2, anim, cast, now, id) : spritePose(t2, anim, cast, id);
    let from = null, fk = 1;
    if (st) {
      // fade from the previous clip's last pose when the clip changes
      // (or when an attack starts again before the last one finished)
      if (st.sprClip !== pose.clip || st.sprRestart) {
        if (st.sprClip !== void 0 && st.sprPose) st.sprFrom = { pose: st.sprPose, t: now };
        st.sprClip = pose.clip;
        st.sprRestart = false;
      }
      if (st.sprFrom) {
        fk = smooth01((now - st.sprFrom.t) / SPRITE_FADE);
        if (fk >= 1) st.sprFrom = null;
        else from = st.sprFrom.pose;
      }
      st.sprPose = pose;
    }
    c.save();
    c.translate(x, y);
    c.scale(s2, s2);
    if (aura) {
      ell(c, 0, 19, 15, 5, "rgba(0,0,0,.22)");
      c.beginPath();
      c.ellipse(0, 19, 16, 5.5, 0, 0, TAU3);
      c.strokeStyle = RARITIES[HERO_BY_ID[id].rarity].color;
      c.lineWidth = 2.2;
      c.stroke();
    }
    // body motion is applied around the feet so the hero stays planted on the ring
    const ease = (a, b) => from ? a + (b - a) * fk : b;
    c.translate(ease(from?.dx, pose.dx), 19 + ease(from?.dy ?? 0, pose.dy ?? 0));
    c.scale(ease(from?.sx, pose.sx), ease(from?.sy, pose.sy));
    const m = c.getTransform();
    const [src, n] = spriteSource(sp, 256 * sp.k * Math.hypot(m.a, m.b));
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = "high";
    if (from) {
      spritePoseDraw(c, src, n, sp, from, 1);
      spritePoseDraw(c, src, n, sp, pose, fk);
    } else spritePoseDraw(c, src, n, sp, pose, 1);
    c.restore();
  }
  function drawHero(c, id, x, y, s2, t2, anim = 0, aura = true, cast = 0, haste = 0, st = null) {
    const sp = SPRITE_HEROES[id];
    if (sp && sp.img.complete && sp.img.naturalWidth) return drawSpriteHero(c, id, sp, x, y, s2, t2, anim, aura, cast, st);
    const def = HERO_BY_ID[id];
    const L = LOOKS2[id];
    const g = GEAR[id] || {};
    const a = Math.max(0, anim) / 0.18;
    const ck = Math.max(0, cast) / 0.5;
    const rc = RARITIES[def.rarity];
    c.save();
    c.translate(x, y);
    c.scale(s2 * (1 + ck * 0.18), s2 * (1 + ck * 0.18));
    if (ck > 0) {
      c.globalAlpha = ck * 0.8;
      c.shadowColor = rc.glow;
      c.shadowBlur = 20;
      ell(c, 0, 2, 20, 24, rc.glow);
      c.shadowBlur = 0;
      c.globalAlpha = 1;
    }
    if (aura) {
      ell(c, 0, 19, 15, 5, "rgba(0,0,0,.22)");
      c.beginPath();
      c.ellipse(0, 19, 16, 5.5, 0, 0, TAU3);
      c.strokeStyle = rc.color;
      c.lineWidth = 2.2;
      c.stroke();
      if (def.rarity === 4) {
        c.save();
        c.translate(0, 19);
        c.scale(1, 0.34);
        c.rotate(t2 * 1.5);
        for (let i = 0; i < 6; i++) {
          c.beginPath();
          c.arc(0, 0, 21, i * TAU3 / 6, i * TAU3 / 6 + 0.7);
          c.strokeStyle = `hsl(${(t2 * 80 + i * 60) % 360} 90% 70%)`;
          c.lineWidth = 4;
          c.stroke();
        }
        c.restore();
      }
      if (def.rarity >= 2) {
        const nst = def.rarity === 4 ? 6 : def.rarity === 3 ? 4 : 2;
        for (let i = 0; i < nst; i++) {
          const ang = t2 * 2 + i * TAU3 / nst;
          star(c, Math.cos(ang) * 17, 19 + Math.sin(ang) * 5.5 - 2, def.rarity === 4 ? 2.8 : 2.2, rc.glow);
        }
      }
    }
    const bob = Math.sin(t2 * 3 + x * 0.1) * 1.2;
    c.translate(0, bob - a * 2);
    const br = Math.sin(t2 * 3 + x * 0.1) * 0.025;
    c.translate(0, 18);
    c.scale(1 + br + a * 0.08, 1 - br - a * 0.06);
    c.translate(0, -18);
    if (CREATURES[id]) CREATURES[id](c, t2, a);
    else {
      g.back?.(c, t2, a);
      body(c, L, t2);
      head(c, L, t2);
      g.front?.(c, t2, a);
    }
    c.restore();
    if (haste > 0) {
      for (let i = 0; i < 3; i++) {
        const k = (t2 * 2 + i / 3) % 1;
        c.globalAlpha = 1 - k;
        line(c, x - 14 + i * 14, y + 16 - k * 30, x - 14 + i * 14, y + 10 - k * 30, "#ffe07a", 2);
        c.globalAlpha = 1;
      }
    }
  }
  function drawMonster(c, type, x, y, dir, t2, flash, slowed, stunned) {
    const def = MONSTERS[type];
    const sz = def.size;
    c.save();
    c.translate(x, y);
    {
      const sp = SPRITES[type], sw = sp ? Math.min(1.3, Math.sqrt(sp.width / sp.height)) : 1;
      ell(c, 0, sz * 0.92, sz * 0.85 * sw, sz * 0.28, "rgba(0,0,0,.3)");
    }
    // a painted boss sheet has its own walk cycle: no extra hop or squash
    const bfb = def.boss && mode === "bf" ? BF_BOSS_SHEETS[type] : null;
    const painted = def.boss && (!!BOSS_SHEETS[type] || !!bfb);
    const ph = painted ? 0 : Math.abs(Math.sin(t2 * 8 + x * 0.05)), hop = ph * (def.boss ? 1.5 : 3);
    c.translate(0, -hop);
    const land = painted ? 0 : (1 - ph) * 0.12, hitPop = flash ? 0.12 : 0;
    c.translate(0, sz * 0.8);
    let face = dir;
    const cm = painted && curMon?.type === type ? curMon : null;
    if (cm) {
      // turn around over a moment instead of flipping in one frame
      const dtv = Math.min(0.1, Math.max(0, t2 - (cm.faceT ?? t2)));
      cm.faceT = t2;
      cm.face = (cm.face ?? dir) + (dir - (cm.face ?? dir)) * Math.min(1, dtv * 9);
      face = Math.abs(cm.face) < 0.15 ? Math.sign(cm.face || dir) * 0.15 : cm.face;
    }
    c.scale(face * (1 + land + hitPop), 1 - land + hitPop * 0.5);
    c.translate(0, -sz * 0.8);
    const k = sz / 14;
    c.scale(k, k);
    const ld = type in RUINS_LD ? RUINS_LD[type] : type in LD_SPECS ? (cc, tt, dd) => drawLD(cc, tt, dd, LD_SPECS[type]) : void 0, spr = ld ? void 0 : SPRITES[type];
    const bsh = def.boss ? BOSS_SHEETS[type] : null;
    if (bfb) {
      const [fr, nx, mix] = bfBossFrame(curMon?.type === type ? curMon : null, t2, type);
      bossFrame(c, bfb, fr, flash, type, nx, mix, BF_BOSS_FIT[type]);
    } else if (bsh) {
      const [fr, nx, mix] = bossSheetFrame(curMon?.type === type ? curMon : null, t2, type);
      bossFrame(c, bsh, fr, flash, type, nx, mix);
    }
    else if (ld) {
      c.scale(dir, 1);
      const q = def.boss ? 0.72 : 1;
      c.scale(q, q);
      c.translate(0, def.boss ? 6 : 0);
      ld(c, t2, dir);
    } else if (spr) {
      const area2 = def.boss ? 40 : 33, r = spr.width / spr.height;
      let w = area2 * Math.sqrt(r), hh = area2 / Math.sqrt(r);
      if (hh > area2 * 1.25) {
        hh = area2 * 1.25;
        w = hh * r;
      }
      if (w > area2 * 1.45) {
        w = area2 * 1.45;
        hh = w / r;
      }
      if (SPRITE_FRONT[type]) c.scale(dir, 1);
      else c.rotate(Math.sin(t2 * 9) * 0.05);
      c.drawImage(spr, -w / 2, 15 - hh, w, hh);
      if (flash) {
        c.globalCompositeOperation = "lighter";
        c.globalAlpha = 0.55;
        c.drawImage(spr, -w / 2, 15 - hh, w, hh);
        c.globalAlpha = 1;
        c.globalCompositeOperation = "source-over";
      }
    } else if (MON[type]) MON[type](c, t2);
    else {
      const L = LOOKS[type];
      if (L?.shape) drawSpec(c, t2, L);
      else if (L) drawArch(c, t2, L);
    }
    if (flash && !spr) ell(c, 0, 0, 14, 13, "rgba(255,255,255,.45)");
    c.restore();
    if (slowed) {
      c.globalAlpha = 0.7;
      ell(c, x, y + sz * 0.8, sz * 0.8, sz * 0.25, "#9ff0ff");
      c.globalAlpha = 1;
    }
    if (stunned) for (let i = 0; i < 3; i++) {
      const ang = t2 * 5 + i * TAU3 / 3;
      star(c, x + Math.cos(ang) * 10, y - sz - 6 + Math.sin(ang) * 3, 2.5, "#ffe07a");
    }
  }
  function face(c, ex, ey, gap, col, r = 2.2) {
    ell(c, ex - gap, ey, r, r * 1.2, col);
    ell(c, ex + gap, ey, r, r * 1.2, col);
  }
  function slime(c, t2, body2, light, eye, extra) {
    const sq = Math.sin(t2 * 8) * 1.5;
    c.beginPath();
    c.moveTo(-14, 10);
    c.quadraticCurveTo(-15, -12 - sq, 0, -12 - sq);
    c.quadraticCurveTo(15, -12 - sq, 14, 10);
    c.quadraticCurveTo(0, 14, -14, 10);
    c.closePath();
    c.fillStyle = body2;
    c.fill();
    c.strokeStyle = OUT;
    c.lineWidth = 1.6;
    c.stroke();
    ell(c, -5, -5 - sq, 4, 2.5, light);
    face(c, 3, 0, 4, eye, 2);
    c.beginPath();
    c.arc(3, 4, 3, 0.2, Math.PI - 0.2);
    c.strokeStyle = OUT;
    c.lineWidth = 1.3;
    c.stroke();
    extra?.(c);
  }
  var MON = {
    snowslime(c, t2) {
      slime(c, t2, "#dff2ff", "#ffffff", "#2a3a60", (c2) => {
        poly2(c2, [-6, -11, -3, -17, 0, -11], "#bfe6ff");
      });
    },
    magmaslime(c, t2) {
      slime(c, t2, "#ff7a2a", "#ffd36a", "#3a1010", (c2) => {
        c2.shadowColor = "#ff8a2a";
        c2.shadowBlur = 8;
        circ(c2, -6, 6, 2, "#ffe07a");
        circ(c2, 8, 7, 1.5, "#ffe07a");
        c2.shadowBlur = 0;
      });
    },
    bogslime(c, t2) {
      slime(c, t2, "#6a9a4a", "#a8d08a", "#1a2a10", (c2) => {
        circ(c2, -8, 7, 2, "#4a7a3a");
        circ(c2, 9, -6, 1.6, "#4a7a3a");
      });
    },
    voidslime(c, t2) {
      slime(c, t2, "#5a3ab0", "#b49cff", "#ffe07a", (c2) => {
        star(c2, -6, 5, 2.2, "#e2d4ff");
        star(c2, 8, 6, 1.6, "#e2d4ff");
      });
    },
    yeti(c, t2) {
      c.beginPath();
      c.ellipse(0, 3, 14, 14, 0, 0, TAU3);
      c.fillStyle = "#f4f8ff";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      for (const [x, y] of [[-10, -8], [10, -8], [-13, 4], [13, 4]]) circ(c, x, y, 3.5, "#f4f8ff");
      ell(c, 3, 0, 8, 7, "#a8c4e8");
      c.stroke();
      face(c, 3, -2, 3.5, OUT, 1.8);
      poly2(c, [0, 3, 2, 6, 4, 3], "#fff");
      poly2(c, [4, 3, 6, 6, 8, 3], "#fff");
      poly2(c, [-9, -12, -6, -20, -4, -12], "#c9d4e8", OUT);
      poly2(c, [9, -12, 6, -20, 4, -12], "#c9d4e8", OUT);
    },
    salamander(c, t2) {
      const w = Math.sin(t2 * 14) * 4;
      c.beginPath();
      c.moveTo(-8, 4);
      c.quadraticCurveTo(-18, 2 + w, -24, 8 - w);
      c.strokeStyle = "#ff6a2a";
      c.lineWidth = 4;
      c.stroke();
      c.shadowColor = "#ffb02e";
      c.shadowBlur = 10;
      circ(c, -24, 8 - w, 3, "#ffcf4a");
      c.shadowBlur = 0;
      c.beginPath();
      c.ellipse(0, 4, 12, 7, 0, 0, TAU3);
      c.fillStyle = "#ff8a3a";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      for (const x of [-6, 0, 6]) circ(c, x, 0, 1.6, "#ffd36a");
      c.beginPath();
      c.ellipse(11, 0, 7, 6, 0, 0, TAU3);
      c.fillStyle = "#ff8a3a";
      c.fill();
      c.stroke();
      circ(c, 13, -2, 2.2, "#fff");
      circ(c, 13.8, -2, 1.2, OUT);
      line(c, -6, 10, -8 + w * 0.3, 13, "#c43b2e", 2.5);
      line(c, 6, 10, 8 - w * 0.3, 13, "#c43b2e", 2.5);
    },
    skeleton(c, t2) {
      line(c, -4, 10, -5, 17, "#efe8d6", 2.5);
      line(c, 4, 10, 5, 17, "#efe8d6", 2.5);
      poly2(c, [-6, -2, 6, -2, 5, 11, -5, 11], "#3a3040", OUT);
      for (const y of [1, 4, 7]) line(c, -4, y, 4, y, "#efe8d6", 1.5);
      line(c, -6, 0, -11, 7 + Math.sin(t2 * 6) * 2, "#efe8d6", 2.2);
      line(c, 6, 0, 11, 7 - Math.sin(t2 * 6) * 2, "#efe8d6", 2.2);
      circ(c, 1, -9, 8, "#f4efe2");
      c.strokeStyle = OUT;
      c.lineWidth = 1.4;
      c.stroke();
      c.shadowColor = "#7fffc0";
      c.shadowBlur = 6;
      ell(c, -2, -9, 2.2, 2.6, "#7fffc0");
      ell(c, 4.5, -9, 2.2, 2.6, "#7fffc0");
      c.shadowBlur = 0;
      for (const x of [-1, 2, 5]) line(c, x, -4, x, -2, OUT, 1);
    },
    toad(c, t2) {
      const b = Math.sin(t2 * 4) * 1;
      c.beginPath();
      c.ellipse(0, 4, 15, 11 + b, 0, 0, TAU3);
      c.fillStyle = "#4a7a5a";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      ell(c, 2, 8, 9, 5, "#a8c890");
      c.beginPath();
      c.arc(-6, -6, 5, 0, TAU3);
      c.fillStyle = "#4a7a5a";
      c.fill();
      c.stroke();
      c.beginPath();
      c.arc(6, -6, 5, 0, TAU3);
      c.fill();
      c.stroke();
      circ(c, -5, -6, 2.5, "#ffe14a");
      circ(c, 7, -6, 2.5, "#ffe14a");
      circ(c, -5, -6, 1, OUT);
      circ(c, 7, -6, 1, OUT);
      c.beginPath();
      c.moveTo(-6, 2);
      c.quadraticCurveTo(1, 6, 9, 2);
      c.strokeStyle = OUT;
      c.lineWidth = 1.4;
      c.stroke();
      poly2(c, [-10, -4, 10, -4, 8, 0, -8, 0], "#8a94aa", OUT);
    },
    voideye(c, t2) {
      for (let i = 0; i < 4; i++) {
        const a = i * 1.57 + t2 * 2;
        c.beginPath();
        c.moveTo(Math.cos(a) * 8, Math.sin(a) * 8);
        c.quadraticCurveTo(Math.cos(a + 0.5) * 16, Math.sin(a + 0.5) * 16, Math.cos(a + 0.2) * 20, Math.sin(a + 0.2) * 20);
        c.strokeStyle = "#7a52b0";
        c.lineWidth = 2.5;
        c.stroke();
      }
      circ(c, 0, 0, 11, "#2a1a4a");
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      circ(c, 0, 0, 8, "#f4f1ff");
      c.shadowColor = "#ff4d6a";
      c.shadowBlur = 8;
      circ(c, 2 + Math.sin(t2 * 2) * 1.5, 0, 4, "#ff4d6a");
      c.shadowBlur = 0;
      circ(c, 2 + Math.sin(t2 * 2) * 1.5, 0, 1.8, OUT);
    },
    frostgiant(c, t2) {
      c.beginPath();
      c.ellipse(0, 3, 15, 14, 0, 0, TAU3);
      c.fillStyle = "#8fc4ea";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.2;
      c.stroke();
      ell(c, 0, 8, 10, 6, "#c9e6ff");
      circ(c, 1, -10, 8, "#a8d4f4");
      c.stroke();
      ell(c, 1, -4, 7, 4, "#f4fbff");
      c.shadowColor = "#9ff0ff";
      c.shadowBlur = 6;
      ell(c, -2, -11, 1.8, 2.2, "#2a5a8a");
      ell(c, 4, -11, 1.8, 2.2, "#2a5a8a");
      c.shadowBlur = 0;
      poly2(c, [-7, -16, -4, -24, -1, -17, 2, -25, 5, -17, 8, -23, 9, -15], "#e6fbff", OUT);
      circ(c, -15, 5 + Math.sin(t2 * 3), 4.5, "#8fc4ea");
      circ(c, 15, 5 - Math.sin(t2 * 3), 4.5, "#8fc4ea");
      line(c, 17, 4, 21, -14, "#cfefff", 2.2);
      poly2(c, [21, -20, 24, -14, 18, -14], "#e6fbff", OUT);
    },
    magmatitan(c, t2) {
      c.beginPath();
      c.ellipse(0, 3, 15, 14, 0, 0, TAU3);
      c.fillStyle = "#3a2228";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.2;
      c.stroke();
      c.shadowColor = "#ff8a2a";
      c.shadowBlur = 8 + Math.sin(t2 * 4) * 4;
      c.beginPath();
      c.moveTo(-10, -2);
      c.lineTo(-4, 4);
      c.lineTo(-7, 10);
      c.moveTo(6, -6);
      c.lineTo(2, 2);
      c.lineTo(9, 9);
      c.strokeStyle = "#ffb02e";
      c.lineWidth = 2;
      c.stroke();
      circ(c, 1, -10, 8, "#4a2a2a");
      c.strokeStyle = OUT;
      c.lineWidth = 1.2;
      c.stroke();
      ell(c, -2, -10, 2, 2.4, "#ffe07a");
      ell(c, 4.5, -10, 2, 2.4, "#ffe07a");
      c.shadowBlur = 0;
      for (let i = 0; i < 3; i++) {
        const k = (t2 * 0.8 + i / 3) % 1;
        c.globalAlpha = 1 - k;
        circ(c, -4 + i * 4, -18 - k * 12, 2, "#ffb02e");
        c.globalAlpha = 1;
      }
      circ(c, -15, 5, 5, "#4a2a2a");
      circ(c, 15, 5, 5, "#4a2a2a");
    },
    herald(c, t2) {
      for (let i = 0; i < 6; i++) {
        const a = i * 1.047 + t2;
        star(c, Math.cos(a) * 20, -2 + Math.sin(a) * 8, 2, "#e2d4ff");
      }
      poly2(c, [-13, 15, -8, -6, 8, -6, 13, 15], "#2a1a4a", OUT);
      line(c, -12, 10, 12, 10, "#a35cff", 1.6);
      c.beginPath();
      c.arc(0, -10, 9, 0, TAU3);
      c.fillStyle = "#140e28";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.2;
      c.stroke();
      c.shadowColor = "#d1a6ff";
      c.shadowBlur = 10;
      circ(c, 0, -10, 4, "#d1a6ff");
      circ(c, 0, -10, 1.8, "#fff");
      c.beginPath();
      c.ellipse(0, -22, 10, 3, 0, 0, TAU3);
      c.strokeStyle = "#d1a6ff";
      c.lineWidth = 2;
      c.stroke();
      c.shadowBlur = 0;
    },
    ghoul(c) {
      c.beginPath();
      c.ellipse(0, 2, 14, 12, 0, 0, TAU3);
      c.fillStyle = "#8fae7e";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      ell(c, -3, 7, 8, 4, "#a9c79a");
      face(c, 4, -1, 4, "#ffe14a");
      line(c, 1, 6, 9, 6, OUT, 1.4);
      for (const xx of [3, 5.5, 8]) line(c, xx, 4.5, xx, 7.5, OUT, 1);
    },
    bat(c, t2) {
      const f = Math.sin(t2 * 18) * 6;
      poly2(c, [-4, -2, -20, -8 + f, -16, 2, -10, -1, -8, 6], "#5b3b86", OUT);
      poly2(c, [4, -2, 20, -8 + f, 16, 2, 10, -1, 8, 6], "#5b3b86", OUT);
      circ(c, 0, 0, 10, "#7a52b0");
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      poly2(c, [-6, -8, -4, -15, -1, -9], "#7a52b0");
      poly2(c, [6, -8, 4, -15, 1, -9], "#7a52b0");
      face(c, 2, -1, 3.5, "#ff5577", 1.8);
      poly2(c, [0, 4, 1.5, 7, 3, 4], "#fff");
      poly2(c, [4, 4, 5.5, 7, 7, 4], "#fff");
    },
    imp(c, t2) {
      c.beginPath();
      c.moveTo(-10, 6);
      c.quadraticCurveTo(-22, 4 + Math.sin(t2 * 5) * 3, -20, -4);
      c.strokeStyle = "#c43b2e";
      c.lineWidth = 2;
      c.stroke();
      circ(c, 0, 1, 12, "#e05a3a");
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      poly2(c, [-7, -7, -10, -17, -2, -10], "#ffe1a0", OUT);
      poly2(c, [7, -7, 10, -17, 2, -10], "#ffe1a0", OUT);
      face(c, 3, -1, 4, "#fff7a0");
      c.beginPath();
      c.arc(4, 4, 5, 0.2, Math.PI - 0.2);
      c.strokeStyle = OUT;
      c.lineWidth = 1.5;
      c.stroke();
    },
    knight(c) {
      line(c, 12, 12, 16, -18, "#7a5a3a", 2.2);
      poly2(c, [16, -18, 13, -12, 19, -12], "#c9d4e8", OUT);
      c.beginPath();
      c.ellipse(0, 4, 13, 11, 0, 0, TAU3);
      c.fillStyle = "#6a7388";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      c.beginPath();
      c.arc(0, -4, 11, Math.PI, 0);
      c.lineTo(11, 2);
      c.lineTo(-11, 2);
      c.closePath();
      c.fillStyle = "#8a94aa";
      c.fill();
      c.stroke();
      poly2(c, [-8, -3, 10, -3, 10, 0, -8, 0], "#1a1424");
      face(c, 3, -1.5, 3.5, "#ff4444", 1.3);
      line(c, 0, -15, 0, -20, "#d9643a", 3);
    },
    wraith(c, t2) {
      c.globalAlpha = 0.85;
      c.beginPath();
      c.moveTo(-12, 0);
      c.quadraticCurveTo(-12, -16, 0, -16);
      c.quadraticCurveTo(12, -16, 12, 0);
      for (let i = 0; i <= 4; i++) c.lineTo(12 - i * 6, 12 + (i % 2 ? -4 : 0) + Math.sin(t2 * 6 + i) * 2);
      c.closePath();
      c.fillStyle = "#7fd6c8";
      c.fill();
      c.strokeStyle = "#2f6a66";
      c.lineWidth = 1.6;
      c.stroke();
      c.globalAlpha = 1;
      face(c, 3, -5, 4, "#1a2a34", 2.6);
      ell(c, 3, 3, 2.5, 3.5, "#1a2a34");
    },
    colossus(c, t2) {
      c.beginPath();
      c.ellipse(0, 3, 15, 13, 0, 0, TAU3);
      c.fillStyle = "#e9e2d0";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.2;
      c.stroke();
      for (const yy of [-2, 3, 8]) line(c, -10, yy, 10, yy, "#c4b9a0", 1);
      circ(c, 1, -9, 9, "#f4efe2");
      c.stroke();
      c.shadowColor = "#ff8a2a";
      c.shadowBlur = 6;
      ell(c, -2, -10, 2.6, 3, "#ff8a2a");
      ell(c, 5, -10, 2.6, 3, "#ff8a2a");
      c.shadowBlur = 0;
      poly2(c, [-3, -4, 6, -4, 5, -1, -2, -1], OUT);
      circ(c, -14, 4 + Math.sin(t2 * 3), 4, "#e9e2d0");
      circ(c, 14, 4 - Math.sin(t2 * 3), 4, "#e9e2d0");
    },
    lich(c, t2) {
      poly2(c, [-13, 14, -9, -4, 9, -4, 13, 14], "#253064", OUT);
      line(c, -12, 10, 12, 10, "#6fb8ff", 1.4);
      circ(c, 0, -9, 8, "#e6e9f2");
      c.strokeStyle = OUT;
      c.lineWidth = 1.2;
      c.stroke();
      poly2(c, [-7, -15, -7, -21, -3.5, -18, 0, -23, 3.5, -18, 7, -21, 7, -15], "#ffcf4a", OUT);
      c.shadowColor = "#5fd0ff";
      c.shadowBlur = 8;
      ell(c, -2.5, -9, 2, 2.5, "#5fd0ff");
      ell(c, 3.5, -9, 2, 2.5, "#5fd0ff");
      circ(c, 15, -6 + Math.sin(t2 * 4) * 2, 4, "#7fdcff");
      c.shadowBlur = 0;
      line(c, 15, -2, 14, 14, "#4a3a5a", 1.8);
    },
    abyss(c, t2) {
      poly2(c, [-8, -10, -16, -22, -14, -8], "#2a1a20", OUT);
      poly2(c, [8, -10, 16, -22, 14, -8], "#2a1a20", OUT);
      c.beginPath();
      c.ellipse(0, 2, 14, 13, 0, 0, TAU3);
      c.fillStyle = "#8a1f32";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.2;
      c.stroke();
      ell(c, 0, 8, 9, 5, "#a8304a");
      c.shadowColor = "#ffcc33";
      c.shadowBlur = 6;
      face(c, 3, -3, 5, "#ffcc33", 2);
      circ(c, 3, -8, 1.8, "#ffcc33");
      c.shadowBlur = 0;
      c.beginPath();
      c.arc(3, 3, 5, 0.1, Math.PI - 0.1);
      c.fillStyle = OUT;
      c.fill();
      poly2(c, [0, 3, 1.5, 6, 3, 3], "#fff");
      poly2(c, [5, 3, 6.5, 6, 8, 3], "#fff");
    }
  };
  // ---------- Annihilation: infected races (code-drawn, game chibi style) ----------
  function gEye(c, x, y, r, col) {
    const ga = c.globalAlpha;
    c.globalAlpha = ga * 0.28;
    circ(c, x, y, r * 2, col);
    c.globalAlpha = ga * 0.45;
    circ(c, x, y, r * 1.45, col);
    c.globalAlpha = ga;
    circ(c, x, y, r, col);
    circ(c, x - r * 0.3, y - r * 0.35, r * 0.35, "#ffffff");
  }
  function teeth(c, x0, x1, y, n, h, up = false) {
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) poly2(c, [x0 + i * w, y, x0 + (i + 1) * w, y, x0 + (i + 0.5) * w, y + (up ? -h : h)], "#f4efe2");
  }
  function spikes(c, pts, col, h) {
    for (const [x, y, a] of pts) {
      c.save();
      c.translate(x, y);
      c.rotate(a);
      poly2(c, [-2, 0, 2, 0, 0, -h], col, OUT);
      c.restore();
    }
  }
  function ooze(c, x, y, col, t2) {
    const k = (t2 * 0.8 + x * 0.1) % 1;
    c.globalAlpha = 1 - k;
    ell(c, x, y + k * 6, 1.3, 1.8, col);
    c.globalAlpha = 1;
  }
  var IR = {
    zombie(c, t2, p) {
      const T = p.tier, sw = Math.sin(t2 * 4) * 1.2, big = T === 2;
      const W = big ? 1.35 : T ? 1.1 : 0.95;
      c.save();
      c.scale(W, W);
      c.translate(0, big ? -3 : -1);
      for (const sd of [-1, 1]) limb(c, sd * 4, 7, sd * 5 + (sd > 0 ? sw : -sw) * 0.5, 13, p.d, 3.4);
      // torso
      poly2(c, [-7, -2, 7, -2, 8, 8, -8, 8], p.o, OUT);
      poly2(c, [-8, 8, -5, 6, -3, 9, 0, 6.5, 3, 9, 5, 6, 8, 8, 7, 10, -7, 10], p.o, OUT);
      if (big) {
        poly2(c, [-12, -4, -6, -6, -5, 1, -12, 1], p.d, OUT);
        poly2(c, [12, -4, 6, -6, 5, 1, 12, 1], p.d, OUT);
        spikes(c, [[-10, -5, -0.4], [10, -5, 0.4]], "#cfc6d8", 4);
      }
      // reaching arms
      limb3(c, -6, 0, -11, 2 + sw, -14, 1 + sw, p.b, 3);
      limb3(c, 6, 0, 11, 1 - sw, 14, 0 - sw, p.b, 3);
      circ(c, -14.5, 1 + sw, 1.8, p.b);
      circ(c, 14.5, 0 - sw, 1.8, p.b);
      // head
      eo(c, 0, -10, 9, 8.5, p.b, 1.8);
      ell(c, -3, -14, 3, 2, p.l);
      // stitched mouth
      line(c, -4, -5.5, 4, -5.5, OUT, 1.2);
      for (let i = -3; i <= 3; i += 2) line(c, i, -7, i, -4, OUT, 0.9);
      // one big glowing eye, one dead X eye
      gEye(c, -3.4, -10.5, 2.4, p.e);
      line(c, 2, -12, 5, -9, OUT, 1.3);
      line(c, 5, -12, 2, -9, OUT, 1.3);
      // hair tufts / scar
      poly2(c, [-6, -17, -4, -20, -2, -17, 1, -21, 3, -17], p.h ?? p.d, OUT);
      line(c, 4, -16, 7, -13, OUT, 0.9);
      if (T >= 1) {
        c.globalAlpha = 0.8;
        circ(c, -4, 3, 1.6, p.e);
        circ(c, 3, 5, 1.1, p.e);
        c.globalAlpha = 1;
      }
      c.restore();
    },
    ant(c, t2, p) {
      const T = p.tier, step = Math.sin(t2 * 14) * 1.5;
      if (p.larva) {
        for (let i = 0; i < 4; i++) eo(c, -9 + i * 5.5, 7 - Math.sin(t2 * 6 + i) * 1.2, 5.2 - i * 0.2, 5, i % 2 ? p.b : p.l, 1.5);
        eo(c, 10, 4, 5.5, 5, p.b, 1.6);
        gEye(c, 11.5, 3, 1.6, p.e);
        ooze(c, 6, 9, p.e, t2);
        return;
      }
      const s = T === 2 ? 1.25 : 1;
      c.save();
      c.scale(s, s);
      // legs
      for (let i = 0; i < 3; i++) {
        const lx = -3 + i * 4, ph = (i % 2 ? step : -step);
        limb3(c, lx, 4, lx - 5 + ph, 8, lx - 7 + ph, 14, p.d, 1.6);
        limb3(c, lx, 4, lx + 5 - ph, 8, lx + 3 - ph, 14, p.d, 1.6);
      }
      // abdomen, thorax, head
      eo(c, -10, 2, 8, 6.5, p.b, 1.8);
      for (let i = 0; i < 3; i++) line(c, -14 + i * 3.5, -3, -15 + i * 3.5, 7, p.d, 1);
      eo(c, -1, 3, 4.5, 4, p.b, 1.6);
      eo(c, 8, -3, 7, 6.5, p.b, 1.8);
      ell(c, 6, -6, 3, 1.8, p.l);
      // antennae
      c.beginPath();
      c.moveTo(6, -9);
      c.quadraticCurveTo(4, -16, 0, -17 + Math.sin(t2 * 6));
      c.moveTo(10, -9);
      c.quadraticCurveTo(12, -16, 16, -16 - Math.sin(t2 * 6));
      c.strokeStyle = OUT;
      c.lineWidth = 1.4;
      c.stroke();
      // mandibles
      const mj = Math.sin(t2 * 10) * 0.25;
      for (const sd of [-1, 1]) {
        c.save();
        c.translate(13, 0);
        c.rotate(sd * (0.4 + mj));
        poly2(c, [0, -1, 6, sd * 1, 0, 1.5], p.m ?? "#d9cfe6", OUT);
        c.restore();
      }
      gEye(c, 7, -4, 2, p.e);
      gEye(c, 11, -3.5, 1.6, p.e);
      if (T === 2) {
        poly2(c, [-16, -2, -10, -9, -4, -2], p.d, OUT);
        spikes(c, [[-14, -3, -0.5], [-10, -6, 0], [-6, -3, 0.5]], p.l, 4);
        poly2(c, [4, -9, 8, -15, 12, -9], p.m ?? "#ffd75a", OUT);
      }
      c.restore();
    },
    fish(c, t2, p) {
      const T = p.tier, sw = Math.sin(t2 * 7) * 0.25, bob = Math.sin(t2 * 3) * 1.5;
      c.save();
      c.translate(0, -4 + bob);
      if (p.jelly) {
        c.beginPath();
        c.moveTo(-11, 0);
        c.quadraticCurveTo(-12, -15, 0, -15);
        c.quadraticCurveTo(12, -15, 11, 0);
        c.closePath();
        c.globalAlpha = 0.92;
        c.fillStyle = p.b;
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.8;
        c.stroke();
        c.globalAlpha = 1;
        for (let i = 0; i < 5; i++) {
          c.beginPath();
          c.moveTo(-8 + i * 4, 0);
          c.quadraticCurveTo(-9 + i * 4 + Math.sin(t2 * 6 + i) * 2, 8, -8 + i * 4, 16);
          c.strokeStyle = p.d;
          c.lineWidth = 2;
          c.stroke();
        }
        ell(c, -4, -10, 3.5, 2, p.l);
        gEye(c, -3.5, -6, 2, p.e);
        gEye(c, 3.5, -6, 2, p.e);
        c.restore();
        return;
      }
      const s = T === 2 ? 1.3 : T ? 1.05 : 0.85;
      c.scale(s, s);
      // tail
      c.save();
      c.translate(-11, 0);
      c.rotate(sw);
      poly2(c, [0, 0, -9, -8, -6, 0, -9, 8], p.d, OUT);
      c.restore();
      // fins
      poly2(c, [-6, -8, 0, -16, 6, -9], p.d, OUT);
      if (T >= 1) spikes(c, [[-3, -11, -0.3], [2, -12, 0.2]], p.l, 3);
      // body
      eo(c, 0, 0, 13, 9.5, p.b, 1.9);
      c.beginPath();
      c.ellipse(1, 3, 10, 5.5, 0, 0.2, Math.PI - 0.2);
      c.fillStyle = p.l;
      c.fill();
      poly2(c, [-2, 3, 3, 9, 5, 3], p.d, OUT);
      // big toothy mouth
      c.beginPath();
      c.moveTo(13, -2);
      c.lineTo(5, 1);
      c.lineTo(13, 4);
      c.closePath();
      c.fillStyle = "#1a0b22";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.4;
      c.stroke();
      teeth(c, 7, 12.5, -1.4, 3, 2.2);
      teeth(c, 7, 12.5, 3.4, 3, 2.2, true);
      gEye(c, 5, -4, T === 2 ? 2.8 : 2.4, p.e);
      for (let i = 0; i < 3; i++) line(c, -4 + i * 2.5, -3, -5 + i * 2.5, 2, p.d, 1);
      if (p.lure) {
        c.beginPath();
        c.moveTo(4, -9);
        c.quadraticCurveTo(10, -20, 16, -14);
        c.strokeStyle = OUT;
        c.lineWidth = 1.4;
        c.stroke();
        gEye(c, 16, -13, 2.6, p.e);
      }
      c.restore();
    },
    worm(c, t2, p) {
      const T = p.tier;
      if (p.maggot) {
        for (let i = 0; i < 4; i++) eo(c, -9 + i * 6, 9 - Math.abs(Math.sin(t2 * 5 + i)) * 2, 5.5, 4.8, i % 2 ? p.l : p.b, 1.5);
        gEye(c, 10, 6.5, 1.5, p.e);
        gEye(c, 7, 6.8, 1.3, p.e);
        ooze(c, -4, 11, p.e, t2);
        return;
      }
      const s = T === 2 ? 1.25 : 1, rise = Math.sin(t2 * 3) * 1.5;
      c.save();
      c.scale(s, s);
      // dirt mound
      eo(c, 0, 12, 13, 4, p.g ?? "#5a4632", 1.6);
      const seg = 6;
      for (let i = 0; i < seg; i++) {
        const u = i / (seg - 1), x = Math.sin(u * 3 + t2 * 2) * 4 * u, y = 10 - u * (24 + rise);
        eo(c, x, y, 7 - u * 1.2, 5.6 - u * 0.6, i % 2 ? p.l : p.b, 1.6);
        if (T >= 1 && i % 2 === 0 && i > 0) spikes(c, [[x - 5, y, -1.3], [x + 5, y, 1.3]], p.d, 3);
      }
      const hx = Math.sin(3 + t2 * 2) * 4, hy = 10 - (24 + rise) - 6;
      eo(c, hx, hy, 8.5, 7.5, p.b, 1.8);
      // round toothed mouth
      eo(c, hx + 2, hy + 1, 5, 4.6, "#1a0b22", 1.4);
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        poly2(c, [hx + 2 + Math.cos(a) * 4.6, hy + 1 + Math.sin(a) * 4.2, hx + 2 + Math.cos(a + 0.3) * 4.6, hy + 1 + Math.sin(a + 0.3) * 4.2, hx + 2 + Math.cos(a + 0.15) * 2.4, hy + 1 + Math.sin(a + 0.15) * 2.2], "#f4efe2");
      }
      gEye(c, hx - 5, hy - 4, 1.6, p.e);
      gEye(c, hx + 5.5, hy - 5, 1.4, p.e);
      c.restore();
    },
    bird(c, t2, p) {
      const T = p.tier, fl = Math.sin(t2 * (T === 0 ? 8 : 12)) * (T === 0 ? 0.2 : 0.5), bob = Math.sin(t2 * 4) * 1.2;
      c.save();
      c.translate(0, bob - (T ? 4 : 0));
      const s = T === 2 ? 1.3 : T ? 1 : 0.85;
      c.scale(s, s);
      // legs
      if (T === 0) {
        line(c, -3, 9, -3, 14, "#e8a23a", 1.6);
        line(c, 3, 9, 3, 14, "#e8a23a", 1.6);
      }
      // wings
      for (const sd of [-1, 1]) {
        c.save();
        c.translate(sd * 6, -2);
        c.rotate(sd * (-0.3 + fl));
        if (T === 0) poly2(c, [0, 0, sd * 9, 4, sd * 5, 8], p.d, OUT);
        else {
          poly2(c, [0, 0, sd * 22, -12, sd * 18, -4, sd * 20, 0, sd * 14, 2, sd * 15, 6, sd * 6, 7], p.d, OUT);
          line(c, sd * 4, 1, sd * 18, -8, p.l, 1);
        }
        c.restore();
      }
      // tail feathers
      if (T >= 1) poly2(c, [-4, 8, 0, 17, 4, 8], p.d, OUT);
      // body + head
      eo(c, 0, 2, 9, 9, p.b, 1.8);
      ell(c, 0, 5, 5.5, 5, p.l);
      eo(c, 0, -8, 7, 6.5, p.b, 1.7);
      if (T === 2) poly2(c, [-5, -13, -6, -22, -2, -15, 0, -24, 2, -15, 6, -22, 5, -13], p.a ?? p.l, OUT);
      else poly2(c, [-1, -14, 1, -19, 3, -14], p.d, OUT);
      // beak + eyes
      poly2(c, [-2.5, -6.5, 2.5, -6.5, 0, -2], p.k ?? "#e8a23a", OUT);
      gEye(c, -3, -9, 1.8, p.e);
      gEye(c, 3, -9, 1.8, p.e);
      line(c, -5.5, -11.5, -1.5, -10.5, OUT, 1.3);
      line(c, 5.5, -11.5, 1.5, -10.5, OUT, 1.3);
      c.restore();
    },
    beast(c, t2, p) {
      const T = p.tier, step = Math.sin(t2 * 10) * 1.6;
      const s = T === 2 ? 1.25 : T ? 1.05 : 0.85;
      c.save();
      c.scale(s, s);
      // tail
      c.beginPath();
      c.moveTo(-11, 0);
      c.quadraticCurveTo(-18, -6, -16, -11 + Math.sin(t2 * 6));
      c.strokeStyle = OUT;
      c.lineWidth = 4;
      c.stroke();
      c.strokeStyle = p.d;
      c.lineWidth = 2.4;
      c.stroke();
      // legs
      for (const [x, ph] of [[-8, step], [-3, -step], [5, step], [10, -step]]) limb(c, x, 4, x + ph * 0.4, 13, p.d, 3.6);
      // body
      eo(c, 0, 1, 13, 8, p.b, 1.9);
      ell(c, 1, 4, 8, 3.5, p.l);
      if (T >= 1) spikes(c, [[-8, -6, -0.3], [-3, -7.5, -0.1], [2, -7.5, 0.1], [7, -6, 0.3]], p.a ?? p.l, T === 2 ? 5 : 3.5);
      // head
      eo(c, 12, -5, 7.5, 6.8, p.b, 1.8);
      poly2(c, [8, -10, 9, -16, 12, -11], p.b, OUT);
      poly2(c, [13, -11, 16, -16, 17, -10], p.b, OUT);
      eo(c, 18, -3, 3.6, 3, p.l, 1.3);
      circ(c, 20.5, -4, 1, OUT);
      // snarl
      line(c, 14, 0, 20, -1, OUT, 1.1);
      teeth(c, 15, 19.5, -0.6, 3, 1.8);
      gEye(c, 13.5, -7, 1.9, p.e);
      line(c, 11.5, -10, 15.5, -8.5, OUT, 1.3);
      if (p.tusk) {
        c.beginPath();
        c.moveTo(18, 1);
        c.quadraticCurveTo(24, 4, 23, -3);
        c.strokeStyle = OUT;
        c.lineWidth = 3.2;
        c.stroke();
        c.strokeStyle = "#f4efe2";
        c.lineWidth = 2;
        c.stroke();
      }
      ooze(c, 17, 3, p.e, t2);
      c.restore();
    },
    toad(c, t2, p) {
      const T = p.tier;
      if (p.tadpole) {
        c.save();
        c.translate(0, 6 + Math.sin(t2 * 4) * 1.5);
        c.save();
        c.translate(-6, 0);
        c.rotate(Math.sin(t2 * 10) * 0.4);
        poly2(c, [0, -2, -12, -5, -14, 0, -12, 5, 0, 2], p.d, OUT);
        c.restore();
        eo(c, 2, 0, 8, 6.5, p.b, 1.7);
        ell(c, 0, -3, 3, 1.6, p.l);
        gEye(c, 5, -1.5, 1.8, p.e);
        c.restore();
        return;
      }
      const s = T === 2 ? 1.3 : 1.05, puff = Math.max(0, Math.sin(t2 * 2.5)) * 0.6;
      c.save();
      c.scale(s, s);
      for (const sd of [-1, 1]) {
        eo(c, sd * 11, 9, 6, 5.5, p.b, 1.7);
        poly2(c, [sd * 9, 13, sd * 18, 12.5, sd * 18.5, 15, sd * 9, 15], p.d, OUT);
      }
      eo(c, 0, 3, 14, 11, p.b, 1.9);
      ell(c, 0, 7, 9, 6, p.l);
      // warts / poison spots
      for (const [x, y, r] of [[-8, -2, 1.8], [7, -3, 1.5], [-3, -6, 1.2], [10, 3, 1.3]]) {
        c.save();
        c.shadowColor = p.e;
        c.shadowBlur = 0;
        circ(c, x, y, r, p.a ?? p.e);
        c.restore();
      }
      for (const sd of [-1, 1]) {
        eo(c, sd * 6.5, -8, 4.6, 4.6, p.b, 1.6);
        gEye(c, sd * 6.5, -8, 2.6, p.e);
      }
      c.beginPath();
      c.moveTo(-9, 1);
      c.quadraticCurveTo(0, 6, 9, 1);
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      c.globalAlpha = 0.8;
      eo(c, 0, 5 + puff * 2, 4 + puff * 4, 2.6 + puff * 3, p.l, 1.1);
      c.globalAlpha = 1;
      if (T === 2) {
        // mossy back + mud
        poly2(c, [-12, -4, -8, -10, -2, -9, 4, -11, 10, -7, 12, -3], "#3f5a2a", OUT);
        ooze(c, -10, 12, p.e, t2);
        ooze(c, 9, 12, p.e, t2 + 0.5);
      }
      c.restore();
    },
    spider(c, t2, p) {
      const T = p.tier, step = Math.sin(t2 * 12) * 1.4;
      const s = T === 2 ? 1.3 : T ? 1.05 : 0.85;
      c.save();
      c.scale(s, s);
      if (p.scorpion) {
        // tail
        c.beginPath();
        c.moveTo(-8, 2);
        c.quadraticCurveTo(-18, -6, -12, -16);
        c.quadraticCurveTo(-6, -22, 0, -17 + Math.sin(t2 * 5));
        c.strokeStyle = OUT;
        c.lineWidth = 6;
        c.stroke();
        c.strokeStyle = p.b;
        c.lineWidth = 4;
        c.stroke();
        c.save();
        c.translate(1, -17 + Math.sin(t2 * 5));
        c.shadowColor = p.e;
        c.shadowBlur = 0;
        poly2(c, [-2, -2, 6, 1, -1, 3], p.e, OUT);
        c.restore();
        for (const sd of [-1, 1]) {
          limb3(c, 6, 2, 12, sd * 3 + 1, 15, sd * 4 - 1, p.d, 2.4);
          eo(c, 16, sd * 4 - 1.5, 3, 2.2, p.b, 1.2);
        }
      }
      // legs
      for (let i = 0; i < 4; i++) {
        const ph = i % 2 ? step : -step, a = -0.9 + i * 0.6;
        limb3(c, 0, 2, -10 - Math.cos(a) * 3, -2 + i * 3 + ph, -14 - i, 12 + ph * 0.3, p.d, 1.6);
        limb3(c, 0, 2, 10 + Math.cos(a) * 3, -2 + i * 3 - ph, 14 + i, 12 - ph * 0.3, p.d, 1.6);
      }
      if (!p.scorpion) {
        eo(c, -5, -1, 9.5, 8, p.b, 1.9);
        if (p.mark) {
          c.save();
          c.shadowColor = p.e;
          c.shadowBlur = 0;
          poly2(c, [-5, -6, -2, -1, -5, 4, -8, -1], p.e, OUT);
          c.restore();
        }
        if (T === 2) {
          eo(c, -14, 6, 4.5, 4, "#e8dff0", 1.3);
          eo(c, -11, 9, 3, 2.6, "#e8dff0", 1.1);
        }
      }
      eo(c, 5, 3, 6.5, 5.5, p.b, 1.8);
      for (const [x, y, r] of [[3, 1, 1.6], [7, 1, 1.6], [2, 4, 1.1], [8, 4, 1.1]]) gEye(c, x, y, r, p.e);
      poly2(c, [3, 7, 4.5, 10.5, 5.5, 7], "#f4efe2", OUT);
      poly2(c, [6.5, 7, 7.5, 10.5, 9, 7], "#f4efe2", OUT);
      if (T === 2) spikes(c, [[-9, -7, -0.4], [-5, -9, 0], [-1, -8, 0.4]], p.a ?? p.l, 4);
      c.restore();
    },
    plant(c, t2, p) {
      const T = p.tier, sw = Math.sin(t2 * 3) * 0.08;
      if (T === 0) {
        eo(c, 0, 12, 9, 3, "#4a3828", 1.4);
        c.save();
        c.translate(0, 11);
        c.rotate(sw * 2);
        line(c, 0, 0, 0, -12, OUT, 4);
        line(c, 0, 0, 0, -12, p.d, 2.4);
        for (const sd of [-1, 1]) {
          c.save();
          c.translate(0, -10);
          c.rotate(sd * 0.9);
          eo(c, 0, -5, 3.5, 6, p.b, 1.4);
          line(c, 0, -1, 0, -9, p.d, 0.8);
          c.restore();
        }
        eo(c, 0, -14, 4.5, 4, p.b, 1.4);
        gEye(c, -1.6, -14.5, 1.2, p.e);
        gEye(c, 1.8, -14.5, 1.2, p.e);
        c.restore();
        return;
      }
      if (T === 1) {
        // corrupted bulb with fanged mouth
        for (const sd of [-1, 1]) {
          c.save();
          c.translate(sd * 4, 10);
          c.rotate(sd * (0.8 + sw));
          eo(c, 0, -6, 3.2, 7, p.d, 1.4);
          c.restore();
        }
        c.beginPath();
        c.moveTo(0, -18);
        c.bezierCurveTo(14, -10, 13, 8, 0, 10);
        c.bezierCurveTo(-13, 8, -14, -10, 0, -18);
        c.fillStyle = p.b;
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.9;
        c.stroke();
        for (const x of [-4, 0, 4]) line(c, x, -15, x * 1.6, 8, p.d, 1);
        eo(c, 0, 1, 7, 4.5, "#1a0b22", 1.3);
        teeth(c, -6, 6, -2.5, 5, 2.4);
        teeth(c, -5, 5, 5, 4, 2, true);
        gEye(c, -3.5, -7, 1.8, p.e);
        gEye(c, 3.5, -7, 1.8, p.e);
        poly2(c, [-2, -18, 0, -24, 2, -18], p.l, OUT);
        return;
      }
      // treant
      c.save();
      c.scale(1.2, 1.2);
      c.translate(0, -2);
      for (const sd of [-1, 1]) limb3(c, sd * 4, 8, sd * 7, 12, sd * 10, 14, p.d, 3);
      poly2(c, [-7, 10, -8, -6, 8, -6, 7, 10], p.d, OUT);
      for (let i = 0; i < 3; i++) line(c, -5 + i * 4, -4, -4 + i * 4, 8, "#2a1a14", 1);
      for (const sd of [-1, 1]) limb3(c, sd * 7, -3, sd * 13, -5 + Math.sin(t2 * 3) * sd, sd * 16, -10, p.d, 2.6);
      for (const [x, y, r] of [[-7, -12, 7], [6, -13, 7.5], [0, -18, 8], [-10, -6, 4.5], [10, -6, 4.5]]) eo(c, x, y, r, r * 0.85, p.b, 1.6);
      for (const [x, y] of [[-4, -17], [4, -16], [8, -9], [-8, -9]]) circ(c, x, y, 1.1, p.l);
      eo(c, 0, -1, 5.5, 3, "#1a0b22", 1.2);
      gEye(c, -3, -4.5, 1.7, p.e);
      gEye(c, 3, -4.5, 1.7, p.e);
      teeth(c, -4, 4, -1, 4, 1.6);
      c.restore();
    },
    dragon(c, t2, p) {
      // used for drake monsters and Dragon bosses; p.boss adds crown horns and bigger wings
      const T = p.tier, fl = Math.sin(t2 * 6) * 0.25, br = Math.sin(t2 * 3) * 0.8;
      const s = p.boss ? 1 : T === 2 ? 1.15 : T ? 0.95 : 0.8;
      c.save();
      c.scale(s, s);
      // wings
      for (const sd of [-1, 1]) {
        c.save();
        c.translate(sd * 4, -6);
        c.rotate(sd * (-0.25 + fl));
        const W = p.boss ? 1.25 : 1;
        poly2(c, [0, 0, sd * 20 * W, -16 * W, sd * 22 * W, -4 * W, sd * 17 * W, -1, sd * 18 * W, 5, sd * 11 * W, 3, sd * 8, 8], p.w ?? p.d, OUT);
        line(c, 0, 0, sd * 20 * W, -16 * W, OUT, 1.2);
        line(c, sd * 4, 2, sd * 17 * W, -1, p.l, 0.8);
        c.restore();
      }
      // tail
      c.beginPath();
      c.moveTo(-6, 8);
      c.quadraticCurveTo(-18, 12, -20, 3 + Math.sin(t2 * 4) * 2);
      c.strokeStyle = OUT;
      c.lineWidth = 6;
      c.stroke();
      c.strokeStyle = p.b;
      c.lineWidth = 4;
      c.stroke();
      poly2(c, [-22, 2 + Math.sin(t2 * 4) * 2, -18, -1, -18, 6], p.a ?? p.l, OUT);
      // legs + body
      for (const sd of [-1, 1]) eo(c, sd * 6, 13, 4, 2.6, p.d, 1.3);
      eo(c, 0, 5, 10, 9, p.b, 1.9);
      ell(c, 1, 8, 6, 5.5, p.l);
      for (let i = 0; i < 3; i++) line(c, -3, 4 + i * 3, 5, 4 + i * 3, p.d, 0.9);
      spikes(c, [[-7, -1, -0.6], [-4, -4, -0.3]], p.a ?? p.l, 3);
      // head
      c.save();
      c.translate(4, -10 + br);
      eo(c, 0, 0, 9, 7.5, p.b, 1.9);
      eo(c, 7, 2.5, 5, 3.8, p.b, 1.6);
      circ(c, 10, 1.5, 0.8, OUT);
      // horns
      const H = p.boss ? 1.4 : 1;
      poly2(c, [-5, -5, -10 * H, -13 * H, -2, -7], p.h ?? "#e8dff0", OUT);
      poly2(c, [1, -6, 0, -15 * H, 4, -7], p.h ?? "#e8dff0", OUT);
      if (p.boss) {
        c.save();
        c.shadowColor = "#ffd75a";
        c.shadowBlur = 0;
        poly2(c, [-4, -8, -3, -13, -1, -9, 1, -14, 3, -9, 5, -13, 6, -8], "#ffd75a", OUT);
        c.restore();
      }
      // mouth + fangs
      line(c, 3, 4, 11, 3.5, OUT, 1.2);
      teeth(c, 5, 10, 3.6, 3, 1.8);
      gEye(c, 1, -1, p.boss ? 2.6 : 2.2, p.e);
      line(c, -2, -4, 4, -2.5, OUT, 1.5);
      // dark breath wisps
      if (p.boss || T === 2) {
        const k = t2 * 2 % 1;
        c.globalAlpha = 1 - k;
        circ(c, 13 + k * 8, 3 - k * 2, 1.5 + k * 2.5, p.e);
        c.globalAlpha = 1;
      }
      c.restore();
      c.restore();
    },
    wyrm(c, t2, p) {
      // serpent boss: coiled body rising, frill, no wings
      const br = Math.sin(t2 * 3) * 1;
      // coil on the ground
      for (let i = 0; i < 6; i++) {
        const a = Math.PI * 0.95 - i * 0.55;
        eo(c, Math.cos(a) * 13, 10 + Math.sin(a) * 3.5, 6.8 - i * 0.2, 4.8, i % 2 ? p.l : p.b, 1.6);
      }
      // S-curved neck rising
      let hx = 0, hy = 0;
      const seg = 8;
      for (let i = 0; i < seg; i++) {
        const u = i / (seg - 1);
        hx = 8 + Math.sin(u * Math.PI * 1.6 + t2 * 1.5) * 7 - u * 4;
        hy = 8 - u * (17 + br);
        eo(c, hx, hy, 6.4 - u * 1.4, 5.2 - u * 0.9, i % 2 ? p.l : p.b, 1.5);
        if (i % 2 === 0 && i > 1) poly2(c, [hx - 2, hy - 4.5, hx, hy - 8, hx + 2, hy - 4.5], p.a ?? p.l, OUT);
      }
      // frill
      for (let i = 0; i < 5; i++) {
        const a = -2.6 + i * 0.35;
        poly2(c, [hx, hy - 4, hx + Math.cos(a) * 15, hy - 4 + Math.sin(a) * 15, hx + Math.cos(a + 0.25) * 13, hy - 4 + Math.sin(a + 0.25) * 13], p.w ?? p.d, OUT);
      }
      c.save();
      c.translate(hx, hy - 6);
      eo(c, 0, 0, 8.5, 7, p.b, 1.9);
      eo(c, 7, 2.5, 5.5, 3.8, p.b, 1.6);
      poly2(c, [-4, -5, -9, -15, -1, -7], p.h ?? "#e8dff0", OUT);
      poly2(c, [2, -6, 3, -16, 6, -6], p.h ?? "#e8dff0", OUT);
      c.save();
      c.shadowColor = "#ffd75a";
      c.shadowBlur = 0;
      poly2(c, [-3, -7, -2, -11, 0, -8, 2, -12, 4, -8], "#ffd75a", OUT);
      c.restore();
      eo(c, 8, 4.5, 4, 2, "#1a0b22", 1.1);
      teeth(c, 5, 11, 3.2, 3, 1.8);
      gEye(c, 1, -1, 2.6, p.e);
      line(c, -2, -4, 4, -2.5, OUT, 1.5);
      const tk = Math.sin(t2 * 8) * 2;
      line(c, 12, 5, 16, 6 + tk, "#c8326a", 1.2);
      c.restore();
    }
  };
  // race palettes: b body, l light, d dark, e glow eye, a accent
  var RACE_PAL = {
    zombies: { b: "#8fb07a", l: "#b9cfa4", d: "#4d5a46", e: "#b06bff", o: "#5a4a6a", a: "#9b7bd0" },
    ants: { b: "#7a4fc0", l: "#b08ae6", d: "#45266e", e: "#c9ff4a", m: "#e0d6f0" },
    fish: { b: "#5a5fb8", l: "#9aa4e8", d: "#2f3270", e: "#c58bff" },
    worms: { b: "#9a7a8a", l: "#c8a3b6", d: "#5a3f4e", e: "#b06bff", g: "#4a3a2c" },
    birds: { b: "#5e4c86", l: "#9686bd", d: "#3a2c58", e: "#d18bff", k: "#e8b04a" },
    dragons: { b: "#6a3fb0", l: "#a77ee0", d: "#3a1f6a", e: "#ffd75a", a: "#c9a0ff" },
    beasts: { b: "#7a6880", l: "#ab9ab0", d: "#4a3c50", e: "#c58bff", a: "#b8a6c8" },
    amphibians: { b: "#5f8a4a", l: "#9ac47a", d: "#344a2a", e: "#d18bff", a: "#b06bff" },
    arachnids: { b: "#60408a", l: "#9c7ac6", d: "#382452", e: "#c9ff4a", a: "#9b6bff" },
    flora: { b: "#6a8a4a", l: "#a6c47a", d: "#5a3f2a", e: "#d18bff" }
  };
  var bossPal = (race, alt) => {
    const P = RACE_PAL[race];
    return alt ? { ...P, b: P.d, d: "#1a0f2a", l: P.b, w: "#2a1640", e: "#b06bff", boss: true } : { ...P, w: P.d, boss: true };
  };
  // ---------- shared parts ----------
  function eyes2g(c, x, y, g, r, col, angry = true) {
    gEye(c, x - g, y, r, col);
    gEye(c, x + g, y, r, col);
    if (angry) {
      line(c, x - g - r - 0.6, y - r - 2, x - g + r, y - r - 0.6, OUT, 1.3);
      line(c, x + g + r + 0.6, y - r - 2, x + g - r, y - r - 0.6, OUT, 1.3);
    }
  }
  function maw(c, x, y, w, h) {
    eo(c, x, y, w, h, "#1a0b22", 1.2);
    teeth(c, x - w * 0.8, x + w * 0.8, y - h * 0.65, Math.max(2, Math.round(w / 1.7)), h * 0.8);
  }
  function blob(c, w, top, bot, fill, sq = 0) {
    c.beginPath();
    c.moveTo(-w, bot);
    c.quadraticCurveTo(-w - 1, top - sq, 0, top - sq);
    c.quadraticCurveTo(w + 1, top - sq, w, bot);
    c.quadraticCurveTo(0, bot + 3, -w, bot);
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    c.strokeStyle = OUT;
    c.lineWidth = 1.9;
    c.stroke();
  }
  function tailCurve(c, x0, y0, x1, y1, x2, y2, col, w) {
    c.lineCap = "round";
    for (const [cc, ww] of [[OUT, w + 2.4], [col, w]]) {
      c.beginPath();
      c.moveTo(x0, y0);
      c.quadraticCurveTo(x1, y1, x2, y2);
      c.strokeStyle = cc;
      c.lineWidth = ww;
      c.stroke();
    }
  }
  function quad4(c, col, step, xs = [-8, -3, 5, 10], y0 = 4, y1 = 13, w = 3.4) {
    xs.forEach((x, i) => limb(c, x, y0, x + (i % 2 ? -step : step) * 0.4, y1, col, w));
  }
  function crownG(c, x, y, s = 1) {
    c.save();
    c.shadowColor = "#ffd75a";
    c.shadowBlur = 0;
    poly2(c, [x - 5 * s, y, x - 6 * s, y - 6 * s, x - 2.5 * s, y - 3 * s, x, y - 7.5 * s, x + 2.5 * s, y - 3 * s, x + 6 * s, y - 6 * s, x + 5 * s, y], "#ffd75a", OUT);
    c.restore();
  }
  function bolt(c, x, y, s, t2) {
    if (Math.sin(t2 * 7) < 0.3) return;
    c.save();
    c.shadowColor = "#c9a0ff";
    c.shadowBlur = 0;
    poly2(c, [x, y, x + 3 * s, y + 5 * s, x + 1 * s, y + 5 * s, x + 3 * s, y + 10 * s, x - 2 * s, y + 3.5 * s, x, y + 3.5 * s], "#f0e0ff", OUT);
    c.restore();
  }
  function wingK(c, kind, sd, W, P, fl) {
    c.save();
    c.scale(sd, 1);
    c.rotate(-0.2 + fl);
    const wc = P.w ?? P.d;
    switch (kind) {
      case "bat":
      case "web":
        poly2(c, [0, 0, 20 * W, -16 * W, 22 * W, -4 * W, 17 * W, -1 * W, 18 * W, 5 * W, 11 * W, 3 * W, 8 * W, 8 * W], wc, OUT);
        line(c, 0, 0, 20 * W, -16 * W, OUT, 1.2);
        line(c, 2, 2, 17 * W, -1 * W, P.l, 0.8);
        if (kind === "web") {
          c.strokeStyle = "rgba(240,235,255,.7)";
          c.lineWidth = 0.6;
          for (const r of [6, 11, 16]) {
            c.beginPath();
            c.arc(0, 0, r * W, -0.7, 0.4);
            c.stroke();
          }
          line(c, 0, 0, 22 * W, -4 * W, "rgba(240,235,255,.7)", 0.6);
        }
        break;
      case "bone":
        poly2(c, [0, 0, 20 * W, -15 * W, 18 * W, -9 * W, 22 * W, -6 * W, 16 * W, -3 * W, 19 * W, 2 * W, 13 * W, 1 * W, 12 * W, 7 * W, 6 * W, 3 * W], wc, OUT);
        for (const [x, y] of [[20, -15], [22, -6], [12, 7]]) line(c, 0, 0, x * W, y * W, "#e8e0d0", 1.5);
        break;
      case "insect":
        c.globalAlpha = 0.82;
        for (const [a, L] of [[-0.65, 22], [-0.1, 17]]) {
          c.save();
          c.rotate(a);
          eo(c, L * W / 2, 0, L * W / 2, 4.6 * W, P.ins ?? "rgba(205,235,150,.7)", 1.2);
          line(c, 2, 0, L * W - 2, 0, OUT, 0.6);
          c.restore();
        }
        c.globalAlpha = 1;
        break;
      case "fin":
        poly2(c, [0, 0, 6 * W, -18 * W, 10 * W, -7 * W, 16 * W, -17 * W, 18 * W, -3 * W, 24 * W, -9 * W, 20 * W, 6 * W, 6 * W, 6 * W], wc, OUT);
        line(c, 1, 1, 6 * W, -17 * W, P.l, 0.9);
        line(c, 3, 2, 16 * W, -16 * W, P.l, 0.9);
        break;
      case "feather":
        for (let i = 0; i < 5; i++) {
          c.save();
          c.rotate(-0.95 + i * 0.3);
          eo(c, 11 * W, 0, 11 * W, 3.2 * W, i % 2 ? wc : P.l, 1.2);
          c.restore();
        }
        break;
      case "leaf":
        for (let i = 0; i < 3; i++) {
          c.save();
          c.rotate(-0.85 + i * 0.45);
          c.beginPath();
          c.moveTo(0, 0);
          c.quadraticCurveTo(10 * W, -7 * W, 21 * W, 0);
          c.quadraticCurveTo(10 * W, 7 * W, 0, 0);
          c.fillStyle = i % 2 ? P.l : wc;
          c.fill();
          c.strokeStyle = OUT;
          c.lineWidth = 1.3;
          c.stroke();
          line(c, 1, 0, 19 * W, 0, P.d, 0.8);
          c.restore();
        }
        break;
      case "rock":
        poly2(c, [0, 0, 14 * W, -17 * W, 22 * W, -10 * W, 18 * W, -3 * W, 22 * W, 3 * W, 10 * W, 6 * W], wc, OUT);
        line(c, 14 * W, -17 * W, 10 * W, 0, OUT, 1);
        line(c, 22 * W, -10 * W, 12 * W, 2, OUT, 1);
        break;
      case "stub":
        poly2(c, [0, 0, 10 * W, -10 * W, 13 * W, -2 * W, 7 * W, 3 * W], wc, OUT);
        break;
    }
    c.restore();
  }
  // ---------- super boss: one dragon per race, each with its own kit ----------
  function hornsK(c, kind, P) {
    const hc = P.h ?? "#e8dff0";
    switch (kind) {
      case "curl":
        for (const sd of [-1, 1]) tailCurve(c, sd * 3 - 1, -6, sd * 11, -10, sd * 7 - 1, -2, hc, 2.4);
        break;
      case "antler":
        for (const sd of [-1, 1]) {
          limb3(c, sd * 2, -6, sd * 6, -13, sd * 10, -17, "#6a4a2a", 1.4);
          limb(c, sd * 5, -11, sd * 1, -16, "#6a4a2a", 1.2);
          circ(c, sd * 10, -17, 1.6, "#a6c47a");
        }
        break;
      case "crest":
        poly2(c, [-6, -3, -12, -14, -5, -10, -4, -17, 0, -9, 3, -15, 4, -6], P.w ?? P.d, OUT);
        break;
      case "many":
        for (const [x, a, L] of [[-6, -0.9, 10], [-3, -0.45, 13], [0, -0.1, 14], [3, 0.25, 11]]) {
          c.save();
          c.translate(x, -5);
          c.rotate(a);
          poly2(c, [-1.6, 0, 1.6, 0, 0, -L], hc, OUT);
          c.restore();
        }
        break;
      case "antenna":
        for (const sd of [-1, 1]) {
          c.beginPath();
          c.moveTo(sd * 2, -6);
          c.quadraticCurveTo(sd * 6, -16, sd * 12, -15);
          c.strokeStyle = OUT;
          c.lineWidth = 1.4;
          c.stroke();
          circ(c, sd * 12, -15, 1.6, P.e);
        }
        break;
      case "rock":
        poly2(c, [-6, -5, -9, -12, -3, -8], "#8a7a8a", OUT);
        poly2(c, [-1, -6, 1, -15, 4, -6], "#8a7a8a", OUT);
        poly2(c, [-3, -6, -4, -11, 0, -7], "#c8a3b6", OUT);
        break;
      default:
        poly2(c, [-5, -5, -10, -13, -2, -7], hc, OUT);
        poly2(c, [1, -6, 0, -15, 4, -7], hc, OUT);
    }
  }
  function dHead(c, t2, P, K, s = 1) {
    c.save();
    c.scale(s, s);
    hornsK(c, K.horns, P);
    if (K.mane) for (let i = 0; i < 7; i++) {
      const a = 2.2 + i * 0.45;
      poly2(c, [Math.cos(a) * 5, Math.sin(a) * 5, Math.cos(a + 0.2) * 13, Math.sin(a + 0.2) * 12, Math.cos(a + 0.4) * 5, Math.sin(a + 0.4) * 5], P.m ?? P.d, OUT);
    }
    eo(c, 0, 0, 9, 7.5, K.skull ? "#e8e0d0" : P.b, 1.9);
    if (K.snout === "beak") poly2(c, [5, -3, 16, 1, 6, 5], P.k ?? "#e8b04a", OUT);
    else {
      eo(c, 7, 2.5, 5.5, 3.8, K.skull ? "#e8e0d0" : P.b, 1.6);
      circ(c, 10.5, 1.5, 0.8, OUT);
      line(c, 3, 4.2, 12, 3.8, OUT, 1.2);
      teeth(c, 5, 11, 3.9, 3, 1.9);
    }
    if (K.skull) {
      eo(c, 1, -1, 3.2, 3, "#1a0b22", 1);
      gEye(c, 1, -1, 1.6, P.e);
      line(c, -4, 3, -2, 5, OUT, 0.9);
    } else if (K.eyes6) {
      for (const [x, y, r] of [[-1, -2.5, 1.7], [3, -2.8, 1.7], [-2.5, 0.5, 1.2], [1, 0.5, 1.2], [4.2, 0.3, 1.1], [-4, -1, 1]]) gEye(c, x, y, r, P.e);
    } else {
      gEye(c, 1, -1, 2.5, P.e);
      line(c, -2.5, -4.2, 4, -2.6, OUT, 1.5);
    }
    if (K.gills) for (let i = 0; i < 3; i++) line(c, -5 + i * 1.6, 1, -5.5 + i * 1.6, 5, P.d, 0.9);
    if (K.tusk) tailCurve(c, 9, 5, 14, 9, 13, 2, "#f4efe2", 1.8);
    crownG(c, -1, -7, 0.9);
    const k = t2 * 2 % 1;
    c.globalAlpha = 1 - k;
    circ(c, 15 + k * 8, 3 - k * 2, 1.5 + k * 2.5, P.e);
    c.globalAlpha = 1;
    c.restore();
  }
  function superDragon(c, t2, P, K) {
    const ins = K.wing === "insect", fl = Math.sin(t2 * (ins ? 18 : 5)) * (ins ? 0.12 : 0.22), br = Math.sin(t2 * 3) * 0.8;
    if (K.wing2) for (const sd of [-1, 1]) {
      c.save();
      c.translate(sd * 3, 0);
      wingK(c, K.wing2, sd, 0.75, P, fl * 0.7 + 0.55);
      c.restore();
    }
    for (const sd of [-1, 1]) {
      c.save();
      c.translate(sd * 4, -6);
      wingK(c, K.wing, sd, K.W ?? 1.1, P, fl);
      c.restore();
    }
    if (K.spiderLegs) for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) limb3(c, sd * 5, -2 + i * 3, sd * (14 + i * 2), -10 + i * 4 + Math.sin(t2 * 6 + i) * sd, sd * (18 + i * 2), -2 + i * 6, P.d, 1.6);
    tailCurve(c, -6, 9, -18, 13, -21, 3 + Math.sin(t2 * 4) * 2, P.b, 4);
    if (K.tailTip === "leaf") eo(c, -22, 2, 3, 4.5, P.l, 1.2);
    else if (K.tailTip === "stinger") poly2(c, [-23, 1, -19, -4, -18, 5], P.e, OUT);
    else poly2(c, [-23, 2 + Math.sin(t2 * 4) * 2, -18, -1, -18, 6], P.a ?? P.l, OUT);
    const hv = K.heavy ? 1.35 : 1;
    for (const sd of [-1, 1]) {
      limb(c, sd * 6, 8, sd * 8, 13, P.d, 3.6 * hv);
      eo(c, sd * 8.5, 13.5, 3.6 * hv, 2.2, P.d, 1.2);
    }
    eo(c, 0, 4, 10.5 * hv, 9 * (K.heavy ? 1.1 : 1), P.b, 1.9);
    if (K.ribs) {
      ell(c, 1, 6, 6.5, 5.5, "#2a1a30");
      for (let i = 0; i < 4; i++) {
        c.beginPath();
        c.ellipse(1, 3 + i * 2.4, 6 - i * 0.6, 1.4, 0, 0, Math.PI);
        c.strokeStyle = "#e8e0d0";
        c.lineWidth = 1.3;
        c.stroke();
      }
    } else if (K.segments) {
      for (let i = 0; i < 4; i++) eo(c, -8 - i * 3, 9 - i * 1.5, 4.5 - i * 0.6, 4 - i * 0.5, i % 2 ? P.l : P.b, 1.2);
      ell(c, 1, 7, 6.5, 5.5, P.l);
    } else {
      ell(c, 1, 7, 6.5, 5.5, P.l);
      for (let i = 0; i < 3; i++) line(c, -3, 4 + i * 3, 5, 4 + i * 3, P.d, 0.9);
    }
    if (K.plates) for (const [x, y] of [[-7, -2], [-3, -4.5], [2, -4.5]]) poly2(c, [x - 3, y + 2, x, y - 4, x + 3, y + 2], "#8a7a8a", OUT);
    else spikes(c, [[-7, -1, -0.6], [-4, -4, -0.3]], P.a ?? P.l, 3);
    if (K.fur) for (let i = 0; i < 5; i++) poly2(c, [-9 + i * 4, -3, -7 + i * 4, -8, -5 + i * 4, -3], P.m ?? P.d, OUT);
    if (K.vines) {
      tailCurve(c, -9, 2, 0, -4, 9, 3, "#4a6a2a", 1.4);
      circ(c, -4, -1, 2, "#d18bff");
      circ(c, 6, 1, 1.6, "#ff9ad5");
    }
    const heads = K.heads ?? [[4, -10, 0, 1]];
    for (const [hx, hy, rot, s] of heads) {
      if (heads.length > 1) tailCurve(c, 2, 0, hx * 0.5, hy * 0.4 + 2, hx, hy + br + 3, P.b, 4.5);
      c.save();
      c.translate(hx, hy + br);
      c.rotate(rot);
      dHead(c, t2, P, K, s);
      c.restore();
    }
  }
  // ---------- regular monsters and mid bosses ----------
  var NM = {
    // ZOMBIES
    rotSlime(c, t2, P) {
      blob(c, 13, -10, 12, P.b, Math.sin(t2 * 6) * 1.2);
      ell(c, -5, -5, 4, 2.5, P.l);
      limb(c, 5, -4, 10, -13, "#e8e0d0", 1.6);
      circ(c, 10.5, -13.5, 1.8, "#e8e0d0");
      limb(c, -9, 4, -14, -1, "#e8e0d0", 1.4);
      gEye(c, -3, 0, 2.8, P.e);
      line(c, 3, -2, 6.5, 1.5, OUT, 1.3);
      line(c, 6.5, -2, 3, 1.5, OUT, 1.3);
      maw(c, 1, 6, 4, 1.8);
      ooze(c, -8, 12, P.e, t2);
      ooze(c, 7, 12, P.e, t2 + 0.4);
    },
    plagueWisp(c, t2, P) {
      const fl = Math.sin(t2 * 9) * 1.6, b = Math.sin(t2 * 3) * 1.5;
      c.save();
      c.translate(0, b - 2);
      c.shadowColor = "#7aff9a";
      c.shadowBlur = 0;
      c.beginPath();
      c.moveTo(0, -20 - fl);
      c.quadraticCurveTo(6, -12, 12, -4);
      c.quadraticCurveTo(15, 10, 0, 12);
      c.quadraticCurveTo(-15, 10, -12, -4);
      c.quadraticCurveTo(-8, -9, -6, -15);
      c.quadraticCurveTo(-3, -11, 0, -20 - fl);
      c.fillStyle = "#6ad08a";
      c.fill();
      c.shadowBlur = 0;
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      eo(c, 0, 1, 7, 6.5, "#e8e0d0", 1.4);
      eo(c, -2.6, 0, 2, 2.2, "#1a0b22", 0.8);
      eo(c, 2.6, 0, 2, 2.2, "#1a0b22", 0.8);
      circ(c, -2.6, 0, 1, P.e);
      circ(c, 2.6, 0, 1, P.e);
      teeth(c, -3, 3, 5, 3, 1.6);
      c.restore();
    },
    shamblingKid(c, t2, P) {
      IR.zombie(c, t2, { ...P, tier: 0 });
    },
    blightHusk(c, t2, P) {
      const sw = Math.sin(t2 * 3) * 1;
      for (const sd of [-1, 1]) limb(c, sd * 4, 6, sd * 5, 13, "#c9b99a", 3.2);
      c.save();
      c.rotate(0.12);
      eo(c, 0, 0, 9, 10, "#c9b99a", 1.9);
      for (let i = 0; i < 5; i++) line(c, -8, -6 + i * 3.4, 8, -8 + i * 3.4 + 2, "#8a7a5a", 1);
      c.restore();
      limb3(c, 6, -2, 12, 1 + sw, 16, 0 + sw, "#c9b99a", 3);
      eo(c, 1, -11, 8, 7.5, "#c9b99a", 1.8);
      for (let i = 0; i < 3; i++) line(c, -6, -15 + i * 3, 8, -13 + i * 3, "#8a7a5a", 0.9);
      eo(c, 3, -11, 3, 2.4, "#1a0b22", 1);
      gEye(c, 3, -11, 1.8, P.e);
      poly2(c, [-6, -6, -9, 4, -4, 1], "#c9b99a", OUT);
      ooze(c, 4, 9, P.e, t2);
    },
    cryptGolem(c, t2, P) {
      const st = Math.sin(t2 * 5) * 1;
      for (const sd of [-1, 1]) eo(c, sd * 6, 12, 4.5, 3, "#7a7488", 1.5);
      poly2(c, [-11, -4, 11, -4, 9, 11, -9, 11], "#8a8498", OUT);
      line(c, -9, 3, 9, 3, OUT, 1);
      line(c, 0, -4, 0, 3, OUT, 1);
      for (const sd of [-1, 1]) {
        poly2(c, [sd * 11, -5, sd * 17, -3 + st * sd, sd * 16, 7 + st * sd, sd * 11, 5], "#7a7488", OUT);
      }
      // tombstone head
      c.beginPath();
      c.moveTo(-7, -4);
      c.lineTo(-7, -14);
      c.quadraticCurveTo(0, -22, 7, -14);
      c.lineTo(7, -4);
      c.closePath();
      c.fillStyle = "#a49eb4";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.8;
      c.stroke();
      line(c, 0, -19, 0, -15, OUT, 1.2);
      line(c, -2, -17.5, 2, -17.5, OUT, 1.2);
      eyes2g(c, 0, -10, 3, 1.8, P.e);
      line(c, -3, -6, 3, -6, OUT, 1.2);
      for (const [x, y] of [[-9, 8], [8, -2], [14, 2]]) ell(c, x, y, 2.4, 1.3, "#5f8a4a");
    },
    abomination(c, t2, P) {
      const sw = Math.sin(t2 * 4);
      for (const sd of [-1, 1]) limb(c, sd * 6, 8, sd * 7, 14, P.d, 4.4);
      // extra back arm
      limb3(c, -6, -8, -14, -16 + sw, -17, -11 + sw, P.b, 3);
      eo(c, 0, 0, 14, 13, P.b, 2);
      ell(c, 2, 4, 9, 7, P.l);
      // stitches
      for (const [x0, y0, x1, y1] of [[-10, -4, -2, 8], [4, -10, 10, 2]]) {
        line(c, x0, y0, x1, y1, OUT, 1.1);
        for (let k = 0.2; k < 1; k += 0.25) {
          const x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k;
          line(c, x - 1.6, y + 1, x + 1.6, y - 1, OUT, 0.9);
        }
      }
      limb3(c, 10, -2, 16, 3 - sw, 18, -2 - sw, P.b, 3.4);
      // cleaver
      c.save();
      c.translate(18, -3 - sw);
      c.rotate(-0.4);
      poly2(c, [-2, -2, 6, -10, 10, -6, 2, 2], "#9a94a8", OUT);
      c.restore();
      limb3(c, -10, -2, -16, 4 + sw, -17, 9, P.b, 3.4);
      gEye(c, -5, -5, 2.6, P.e);
      gEye(c, 3, -7, 2, P.e);
      gEye(c, 0, -1, 1.5, P.e);
      maw(c, 0, 5, 6, 2.6);
      ooze(c, -6, 13, P.e, t2);
    },
    undeadTitan(c, t2, P) {
      const sw = Math.sin(t2 * 3);
      for (const sd of [-1, 1]) {
        limb(c, sd * 5, 8, sd * 6, 14, "#4a4458", 4.4);
        eo(c, sd * 6.5, 14, 4, 2, "#3a3448", 1.2);
      }
      poly2(c, [-10, -6, 10, -6, 9, 10, -9, 10], "#5a546a", OUT);
      poly2(c, [-6, -6, 6, -6, 4, 6, -4, 6], "#7a7488", OUT);
      line(c, 0, -5, 0, 5, P.e, 1);
      for (const sd of [-1, 1]) {
        eo(c, sd * 11, -6, 6, 4.5, "#7a7488", 1.6);
        spikes(c, [[sd * 12, -9, sd * 0.5]], "#cfc6d8", 4.5);
      }
      limb(c, -11, -3, -13, 6, P.b, 3.4);
      // greatsword
      c.save();
      c.translate(13, 4 + sw);
      c.rotate(-0.25);
      poly2(c, [-1.6, -2, 1.6, -2, 1.6, -24, 0, -27, -1.6, -24], "#bdb6cc", OUT);
      line(c, 0, -4, 0, -23, P.e, 0.8);
      poly2(c, [-5, -2, 5, -2, 5, 0.5, -5, 0.5], "#6a5a3a", OUT);
      c.restore();
      limb(c, 11, -3, 13, 4 + sw, P.b, 3.4);
      // helmet
      eo(c, 0, -13, 8, 7.5, "#7a7488", 1.8);
      poly2(c, [-8, -13, 8, -13, 7, -9, -7, -9], "#5a546a", OUT);
      line(c, -5, -11, 5, -11, "#1a0b22", 2.2);
      gEye(c, -2.5, -11, 1.3, P.e);
      gEye(c, 2.5, -11, 1.3, P.e);
      for (const sd of [-1, 1]) tailCurve(c, sd * 6, -16, sd * 13, -18, sd * 12, -24, "#e8e0d0", 2);
      ell(c, 4, -2, 3, 1.4, P.b);
    },
    // ANTS
    acidLarva(c, t2, P) {
      IR.ant(c, t2, { ...P, larva: true });
    },
    voidDrone(c, t2, P) {
      const b = Math.sin(t2 * 6) * 2;
      c.save();
      c.translate(0, -6 + b);
      for (const sd of [-1, 1]) {
        c.save();
        c.scale(sd, 1);
        c.rotate(-0.5 + Math.sin(t2 * 40) * 0.25);
        c.globalAlpha = 0.75;
        eo(c, 8, -4, 9, 4, "rgba(210,190,255,.7)", 1.1);
        c.globalAlpha = 1;
        c.restore();
      }
      eo(c, -7, 3, 6, 5, P.b, 1.6);
      for (let i = 0; i < 3; i++) line(c, -10 + i * 3, -1, -11 + i * 3, 7, "#c9ff4a", 1.1);
      poly2(c, [-13, 3, -18, 5, -13, 6], "#c9ff4a", OUT);
      eo(c, 2, 1, 4, 3.5, P.b, 1.4);
      eo(c, 8, -2, 5.5, 5, P.b, 1.6);
      eyes2g(c, 8, -3, 2.4, 1.5, P.e, false);
      for (const sd of [-1, 1]) limb(c, 0 + sd * 2, 4, sd * 3, 10, P.d, 1.2);
      c.restore();
    },
    soldierAnt(c, t2, P) {
      IR.ant(c, t2, { ...P, tier: 1 });
    },
    spikySwarmer(c, t2, P) {
      const st = Math.sin(t2 * 14) * 1.5;
      for (let i = 0; i < 3; i++) for (const sd of [-1, 1]) limb(c, -6 + i * 6, 7, -7 + i * 6 + sd * st, 13, P.d, 1.5);
      c.beginPath();
      c.ellipse(0, 5, 13, 12, 0, Math.PI, 0);
      c.closePath();
      c.fillStyle = P.b;
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.9;
      c.stroke();
      line(c, 0, -7, 0, 5, OUT, 1.2);
      ell(c, -5, -2, 3, 1.8, P.l);
      spikes(c, [[-11, 0, -1.1], [-8, -5, -0.6], [-3, -7, -0.2], [3, -7, 0.2], [8, -5, 0.6], [11, 0, 1.1]], "#c9ff4a", 5);
      eo(c, 12, 4, 5, 4.2, P.d, 1.5);
      eyes2g(c, 12, 3, 2, 1.3, P.e);
    },
    pincerGuard(c, t2, P) {
      const cl = Math.abs(Math.sin(t2 * 3)) * 0.5;
      for (const sd of [-1, 1]) limb3(c, sd * 3, 6, sd * 6, 10, sd * 5, 14, P.d, 2.4);
      eo(c, 0, 2, 7.5, 8, P.b, 1.8);
      for (let i = 0; i < 3; i++) line(c, -6, -1 + i * 3, 6, -1 + i * 3, P.d, 0.9);
      // shield arm
      eo(c, -10, 2, 5, 7, P.d, 1.6);
      ell(c, -10, 2, 2.5, 4, P.l);
      eo(c, 0, -10, 7, 6, P.b, 1.8);
      // huge pincers
      for (const sd of [-1, 1]) {
        c.save();
        c.translate(sd * 3, -5);
        c.rotate(sd * (0.6 + cl));
        poly2(c, [0, 0, sd * 4, 4, sd * 3, 10, sd * 1, 5], P.m, OUT);
        c.restore();
      }
      eyes2g(c, 0, -11, 3, 1.8, P.e);
      for (const sd of [-1, 1]) line(c, sd * 2, -15, sd * 6, -21, OUT, 1.2);
      // spear
      line(c, 10, 14, 13, -18, "#6a4a2a", 1.8);
      poly2(c, [11.5, -17, 14.5, -17, 13.5, -23], "#c9ff4a", OUT);
      limb(c, 6, -1, 11.5, 0, P.b, 2.4);
    },
    carapaceGolem(c, t2, P) {
      const sw = Math.sin(t2 * 3);
      for (const sd of [-1, 1]) {
        limb(c, sd * 6, 7, sd * 7, 14, P.d, 4.6);
        eo(c, sd * 7.5, 14, 4.2, 2, P.d, 1.2);
      }
      eo(c, 0, -1, 13, 12, P.b, 2);
      for (const [y, w] of [[-7, 10], [-1, 12], [5, 11]]) {
        c.beginPath();
        c.ellipse(0, y, w, 3, 0, 0, Math.PI);
        c.strokeStyle = OUT;
        c.lineWidth = 1.2;
        c.stroke();
      }
      ell(c, -5, -6, 4, 2.2, P.l);
      for (const sd of [-1, 1]) {
        limb3(c, sd * 12, -3, sd * 17, 3 + sw * sd, sd * 16, 9, P.d, 3.6);
        eo(c, sd * 16, 10, 4, 3.4, P.m, 1.5);
      }
      spikes(c, [[-8, -10, -0.5], [0, -13, 0], [8, -10, 0.5]], "#c9ff4a", 5);
      eo(c, 0, -14, 6, 4.6, P.d, 1.6);
      eyes2g(c, 0, -14.5, 2.5, 1.5, P.e);
    },
    queenSentinel(c, t2, P) {
      const fl = Math.sin(t2 * 30) * 0.15;
      for (const sd of [-1, 1]) {
        c.save();
        c.scale(sd, 1);
        c.translate(3, -6);
        c.rotate(-0.7 + fl);
        c.globalAlpha = 0.8;
        eo(c, 10, 0, 11, 4, "rgba(220,200,255,.75)", 1.1);
        c.rotate(0.45);
        eo(c, 8, 1, 8, 3, "rgba(220,200,255,.75)", 1.1);
        c.globalAlpha = 1;
        c.restore();
      }
      // huge abdomen behind
      eo(c, -6, 7, 12, 8, P.b, 1.9);
      for (let i = 0; i < 4; i++) line(c, -14 + i * 4, 1, -14 + i * 4, 13, P.d, 1.2);
      ell(c, -9, 4, 4, 2, P.l);
      for (const sd of [-1, 1]) limb3(c, 3 + sd * 2, 4, 4 + sd * 6, 9, 4 + sd * 7, 14, P.d, 1.6);
      eo(c, 4, -1, 6, 7, P.b, 1.8);
      eo(c, 5, -12, 7, 6.2, P.b, 1.8);
      for (const sd of [-1, 1]) {
        c.beginPath();
        c.moveTo(5 + sd * 2, -17);
        c.quadraticCurveTo(5 + sd * 7, -25, 5 + sd * 12, -23);
        c.strokeStyle = OUT;
        c.lineWidth = 1.3;
        c.stroke();
      }
      crownG(c, 5, -17, 1);
      eyes2g(c, 5, -12, 2.8, 1.8, P.e);
      poly2(c, [3, -7, 5, -4, 7, -7], P.m, OUT);
      limb(c, 8, -2, 13, 2, P.d, 1.8);
      // scepter
      line(c, 13, 12, 14, -8, "#ffd75a", 1.5);
      gEye(c, 14, -9, 2.2, "#c9ff4a");
    },
    // FISH
    blightJelly(c, t2, P) {
      IR.fish(c, t2, { ...P, jelly: true });
    },
    puffer(c, t2, P) {
      const pf = 1 + Math.max(0, Math.sin(t2 * 2)) * 0.12, b = Math.sin(t2 * 3) * 1.5;
      c.save();
      c.translate(0, -4 + b);
      c.scale(pf, pf);
      poly2(c, [-11, 0, -17, -5, -16, 5], P.d, OUT);
      const sp = [];
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * TAU3;
        sp.push([Math.cos(a) * 10, Math.sin(a) * 10, a + Math.PI / 2]);
      }
      spikes(c, sp, "#e8dff0", 4);
      eo(c, 0, 0, 11, 11, "#d0a85a", 1.9);
      c.beginPath();
      c.ellipse(0, 3, 9, 6.5, 0, 0.1, Math.PI - 0.1);
      c.fillStyle = "#f0dca0";
      c.fill();
      for (const [x, y] of [[-5, -5], [2, -7], [-7, 1], [5, -2]]) circ(c, x, y, 1.3, "#8a5a9a");
      eyes2g(c, 3, -3, 3.5, 2.2, P.e);
      eo(c, 9, 3, 2.4, 2, "#1a0b22", 1);
      c.restore();
    },
    angler(c, t2, P) {
      IR.fish(c, t2, { ...P, tier: 1, lure: true });
    },
    eel(c, t2, P) {
      const b = Math.sin(t2 * 3);
      c.save();
      c.translate(0, -2);
      for (let i = 0; i < 8; i++) {
        const u = i / 7, x = -14 + u * 24, y = 6 + Math.sin(u * 5 + t2 * 5) * 5 * (1 - u * 0.5) - u * 12;
        eo(c, x, y, 4.6 - u * 0.4 + (i === 7 ? 1.6 : 0), 3.8 + (i === 7 ? 1.2 : 0), i % 2 ? P.l : P.b, 1.4);
        if (i < 7 && i % 2 === 0) poly2(c, [x - 2, y - 3, x, y - 6.5, x + 2, y - 3], P.e, OUT);
      }
      const hx = 10, hy = 6 + Math.sin(5 + t2 * 5) * 2.5 - 12;
      eo(c, hx + 3, hy + 1, 4, 2.6, P.b, 1.3);
      teeth(c, hx + 1, hx + 7, hy + 1.2, 3, 1.6);
      gEye(c, hx - 0.5, hy - 2, 1.9, P.e);
      c.restore();
    },
    kraken(c, t2, P) {
      for (let i = 0; i < 6; i++) {
        const x = -10 + i * 4, w = Math.sin(t2 * 6 + i) * 2;
        tailCurve(c, x * 0.7, 3, x + w, 10, x * 1.2 - w, 13, "#9a5ab8", 2.4);
      }
      eo(c, 0, -5, 11, 11, "#9a5ab8", 1.9);
      ell(c, -4, -10, 4, 2.6, "#c48ae0");
      for (const [x, y] of [[-6, -1], [6, -2], [0, -12]]) circ(c, x, y, 1.2, "#6a3a88");
      eyes2g(c, 0, -4, 4, 2.6, P.e);
      eo(c, 0, 2, 2, 1.4, "#1a0b22", 0.9);
    },
    leviathan(c, t2, P) {
      const j = Math.abs(Math.sin(t2 * 2.5)) * 3, b = Math.sin(t2 * 2) * 1.5;
      c.save();
      c.translate(0, -2 + b);
      c.save();
      c.translate(-13, 2);
      c.rotate(Math.sin(t2 * 5) * 0.25);
      poly2(c, [0, 0, -8, -10, -5, 0, -8, 9], P.d, OUT);
      c.restore();
      poly2(c, [-4, -10, 2, -18, 6, -10], P.d, OUT);
      // upper jaw/head
      c.beginPath();
      c.moveTo(-14, 2);
      c.quadraticCurveTo(-12, -13, 4, -12);
      c.quadraticCurveTo(15, -11, 17, -2 - j * 0.3);
      c.lineTo(-2, 0);
      c.closePath();
      c.fillStyle = P.b;
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.9;
      c.stroke();
      // lower jaw
      c.beginPath();
      c.moveTo(-14, 2);
      c.quadraticCurveTo(-10, 12, 6, 10);
      c.quadraticCurveTo(14, 8, 16, 2 + j);
      c.lineTo(-2, 1);
      c.closePath();
      c.fillStyle = P.l;
      c.fill();
      c.stroke();
      poly2(c, [-2, 0, 16, -2 - j * 0.3, 16, 2 + j], "#1a0b22", OUT);
      teeth(c, 2, 16, -1.2 - j * 0.15, 6, 3);
      teeth(c, 2, 15, 1.6 + j * 0.8, 5, 2.6, true);
      for (const [x, y] of [[-8, -7], [-5, -9], [-9, 5]]) circ(c, x, y, 1.3, "#c8c0d8");
      gEye(c, 2, -7, 2.8, P.e);
      line(c, -1, -10.5, 5, -9, OUT, 1.5);
      c.restore();
    },
    siren(c, t2, P) {
      const sw = Math.sin(t2 * 3);
      // coiled fish tail
      tailCurve(c, 0, 4, -12, 14, -14 + sw, 4, P.b, 6);
      poly2(c, [-14 + sw, 4, -20 + sw, -2, -18 + sw, 6, -21 + sw, 10], P.l, OUT);
      eo(c, 0, 8, 8, 6, P.b, 1.8);
      for (let i = 0; i < 3; i++) line(c, -5 + i * 4, 4, -6 + i * 4, 12, P.d, 0.9);
      // torso
      poly2(c, [-6, 4, -5, -8, 5, -8, 6, 4], "#7a86c8", OUT);
      // hair
      c.beginPath();
      c.moveTo(-8, -12);
      c.quadraticCurveTo(-12, 0, -9 + sw, 8);
      c.lineTo(-4, -2);
      c.lineTo(4, -2);
      c.lineTo(9 - sw, 8);
      c.quadraticCurveTo(12, 0, 8, -12);
      c.closePath();
      c.fillStyle = "#3a2a6a";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.5;
      c.stroke();
      eo(c, 0, -13, 7, 6.6, "#9aa4e8", 1.8);
      poly2(c, [-7, -17, 7, -17, 6, -21, 0, -19, -6, -21], "#3a2a6a", OUT);
      for (const sd of [-1, 1]) poly2(c, [sd * 6.5, -13, sd * 12, -17, sd * 10, -11], P.l, OUT);
      eyes2g(c, 0, -12.5, 2.6, 1.6, P.e);
      line(c, -1.5, -8.5, 1.5, -8.5, OUT, 1);
      // orb
      limb(c, 5, -4, 11, -6, "#9aa4e8", 2.2);
      c.save();
      c.shadowColor = P.e;
      c.shadowBlur = 0;
      circ(c, 13, -8, 3.4, "#d9b8ff");
      c.restore();
      circ(c, 12, -9, 1, "#fff");
    },
    // WORMS
    slimeMaggot(c, t2, P) {
      IR.worm(c, t2, { ...P, maggot: true });
    },
    grub(c, t2, P) {
      const r = Math.sin(t2 * 6) * 0.6;
      for (let i = 0; i < 3; i++) for (const sd of [-1, 1]) limb(c, -5 + i * 5, 9, -5 + i * 5 + sd * 1.5, 13, P.d, 1.4);
      for (let i = 0; i < 5; i++) {
        const x = -10 + i * 4.5;
        c.beginPath();
        c.ellipse(x, 6, 4, 11 - Math.abs(i - 2) * 1.5 + (i % 2 ? r : -r), 0, Math.PI, 0);
        c.closePath();
        c.fillStyle = i % 2 ? "#a8907a" : "#c8b098";
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.5;
        c.stroke();
      }
      eo(c, 12, 4, 4.5, 4, "#8a7060", 1.5);
      gEye(c, 13, 3, 1.4, P.e);
      for (const sd of [-1, 1]) line(c, 14, 3, 17, 1 + sd * 2, OUT, 1);
    },
    toxicCrawler(c, t2, P) {
      for (let i = 0; i < 7; i++) {
        const x = -14 + i * 4.2, y = 7 + Math.sin(t2 * 8 + i) * 1;
        for (const sd of [-1, 1]) limb(c, x, y + 2, x + sd * 1.5 + Math.sin(t2 * 14 + i) * 1.2, 13, "#e8b04a", 1);
        eo(c, x, y, 3.6, 3.4, i % 2 ? "#7ab84a" : "#5a9a3a", 1.3);
      }
      eo(c, 15, 4, 4.8, 4.4, "#5a9a3a", 1.5);
      eyes2g(c, 15.5, 3, 1.8, 1.3, P.e, false);
      for (const sd of [-1, 1]) tailCurve(c, 17, 0, 19, -5, 22 + sd, -6, OUT, 0.4);
      poly2(c, [18, 6, 21, 8, 18, 9], "#e8dff0", OUT);
      ooze(c, 13, 8, "#c9ff4a", t2);
    },
    voidMaw(c, t2, P) {
      IR.worm(c, t2, { ...P, tier: 1 });
    },
    leech(c, t2, P) {
      const s = Math.sin(t2 * 4);
      c.beginPath();
      c.moveTo(-15, 12);
      c.quadraticCurveTo(-14, 0 - s * 2, -2, -1 + s);
      c.quadraticCurveTo(10, -2, 13, 6);
      c.quadraticCurveTo(14, 13, 4, 13);
      c.closePath();
      c.fillStyle = "#4a3a5a";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.9;
      c.stroke();
      for (let i = 0; i < 4; i++) line(c, -10 + i * 5, 2, -10 + i * 5, 12, "#2a1f38", 1);
      ell(c, -4, 3, 4, 1.6, "#7a6a8a");
      spikes(c, [[-9, 2, -0.6], [-3, 0, -0.2], [3, 0, 0.2], [8, 1, 0.5]], "#c58bff", 4);
      eo(c, 12, 7, 4, 4, "#2a1f38", 1.4);
      for (let i = 0; i < 6; i++) {
        const a = i / 6 * TAU3;
        circ(c, 12 + Math.cos(a) * 2.6, 7 + Math.sin(a) * 2.6, 0.7, "#f4efe2");
      }
      gEye(c, 6, 1, 1.8, P.e);
    },
    tunnelHorror(c, t2, P) {
      for (let i = 0; i < 4; i++) {
        const a = -2.6 + i * 0.6, w = Math.sin(t2 * 4 + i) * 0.25;
        tailCurve(c, Math.cos(a) * 8, -2, Math.cos(a + w) * 18, -8 + Math.sin(a) * 6, Math.cos(a + w * 2) * 20, 2, P.b, 2.6);
      }
      // dirt mound
      c.beginPath();
      c.moveTo(-17, 14);
      c.quadraticCurveTo(-14, -14, 0, -15);
      c.quadraticCurveTo(14, -14, 17, 14);
      c.closePath();
      c.fillStyle = "#5a4632";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 2;
      c.stroke();
      for (const [x, y, r] of [[-9, 6, 2.4], [10, 9, 2], [7, -8, 1.8]]) eo(c, x, y, r, r * 0.8, "#7a6450", 1);
      eo(c, 0, -2, 9, 8, "#1a0b22", 1.6);
      eo(c, 0, -2, 6.5, 6, "#e8e0d0", 1.2);
      const lk = Math.sin(t2 * 1.3) * 2;
      c.save();
      c.shadowColor = P.e;
      c.shadowBlur = 0;
      circ(c, lk, -2, 3.6, P.e);
      c.restore();
      circ(c, lk, -2, 1.6, "#1a0b22");
      teeth(c, -7, 7, 4.5, 5, 2.4, true);
    },
    colossusWorm(c, t2, P) {
      const rise = Math.sin(t2 * 2) * 1.5;
      eo(c, 0, 13, 16, 4.5, "#4a3a2c", 1.6);
      for (let i = 0; i < 7; i++) {
        const u = i / 6, x = Math.sin(u * 3 + t2 * 1.6) * 5 * u, y = 11 - u * (26 + rise);
        eo(c, x, y, 9 - u * 1.5, 6.5 - u * 0.8, i % 2 ? "#8a7a8a" : "#a898a8", 1.7);
        if (i > 0) poly2(c, [x - 7, y - 2, x, y - 6, x + 7, y - 2, x + 6, y + 1, x - 6, y + 1], "#5a4a5a", OUT);
      }
      const hx = Math.sin(3 + t2 * 1.6) * 5, hy = 11 - (26 + rise) - 6;
      eo(c, hx, hy, 10, 8.5, "#a898a8", 1.9);
      // drill horn
      poly2(c, [hx - 4, hy - 6, hx, hy - 17, hx + 4, hy - 6], "#c8b8c8", OUT);
      for (let k = 0; k < 3; k++) line(c, hx - 3 + k, hy - 8 - k * 3, hx + 3 - k, hy - 7 - k * 3, OUT, 0.8);
      maw(c, hx + 1, hy + 2.5, 6, 3.2);
      for (const [x, r] of [[-5, 2], [0, 1.6], [5, 2]]) gEye(c, hx + x, hy - 3, r, P.e);
    },
    // BIRDS
    shadowChick(c, t2, P) {
      IR.bird(c, t2, { ...P, tier: 0 });
    },
    thornCrow(c, t2, P) {
      const h = Math.sin(t2 * 6) * 1;
      for (const sd of [-1, 1]) {
        line(c, sd * 3, 8, sd * 3, 13, "#4a4a4a", 1.6);
        line(c, sd * 3, 13, sd * 3 + 2.5, 14, "#4a4a4a", 1.2);
      }
      poly2(c, [-8, 4, -16, 10, -15, 5, -17, 3], "#4a4a62", OUT);
      eo(c, -1, 2, 9, 8, "#62627e", 1.8);
      poly2(c, [-6, -2, 6, -6, 4, 7, -6, 7], "#4a4a62", OUT);
      spikes(c, [[-6, -3, -0.9], [-3, -5, -0.6], [0, -6, -0.3]], "#6aa04a", 3.5);
      eo(c, 4, -8 + h, 6.5, 6, "#62627e", 1.7);
      poly2(c, [8, -10 + h, 17, -7 + h, 8, -5 + h], "#9a9aa8", OUT);
      gEye(c, 5, -9 + h, 1.9, P.e);
      line(c, 2.5, -12 + h, 7, -11 + h, OUT, 1.3);
    },
    voidRaven(c, t2, P) {
      IR.bird(c, t2, { ...P, tier: 1 });
    },
    vulture(c, t2, P) {
      const h = Math.sin(t2 * 2) * 1.2;
      for (const sd of [-1, 1]) line(c, sd * 4, 8, sd * 4, 13, "#c8a06a", 1.8);
      for (const sd of [-1, 1]) poly2(c, [sd * 5, -6, sd * 15, 0, sd * 13, 10, sd * 5, 9], "#4a3a3a", OUT);
      eo(c, 0, 2, 9, 9.5, "#5a4848", 1.8);
      // white ruff
      for (let i = 0; i < 7; i++) eo(c, -7 + i * 2.3, -5 + Math.abs(i - 3) * 0.5, 2.4, 2.2, "#e8e0d0", 1);
      // bald neck/head
      limb(c, 0, -5, 3, -12 + h, "#e8a0a8", 2.8);
      eo(c, 4, -14 + h, 5, 4.4, "#e8a0a8", 1.6);
      poly2(c, [7, -16 + h, 13, -13 + h, 11, -10 + h, 7, -12 + h], "#e8d8a0", OUT);
      gEye(c, 4.5, -15 + h, 1.6, P.e);
      line(c, 2, -18 + h, 7, -17 + h, OUT, 1.3);
      ooze(c, 11, -10 + h, P.e, t2);
    },
    harpy(c, t2, P) {
      const fl = Math.sin(t2 * 10) * 0.4, b = Math.sin(t2 * 5) * 2;
      c.save();
      c.translate(0, -5 + b);
      for (const sd of [-1, 1]) {
        c.save();
        c.scale(sd, 1);
        c.rotate(-0.4 + fl);
        poly2(c, [4, -2, 18, -12, 20, -6, 17, -4, 19, 0, 14, 0, 15, 4, 6, 5], "#4a6ab8", OUT);
        c.restore();
      }
      eo(c, 0, 0, 8, 9, "#5a7ac8", 1.8);
      ell(c, 0, 3, 5, 5, "#c8d8f0");
      for (let i = 0; i < 3; i++) line(c, -3 + i * 3, 1, -3 + i * 3, 3, "#5a7ac8", 0.8);
      // horn tufts
      for (const sd of [-1, 1]) poly2(c, [sd * 3, -7, sd * 8, -14, sd * 6, -6], "#4a6ab8", OUT);
      eo(c, -3, -3, 3.4, 3.4, "#e8e0f0", 1);
      eo(c, 3, -3, 3.4, 3.4, "#e8e0f0", 1);
      gEye(c, -3, -3, 2, P.e);
      gEye(c, 3, -3, 2, P.e);
      poly2(c, [-1.5, 0, 1.5, 0, 0, 3], "#e8b04a", OUT);
      // talons out
      for (const sd of [-1, 1]) {
        limb(c, sd * 3, 8, sd * 4, 13, "#e8b04a", 1.6);
        for (const k of [-1, 0, 1]) line(c, sd * 4, 13, sd * 4 + k * 1.6, 15.5, OUT, 1);
      }
      c.restore();
    },
    totemGolem(c, t2, P) {
      const fl = Math.sin(t2 * 4) * 0.2;
      for (const sd of [-1, 1]) {
        c.save();
        c.translate(sd * 7, -14);
        c.scale(sd, 1);
        c.rotate(-0.3 + fl);
        poly2(c, [0, 0, 12, -8, 14, -2, 10, 0, 12, 4, 0, 4], "#8a5a3a", OUT);
        line(c, 2, 1, 12, -6, "#c8a06a", 1);
        c.restore();
      }
      const faces = [[10, "#6a4a3a", "#e8b04a"], [-1, "#7a5a8a", "#c58bff"], [-13, "#8a5a3a", "#6ad0c8"]];
      for (const [y, col, ac] of faces) {
        poly2(c, [-9, y - 5, 9, y - 5, 8, y + 5, -8, y + 5], col, OUT);
        line(c, -8, y - 3.5, 8, y - 3.5, ac, 1.2);
        eyes2g(c, 0, y - 0.5, 3.4, 1.6, P.e);
        poly2(c, [-1.5, y + 1, 1.5, y + 1, 0, y + 4], ac, OUT);
      }
      poly2(c, [-6, -18, 0, -25, 6, -18], "#e8b04a", OUT);
      gEye(c, 0, -20, 1.4, P.e);
    },
    stormSovereign(c, t2, P) {
      const fl = Math.sin(t2 * 2.5) * 0.15;
      for (const sd of [-1, 1]) {
        c.save();
        c.translate(sd * 6, -6);
        c.scale(sd, 1);
        c.rotate(-0.5 + fl);
        for (let i = 0; i < 5; i++) {
          c.save();
          c.rotate(i * 0.24);
          eo(c, 11, 0, 11, 3, i % 2 ? "#3a4a8a" : "#6a7ac8", 1.2);
          c.restore();
        }
        c.restore();
      }
      for (const sd of [-1, 1]) {
        limb(c, sd * 4, 8, sd * 5, 13, "#e8b04a", 2);
        for (const k of [-1, 0, 1]) line(c, sd * 5, 13, sd * 5 + k * 2, 15, OUT, 1.2);
      }
      eo(c, 0, 1, 10, 11, "#4a5a9a", 1.9);
      ell(c, 0, 4, 6, 6.5, "#c8d0f0");
      eo(c, 0, -11, 7.5, 7, "#e8ecf8", 1.8);
      poly2(c, [3, -10, 12, -7, 4, -5], "#e8b04a", OUT);
      line(c, 5, -7, 11, -7.2, OUT, 0.8);
      gEye(c, 1, -12, 2.2, P.e);
      line(c, -2, -15, 4, -13.5, OUT, 1.5);
      crownG(c, -1, -17, 1);
      bolt(c, -14, -20, 1, t2);
      bolt(c, 12, -22, 0.8, t2 + 0.5);
    },
    // DRAGONS (race)
    hatchling(c, t2, P) {
      const pk = Math.max(0, Math.sin(t2 * 2)) * 2;
      // egg bottom shell
      c.beginPath();
      c.moveTo(-11, 0);
      c.lineTo(-7, -3);
      c.lineTo(-4, 1);
      c.lineTo(0, -3);
      c.lineTo(4, 1);
      c.lineTo(8, -3);
      c.lineTo(11, 0);
      c.quadraticCurveTo(12, 14, 0, 14);
      c.quadraticCurveTo(-12, 14, -11, 0);
      c.closePath();
      c.fillStyle = "#e8dff0";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.8;
      c.stroke();
      for (const [x, y] of [[-5, 7], [4, 9], [1, 4]]) circ(c, x, y, 1.4, "#b08ae6");
      c.save();
      c.translate(0, -pk);
      for (const sd of [-1, 1]) poly2(c, [sd * 5, -6, sd * 12, -12, sd * 10, -4], P.d, OUT);
      eo(c, 0, -6, 7.5, 7, P.b, 1.8);
      poly2(c, [-4, -12, -6, -17, -1, -13], "#e8dff0", OUT);
      poly2(c, [2, -13, 5, -17, 5, -11], "#e8dff0", OUT);
      eyes2g(c, 0, -7, 3, 2, P.e, false);
      teeth(c, -1.5, 1.5, -2.8, 1, 1.4);
      c.restore();
      // shell cap on head
      c.save();
      c.translate(0, -15 - pk * 1.5);
      c.rotate(-0.3);
      poly2(c, [-6, 2, -4, -2, 0, 1, 3, -2, 6, 2], "#e8dff0", OUT);
      c.restore();
    },
    ashWhelp(c, t2, P) {
      const st = Math.sin(t2 * 10) * 1.6;
      tailCurve(c, -9, 4, -16, 2, -17, -6, "#4a3a4a", 3);
      quad4(c, "#3a2a3a", st);
      eo(c, 0, 3, 11, 7, "#5a4a5a", 1.8);
      for (let i = 0; i < 3; i++) poly2(c, [-6 + i * 4, -3, -4 + i * 4, -7, -2 + i * 4, -3], "#ff8a3a", OUT);
      eo(c, 11, -4, 6.5, 5.5, "#5a4a5a", 1.7);
      eo(c, 16, -2, 3.5, 2.6, "#5a4a5a", 1.3);
      gEye(c, 12, -6, 1.9, "#ffd75a");
      line(c, 10, -8.5, 14, -7.5, OUT, 1.3);
      // smoke puffs
      for (let i = 0; i < 2; i++) {
        const k = (t2 * 1.2 + i * 0.5) % 1;
        c.globalAlpha = (1 - k) * 0.7;
        circ(c, 19 + k * 4, -4 - k * 8, 1.6 + k * 2.5, "#8a8090");
      }
      c.globalAlpha = 1;
    },
    wyvern(c, t2, P) {
      const fl = Math.sin(t2 * 7) * 0.3, b = Math.sin(t2 * 4) * 1.2;
      c.save();
      c.translate(0, b);
      for (const sd of [-1, 1]) {
        c.save();
        c.translate(sd * 4, -3);
        c.scale(sd, 1);
        c.rotate(-0.3 + fl);
        poly2(c, [0, 0, 6, -12, 16, -10, 18, -2, 14, 0, 15, 5, 9, 4, 5, 8], P.d, OUT);
        line(c, 0, 0, 16, -10, OUT, 1);
        c.restore();
      }
      tailCurve(c, -3, 7, -12, 12, -15, 6, P.b, 2.6);
      poly2(c, [-17, 4, -14, 1, -14, 8], "#c9a0ff", OUT);
      for (const sd of [-1, 1]) limb(c, sd * 3, 7, sd * 4, 13, P.d, 2.2);
      eo(c, 0, 3, 6.5, 7, P.b, 1.7);
      ell(c, 0, 5, 3.6, 4.5, P.l);
      spikes(c, [[-3, -3, -0.4], [0, -4.5, 0], [3, -3, 0.4]], "#c9a0ff", 4.5);
      eo(c, 3, -9, 5.5, 5, P.b, 1.6);
      eo(c, 8, -8, 3.6, 2.6, P.b, 1.2);
      gEye(c, 3, -10, 1.7, P.e);
      line(c, 1, -12.5, 5, -11.5, OUT, 1.2);
      c.restore();
    },
    basilisk(c, t2, P) {
      for (let i = 0; i < 5; i++) {
        const a = Math.PI - i * 0.5;
        eo(c, Math.cos(a) * 9, 11 + Math.sin(a) * 2.5, 5 - i * 0.2, 3.6, i % 2 ? "#4a6a5a" : "#3a5a4a", 1.4);
      }
      let hx = 0, hy = 0;
      for (let i = 0; i < 5; i++) {
        const u = i / 4;
        hx = 7 + Math.sin(u * 3 + t2 * 2) * 4 - u * 3;
        hy = 9 - u * 15;
        eo(c, hx, hy, 4.6 - u * 0.6, 3.8, i % 2 ? "#4a6a5a" : "#3a5a4a", 1.3);
      }
      // frill
      for (let i = 0; i < 5; i++) {
        const a = -2.7 + i * 0.4;
        poly2(c, [hx, hy - 3, hx + Math.cos(a) * 12, hy - 3 + Math.sin(a) * 11, hx + Math.cos(a + 0.3) * 10, hy - 3 + Math.sin(a + 0.3) * 9], "#8a3aa8", OUT);
      }
      eo(c, hx, hy - 4, 6, 5, "#4a6a5a", 1.6);
      eo(c, hx + 5, hy - 3, 3.6, 2.4, "#4a6a5a", 1.2);
      // petrifying eyes
      c.save();
      c.shadowColor = "#ffd75a";
      c.shadowBlur = 0;
      circ(c, hx, hy - 5, 2.4, "#ffd75a");
      c.restore();
      line(c, hx, hy - 7, hx, hy - 3, OUT, 0.9);
      line(c, hx + 7, hy - 2.5, hx + 10, hy - 2 + Math.sin(t2 * 9), "#c8326a", 0.9);
    },
    hornedTerror(c, t2, P) {
      const st = Math.sin(t2 * 7) * 1.4;
      tailCurve(c, -10, 4, -16, 6, -18, 0, P.d, 3.2);
      quad4(c, P.d, st, [-9, -4, 4, 9], 4, 13, 4);
      eo(c, -1, 2, 12, 8, P.b, 1.9);
      ell(c, -1, 5, 8, 3.5, P.l);
      for (let i = 0; i < 4; i++) poly2(c, [-9 + i * 4, -4, -7.5 + i * 4, -8, -6 + i * 4, -4], P.d, OUT);
      // frill shield
      c.beginPath();
      c.arc(9, -5, 9, Math.PI * 0.75, Math.PI * 1.9);
      c.closePath();
      c.fillStyle = "#c9a0ff";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.6;
      c.stroke();
      for (let i = 0; i < 4; i++) {
        const a = Math.PI * 0.85 + i * 0.32;
        poly2(c, [9 + Math.cos(a) * 8, -5 + Math.sin(a) * 8, 9 + Math.cos(a + 0.12) * 12, -5 + Math.sin(a + 0.12) * 12, 9 + Math.cos(a + 0.24) * 8, -5 + Math.sin(a + 0.24) * 8], "#e8dff0", OUT);
      }
      eo(c, 12, -2, 6.5, 5.5, P.b, 1.7);
      poly2(c, [14, -6, 20, -13, 17, -4], "#e8dff0", OUT);
      poly2(c, [10, -6, 11, -14, 13, -6], "#e8dff0", OUT);
      poly2(c, [16, 0, 21, -2, 17, 2], "#e8dff0", OUT);
      gEye(c, 12.5, -3, 1.9, P.e);
      line(c, 10.5, -5.5, 14.5, -4.5, OUT, 1.3);
    },
    obsidian(c, t2, P) {
      const st = Math.sin(t2 * 4) * 1.2;
      tailCurve(c, -10, 6, -18, 8, -19, -2, "#2a2438", 4);
      poly2(c, [-21, -2, -18, -8, -17, -1], "#8a5aff", OUT);
      quad4(c, "#1e1a2a", st, [-10, -4, 5, 11], 5, 14, 4.6);
      eo(c, 0, 2, 13, 10, "#2e2840", 2);
      // crystal shards growing out
      for (const [x, y, a, h] of [[-8, -5, -0.4, 9], [-3, -8, -0.1, 12], [3, -7, 0.25, 10], [8, -4, 0.5, 7]]) {
        c.save();
        c.translate(x, y);
        c.rotate(a);
        c.save();
        c.shadowColor = "#8a5aff";
        c.shadowBlur = 0;
        poly2(c, [-2.6, 2, 0, -h, 2.6, 2], "#6a3ad0", OUT);
        c.restore();
        line(c, -0.5, 0, 0, -h + 2, "#c9a0ff", 0.8);
        c.restore();
      }
      for (const [x, y] of [[-6, 4], [2, 6], [6, 1]]) line(c, x, y, x + 3, y + 3, "#8a5aff", 1);
      eo(c, 13, -4, 7.5, 6.5, "#2e2840", 1.8);
      eo(c, 18, -2, 4, 3, "#2e2840", 1.3);
      poly2(c, [10, -9, 9, -16, 13, -10], "#6a3ad0", OUT);
      teeth(c, 15, 20, -0.4, 3, 1.8);
      gEye(c, 13, -5, 2.2, "#b06bff");
      line(c, 10.5, -8, 15, -6.5, OUT, 1.4);
    },
    abyssalWyrm(c, t2, P) {
      IR.wyrm(c, t2, { ...P, b: "#3a2a7a", l: "#5a4aa0", d: "#1a1040", w: "#2a1a5a", e: "#c58bff", a: "#8a6aff" });
    },
    // BEASTS
    blightPup(c, t2, P) {
      const wag = Math.sin(t2 * 12) * 0.5;
      c.save();
      c.translate(-9, 6);
      c.rotate(-0.8 + wag);
      eo(c, 0, -4, 1.8, 4.5, P.d, 1.2);
      c.restore();
      eo(c, -2, 7, 8, 6, P.b, 1.8);
      for (const sd of [-1, 1]) eo(c, sd * 4, 12.5, 2.8, 2, P.l, 1.2);
      eo(c, 2, -5, 9, 8, P.b, 1.9);
      for (const sd of [-1, 1]) {
        c.save();
        c.translate(2 + sd * 7, -9);
        c.rotate(sd * 0.5);
        eo(c, 0, 3, 3, 6, P.d, 1.4);
        c.restore();
      }
      eo(c, 4, -2, 4.4, 3.2, P.l, 1.2);
      circ(c, 5.5, -3.2, 1.2, OUT);
      eyes2g(c, 2, -7, 3.6, 2.1, P.e, false);
      line(c, 0.5, -10.5, 3, -9.5, OUT, 1);
      poly2(c, [3, 0, 4, 2.6, 5, 0], "#f4efe2", OUT);
      ooze(c, 6, 1, P.e, t2);
    },
    thornBoar(c, t2, P) {
      const st = Math.sin(t2 * 11) * 1.6;
      quad4(c, "#3a2a2a", st);
      eo(c, -1, 2, 12, 8, "#6a4a42", 1.9);
      for (let i = 0; i < 5; i++) {
        c.save();
        c.translate(-9 + i * 4, -4);
        c.rotate(-0.4 + i * 0.12);
        poly2(c, [-1.5, 0, 1.5, 0, 0, -6], "#6aa04a", OUT);
        c.restore();
      }
      eo(c, 11, -1, 6.5, 6, "#6a4a42", 1.7);
      poly2(c, [8, -6, 9, -11, 11, -6], "#6a4a42", OUT);
      eo(c, 16, 1, 3.4, 3, "#c8908a", 1.3);
      circ(c, 15.3, 0.6, 0.7, OUT);
      circ(c, 16.8, 0.6, 0.7, OUT);
      tailCurve(c, 14, 4, 17, 5, 17, 0, "#f4efe2", 1.4);
      gEye(c, 11.5, -3, 1.8, P.e);
      line(c, 9.5, -5.5, 13.5, -4.5, OUT, 1.3);
    },
    infectedWolf(c, t2, P) {
      IR.beast(c, t2, { ...P, tier: 1 });
    },
    spikyBear(c, t2, P) {
      const sw = Math.sin(t2 * 3);
      for (const sd of [-1, 1]) {
        limb(c, sd * 5, 6, sd * 6, 13, "#4a3a2a", 4.2);
        eo(c, sd * 6.5, 13.5, 3.6, 2, "#3a2a1a", 1.1);
      }
      eo(c, 0, 1, 11, 11, "#6a5038", 1.9);
      ell(c, 0, 4, 6.5, 6.5, "#a8865a");
      spikes(c, [[-10, -2, -1.2], [-9, -7, -0.8], [9, -7, 0.8], [10, -2, 1.2]], "#c58bff", 5);
      for (const sd of [-1, 1]) {
        limb3(c, sd * 9, -3, sd * 14, 1 + sw * sd, sd * 13, 6, "#6a5038", 3.6);
        for (const k of [-1, 0, 1]) line(c, sd * 13 + k * 1.4, 7, sd * 13 + k * 1.8, 9.5, "#f4efe2", 0.9);
      }
      eo(c, 0, -11, 8, 7, "#6a5038", 1.8);
      for (const sd of [-1, 1]) eo(c, sd * 6, -16, 2.8, 2.6, "#6a5038", 1.3);
      eo(c, 0, -8, 4, 3, "#a8865a", 1.2);
      circ(c, 0, -9, 1.2, OUT);
      teeth(c, -2, 2, -6.8, 2, 1.6);
      eyes2g(c, 0, -12.5, 3.4, 1.7, P.e);
    },
    venomRhino(c, t2, P) {
      const st = Math.sin(t2 * 8) * 1.4;
      quad4(c, "#4a4a5a", st, [-9, -4, 4, 9], 5, 14, 4.4);
      eo(c, -1, 2, 13, 9, "#7a7a8a", 2);
      for (const [x, y] of [[-6, 0], [2, -3], [-1, 5]]) circ(c, x, y, 1.6, "#9aff6a");
      poly2(c, [-6, -6, 4, -8, 6, -2, -4, -2], "#6a6a7a", OUT);
      eo(c, 12, 0, 7, 6.2, "#7a7a8a", 1.8);
      eo(c, 17, 2, 3.6, 3.6, "#8a8a9a", 1.3);
      // horn dripping venom
      c.save();
      c.shadowColor = "#9aff6a";
      c.shadowBlur = 0;
      poly2(c, [16, -2, 21, -13, 19, -1], "#c8e8a0", OUT);
      c.restore();
      poly2(c, [13, -5, 15, -9, 15, -4], "#c8e8a0", OUT);
      ooze(c, 20, -8, "#9aff6a", t2);
      poly2(c, [8, -5, 7, -10, 11, -6], "#7a7a8a", OUT);
      gEye(c, 12, -2, 1.7, P.e);
      line(c, 10, -4.5, 14, -3.5, OUT, 1.3);
    },
    mammoth(c, t2, P) {
      const st = Math.sin(t2 * 5) * 1.2, tr = Math.sin(t2 * 3) * 0.3;
      quad4(c, "#4a3828", st, [-10, -5, 4, 9], 6, 14, 5);
      eo(c, -2, 0, 14, 11, "#6a4c38", 2);
      // shaggy fur fringe
      for (let i = 0; i < 7; i++) poly2(c, [-14 + i * 4, 6, -12 + i * 4, 11, -10 + i * 4, 6], "#5a3c28", OUT);
      // hump spikes
      spikes(c, [[-8, -9, -0.4], [-3, -11, -0.1], [2, -10, 0.2]], "#c58bff", 4.5);
      eo(c, 11, -5, 8, 7.5, "#6a4c38", 1.9);
      eo(c, 6, -4, 4, 6, "#5a3c28", 1.4);
      // trunk
      c.save();
      c.translate(16, -2);
      c.rotate(tr);
      tailCurve(c, 0, 0, 4, 8, 1, 12, "#6a4c38", 3.4);
      c.restore();
      // tusks
      for (const o of [0, 1.5]) tailCurve(c, 14 + o, 1, 21 + o, 5, 21 + o, -4, "#f4efe2", 2);
      gEye(c, 12, -7, 1.9, P.e);
      line(c, 10, -10, 14, -9, OUT, 1.4);
    },
    apexAlpha(c, t2, P) {
      const sw = Math.sin(t2 * 4), pound = Math.max(0, Math.sin(t2 * 2)) * 2;
      for (const sd of [-1, 1]) limb(c, sd * 5, 6, sd * 7, 13, "#2a2230", 4.4);
      eo(c, 0, -1, 12, 11, "#3a3044", 2);
      ell(c, 0, 1, 7, 7, "#6a5a70");
      for (const sd of [-1, 1]) {
        limb3(c, sd * 10, -6, sd * 16, 2 - pound, sd * 15, 10, "#3a3044", 5);
        eo(c, sd * 15, 11, 4, 3, "#2a2230", 1.4);
      }
      // silver back stripe / spikes
      spikes(c, [[-6, -10, -0.5], [0, -12, 0], [6, -10, 0.5]], "#c58bff", 5);
      eo(c, 0, -13, 7.5, 6.5, "#3a3044", 1.8);
      eo(c, 0, -10.5, 5, 3.6, "#6a5a70", 1.2);
      line(c, -5, -16, 5, -16, OUT, 2.2);
      eyes2g(c, 0, -14, 2.8, 1.6, P.e, false);
      maw(c, 0, -9, 3.2, 1.8);
      crownG(c, 0, -19, 0.7);
      ooze(c, 3, -7, P.e, t2 + sw);
    },
    // AMPHIBIANS
    tadpole(c, t2, P) {
      IR.toad(c, t2, { ...P, tadpole: true });
    },
    newt(c, t2, P) {
      const st = Math.sin(t2 * 12) * 1.4, w = Math.sin(t2 * 6) * 2;
      tailCurve(c, -6, 8, -13, 8 + w, -18, 6 - w, "#e07a3a", 3);
      quad4(c, "#c05a2a", st, [-6, -2, 4, 8], 8, 13, 2);
      eo(c, 1, 8, 9, 4.6, "#e07a3a", 1.7);
      for (const [x, y] of [[-4, 6], [1, 5], [5, 7]]) circ(c, x, y, 1.2, "#2a1f33");
      eo(c, 11, 5, 5, 4, "#e07a3a", 1.5);
      eyes2g(c, 12, 3.5, 2, 1.5, P.e, false);
      line(c, 12, 7, 16, 6.5, OUT, 1);
    },
    toxicToad(c, t2, P) {
      IR.toad(c, t2, { ...P, tier: 1 });
    },
    spinyLizard(c, t2, P) {
      const run = Math.sin(t2 * 12) * 1.8, fr = 1 + Math.max(0, Math.sin(t2 * 3)) * 0.2;
      tailCurve(c, -4, 6, -14, 10, -18, 4, "#7a8a3a", 2.6);
      limb3(c, -2, 6, -4 + run, 10, -2 + run, 14, "#5a6a2a", 2.4);
      limb3(c, 2, 6, 4 - run, 10, 6 - run, 14, "#5a6a2a", 2.4);
      eo(c, 0, 1, 6, 8, "#7a8a3a", 1.7);
      ell(c, 1, 3, 3.4, 5, "#c8d08a");
      // frill
      c.save();
      c.translate(3, -9);
      c.scale(fr, fr);
      for (let i = 0; i < 7; i++) {
        const a = -2.9 + i * 0.45;
        poly2(c, [0, 0, Math.cos(a) * 11, Math.sin(a) * 10, Math.cos(a + 0.4) * 11, Math.sin(a + 0.4) * 10], i % 2 ? "#e07a3a" : "#d84a6a", OUT);
      }
      c.restore();
      eo(c, 4, -9, 5.5, 4.6, "#7a8a3a", 1.6);
      maw(c, 8, -7, 2.4, 1.6);
      gEye(c, 4, -11, 1.6, P.e);
      limb(c, 3, -2, 8, 1, "#5a6a2a", 1.6);
    },
    axolotl(c, t2, P) {
      const w = Math.sin(t2 * 5) * 0.4;
      tailCurve(c, -6, 6, -14, 4, -17, -1 + w * 4, "#e8a0d0", 4);
      quad4(c, "#c880b0", Math.sin(t2 * 10), [-5, -1, 4, 8], 8, 13, 2.2);
      eo(c, 0, 6, 9, 5.5, "#e8a0d0", 1.7);
      ell(c, 0, 8, 6, 2.5, "#f8c8e0");
      eo(c, 10, 0, 8, 6.5, "#e8a0d0", 1.8);
      // external gills
      for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) {
        c.save();
        c.translate(10 + sd * 6, -3);
        c.rotate(sd * (0.4 + i * 0.5) - Math.PI / 2 + w * 0.3);
        poly2(c, [0, -1, 7, 0, 0, 1], "#b06bff", OUT);
        c.restore();
      }
      eyes2g(c, 10, -1, 3.4, 1.6, P.e, false);
      c.beginPath();
      c.arc(10, 2, 3, 0.2, Math.PI - 0.2);
      c.strokeStyle = OUT;
      c.lineWidth = 1.1;
      c.stroke();
      ooze(c, 2, 11, "#c9ff4a", t2);
    },
    marshMonitor(c, t2, P) {
      const st = Math.sin(t2 * 6) * 1.4, jw = Math.abs(Math.sin(t2 * 2)) * 2;
      tailCurve(c, -10, 6, -20, 10, -22, 2, "#4a5a3a", 5);
      for (const [x, y] of [[-16, 6], [-20, 5]]) poly2(c, [x - 2, y, x, y - 3, x + 2, y], "#7a8a5a", OUT);
      quad4(c, "#334028", st, [-9, -4, 5, 10], 6, 14, 4);
      eo(c, -1, 3, 13, 8, "#4a5a3a", 1.9);
      for (let i = 0; i < 4; i++) for (let k = 0; k < 2; k++) eo(c, -9 + i * 5, -2 + k * 3, 2, 1.4, "#5f7048", 0.8);
      ell(c, 0, 7, 9, 3, "#9aa078");
      // long snout head
      eo(c, 13, -1, 7, 5.5, "#4a5a3a", 1.7);
      poly2(c, [15, -4, 25, -2, 24, 0, 15, 1], "#4a5a3a", OUT);
      poly2(c, [15, 2, 24, 1 + jw, 23, 3 + jw, 15, 4], "#5f7048", OUT);
      teeth(c, 16, 24, 0, 5, 1.6);
      gEye(c, 12, -3, 2, P.e);
      line(c, 10, -5.5, 15, -5, OUT, 1.4);
      ooze(c, 22, 3, P.e, t2);
    },
    swampGolem(c, t2, P) {
      const sw = Math.sin(t2 * 3);
      for (const sd of [-1, 1]) limb(c, sd * 6, 7, sd * 7, 14, "#3a4a2a", 5);
      eo(c, 0, 0, 13, 12, "#4a5a34", 2);
      // mud drips + moss
      for (const [x, y] of [[-8, 6], [5, 8], [9, -2]]) ooze(c, x, y, "#6a5030", t2 + x);
      for (const [x, y, r] of [[-6, -6, 4], [4, -9, 4.5], [9, -3, 3]]) eo(c, x, y, r, r * 0.6, "#6a9a3a", 1);
      for (const sd of [-1, 1]) {
        limb3(c, sd * 12, -3, sd * 17, 3 + sw * sd, sd * 16, 10, "#4a5a34", 4.4);
        eo(c, sd * 16, 11, 4, 3.4, "#3a4a2a", 1.4);
      }
      // lily pad hat with flower
      eo(c, 0, -14, 9, 3, "#5f9a3a", 1.4);
      c.save();
      c.shadowColor = "#d18bff";
      c.shadowBlur = 0;
      for (let i = 0; i < 5; i++) {
        const a = i / 5 * TAU3;
        circ(c, 2 + Math.cos(a) * 2, -16 + Math.sin(a) * 1.4, 1.6, "#d18bff");
      }
      c.restore();
      circ(c, 2, -16, 1, "#ffd75a");
      eyes2g(c, 0, -4, 4, 2.2, P.e);
      maw(c, 0, 3, 5, 2.4);
    },
    // ARACHNIDS
    spiderling(c, t2, P) {
      IR.spider(c, t2, { ...P, tier: 0, mark: true });
    },
    silkSwarmer(c, t2, P) {
      const st = Math.sin(t2 * 14) * 1.3;
      for (let i = 0; i < 4; i++) {
        const ph = i % 2 ? st : -st;
        limb3(c, 0, 4, -9 - i, -1 + i * 3 + ph, -12 - i, 12, "#c8c0d0", 1.3);
        limb3(c, 0, 4, 9 + i, -1 + i * 3 - ph, 12 + i, 12, "#c8c0d0", 1.3);
      }
      // fluffy body
      for (let i = 0; i < 9; i++) {
        const a = i / 9 * TAU3;
        circ(c, Math.cos(a) * 8, 1 + Math.sin(a) * 7, 4, "#f4f0f8");
      }
      eo(c, 0, 1, 9, 8, "#f4f0f8", 1.6);
      for (let i = 0; i < 9; i++) {
        const a = i / 9 * TAU3;
        c.beginPath();
        c.arc(Math.cos(a) * 8, 1 + Math.sin(a) * 7, 4, a - 1, a + 1);
        c.strokeStyle = OUT;
        c.lineWidth = 1.4;
        c.stroke();
      }
      for (const [x, y, r] of [[-3, -1, 2], [3, -1, 2], [-5, 2.5, 1.2], [0, 2, 1.2], [5, 2.5, 1.2]]) gEye(c, x, y, r, P.e);
      poly2(c, [-1.5, 6, 0, 9, 1.5, 6], "#c9ff4a", OUT);
    },
    voidScorpion(c, t2, P) {
      IR.spider(c, t2, { ...P, tier: 1, scorpion: true });
    },
    chitinStalker(c, t2, P) {
      const st = Math.sin(t2 * 6) * 1.5;
      for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) limb3(c, sd * 2, 2 + i * 2, sd * (10 + i * 3), -8 + i * 4 + (sd * st), sd * (13 + i * 3), 14, P.d, 1.4);
      eo(c, -5, 2, 8, 5, P.b, 1.7);
      for (let i = 0; i < 3; i++) line(c, -10 + i * 3.5, -1, -10 + i * 3.5, 5, P.d, 1);
      // upright thorax + scythe arms (mantis-like)
      limb(c, 2, 0, 5, -9, P.b, 4);
      eo(c, 6, -13, 5, 4.4, P.b, 1.6);
      for (const [x, r] of [[4.5, 1.5], [7.5, 1.5]]) gEye(c, x, -14, r, P.e);
      for (const sd of [-1, 1]) line(c, 5 + sd * 2, -17, 4 + sd * 5, -23, OUT, 1);
      for (const k of [0, 1]) {
        const a = Math.sin(t2 * 3 + k) * 0.25;
        c.save();
        c.translate(5, -7);
        c.rotate(a + k * 0.3);
        limb(c, 0, 0, 8, -2, P.b, 2.2);
        poly2(c, [7, -3, 13, -11, 10, -2], "#e8dff0", OUT);
        c.restore();
      }
    },
    webWeaver(c, t2, P) {
      // web backdrop
      c.save();
      c.globalAlpha = 0.55;
      c.strokeStyle = "#e8e0f0";
      c.lineWidth = 0.7;
      for (let i = 0; i < 8; i++) {
        const a = i / 8 * TAU3;
        line(c, 0, -12, Math.cos(a) * 15, -12 + Math.sin(a) * 15, "#e8e0f0", 0.7);
      }
      for (const r of [5, 9, 13]) {
        c.beginPath();
        for (let i = 0; i <= 8; i++) {
          const a = i / 8 * TAU3;
          i ? c.lineTo(Math.cos(a) * r, -12 + Math.sin(a) * r) : c.moveTo(Math.cos(a) * r, -12 + Math.sin(a) * r);
        }
        c.stroke();
      }
      c.restore();
      const dn = Math.sin(t2 * 2) * 2;
      line(c, 0, -12, 0, -2 + dn, "#f4f0f8", 0.9);
      c.save();
      c.translate(0, 4 + dn);
      c.rotate(Math.PI);
      for (let i = 0; i < 4; i++) {
        const k = Math.sin(t2 * 6 + i) * 1;
        limb3(c, 0, 0, -8, -4 + i * 3 + k, -10, -1 + i * 3, P.d, 1.3);
        limb3(c, 0, 0, 8, -4 + i * 3 - k, 10, -1 + i * 3, P.d, 1.3);
      }
      eo(c, 0, 5, 7, 6, P.b, 1.7);
      poly2(c, [0, 2, 2, 5, 0, 8, -2, 5], "#ff5a8a", OUT);
      eo(c, 0, -3, 4.6, 4, P.b, 1.5);
      c.restore();
      for (const [x, y, r] of [[-1.6, 6.5 + dn, 1.3], [1.6, 6.5 + dn, 1.3], [0, 8.5 + dn, 1]]) gEye(c, x, y, r, P.e);
    },
    matriarch(c, t2, P) {
      const st = Math.sin(t2 * 6) * 1.4;
      for (let i = 0; i < 4; i++) {
        const ph = i % 2 ? st : -st;
        limb3(c, 2, 2, -12 - i * 1.5, -8 + i * 4 + ph, -16 - i, 13, P.d, 2.2);
        limb3(c, 2, 2, 14 + i * 1.5, -8 + i * 4 - ph, 18 + i, 13, P.d, 2.2);
      }
      // huge abdomen with skull marking
      eo(c, -6, -2, 13, 11, P.b, 2);
      ell(c, -10, -7, 4, 2.4, P.l);
      c.save();
      c.shadowColor = P.e;
      c.shadowBlur = 0;
      eo(c, -6, -2, 4.4, 4, "#c9ff4a", 1.2);
      c.restore();
      circ(c, -7.5, -2.5, 1.1, OUT);
      circ(c, -4.5, -2.5, 1.1, OUT);
      line(c, -6, 0, -6, 2, OUT, 1);
      // eggs carried on back
      for (const [x, y] of [[-14, -10], [-10, -13], [-5, -13], [-1, -10]]) eo(c, x, y, 2.6, 2.2, "#e8dff0", 1);
      eo(c, 8, 4, 7.5, 6.5, P.b, 1.8);
      for (const [x, y, r] of [[6, 1, 1.9], [10, 1, 1.9], [5, 4, 1.3], [11, 4, 1.3], [8, -1.5, 1.2]]) gEye(c, x, y, r, P.e);
      for (const sd of [-1, 1]) tailCurve(c, 8 + sd * 2, 8, 8 + sd * 3, 12, 8 + sd * 1, 13, "#e8dff0", 1.6);
      crownG(c, 8, -2, 0.8);
    },
    hiveColossus(c, t2, P) {
      const sw = Math.sin(t2 * 3);
      for (const sd of [-1, 1]) limb(c, sd * 6, 8, sd * 7, 14, "#4a3a3a", 5);
      // rocky hive body
      c.beginPath();
      c.moveTo(-13, 10);
      c.quadraticCurveTo(-15, -12, 0, -18);
      c.quadraticCurveTo(15, -12, 13, 10);
      c.closePath();
      c.fillStyle = "#6a5a50";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 2;
      c.stroke();
      for (let i = 0; i < 4; i++) {
        c.beginPath();
        c.ellipse(0, -12 + i * 6, 11 - Math.abs(i - 1.5) * 1.6, 1.8, 0, 0, Math.PI);
        c.strokeStyle = "#4a3a32";
        c.lineWidth = 1;
        c.stroke();
      }
      // holes with glowing eyes
      for (const [x, y] of [[-6, -6], [6, -8], [-7, 4], [7, 3], [0, -13]]) {
        eo(c, x, y, 2.6, 2.2, "#1a0b22", 1);
        circ(c, x, y, 1, P.e);
      }
      // spiderlings crawling out
      for (let i = 0; i < 2; i++) {
        const k = (t2 * 0.5 + i * 0.5) % 1, x = (i ? 7 : -6) + (i ? 1 : -1) * k * 8, y = (i ? 3 : -6) + k * 10;
        circ(c, x, y, 1.8, P.b);
        for (const sd of [-1, 1]) line(c, x, y, x + sd * 2.5, y + 1.5, OUT, 0.6);
      }
      for (const sd of [-1, 1]) {
        limb3(c, sd * 12, -2, sd * 17, 4 + sw * sd, sd * 16, 10, "#6a5a50", 4.6);
        eo(c, sd * 16, 11, 4, 3.4, "#4a3a32", 1.4);
      }
      eyes2g(c, 0, -2, 3.4, 2.2, P.e);
      maw(c, 0, 5, 4, 2);
    },
    // FLORA
    rottingSprout(c, t2, P) {
      IR.plant(c, t2, { ...P, tier: 0 });
    },
    toxicSpore(c, t2, P) {
      const b = Math.abs(Math.sin(t2 * 5)) * 1.5;
      for (const sd of [-1, 1]) eo(c, sd * 4, 13, 2.8, 1.8, "#c8b8a0", 1.1);
      eo(c, 0, 6 - b * 0.3, 6.5, 7, "#e8dcc0", 1.7);
      eyes2g(c, 0, 5, 2.5, 1.6, P.e);
      teeth(c, -2, 2, 8.6, 2, 1.4);
      c.save();
      c.translate(0, -b);
      c.beginPath();
      c.moveTo(-14, -2);
      c.quadraticCurveTo(-13, -17, 0, -17);
      c.quadraticCurveTo(13, -17, 14, -2);
      c.quadraticCurveTo(0, 2, -14, -2);
      c.closePath();
      c.fillStyle = "#8a4ab8";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 1.9;
      c.stroke();
      for (const [x, y, r] of [[-7, -9, 2.4], [3, -13, 2], [8, -7, 1.8], [-2, -6, 1.4]]) circ(c, x, y, r, "#c9ff4a");
      c.restore();
      for (let i = 0; i < 3; i++) {
        const k = (t2 * 0.6 + i / 3) % 1;
        c.globalAlpha = (1 - k) * 0.8;
        circ(c, (i - 1) * 8 + Math.sin(k * 6) * 2, -16 - k * 10, 1.4 + k * 1.6, "#c9ff4a");
      }
      c.globalAlpha = 1;
    },
    brambleImp(c, t2, P) {
      const hop = Math.abs(Math.sin(t2 * 8)) * 1.5;
      c.save();
      c.translate(0, -hop);
      for (const sd of [-1, 1]) limb(c, sd * 3, 6, sd * 4, 13, "#5a3f2a", 2.2);
      tailCurve(c, -5, 6, -12, 6, -13, -1, "#5a3f2a", 1.6);
      poly2(c, [-15, -1, -12, -5, -11, 0], "#6a8a4a", OUT);
      eo(c, 0, 2, 7, 7, "#5a3f2a", 1.8);
      spikes(c, [[-6, -1, -1], [6, 0, 1], [-4, 6, -2.2], [4, 6, 2.2]], "#a6c47a", 3);
      eo(c, 0, -8, 7.5, 6.5, "#6a4a32", 1.8);
      for (const sd of [-1, 1]) {
        c.save();
        c.translate(sd * 7, -10);
        c.rotate(sd * 0.9);
        c.beginPath();
        c.moveTo(0, 0);
        c.quadraticCurveTo(4, -5, 0, -10);
        c.quadraticCurveTo(-4, -5, 0, 0);
        c.fillStyle = "#6a8a4a";
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.2;
        c.stroke();
        c.restore();
      }
      eyes2g(c, 0, -8, 2.8, 1.7, P.e);
      c.beginPath();
      c.moveTo(-3, -4);
      c.quadraticCurveTo(0, -2, 3, -4);
      c.strokeStyle = OUT;
      c.lineWidth = 1.2;
      c.stroke();
      poly2(c, [-1.5, -3.6, -0.6, -2, 0.3, -3.4], "#f4efe2");
      c.restore();
    },
    thornVine(c, t2, P) {
      const sw = Math.sin(t2 * 2.5) * 3, snap = Math.abs(Math.sin(t2 * 3)) * 0.4;
      eo(c, 0, 12, 10, 3, "#4a3828", 1.4);
      tailCurve(c, 0, 12, -8 + sw * 0.5, 0, 2 + sw, -8, "#4a6a2a", 3);
      for (const [x, y, a] of [[-4, 4, -1.4], [-4, -2, 1.3], [0, -5, -1.2]]) {
        c.save();
        c.translate(x, y);
        c.rotate(a);
        poly2(c, [-1, 0, 1, 0, 0, -4], "#c8a06a", OUT);
        c.restore();
      }
      for (const sd of [-1, 1]) {
        c.save();
        c.translate(-2, 6);
        c.rotate(sd * 0.9);
        eo(c, 0, -5, 2.6, 5, "#6a9a3a", 1.2);
        c.restore();
      }
      // flytrap head
      c.save();
      c.translate(2 + sw, -10);
      c.rotate(0.2);
      for (const sd of [-1, 1]) {
        c.save();
        c.rotate(sd * (0.25 + snap));
        c.beginPath();
        c.ellipse(5, 0, 8, 5, 0, sd > 0 ? 0 : Math.PI, sd > 0 ? Math.PI : TAU3);
        c.closePath();
        c.fillStyle = sd > 0 ? "#6a9a3a" : "#7ab84a";
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.5;
        c.stroke();
        for (let i = 0; i < 4; i++) {
          const x = 0 + i * 3.2;
          poly2(c, [x, 0, x + 1.2, 0, x + 0.6, sd * 3], "#f4efe2", OUT);
        }
        c.restore();
      }
      ell(c, 6, 0, 4, 1.4 + snap * 3, "#d84a6a");
      c.restore();
      gEye(c, 2 + sw, -14, 1.7, P.e);
    },
    corruptedBulb(c, t2, P) {
      IR.plant(c, t2, { ...P, tier: 1 });
    },
    fungusGolem(c, t2, P) {
      const sw = Math.sin(t2 * 3);
      for (const sd of [-1, 1]) limb(c, sd * 5, 7, sd * 6, 14, "#c8b898", 4.6);
      eo(c, 0, 2, 10, 10, "#e0d0b0", 1.9);
      for (const [x, y] of [[-5, 6], [4, 8]]) eo(c, x, y, 2.4, 1.6, "#8a4ab8", 0.9);
      for (const sd of [-1, 1]) {
        limb3(c, sd * 9, -2, sd * 15, 3 + sw * sd, sd * 14, 9, "#e0d0b0", 4);
        // small mushrooms on shoulders
        c.beginPath();
        c.ellipse(sd * 10, -6, 4, 3, 0, Math.PI, 0);
        c.closePath();
        c.fillStyle = "#c9ff4a";
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.1;
        c.stroke();
      }
      // big cap head
      c.beginPath();
      c.moveTo(-16, -8);
      c.quadraticCurveTo(-15, -24, 0, -24);
      c.quadraticCurveTo(15, -24, 16, -8);
      c.quadraticCurveTo(0, -5, -16, -8);
      c.closePath();
      c.fillStyle = "#6a3a9a";
      c.fill();
      c.strokeStyle = OUT;
      c.lineWidth = 2;
      c.stroke();
      for (const [x, y, r] of [[-8, -15, 2.6], [2, -20, 2.2], [9, -13, 2], [-2, -12, 1.6]]) circ(c, x, y, r, "#e8dff0");
      for (let i = 0; i < 6; i++) line(c, -12 + i * 4.8, -7.5, -11 + i * 4.8, -5.5, "#8a6a5a", 0.8);
      eyes2g(c, 0, -2, 3.2, 2, P.e);
      maw(c, 0, 3, 3.5, 1.8);
    },
    treant(c, t2, P) {
      IR.plant(c, t2, { ...P, tier: 2 });
    }
  };
  // race, label, [5 monsters], [2 mid bosses], super dragon
  var INF_RACES = [
    ["zombies", "Infected Zombies", [["Rot Slime", "rotSlime"], ["Plague Wisp", "plagueWisp"], ["Shambling Kid", "shamblingKid"], ["Blight Husk", "blightHusk"], ["Crypt Golem", "cryptGolem"]], [["Dark Abomination", "abomination"], ["Undead Titan", "undeadTitan"]],
      ["Plague Dragon", { b: "#7a9a6a", l: "#2a1a30", d: "#3a4a34", w: "#4a5a44", e: "#9aff6a", wing: "bone", horns: "curl", skull: true, ribs: true }]],
    ["ants", "Infected Ants", [["Acid Larva", "acidLarva"], ["Void Drone", "voidDrone"], ["Soldier Ant", "soldierAnt"], ["Spiky Swarmer", "spikySwarmer"], ["Pincer Guard", "pincerGuard"]], [["Carapace Golem", "carapaceGolem"], ["Queen Sentinel", "queenSentinel"]],
      ["Brood Dragon", { b: "#7a4fc0", l: "#b08ae6", d: "#45266e", e: "#c9ff4a", wing: "insect", wing2: "insect", horns: "antenna", segments: true, eyes6: true, tailTip: "stinger" }]],
    ["fish", "Infected Deep Fish", [["Blight Jelly", "blightJelly"], ["Mutated Puffer", "puffer"], ["Corrupted Angler", "angler"], ["Mutated Eel", "eel"], ["Deep Kraken", "kraken"]], [["Leviathan Maw", "leviathan"], ["Abyssal Siren", "siren"]],
      ["Abyssal Sea Dragon", { b: "#3a6ab8", l: "#8ac8e8", d: "#1a3a70", w: "#2a5a9a", e: "#c58bff", wing: "fin", horns: "crest", gills: true }]],
    ["worms", "Infected Worms", [["Slime Maggot", "slimeMaggot"], ["Burrowing Grub", "grub"], ["Toxic Crawler", "toxicCrawler"], ["Void Maw", "voidMaw"], ["Spiked Leech", "leech"]], [["Tunnel Horror", "tunnelHorror"], ["Colossus Worm", "colossusWorm"]],
      ["Underworld Dragon", { b: "#6a5048", l: "#a8887a", d: "#3a2a24", w: "#5a4a48", e: "#b06bff", wing: "rock", horns: "rock", plates: true, heavy: true }]],
    ["birds", "Infected Birds", [["Shadow Chick", "shadowChick"], ["Thorn Crow", "thornCrow"], ["Void Raven", "voidRaven"], ["Plague Vulture", "vulture"], ["Sky Harpy", "harpy"]], [["Totem Golem", "totemGolem"], ["Storm Sovereign", "stormSovereign"]],
      ["Skyfall Dragon", { b: "#4a7ad0", l: "#c8dcf8", d: "#2a4a90", w: "#3a5ab0", e: "#e8d0ff", k: "#e8b04a", wing: "feather", wing2: "feather", horns: "crest", snout: "beak" }]],
    ["dragons", "Infected Dragons", [["Hatchling Drake", "hatchling"], ["Ash Whelp", "ashWhelp"], ["Spiked Wyvern", "wyvern"], ["Shadow Basilisk", "basilisk"], ["Horned Terror", "hornedTerror"]], [["Obsidian Dragon", "obsidian"], ["Abyssal Wyrm", "abyssalWyrm"]],
      ["Apocalypse Dragon", { b: "#3a1a5a", l: "#8a4ad0", d: "#1a0a2a", w: "#2a0f45", e: "#ff5ad0", a: "#ff8ae0", wing: "bat", wing2: "bat", horns: "many", W: 1.25 }]],
    ["beasts", "Infected Wild Beasts", [["Blight Pup", "blightPup"], ["Thorn Boar", "thornBoar"], ["Infected Wolf", "infectedWolf"], ["Spiky Bear", "spikyBear"], ["Venom Rhino", "venomRhino"]], [["Dread Mammoth", "mammoth"], ["Apex Alpha", "apexAlpha"]],
      ["Feral Behemoth Dragon", { b: "#7a5a48", l: "#b8987a", d: "#4a3428", w: "#5a4034", m: "#3a2a20", e: "#c58bff", wing: "stub", horns: "curl", heavy: true, fur: true, mane: true, tusk: true }]],
    ["amphibians", "Infected Amphibians", [["Mire Tadpole", "tadpole"], ["Blighted Newt", "newt"], ["Toxic Toad", "toxicToad"], ["Spiny Lizard", "spinyLizard"], ["Acid Salamander", "axolotl"]], [["Marsh Monitor", "marshMonitor"], ["Swamp Golem", "swampGolem"]],
      ["Hydra Swamp Dragon", { b: "#4a7a4a", l: "#9ac47a", d: "#2a4a2a", w: "#3a5a34", e: "#d18bff", wing: "fin", W: 0.8, horns: "default", heads: [[-7, -9, -0.35, 0.8], [4, -14, 0, 0.95], [13, -6, 0.35, 0.8]] }]],
    ["arachnids", "Infected Arachnids", [["Venom Spiderling", "spiderling"], ["Silk Swarmer", "silkSwarmer"], ["Void Scorpion", "voidScorpion"], ["Chitin Stalker", "chitinStalker"], ["Web Weaver", "webWeaver"]], [["Brood Matriarch", "matriarch"], ["Hive Colossus", "hiveColossus"]],
      ["Venom-Scale Dragon", { b: "#4a2f6a", l: "#9c7ac6", d: "#24163a", w: "#3a2452", e: "#c9ff4a", wing: "web", horns: "default", eyes6: true, spiderLegs: true, tailTip: "stinger" }]],
    ["flora", "Infected Flora", [["Rotting Sprout", "rottingSprout"], ["Toxic Spore", "toxicSpore"], ["Bramble Imp", "brambleImp"], ["Thorn Vine", "thornVine"], ["Corrupted Bulb", "corruptedBulb"]], [["Fungus Golem", "fungusGolem"], ["Tangled Treant", "treant"]],
      ["Thorn Dragon", { b: "#4a6a3a", l: "#a6c47a", d: "#5a3f2a", w: "#3a5a2a", e: "#d18bff", wing: "leaf", horns: "antler", vines: true, tailTip: "leaf" }]]
  ];
  var INF_IDS = [];
  function registerInfected() {
    for (const [race, , mons, mids, [dname, kit]] of INF_RACES) {
      const P = RACE_PAL[race];
      mons.forEach(([name, fn], i) => {
        const id = `inf_${race}_${i}`;
        MONSTERS[id] = { id, name, hp: [1.1, 1.25, 1.45, 1.7, 2][i], speed: [80, 72, 66, 58, 52][i], size: 12 + i * 0.6, weight: 1, gold: 2, stones: 0, role: "monster" };
        MON[id] = (c, t2) => NM[fn](c, t2, P);
        INF_IDS.push(id);
      });
      mids.forEach(([name, fn], j) => {
        const id = `inf_${race}_mid${j}`;
        MONSTERS[id] = { id, name, hp: 21, speed: 38, size: 22, weight: 10, gold: 30, stones: 1, boss: true, role: "mid", armor: 0.15 };
        MON[id] = (c, t2) => NM[fn](c, t2, P);
        INF_IDS.push(id);
      });
      const id = `inf_${race}_dragon`, K = { ...P, ...kit };
      MONSTERS[id] = { id, name: dname, hp: 23, speed: 34, size: 30, weight: 20, gold: 80, stones: 3, boss: true, role: "dragon", armor: 0.15 };
      MON[id] = (c, t2) => superDragon(c, t2, K, K);
      INF_IDS.push(id);
    }
  }
  // Dark-power look for After Annihilation monsters. The void vortex, shadow flames, glow outline and
  // violet veins are baked once per monster type into a few small animation frames (cropped tight);
  // the monster itself is still drawn live, so its own animation stays smooth.
  function corruptSeed(n) {
    const x = Math.sin(n * 127.1) * 43758.5;
    return x - Math.floor(x);
  }
  var CORR_N = 12, CORR_P = Math.PI / 2, CORR_K = 2, CORR_CACHE = /* @__PURE__ */ new Map();
  function corrCanvas(w, h) {
    const k = document.createElement("canvas");
    k.width = Math.ceil(w);
    k.height = Math.ceil(h);
    return k;
  }
  function corrBox(def) {
    const sz = def.size, boss = !!def.boss, R = sz * (boss ? 1.7 : 1.55);
    const W = Math.max(2.4 * R, sz * 3.6), top = -Math.max(1.75 * R + sz * 0.35, sz * 2.1), bot = sz * 1.45;
    const vW = sz * 3.2, vTop = -sz * 2, vBot = sz * 1.2;
    return { R, W, top, bot, vW, vTop, vBot };
  }
  function corrFrame(type, f) {
    let e = CORR_CACHE.get(type);
    if (!e) {
      // keep the cache small: drop the type unused the longest
      if (CORR_CACHE.size >= 24) {
        const old = CORR_CACHE.keys().next().value;
        for (const bm of [...CORR_CACHE.get(old).back, ...CORR_CACHE.get(old).vein]) bm?.close?.();
        CORR_CACHE.delete(old);
      }
      e = { back: [], vein: [] };
    } else CORR_CACHE.delete(type);
    CORR_CACHE.set(type, e);
    if (e.back[f]) return e;
    const def = MONSTERS[type], boss = !!def.boss, sz = def.size, K = CORR_K, h = boss ? 1.5 : 3, t = f / CORR_N * CORR_P;
    const B = corrBox(def), R = B.R, cx = 0, cy = -sz * 0.35, seed = type.length * 31 + type.charCodeAt(4) + type.charCodeAt(type.length - 1);
    // the monster at its hop's top, moved down to stand on the anchor (0, 0)
    const hx = (Math.PI / 2 - t * 8) / 0.05, mon = (cv, x0, y0, w, hh) => {
      const k = corrCanvas(w * K, hh * K), a = k.getContext("2d");
      a.setTransform(K, 0, 0, K, -x0 * K, -y0 * K);
      a.translate(-hx, h);
      drawMonster(a, type, hx, 0, 1, t, false, false, false);
      return k;
    };
    // back layer: vortex, flames, ground pool and the glowing silhouette
    const bk = corrCanvas(B.W * K, (B.bot - B.top) * K), c = bk.getContext("2d");
    c.setTransform(K, 0, 0, K, B.W / 2 * K, -B.top * K);
    const vg = c.createRadialGradient(cx, cy, R * 0.1, cx, cy, R);
    vg.addColorStop(0, "rgba(60,20,110,.42)");
    vg.addColorStop(0.55, "rgba(70,25,140,.38)");
    vg.addColorStop(0.85, "rgba(140,70,230,.3)");
    vg.addColorStop(1, "rgba(110,40,200,0)");
    c.fillStyle = vg;
    c.beginPath();
    c.ellipse(cx, cy, R, R * 0.92, 0, 0, Math.PI * 2);
    c.fill();
    c.lineCap = "round";
    for (let i = 0; i < 4; i++) {
      const a0 = t * 2 + i * Math.PI / 2;
      c.beginPath();
      for (let k = 0; k <= 12; k++) {
        const u = k / 12, ang = a0 + u * 2.4, rr = R * (0.95 - u * 0.6);
        const px = cx + Math.cos(ang) * rr, py = cy + Math.sin(ang) * rr * 0.92;
        k ? c.lineTo(px, py) : c.moveTo(px, py);
      }
      c.strokeStyle = i % 2 ? "rgba(190,130,255,.6)" : "rgba(120,60,210,.5)";
      c.lineWidth = boss ? 3 : 2.2;
      c.stroke();
    }
    for (let i = 0; i < (boss ? 7 : 5); i++) {
      const u = (i + 0.5) / (boss ? 7 : 5) - 0.5, fx = cx + u * R * 1.5;
      const hgt = R * (0.9 + corruptSeed(seed + i * 3) * 0.6) * (1 - Math.abs(u) * 0.8), sw = Math.sin(t * 4 + i * 1.7) * sz * 0.25;
      const fg = c.createLinearGradient(0, cy + sz * 0.4, 0, cy - hgt);
      fg.addColorStop(0, "rgba(60,15,110,.5)");
      fg.addColorStop(0.6, "rgba(110,50,200,.3)");
      fg.addColorStop(1, "rgba(150,80,255,0)");
      c.fillStyle = fg;
      c.beginPath();
      c.moveTo(fx - sz * 0.32, cy + sz * 0.4);
      c.quadraticCurveTo(fx - sz * 0.4 + sw, cy - hgt * 0.5, fx + sw * 1.4, cy - hgt);
      c.quadraticCurveTo(fx + sz * 0.4 + sw, cy - hgt * 0.5, fx + sz * 0.32, cy + sz * 0.4);
      c.fill();
    }
    c.globalAlpha = 0.85;
    ell(c, 0, sz * 0.9, sz * 1.25, sz * 0.4, "rgba(40,10,70,.45)");
    c.globalAlpha = 1;
    const o = boss ? 1.1 : 1.13, sil = mon(null, -B.W / 2, B.top, B.W, B.bot - B.top), si = sil.getContext("2d");
    si.setTransform(1, 0, 0, 1, 0, 0);
    si.globalCompositeOperation = "source-in";
    si.fillStyle = "#7a2cff";
    si.fillRect(0, 0, sil.width, sil.height);
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.shadowColor = "#9b4dff";
    c.shadowBlur = (boss ? 18 : 12) * K / 2;
    // scale the silhouette by o around the monster's middle
    const ax = B.W / 2 * K, ay = (-B.top - sz * 0.4) * K;
    c.globalAlpha = 0.9;
    c.drawImage(sil, ax - ax * o, ay - ay * o, sil.width * o, sil.height * o);
    c.globalAlpha = 1;
    // front layer: dark tint and violet veins, kept only where the monster is
    const vn = mon(null, -B.vW / 2, B.vTop, B.vW, B.vBot - B.vTop), body = corrCanvas(vn.width, vn.height);
    body.getContext("2d").drawImage(vn, 0, 0);
    const v = vn.getContext("2d");
    v.setTransform(1, 0, 0, 1, 0, 0);
    v.clearRect(0, 0, vn.width, vn.height);
    v.setTransform(K, 0, 0, K, B.vW / 2 * K, -B.vTop * K);
    const gr = v.createLinearGradient(0, -sz * 1.4, 0, sz);
    gr.addColorStop(0, "rgba(40,10,70,0)");
    gr.addColorStop(1, "rgba(20,0,40,.08)");
    v.fillStyle = gr;
    v.fillRect(-B.vW / 2, B.vTop, B.vW, B.vBot - B.vTop);
    v.shadowColor = "#b06bff";
    v.shadowBlur = 5;
    v.lineCap = "round";
    for (let i = 0; i < (boss ? 5 : 3); i++) {
      const r = (k) => corruptSeed(seed * 13 + i * 7 + k);
      let x = (r(1) - 0.5) * sz * 1.1, y = -sz * 0.9 + r(2) * sz * 1.1;
      v.beginPath();
      v.moveTo(x, y);
      for (let j = 0; j < 4; j++) {
        x += (r(3 + j) - 0.5) * sz * 0.55;
        y += r(9 + j) * sz * 0.24;
        v.lineTo(x, y);
      }
      v.strokeStyle = `rgba(200,150,255,${0.55 + Math.sin(f / CORR_N * TAU3 + i) * 0.3})`;
      v.lineWidth = boss ? 1.6 : 1.1;
      v.stroke();
    }
    v.setTransform(1, 0, 0, 1, 0, 0);
    v.shadowBlur = 0;
    v.globalCompositeOperation = "destination-in";
    v.drawImage(body, 0, 0);
    e.back[f] = bk;
    e.vein[f] = vn;
    if (typeof createImageBitmap === "function") {
      createImageBitmap(bk).then((bm) => e.back[f] = bm, () => 0);
      createImageBitmap(vn).then((bm) => e.vein[f] = bm, () => 0);
    }
    return e;
  }
  function drawCorrupt(c, m, t2, flash, slowed, stunned) {
    const def = MONSTERS[m.type];
    if (!MON[m.type]) return drawMonster(c, m.type, m.x, m.y, m.dir, t2, flash, slowed, stunned);
    const boss = !!def.boss, sz = def.size, B = corrBox(def), R = B.R, cx = m.x, cy = m.y - sz * 0.35;
    const f = Math.floor((t2 % CORR_P + CORR_P) % CORR_P / CORR_P * CORR_N) % CORR_N, e = corrFrame(m.type, f);
    const hop = Math.abs(Math.sin(t2 * 8 + m.x * 0.05)) * (boss ? 1.5 : 3);
    c.save();
    c.translate(m.x, m.y);
    if (m.dir < 0) c.scale(-1, 1);
    c.drawImage(e.back[f], -B.W / 2, B.top - hop, B.W, B.bot - B.top);
    c.restore();
    drawMonster(c, m.type, m.x, m.y, m.dir, t2, flash, slowed, stunned);
    c.save();
    c.translate(m.x, m.y);
    if (m.dir < 0) c.scale(-1, 1);
    c.drawImage(e.vein[f], -B.vW / 2, B.vTop - hop, B.vW, B.vBot - B.vTop);
    c.restore();
    // dark motes and orbiting shards, drawn live
    for (let i = 0; i < 3; i++) {
      const k = (t2 * 0.7 + i / 3 + corruptSeed(m.id + i)) % 1;
      c.globalAlpha = (1 - k) * 0.9;
      circ(c, cx + (corruptSeed(m.id * 3 + i) - 0.5) * R * 1.4, cy + sz * 0.5 - k * R * 1.6, 1.5 + (i % 2), i % 2 ? "#c58bff" : "#5a1fb0");
    }
    c.globalAlpha = 1;
    for (let i = 0; i < (boss ? 3 : 2); i++) {
      const ang = t2 * 2.2 + i * Math.PI * 2 / (boss ? 3 : 2), ox = cx + Math.cos(ang) * R * 0.95, oy = cy + Math.sin(ang) * R * 0.35;
      if (Math.sin(ang) < 0) continue;
      poly2(c, [ox, oy - 3.5, ox + 2.2, oy, ox, oy + 3.5, ox - 2.2, oy], "#1a0630", "#b06bff");
    }
  }
  registerInfected();
  function drawProj(c, kind, x, y, ang, t2, col) {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    c.shadowColor = col;
    c.shadowBlur = 8;
    switch (kind) {
      case "banana":
        c.globalAlpha = 0.45;
        for (let i = 0; i < 4; i++) line(c, -6 - i * 2, -4 + i * 2.6, -16 - i * 3, -4 + i * 2.6, "#e9e4f2", 1.2);
        c.globalAlpha = 1;
        c.rotate(t2 * 16);
        bananaShape(c, 0.9);
        break;
      case "staff":
        c.shadowBlur = 0;
        c.globalAlpha = 0.45;
        line(c, -6, 0, -18, 0, "#ffe27a", 3);
        c.globalAlpha = 1;
        c.rotate(t2 * 22);
        c.translate(-9, 0);
        staffShape(c, 18, 2.6);
        break;
      case "slipper":
        c.shadowBlur = 0;
        c.globalAlpha = 0.5;
        for (let i = 0; i < 3; i++) circ(c, -8 - i * 3.5, Math.sin(i * 2 + t2 * 12) * 1.2, 2.2 - i * 0.5, "#d8cfe4");
        c.globalAlpha = 1;
        c.rotate(t2 * 14);
        slipperShape(c, 0.85);
        break;
      case "spit":
        c.shadowBlur = 0;
        c.globalAlpha = 0.55;
        for (const [bx, by, br] of [[-8, 1.5, 2], [-12, -1.5, 1.4], [-15, 2, 1]]) circ(c, bx, by, br, "#9fe4ff");
        c.globalAlpha = 1;
        ell(c, -1, 0, 6, 4.4, "#8fdcff");
        ell(c, 0.5, 0, 4.2, 3.4, "#bfeeff");
        circ(c, 1.5, -1.3, 1.2, "#ffffff");
        break;
      case "shuriken":
        c.shadowBlur = 0;
        c.globalAlpha = 0.35;
        line(c, -6, 0, -18, 0, "#e6eef8", 3);
        c.globalAlpha = 1;
        shurikenShape(c, 6.5, t2 * 30);
        break;
      case "bubble":
        c.globalAlpha = 0.75;
        for (const [bx, by, br] of [[-9, 2, 1.4], [-13, -2, 1], [-16, 3, 0.8]]) {
          c.beginPath();
          c.arc(bx, by, br, 0, TAU3);
          c.strokeStyle = "#cfefff";
          c.lineWidth = 0.8;
          c.stroke();
        }
        c.globalAlpha = 1;
        c.rotate(-ang);
        c.shadowColor = "#9fe4ff";
        c.shadowBlur = 8;
        ell(c, 0, 0, 6.5, 6.5, "rgba(150,220,255,.35)");
        c.shadowBlur = 0;
        c.beginPath();
        c.arc(0, 0, 6.5, 0, TAU3);
        c.strokeStyle = "#cfefff";
        c.lineWidth = 1.3;
        c.stroke();
        c.beginPath();
        c.arc(0, 0, 4.5, 3.6, 4.6);
        c.strokeStyle = "rgba(255,255,255,.9)";
        c.lineWidth = 1.4;
        c.stroke();
        circ(c, 2.5, 2.5, 1, "rgba(255,180,255,.8)");
        break;
      case "rocket":
        for (const oy of [-4, 4]) {
          c.globalAlpha = 0.5;
          for (let i = 0; i < 3; i++) circ(c, -11 - i * 4, oy + Math.sin(i * 2 + t2 * 9) * 0.8, 1.6 + i * 0.9, "#b8b2c4");
          c.globalAlpha = 1;
          c.shadowColor = "#ff8a1a";
          c.shadowBlur = 10;
          poly2(c, [-10, oy, -6, oy - 2, -6, oy + 2], "#ffb347");
          c.shadowBlur = 0;
          poly2(c, [-6, oy - 1.8, 4, oy - 1.8, 4, oy + 1.8, -6, oy + 1.8], "#c3cad4", OUT);
          poly2(c, [4, oy - 1.8, 8, oy, 4, oy + 1.8], "#ff8a1a", OUT);
          poly2(c, [-6, oy - 1.8, -8, oy - 3.6, -4, oy - 1.8], "#8e97a4", OUT);
          poly2(c, [-6, oy + 1.8, -8, oy + 3.6, -4, oy + 1.8], "#8e97a4", OUT);
        }
        break;
      case "plasma":
        c.shadowColor = "#6ff7ff";
        c.shadowBlur = 14;
        c.globalAlpha = 0.4;
        poly2(c, [-22, 0, -4, -4, 0, 0, -4, 4], "#6ff7ff");
        c.globalAlpha = 1;
        // lightning crackle
        c.beginPath();
        c.moveTo(-3, 0);
        for (let i = 1; i < 6; i++) c.lineTo(-3 - i * 3, Math.sin(t2 * 40 + i * 2) * 3);
        c.strokeStyle = "#bff";
        c.lineWidth = 0.9;
        c.stroke();
        circ(c, 0, 0, 5, "#6ff7ff");
        circ(c, 0.5, 0, 3, "#ffffff");
        break;
      case "flask":
        c.rotate(t2 * 14);
        ell(c, 0, 1, 5, 5.5, col);
        poly2(c, [-2, -4, 2, -4, 2, -8, -2, -8], "#f4efe2");
        circ(c, -1.5, -0.5, 1.4, "rgba(255,255,255,.7)");
        break;
      case "fist":
        ell(c, 0, 0, 7, 6, col);
        for (let i = 0; i < 3; i++) line(c, 2, -3 + i * 3, 6, -3 + i * 3, "rgba(120,70,0,.6)", 1);
        c.globalAlpha = 0.45;
        ell(c, -9, 0, 6, 3, col);
        c.globalAlpha = 1;
        break;
      case "sword":
        poly2(c, [-10, -1.6, 8, -1.6, 13, 0, 8, 1.6, -10, 1.6], col);
        line(c, -10, -5, -10, 5, "#c8a040", 2.2);
        line(c, -14, 0, -10, 0, "#5a3a1a", 2.4);
        break;
      case "arrow":
        line(c, -9, 0, 5, 0, "#d9c49a", 2);
        poly2(c, [5, -3, 10, 0, 5, 3], col);
        break;
      case "rot":
        circ(c, 0, 0, 5, col);
        circ(c, -2, -1.5, 1.5, "#e6ffd0");
        circ(c, -7, 1, 2, "rgba(157,255,122,.5)");
        break;
      case "venom":
        poly2(c, [8, 0, -2, -4, -6, 0, -2, 4], col);
        circ(c, -8, 0, 2, "rgba(125,255,154,.5)");
        break;
      case "slash":
      case "moon":
      case "scythe":
      case "cleave": {
        const r = kind === "scythe" || kind === "cleave" ? 13 : kind === "moon" ? 10 : 8;
        c.beginPath();
        c.arc(0, 0, r, -1.3, 1.3);
        c.arc(-r * 0.45, 0, r * 0.8, 1.1, -1.1, true);
        c.closePath();
        c.fillStyle = col;
        c.fill();
        break;
      }
      case "star":
        star(c, 0, 0, 9, col);
        circ(c, -10, 0, 4, "rgba(255,240,160,.5)");
        break;
      case "skull":
        circ(c, 0, 0, 5, "#f4f1e6");
        circ(c, -1.5, -0.5, 1, "#2a5a2a");
        circ(c, 1.5, -0.5, 1, "#2a5a2a");
        break;
      case "rune":
        c.rotate(t2 * 8);
        poly2(c, [0, -6, 5, 0, 0, 6, -5, 0], col);
        break;
      case "chain":
        for (let i = 0; i < 3; i++) {
          c.beginPath();
          c.ellipse(-i * 6, 0, 3.5, 2, 0, 0, TAU3);
          c.strokeStyle = col;
          c.lineWidth = 1.6;
          c.stroke();
        }
        break;
      case "spirit":
        ell(c, 0, 0, 7, 4.5, col);
        poly2(c, [-5, 0, -13, -4, -11, 4], "#ffcf6a");
        break;
      case "shade":
        c.globalAlpha = 0.85;
        ell(c, 0, 0, 7, 5, col);
        circ(c, 2, -1, 1.2, "#fff");
        c.globalAlpha = 1;
        break;
      case "ice":
        poly2(c, [8, 0, 0, -4, -8, 0, 0, 4], col);
        break;
      case "fang":
        c.beginPath();
        c.arc(0, 0, 7, -1.2, 1.2);
        c.strokeStyle = col;
        c.lineWidth = 3;
        c.stroke();
        poly2(c, [5, -3, 9, 0, 5, 3], "#fff");
        break;
      case "rock":
        c.rotate(t2 * 10);
        poly2(c, [-5, -4, 3, -6, 6, 1, 1, 6, -6, 3], col, OUT);
        break;
      case "fire":
        circ(c, -6, 0, 4, "rgba(255,120,40,.5)");
        circ(c, 0, 0, 6, "#ff8a2a");
        circ(c, 1, 0, 3.2, "#ffe07a");
        break;
      case "holy":
        poly2(c, [0, -7, 4, 0, 0, 7, -4, 0], col);
        circ(c, 0, 0, 2, "#fff");
        break;
      case "fin": {
        // a shark fin slicing toward the target, with a white wake
        c.shadowBlur = 0;
        c.rotate(-ang);
        const back = Math.cos(ang) >= 0 ? -1 : 1;
        c.scale(1.5, 1.5);
        c.globalAlpha = 0.7;
        for (const sd of [-1, 1]) line(c, back * 4, 4, back * 20, 4 + sd * 4, "#5ab8ff", 2.4);
        c.globalAlpha = 1;
        ell(c, 0, 5, 12, 3, "#5ab8ff");
        c.beginPath();
        c.moveTo(-back * 8, 5);
        c.quadraticCurveTo(-back * 2, -6, back * 6, -14);
        c.quadraticCurveTo(back * 5, -3, back * 9, 5);
        c.closePath();
        c.fillStyle = "#2e5f96";
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.6;
        c.stroke();
        line(c, -back * 3, 2, back * 4, -8, "#5a8cc8", 1.4);
        break;
      }
      case "bolt": {
        c.beginPath();
        c.moveTo(-18, 0);
        c.lineTo(-11, -4.5);
        c.lineTo(-5, 3.5);
        c.lineTo(1, -4);
        c.lineTo(6, 2.5);
        c.lineTo(11, 0);
        c.lineJoin = "round";
        c.lineCap = "round";
        c.shadowBlur = 0;
        c.strokeStyle = "#06204a";
        c.lineWidth = 6.5;
        c.stroke();
        c.shadowColor = "#2a9cff";
        c.shadowBlur = 14;
        c.strokeStyle = "#2a9cff";
        c.lineWidth = 4.2;
        c.stroke();
        c.strokeStyle = "#ffffff";
        c.lineWidth = 1.8;
        c.stroke();
        disc(c, 11, 0, 5, "#2a9cff");
        disc(c, 11, 0, 2.8, "#ffffff");
        break;
      }
      default:
        circ(c, 0, 0, 4.5, col);
        star(c, 0, 0, 6, "#fff7c0");
    }
    c.restore();
  }
  function accessory(c, a, x, y, t2, P2, s2 = 1) {
    c.save();
    c.translate(x, y);
    c.scale(s2, s2);
    switch (a) {
      case "moss":
        ell(c, -3, 1, 6, 2.4, "#6fae4a");
        ell(c, 3, 0, 4, 2, "#8fcf5a");
        circ(c, 5, -1, 1.2, "#ffe07a");
        break;
      case "leaf":
        line(c, 0, 2, 0, -3, "#3f7a32", 1.4);
        c.save();
        c.rotate(-0.5);
        ell(c, -3, -4, 4, 2, "#7fdc5a");
        c.restore();
        c.save();
        c.rotate(0.5);
        ell(c, 3, -4, 4, 2, "#5fbf4a");
        c.restore();
        break;
      case "fin":
        poly2(c, [-4, 2, 0, -7, 5, 2], P2.alt, OUT);
        line(c, 0, -5, 0, 1, P2.light, 1);
        break;
      case "scarab":
        ell(c, 0, 0, 5, 3.4, P2.metal);
        c.strokeStyle = OUT;
        c.lineWidth = 1;
        c.stroke();
        line(c, 0, -3, 0, 3, OUT, 0.8);
        circ(c, 0, -0.5, 1.4, "#3fb0d0");
        break;
      case "flame": {
        const f = Math.sin(t2 * 12) * 1.2;
        c.shadowColor = "#ff8a2a";
        c.shadowBlur = 8;
        poly2(c, [-4, 2, -3, -4, 0, -9 - f, 3, -4, 4, 2], "#ff8a2a");
        poly2(c, [-2, 2, 0, -5 - f, 2, 2], "#ffe07a");
        c.shadowBlur = 0;
        break;
      }
      case "shard":
        c.shadowColor = P2.glow;
        c.shadowBlur = 8;
        poly2(c, [-2, 2, 0, -9, 3, 2], P2.alt, OUT);
        poly2(c, [-6, 2, -5, -5, -2, 2], P2.main, OUT);
        c.shadowBlur = 0;
        break;
      case "gear": {
        c.save();
        c.rotate(t2 * 2);
        c.beginPath();
        for (let i = 0; i < 16; i++) {
          const r = i % 2 ? 4 : 5.5, an = i * Math.PI / 8;
          c.lineTo(Math.cos(an) * r, Math.sin(an) * r);
        }
        c.closePath();
        c.fillStyle = P2.metal;
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 0.9;
        c.stroke();
        circ(c, 0, 0, 1.6, OUT);
        c.restore();
        break;
      }
      case "halo":
        c.shadowColor = "#ffe08a";
        c.shadowBlur = 8;
        c.beginPath();
        c.ellipse(0, -2 + Math.sin(t2 * 3) * 0.8, 6, 2, 0, 0, TAU3);
        c.strokeStyle = "#ffd35a";
        c.lineWidth = 1.8;
        c.stroke();
        c.shadowBlur = 0;
        break;
      case "horns":
        poly2(c, [-6, 2, -8, -6, -3, 0], "#3a2a5a", P2.glow);
        poly2(c, [6, 2, 8, -6, 3, 0], "#3a2a5a", P2.glow);
        circ(c, -7.6, -5.5, 0.9, P2.eye);
        circ(c, 7.6, -5.5, 0.9, P2.eye);
        break;
      case "star":
        c.shadowColor = "#ffe08a";
        c.shadowBlur = 8;
        star(c, 0, -2, 3.6 + Math.sin(t2 * 4) * 0.5, "#ffe08a");
        c.shadowBlur = 0;
        break;
    }
    c.restore();
  }
  function drawArch(c, t2, L) {
    const P2 = L.pal;
    switch (L.arch) {
      case "slime": {
        const sq = Math.sin(t2 * 8) * 1.5;
        c.beginPath();
        c.moveTo(-14, 10);
        c.quadraticCurveTo(-15, -12 - sq, 0, -12 - sq);
        c.quadraticCurveTo(15, -12 - sq, 14, 10);
        c.quadraticCurveTo(0, 14, -14, 10);
        c.closePath();
        c.fillStyle = P2.main;
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.6;
        c.stroke();
        ell(c, -5, -5 - sq, 4, 2.5, P2.light);
        circ(c, -8, 6, 1.8, P2.dark);
        circ(c, 9, -5, 1.4, P2.dark);
        face(c, 3, 0, 4, P2.eye === "#ffe07a" || P2.eye === "#fff07a" || P2.eye === "#ffffff" ? OUT : P2.eye, 2);
        c.beginPath();
        c.arc(3, 4, 3, 0.2, Math.PI - 0.2);
        c.strokeStyle = OUT;
        c.lineWidth = 1.3;
        c.stroke();
        accessory(c, L.acc, 0, -11 - sq, t2, P2);
        break;
      }
      case "ghost": {
        c.globalAlpha = 0.88;
        c.beginPath();
        c.moveTo(-12, 0);
        c.quadraticCurveTo(-12, -16, 0, -16);
        c.quadraticCurveTo(12, -16, 12, 0);
        for (let i = 0; i <= 4; i++) c.lineTo(12 - i * 6, 12 + (i % 2 ? -4 : 0) + Math.sin(t2 * 6 + i) * 2);
        c.closePath();
        c.fillStyle = P2.light;
        c.fill();
        c.strokeStyle = P2.dark;
        c.lineWidth = 1.6;
        c.stroke();
        ell(c, -4, -9, 4, 2.4, "rgba(255,255,255,.55)");
        c.globalAlpha = 1;
        face(c, 3, -5, 4, P2.dark, 2.6);
        ell(c, 3, 3, 2.5, 3.5, P2.dark);
        accessory(c, L.acc, 0, -15, t2, P2, 0.9);
        break;
      }
      case "bat": {
        const f = Math.sin(t2 * 18) * 6;
        poly2(c, [-4, -2, -20, -8 + f, -16, 2, -10, -1, -8, 6], P2.dark, OUT);
        poly2(c, [4, -2, 20, -8 + f, 16, 2, 10, -1, 8, 6], P2.dark, OUT);
        circ(c, 0, 0, 10, P2.main);
        c.strokeStyle = OUT;
        c.lineWidth = 1.6;
        c.stroke();
        poly2(c, [-6, -8, -4, -15, -1, -9], P2.main);
        poly2(c, [6, -8, 4, -15, 1, -9], P2.main);
        ell(c, 2, 4, 5, 3, P2.light);
        face(c, 2, -1, 3.5, P2.eye === "#2a1f33" ? "#c43b4e" : P2.eye, 1.8);
        poly2(c, [0, 4, 1.5, 7, 3, 4], "#fff");
        poly2(c, [4, 4, 5.5, 7, 7, 4], "#fff");
        accessory(c, L.acc, 0, -10, t2, P2, 0.8);
        break;
      }
      case "imp": {
        c.beginPath();
        c.moveTo(-10, 6);
        c.quadraticCurveTo(-22, 4 + Math.sin(t2 * 5) * 3, -20, -4);
        c.strokeStyle = P2.dark;
        c.lineWidth = 2;
        c.stroke();
        poly2(c, [-20, -4, -23, -8, -17, -6], P2.dark);
        circ(c, 0, 1, 12, P2.main);
        c.strokeStyle = OUT;
        c.lineWidth = 1.6;
        c.stroke();
        ell(c, -4, -4, 4, 2.4, P2.light);
        poly2(c, [-7, -7, -10, -17, -2, -10], P2.light, OUT);
        poly2(c, [7, -7, 10, -17, 2, -10], P2.light, OUT);
        face(c, 3, -1, 4, P2.eye === "#2a1f33" ? "#fff7a0" : P2.eye);
        c.beginPath();
        c.arc(4, 4, 5, 0.2, Math.PI - 0.2);
        c.strokeStyle = OUT;
        c.lineWidth = 1.5;
        c.stroke();
        accessory(c, L.acc, 0, -11, t2, P2, 0.9);
        break;
      }
      case "knight": {
        line(c, 12, 12, 16, -18, P2.dark, 2.2);
        poly2(c, [16, -18, 13, -12, 19, -12], P2.light, OUT);
        c.beginPath();
        c.ellipse(0, 4, 13, 11, 0, 0, TAU3);
        c.fillStyle = P2.alt;
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.6;
        c.stroke();
        c.beginPath();
        c.arc(0, -4, 11, Math.PI, 0);
        c.lineTo(11, 2);
        c.lineTo(-11, 2);
        c.closePath();
        c.fillStyle = P2.metal;
        c.fill();
        c.stroke();
        ell(c, -5, -9, 3.5, 2, "rgba(255,255,255,.35)");
        poly2(c, [-8, -3, 10, -3, 10, 0, -8, 0], "#1a1424");
        c.shadowColor = P2.glow;
        c.shadowBlur = 6;
        face(c, 3, -1.5, 3.5, P2.glow, 1.3);
        c.shadowBlur = 0;
        circ(c, -7, 6, 4, P2.main);
        c.strokeStyle = OUT;
        c.lineWidth = 1.2;
        c.stroke();
        circ(c, -7, 6, 1.5, P2.light);
        accessory(c, L.acc, 0, -15, t2, P2);
        break;
      }
      case "beast": {
        c.beginPath();
        c.ellipse(0, 3, 14, 14, 0, 0, TAU3);
        c.fillStyle = P2.main;
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.6;
        c.stroke();
        for (const [x, y] of [[-10, -8], [10, -8], [-13, 4], [13, 4]]) circ(c, x, y, 3.5, P2.main);
        circ(c, -9, -12, 4, P2.main);
        c.stroke();
        circ(c, 9, -12, 4, P2.main);
        c.stroke();
        circ(c, -9, -12, 2, P2.light);
        circ(c, 9, -12, 2, P2.light);
        ell(c, 3, 2, 8, 7, P2.light);
        c.stroke();
        face(c, 3, -1, 3.5, OUT, 1.8);
        ell(c, 3, 3, 2, 1.4, OUT);
        poly2(c, [0, 5, 2, 8, 4, 5], "#fff");
        poly2(c, [4, 5, 6, 8, 8, 5], "#fff");
        accessory(c, L.acc, 0, -12, t2, P2);
        break;
      }
      case "lizard": {
        const w = Math.sin(t2 * 14) * 4;
        c.beginPath();
        c.moveTo(-8, 4);
        c.quadraticCurveTo(-18, 2 + w, -24, 8 - w);
        c.strokeStyle = P2.dark;
        c.lineWidth = 4;
        c.stroke();
        c.shadowColor = P2.glow;
        c.shadowBlur = 10;
        circ(c, -24, 8 - w, 3, P2.glow);
        c.shadowBlur = 0;
        c.beginPath();
        c.ellipse(0, 4, 12, 7, 0, 0, TAU3);
        c.fillStyle = P2.main;
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.6;
        c.stroke();
        for (const x of [-6, 0, 6]) circ(c, x, 0, 1.6, P2.light);
        c.beginPath();
        c.ellipse(11, 0, 7, 6, 0, 0, TAU3);
        c.fillStyle = P2.main;
        c.fill();
        c.stroke();
        circ(c, 13, -2, 2.2, "#fff");
        circ(c, 13.8, -2, 1.2, OUT);
        line(c, -6, 10, -8 + w * 0.3, 13, P2.dark, 2.5);
        line(c, 6, 10, 8 - w * 0.3, 13, P2.dark, 2.5);
        accessory(c, L.acc, 10, -5, t2, P2, 0.75);
        break;
      }
      case "toad": {
        const b = Math.sin(t2 * 4) * 1;
        c.beginPath();
        c.ellipse(0, 4, 15, 11 + b, 0, 0, TAU3);
        c.fillStyle = P2.main;
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.6;
        c.stroke();
        ell(c, 2, 8, 9, 5, P2.light);
        c.beginPath();
        c.arc(-6, -6, 5, 0, TAU3);
        c.fillStyle = P2.main;
        c.fill();
        c.stroke();
        c.beginPath();
        c.arc(6, -6, 5, 0, TAU3);
        c.fill();
        c.stroke();
        circ(c, -5, -6, 2.5, "#ffe14a");
        circ(c, 7, -6, 2.5, "#ffe14a");
        circ(c, -5, -6, 1, OUT);
        circ(c, 7, -6, 1, OUT);
        c.beginPath();
        c.moveTo(-6, 2);
        c.quadraticCurveTo(1, 6, 9, 2);
        c.strokeStyle = OUT;
        c.lineWidth = 1.4;
        c.stroke();
        poly2(c, [-12, -1, 12, -1, 10, 3, -10, 3], P2.metal, OUT);
        for (const x of [-7, 0, 7]) circ(c, x, 1, 1, P2.light);
        accessory(c, L.acc, 0, -11, t2, P2);
        break;
      }
      case "eye": {
        for (let i = 0; i < 4; i++) {
          const a = i * 1.57 + t2 * 2;
          c.beginPath();
          c.moveTo(Math.cos(a) * 8, Math.sin(a) * 8);
          c.quadraticCurveTo(Math.cos(a + 0.5) * 16, Math.sin(a + 0.5) * 16, Math.cos(a + 0.2) * 20, Math.sin(a + 0.2) * 20);
          c.strokeStyle = P2.main;
          c.lineWidth = 2.5;
          c.stroke();
        }
        circ(c, 0, 0, 11, P2.dark);
        c.strokeStyle = OUT;
        c.lineWidth = 1.6;
        c.stroke();
        circ(c, 0, 0, 8, "#f4f1ff");
        c.shadowColor = P2.glow;
        c.shadowBlur = 8;
        circ(c, 2 + Math.sin(t2 * 2) * 1.5, 0, 4, P2.glow);
        c.shadowBlur = 0;
        circ(c, 2 + Math.sin(t2 * 2) * 1.5, 0, 1.8, OUT);
        accessory(c, L.acc, 0, -11, t2, P2, 0.85);
        break;
      }
      case "bones": {
        line(c, -4, 10, -5, 17, P2.light, 2.5);
        line(c, 4, 10, 5, 17, P2.light, 2.5);
        poly2(c, [-6, -2, 6, -2, 5, 11, -5, 11], P2.alt, OUT);
        for (const y of [1, 4, 7]) line(c, -4, y, 4, y, P2.light, 1.5);
        line(c, -6, 0, -11, 7 + Math.sin(t2 * 6) * 2, P2.light, 2.2);
        line(c, 6, 0, 11, 7 - Math.sin(t2 * 6) * 2, P2.light, 2.2);
        circ(c, 1, -9, 8, P2.light);
        c.strokeStyle = OUT;
        c.lineWidth = 1.4;
        c.stroke();
        c.shadowColor = P2.glow;
        c.shadowBlur = 6;
        ell(c, -2, -9, 2.2, 2.6, P2.glow);
        ell(c, 4.5, -9, 2.2, 2.6, P2.glow);
        c.shadowBlur = 0;
        for (const x of [-1, 2, 5]) line(c, x, -4, x, -2, OUT, 1);
        accessory(c, L.acc, 1, -16, t2, P2, 0.9);
        break;
      }
      case "giant": {
        c.beginPath();
        c.ellipse(0, 3, 15, 14, 0, 0, TAU3);
        c.fillStyle = P2.alt;
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.2;
        c.stroke();
        ell(c, 0, 8, 10, 6, P2.main);
        c.shadowColor = P2.glow;
        c.shadowBlur = 6 + Math.sin(t2 * 4) * 3;
        c.beginPath();
        c.moveTo(-10, -2);
        c.lineTo(-5, 3);
        c.lineTo(-7, 9);
        c.moveTo(7, -5);
        c.lineTo(3, 1);
        c.lineTo(9, 8);
        c.strokeStyle = P2.glow;
        c.lineWidth = 1.6;
        c.stroke();
        c.shadowBlur = 0;
        circ(c, 1, -10, 8, P2.main);
        c.strokeStyle = OUT;
        c.lineWidth = 1.2;
        c.stroke();
        c.shadowColor = P2.glow;
        c.shadowBlur = 8;
        ell(c, -2, -11, 1.9, 2.3, P2.glow);
        ell(c, 4, -11, 1.9, 2.3, P2.glow);
        c.shadowBlur = 0;
        poly2(c, [-3, -5, 6, -5, 5, -3, -2, -3], OUT);
        circ(c, -15, 5 + Math.sin(t2 * 3), 5, P2.alt);
        c.stroke();
        circ(c, 15, 5 - Math.sin(t2 * 3), 5, P2.alt);
        c.stroke();
        circ(c, -15, 5 + Math.sin(t2 * 3), 2, P2.main);
        circ(c, 15, 5 - Math.sin(t2 * 3), 2, P2.main);
        accessory(c, L.acc, 1, -17, t2, P2, 1.3);
        break;
      }
      case "caster": {
        for (let i = 0; i < 5; i++) {
          const a = i * 1.256 + t2;
          circ(c, Math.cos(a) * 19, -2 + Math.sin(a) * 7, 1.6, P2.glow);
        }
        poly2(c, [-13, 15, -9, -4, 9, -4, 13, 15], P2.dark, OUT);
        poly2(c, [-9, -4, 0, 4, 9, -4], P2.main, OUT);
        line(c, -12, 10, 12, 10, P2.glow, 1.6);
        circ(c, 0, -10, 8, P2.light);
        c.strokeStyle = OUT;
        c.lineWidth = 1.2;
        c.stroke();
        poly2(c, [-9, -12, -7, -20, 0, -17, 7, -20, 9, -12, 0, -15], P2.main, OUT);
        c.shadowColor = P2.glow;
        c.shadowBlur = 8;
        ell(c, -2.5, -9, 2, 2.5, P2.glow);
        ell(c, 3.5, -9, 2, 2.5, P2.glow);
        circ(c, 16, -8 + Math.sin(t2 * 4) * 2, 4, P2.glow);
        c.shadowBlur = 0;
        line(c, 16, -4, 15, 14, P2.metal, 2);
        accessory(c, L.acc, 0, -21, t2, P2, 1.1);
        break;
      }
    }
  }
  function E(c, x, y, rx, ry, fill, w = 1.5) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, TAU3);
    c.fillStyle = fill;
    c.fill();
    c.strokeStyle = OUT;
    c.lineWidth = w;
    c.stroke();
  }
  function P(c, pts, fill, w = 1.4) {
    poly2(c, pts, fill);
    c.strokeStyle = OUT;
    c.lineWidth = w;
    c.stroke();
  }
  function eyes2(c, x, y, gap, col = OUT, r = 1.9) {
    face(c, x, y, gap, col, r);
    circ(c, x - gap + 0.6, y - 0.8, 0.6, "#fff");
    circ(c, x + gap + 0.6, y - 0.8, 0.6, "#fff");
  }
  function glowEyes2(c, x, y, gap, col, r = 1.8) {
    c.shadowColor = col;
    c.shadowBlur = 7;
    face(c, x, y, gap, col, r);
    c.shadowBlur = 0;
  }
  function shine(c, x, y, rx, ry) {
    c.globalAlpha = 0.45;
    ell(c, x, y, rx, ry, "#ffffff");
    c.globalAlpha = 1;
  }
  function smile(c, x, y, r = 2.6) {
    c.beginPath();
    c.arc(x, y, r, 0.2, Math.PI - 0.2);
    c.strokeStyle = OUT;
    c.lineWidth = 1.3;
    c.stroke();
  }
  function wing(c, side, fill, f, s2 = 1) {
    P(c, [side * 4 * s2, -2 * s2, side * 18 * s2, (-9 + f) * s2, side * 15 * s2, 1 * s2, side * 10 * s2, -1 * s2, side * 8 * s2, 5 * s2], fill);
  }
  function featherWing(c, side, fill, f) {
    c.save();
    c.scale(side, 1);
    c.rotate(-0.3 + f * 0.03);
    E(c, 9, -4, 8, 4.5, fill, 1.2);
    E(c, 7, -1, 6, 3.5, fill, 1.2);
    c.restore();
  }
  var has = (s2, k) => (s2.v ?? "").split(",").includes(k);
  function drawSpec(c, t2, S2) {
    const f = Math.sin(t2 * 16) * 5, bob = Math.sin(t2 * 5);
    switch (S2.shape) {
      case "wisp": {
        const fl = Math.sin(t2 * 10) * 1.5;
        c.shadowColor = S2.a;
        c.shadowBlur = 14;
        c.beginPath();
        c.moveTo(0, -18 - fl);
        c.quadraticCurveTo(4, -10, 11, -3);
        c.quadraticCurveTo(14, 10, 0, 11);
        c.quadraticCurveTo(-14, 10, -11, -3);
        c.quadraticCurveTo(-6, -9, 0, -18 - fl);
        c.fillStyle = S2.b;
        c.fill();
        c.shadowBlur = 0;
        c.strokeStyle = S2.d;
        c.lineWidth = 1.5;
        c.stroke();
        c.beginPath();
        c.moveTo(0, -9 - fl);
        c.quadraticCurveTo(7, 0, 5, 6);
        c.quadraticCurveTo(0, 9, -5, 6);
        c.quadraticCurveTo(-7, 0, 0, -9 - fl);
        c.fillStyle = S2.l;
        c.fill();
        eyes2(c, 1, 1, 3.5, S2.e ?? OUT, 2);
        smile(c, 1, 4, 1.8);
        if (has(S2, "halo")) accessory(c, "halo", 0, -19, t2, { glow: S2.a }, 1.1);
        break;
      }
      case "hood": {
        c.globalAlpha = 0.95;
        c.beginPath();
        c.moveTo(-11, -2);
        c.quadraticCurveTo(-11, -18, 1, -18);
        c.quadraticCurveTo(13, -18, 12, -2);
        for (let i = 0; i <= 4; i++) c.lineTo(12 - i * 6, 13 + (i % 2 ? -4 : 0) + Math.sin(t2 * 6 + i) * 2);
        c.closePath();
        c.fillStyle = S2.b;
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.5;
        c.stroke();
        c.globalAlpha = 1;
        E(c, 2, -8, 7, 6.5, S2.d, 1);
        glowEyes2(c, 2.5, -8, 3, S2.a, 1.7);
        line(c, -9, 2, -14, 8 + bob, S2.b, 3);
        line(c, 11, 2, 15, 7 - bob, S2.b, 3);
        shine(c, -5, -13, 3, 1.6);
        break;
      }
      case "gargoyle": {
        wing(c, -1, S2.d, f * 0.5);
        wing(c, 1, S2.d, f * 0.5);
        E(c, 0, 5, 10, 9, S2.b);
        E(c, 2, 8, 6, 4, S2.l, 1);
        E(c, 1, -6, 9, 8, S2.b);
        P(c, [-6, -11, -9, -19, -2, -13], S2.l);
        P(c, [7, -11, 10, -19, 3, -13], S2.l);
        glowEyes2(c, 2, -6, 3.5, S2.a, 1.8);
        P(c, [0, -1, 1.5, 2, 3, -1], "#fff", 0.8);
        P(c, [4, -1, 5.5, 2, 7, -1], "#fff", 0.8);
        line(c, -6, 3, -3, 7, S2.d, 1);
        line(c, 5, -9, 7, -6, S2.d, 1);
        break;
      }
      case "goblin": {
        if (has(S2, "club")) {
          line(c, 10, 8, 15, -8, "#7a5a3a", 3);
          E(c, 15, -9, 3.5, 4, "#8a6a48", 1.2);
        }
        if (has(S2, "goggles")) {
          line(c, 10, 6, 15, -6, "#8a94aa", 2.2);
          E(c, 15, -7, 3, 3, "#8a94aa", 1.2);
          circ(c, 15, -7, 1.2, OUT);
        }
        if (has(S2, "tinker")) {
          line(c, 12, 12, 16, -16, "#5a3a1a", 2);
          c.shadowColor = S2.a;
          c.shadowBlur = 10;
          E(c, 16, -18, 4, 4, S2.a, 1.2);
          c.shadowBlur = 0;
        }
        E(c, 0, 8, 8, 6.5, S2.d);
        line(c, -3, 13, -4, 16, OUT, 2.2);
        line(c, 3, 13, 4, 16, OUT, 2.2);
        P(c, [-8, -6, -19, -10, -9, -1], S2.b);
        P(c, [10, -6, 21, -10, 11, -1], S2.b);
        E(c, 1, -4, 10, 9, S2.b);
        shine(c, -3, -9, 3, 1.6);
        eyes2(c, 2, -4, 3.8, S2.e ?? OUT, 2.1);
        c.beginPath();
        c.moveTo(-2, 1);
        c.quadraticCurveTo(2, 4, 7, 1);
        c.strokeStyle = OUT;
        c.lineWidth = 1.3;
        c.stroke();
        P(c, [1, 1, 2, 3, 3, 1], "#fff", 0.6);
        if (has(S2, "goggles") || has(S2, "tinker")) {
          E(c, -2, -11, 3, 2.6, "#8fe8ff", 1.2);
          E(c, 5, -11, 3, 2.6, "#8fe8ff", 1.2);
          line(c, -10, -11, 11, -11, S2.a, 1.4);
        }
        if (has(S2, "tinker")) {
          E(c, 1, -15, 7, 3, S2.a, 1.2);
        }
        break;
      }
      case "drake": {
        const w = Math.sin(t2 * 10) * 3;
        c.beginPath();
        c.moveTo(-6, 7);
        c.quadraticCurveTo(-16, 8 + w, -20, -2 - w);
        c.strokeStyle = S2.b;
        c.lineWidth = 5;
        c.stroke();
        c.strokeStyle = OUT;
        c.lineWidth = 1;
        c.stroke();
        if (has(S2, "flame")) {
          c.shadowColor = S2.a;
          c.shadowBlur = 10;
          P(c, [-20, -2 - w, -24, -9 - w, -19, -6 - w, -18, -12 - w, -16, -4 - w], S2.a, 0.8);
          c.shadowBlur = 0;
        } else circ(c, -20, -2 - w, 2.4, S2.a);
        if (has(S2, "key")) {
          line(c, -8, -2, -12, -8, "#c8964a", 2);
          E(c, -13, -10, 3, 2, "#c8964a", 1);
        }
        if (has(S2, "wings")) {
          featherWing(c, -1, S2.a, f * 0.4);
        }
        E(c, -1, 5, 9, 8, S2.b);
        E(c, 1, 8, 6, 4.5, S2.l, 1);
        for (const [x, y] of [[-6, -1], [-2, -3], [2, -3]]) P(c, [x - 2, y + 1, x, y - 4, x + 2, y + 1], S2.a, 0.8);
        E(c, 6, -7, 7.5, 6.5, S2.b);
        E(c, 12, -5, 4, 3, S2.b, 1.2);
        if (has(S2, "crest")) {
          P(c, [2, -12, 4, -20, 6, -13, 8, -19, 9, -12], S2.a);
        }
        eyes2(c, 6.5, -8, 2.8, S2.e ?? OUT, 1.8);
        circ(c, 14, -5.5, 0.7, OUT);
        line(c, -4, 12, -5, 15, S2.d, 2.4);
        line(c, 4, 12, 5, 15, S2.d, 2.4);
        break;
      }
      case "golem": {
        E(c, -14, 3 + bob, 5.5, 6.5, S2.d);
        E(c, 14, 3 - bob, 5.5, 6.5, S2.d);
        c.beginPath();
        c.roundRect(-11, -6, 22, 20, 5);
        c.fillStyle = S2.b;
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.5;
        c.stroke();
        line(c, -8, 4, -3, 6, S2.d, 1);
        line(c, 4, 9, 9, 8, S2.d, 1);
        c.beginPath();
        c.roundRect(-7, -17, 14, 12, 4);
        c.fillStyle = S2.l;
        c.fill();
        c.stroke();
        if (has(S2, "crystal")) {
          c.shadowColor = S2.a;
          c.shadowBlur = 8;
          P(c, [-11, -5, -14, -14, -7, -6], S2.a);
          P(c, [11, -5, 15, -15, 7, -6], S2.a);
          P(c, [-2, -16, 1, -24, 4, -16], S2.a);
          c.shadowBlur = 0;
        }
        if (has(S2, "moss")) {
          ell(c, -6, -17, 6, 2.4, "#6fae4a");
          ell(c, 4, -17, 5, 2, "#8fcf5a");
          ell(c, -10, -6, 3, 1.6, "#6fae4a");
        }
        c.shadowColor = S2.a;
        c.shadowBlur = 9;
        if (has(S2, "furnace")) {
          c.fillStyle = "#2a1414";
          c.fillRect(-6, 0, 12, 8);
          c.fillStyle = S2.a;
          c.fillRect(-5, 3 + Math.sin(t2 * 9), 10, 4 - Math.sin(t2 * 9));
          for (const x of [-3, 0, 3]) line(c, x, 0, x, 8, OUT, 0.8);
        } else if (has(S2, "boiler")) {
          E(c, 0, 4, 5, 5, "#e8dcc0", 1.2);
          line(c, 0, 4, 2.5 + Math.sin(t2 * 3), 1.5, OUT, 1);
          line(c, 9, -6, 9, -14, "#7a7f8a", 2.5);
          c.globalAlpha = 0.5;
          circ(c, 9, -17 - t2 * 8 % 4, 2.5, "#ffffff");
          c.globalAlpha = 1;
        } else {
          circ(c, 0, 4, 3.2, S2.a);
          line(c, -4, 4, -8, 1, S2.a, 1);
          line(c, 4, 4, 8, 7, S2.a, 1);
        }
        ell(c, -3, -11, 2, 1.4, S2.a);
        ell(c, 3, -11, 2, 1.4, S2.a);
        c.shadowBlur = 0;
        break;
      }
      case "watcher": {
        for (let i = 0; i < 3; i++) {
          const a = t2 * 1.5 + i * 2.1;
          E(c, Math.cos(a) * 17, Math.sin(a) * 6, 2.6, 2, S2.d, 1);
        }
        E(c, 0, 0, 13, 13, S2.b);
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4;
          line(c, Math.cos(a) * 10, Math.sin(a) * 10, Math.cos(a) * 12.5, Math.sin(a) * 12.5, S2.d, 1.4);
        }
        E(c, 0, 0, 8.5, 8.5, "#f4f1ff", 1.2);
        c.shadowColor = S2.a;
        c.shadowBlur = 9;
        circ(c, 1.5 + Math.sin(t2 * 2) * 1.5, 0, 4.4, S2.a);
        c.shadowBlur = 0;
        circ(c, 1.5 + Math.sin(t2 * 2) * 1.5, 0, 2, OUT);
        circ(c, 0.5, -1.5, 1, "#fff");
        break;
      }
      case "pixie": {
        const q = has(S2, "queen");
        c.globalAlpha = 0.7;
        for (const sd of [-1, 1]) {
          E(c, sd * 9, -6 + f * 0.2, 7, 4.5, S2.a, 1);
          E(c, sd * 8, 2, 5, 3, S2.a, 1);
        }
        c.globalAlpha = 1;
        P(c, [-6, 13, -4, 2, 4, 2, 6, 13], S2.b);
        line(c, -6, 13, 6, 13, S2.d, 1.4);
        E(c, 0, -5, 7.5, 7.5, S2.l);
        shine(c, -3, -9, 2.4, 1.3);
        if (has(S2, "cherub")) {
          for (const [x, y] of [[-6, -10], [-2, -12], [3, -12], [6, -9]]) E(c, x, y, 2.8, 2.6, "#ffe07a", 1);
          accessory(c, "halo", 0, -16, t2, { glow: "#ffe08a" }, 1);
        } else {
          c.save();
          c.rotate(-0.5);
          E(c, -2, -14, 5, 2.4, S2.b, 1);
          c.restore();
          c.save();
          c.rotate(0.5);
          E(c, 3, -14, 5, 2.4, S2.d, 1);
          c.restore();
        }
        eyes2(c, 0.5, -4, 2.8, S2.e ?? OUT, 1.8);
        smile(c, 0.5, -1.5, 1.6);
        if (q) {
          P(c, [-6, -12, -6, -19, -3, -15, 0, -20, 3, -15, 6, -19, 6, -12], "#ffd35a");
          circ(c, 13, -10, 3, S2.a);
          line(c, 13, -7, 12, 12, S2.d, 1.6);
        }
        break;
      }
      case "mushroom": {
        const sh = has(S2, "shaman");
        if (sh) {
          line(c, 11, 12, 13, -12, "#7a5a3a", 2);
          c.shadowColor = S2.a;
          c.shadowBlur = 10;
          E(c, 13, -14, 3.5, 3.5, S2.a, 1);
          c.shadowBlur = 0;
        }
        E(c, 0, 6, 8, 8, S2.l);
        shine(c, -3, 3, 2.4, 1.6);
        c.beginPath();
        c.moveTo(-15, -1);
        c.quadraticCurveTo(-14, -17, 0, -17);
        c.quadraticCurveTo(14, -17, 15, -1);
        c.quadraticCurveTo(0, 3, -15, -1);
        c.closePath();
        c.fillStyle = S2.b;
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.5;
        c.stroke();
        for (const [x, y, r] of [[-8, -8, 2.4], [-1, -12, 2], [6, -7, 2.6], [10, -12, 1.5], [-11, -3, 1.4]]) circ(c, x, y, r, "#fff8e8");
        eyes2(c, 1, 5, 3, S2.e ?? OUT, 1.8);
        smile(c, 1, 8, 1.6);
        if (sh) {
          P(c, [-2, 10, 1, 15, 4, 10], "#e8e0d0", 0.8);
        }
        break;
      }
      case "hedgehog": {
        for (let i = 0; i < 11; i++) {
          const a = Math.PI + 0.15 + i * 0.27, x = Math.cos(a) * 12 - 2, y = Math.sin(a) * 10 + 4;
          P(c, [x - 2.5, y + 2, x + Math.cos(a) * 7, y + Math.sin(a) * 7, x + 2.5, y + 2], i % 3 ? S2.d : S2.a, 1);
        }
        E(c, -1, 4, 12, 9, S2.b);
        E(c, 8, 5, 6, 5, S2.l);
        circ(c, 13.5, 4.5, 1.6, OUT);
        eyes2(c, 8, 2, 0, OUT, 1.7);
        E(c, -6, 13, 2.4, 1.6, S2.d, 1);
        E(c, 4, 13, 2.4, 1.6, S2.d, 1);
        break;
      }
      case "centaur": {
        for (const x of [-10, -5, 2, 6]) line(c, x, 9, x + Math.sin(t2 * 10 + x) * 1.5, 16, S2.d, 2.2);
        c.beginPath();
        c.moveTo(-13, 3);
        c.quadraticCurveTo(-18, 6 + bob, -17, 12);
        c.strokeStyle = S2.d;
        c.lineWidth = 2;
        c.stroke();
        E(c, -3, 5, 11, 6, S2.b);
        shine(c, -7, 2, 3, 1.3);
        E(c, 6, -4, 5, 6.5, S2.l);
        E(c, 7, -12, 5.5, 5.5, S2.l);
        eyes2(c, 8, -12, 2.2, OUT, 1.5);
        line(c, 4, -16, 1, -23, S2.a, 1.6);
        line(c, 2.5, -19.5, -1, -20, S2.a, 1.4);
        line(c, 9, -16, 12, -23, S2.a, 1.6);
        line(c, 10.5, -19.5, 14, -20, S2.a, 1.4);
        line(c, 10, -4, 15, -1, S2.l, 2);
        break;
      }
      case "boar": {
        for (const x of [-8, -3, 4, 8]) line(c, x, 9, x, 14, S2.d, 2.4);
        E(c, -1, 3, 13, 9, S2.b);
        c.beginPath();
        c.ellipse(-3, -3, 9, 4, 0, Math.PI, 0);
        c.fillStyle = S2.a;
        c.fill();
        E(c, 11, 2, 6, 6, S2.b);
        E(c, 16, 4, 3.2, 2.6, S2.l, 1.2);
        circ(c, 15.5, 4, 0.7, OUT);
        circ(c, 17, 4, 0.7, OUT);
        P(c, [13, 7, 17, 4, 15, 9], "#fff8e8", 0.8);
        P(c, [8, -3, 9, -9, 12, -3], S2.d);
        eyes2(c, 11.5, 0, 0, OUT, 1.6);
        break;
      }
      case "ent": {
        line(c, -9, -4, -17, -10 + bob, S2.d, 3);
        line(c, -14, -8 + bob, -16, -14, S2.d, 2);
        line(c, 9, -4, 17, -9 - bob, S2.d, 3);
        line(c, 14, -7, 17, -13, S2.d, 2);
        c.beginPath();
        c.roundRect(-9, -10, 18, 24, 6);
        c.fillStyle = S2.b;
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.5;
        c.stroke();
        for (const x of [-5, 0, 5]) line(c, x, -6, x + 1, 12, S2.d, 1);
        for (const [x, y, r] of [[-7, -14, 6], [0, -18, 7], [7, -14, 6], [-12, -11, 4], [12, -11, 4]]) E(c, x, y, r, r * 0.85, S2.a, 1.2);
        E(c, 2, -2, 6, 5, S2.d, 1);
        glowEyes2(c, 2, -3, 2.6, S2.e ?? "#ffe07a", 1.4);
        E(c, 2, 3, 2, 1.4, "#2a1a10", 0.8);
        break;
      }
      case "jelly": {
        for (let i = 0; i < 5; i++) {
          const x = -8 + i * 4;
          c.beginPath();
          c.moveTo(x, 2);
          c.quadraticCurveTo(x + Math.sin(t2 * 6 + i) * 4, 9, x, 16);
          c.strokeStyle = S2.a;
          c.lineWidth = 2;
          c.stroke();
        }
        c.globalAlpha = 0.9;
        c.beginPath();
        c.moveTo(-13, 3);
        c.quadraticCurveTo(-13, -15, 0, -15);
        c.quadraticCurveTo(13, -15, 13, 3);
        c.quadraticCurveTo(0, 6, -13, 3);
        c.closePath();
        c.fillStyle = S2.b;
        c.fill();
        c.strokeStyle = S2.d;
        c.lineWidth = 1.5;
        c.stroke();
        c.globalAlpha = 1;
        shine(c, -5, -9, 4, 2);
        E(c, 2, -3, 7, 5, S2.l, 0.5);
        eyes2(c, 2, -4, 3.5, OUT, 1.9);
        smile(c, 2, -1, 1.6);
        ell(c, -5, -1, 1.8, 1, "#ff9ab8");
        ell(c, 9, -1, 1.8, 1, "#ff9ab8");
        break;
      }
      case "crab": {
        for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) line(c, sd * (5 + i * 3), 8, sd * (10 + i * 3), 14, S2.d, 1.6);
        const cl = Math.sin(t2 * 6) * 2;
        line(c, -9, 0, -14, -6, S2.b, 2.5);
        line(c, 9, 0, 14, -6, S2.b, 2.5);
        E(c, -15, -9 - cl, 5, 4.5, S2.b);
        P(c, [-15, -9 - cl, -21, -12 - cl, -19, -6 - cl], S2.l, 1);
        E(c, 15, -9 + cl, 5, 4.5, S2.b);
        P(c, [15, -9 + cl, 21, -12 + cl, 19, -6 + cl], S2.l, 1);
        E(c, 0, 4, 12, 8, S2.b);
        shine(c, -4, 0, 4, 2);
        E(c, 0, 7, 7, 3, S2.l, 0.8);
        line(c, -3, -3, -4, -9, OUT, 1.4);
        line(c, 4, -3, 5, -9, OUT, 1.4);
        E(c, -4, -10, 2.6, 2.6, "#fff", 1.2);
        E(c, 5, -10, 2.6, 2.6, "#fff", 1.2);
        circ(c, -3.4, -10, 1.2, OUT);
        circ(c, 5.6, -10, 1.2, OUT);
        smile(c, 0, 4, 2);
        break;
      }
      case "seahorse": {
        c.beginPath();
        c.moveTo(-2, 6);
        c.quadraticCurveTo(-4, 16, 3, 15);
        c.quadraticCurveTo(7, 13, 3, 10);
        c.strokeStyle = S2.b;
        c.lineWidth = 5;
        c.stroke();
        c.strokeStyle = OUT;
        c.lineWidth = 1;
        c.stroke();
        E(c, 0, 1, 6.5, 8.5, S2.b);
        for (const y of [-2, 1, 4, 7]) line(c, 3, y, 6, y, S2.l, 1.4);
        for (const y of [-6, -1, 4]) P(c, [-5, y, -11, y + 2 + Math.sin(t2 * 8 + y), -5, y + 4], S2.a, 0.9);
        E(c, 3, -10, 6.5, 5.5, S2.b);
        c.beginPath();
        c.roundRect(7, -11, 8, 3.6, 1.8);
        c.fillStyle = S2.b;
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.2;
        c.stroke();
        P(c, [-2, -14, 1, -19, 3, -14, 6, -18, 6, -13], S2.a, 1);
        eyes2(c, 4, -11, 0, OUT, 1.8);
        circ(c, 4.5, -11.8, 0.6, "#fff");
        break;
      }
      case "warrior": {
        const wp = (S2.v ?? "").match(/weapon:(\w+)/)?.[1] ?? "sword", hm = (S2.v ?? "").match(/helm:(\w+)/)?.[1] ?? "visor";
        if (wp === "trident" || wp === "spear") {
          line(c, 12, 14, 13, -20, "#8a6a48", 2);
          if (wp === "trident") {
            line(c, 9, -20, 17, -20, S2.a, 1.6);
            for (const x of [9, 13, 17]) P(c, [x - 1.5, -20, x, -25, x + 1.5, -20], S2.a, 0.8);
          } else P(c, [11, -20, 13, -27, 15, -20], "#d8dce8", 1);
        } else if (wp === "axe") {
          line(c, 12, 14, 13, -14, "#8a6a48", 2.2);
          P(c, [13, -16, 20, -19, 21, -9, 13, -10], "#d8dce8", 1.2);
        } else {
          line(c, 11, 10, 16, -14, "#d8dce8", 2.6);
          line(c, 9, 7, 14, 9, S2.a, 2.4);
        }
        line(c, -4, 11, -5, 16, S2.d, 3);
        line(c, 4, 11, 5, 16, S2.d, 3);
        E(c, 0, 5, 9, 8, S2.b);
        line(c, -7, 5, 7, 5, S2.d, 1.2);
        shine(c, -4, 1, 2.6, 1.4);
        if (hm === "jackal") {
          P(c, [-6, -12, -8, -24, -1, -15], S2.l);
          P(c, [5, -12, 6, -24, 9, -14], S2.l);
          E(c, 0, -7, 8, 8, S2.l);
          E(c, 7, -5, 5, 3.4, S2.l, 1.2);
          glowEyes2(c, 2, -9, 2.6, S2.a, 1.6);
          c.beginPath();
          c.ellipse(0, 0, 9, 3, 0, 0, Math.PI);
          c.fillStyle = S2.b;
          c.fill();
          for (const x of [-6, -2, 2, 6]) circ(c, x, 1.6, 1, S2.a);
        } else if (hm === "triton") {
          E(c, 0, -7, 8, 8, S2.l);
          eyes2(c, 1, -6, 2.8, OUT, 1.6);
          smile(c, 1, -3, 1.6);
          c.beginPath();
          c.arc(0, -8, 8.5, Math.PI, 0);
          c.fillStyle = S2.b;
          c.fill();
          c.strokeStyle = OUT;
          c.lineWidth = 1.4;
          c.stroke();
          P(c, [-3, -16, 0, -24, 4, -16], S2.a, 1);
          P(c, [-9, -9, -13, -14, -8, -12], S2.a, 0.9);
          P(c, [9, -9, 13, -14, 8, -12], S2.a, 0.9);
        } else {
          c.beginPath();
          c.arc(0, -6, 9, Math.PI, 0);
          c.lineTo(9, 1);
          c.lineTo(-9, 1);
          c.closePath();
          c.fillStyle = S2.b;
          c.fill();
          c.strokeStyle = OUT;
          c.lineWidth = 1.5;
          c.stroke();
          shine(c, -4, -11, 3, 1.5);
          c.fillStyle = "#1a1424";
          c.fillRect(-6, -6, 14, 3);
          glowEyes2(c, 2, -4.6, 2.8, hm === "horns" ? "#ff4a4a" : S2.a === "#e8463c" ? "#7fe8ff" : S2.a, 1.1);
          if (hm === "plume") {
            c.beginPath();
            c.moveTo(0, -15);
            c.quadraticCurveTo(-10, -22, -14, -12);
            c.quadraticCurveTo(-8, -17, 0, -13);
            c.fillStyle = S2.a;
            c.fill();
            c.strokeStyle = OUT;
            c.lineWidth = 1;
            c.stroke();
          }
          if (hm === "horns") {
            P(c, [-7, -10, -14, -18, -5, -13], S2.l);
            P(c, [7, -10, 14, -18, 5, -13], S2.l);
          }
        }
        E(c, -8, 6, 4.5, 5, S2.a, 1.3);
        circ(c, -8, 6, 1.6, S2.l);
        break;
      }
      case "walrus": {
        E(c, 0, 5, 13, 10, S2.b);
        E(c, 1, 8, 8, 5, S2.l, 1);
        E(c, -12, 12, 4, 2.4, S2.d, 1);
        E(c, 12, 12, 4, 2.4, S2.d, 1);
        E(c, 3, -5, 9, 8, S2.b);
        E(c, 1, -2, 3.6, 3, S2.l, 1);
        E(c, 6, -2, 3.6, 3, S2.l, 1);
        P(c, [0, 0, 1, 7, 2.5, 0], "#fff8e8", 0.9);
        P(c, [5, 0, 6.5, 7, 7.5, 0], "#fff8e8", 0.9);
        circ(c, 3.5, -4.5, 1.4, OUT);
        eyes2(c, 3, -8, 3, OUT, 1.6);
        break;
      }
      case "turtle": {
        E(c, -9, 11, 3, 2.4, S2.l, 1.2);
        E(c, 7, 11, 3, 2.4, S2.l, 1.2);
        E(c, 13, 1, 5.5, 4.6, S2.l);
        eyes2(c, 14, 0, 0, OUT, 1.6);
        smile(c, 15, 2, 1.4);
        c.beginPath();
        c.moveTo(-14, 9);
        c.quadraticCurveTo(-14, -12, 0, -12);
        c.quadraticCurveTo(13, -12, 13, 9);
        c.closePath();
        c.fillStyle = S2.b;
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.5;
        c.stroke();
        for (const [x, y] of [[-6, -3], [4, -3], [-1, -8], [-1, 3]]) {
          c.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = i * Math.PI / 3;
            c.lineTo(x + Math.cos(a) * 3.5, y + Math.sin(a) * 3.5);
          }
          c.closePath();
          c.fillStyle = S2.a;
          c.fill();
          c.strokeStyle = S2.d;
          c.lineWidth = 1;
          c.stroke();
        }
        line(c, -14, 9, 13, 9, S2.d, 1.6);
        shine(c, -6, -9, 3, 1.4);
        break;
      }
      case "octopus": {
        const big = has(S2, "overlord");
        for (let i = 0; i < 6; i++) {
          const x = -10 + i * 4;
          c.beginPath();
          c.moveTo(x, 4);
          c.quadraticCurveTo(x + Math.sin(t2 * 5 + i) * 6, 10, x + Math.sin(t2 * 5 + i + 1) * 4 + (i - 2.5) * 2, 17);
          c.strokeStyle = S2.d;
          c.lineWidth = 4;
          c.stroke();
          c.strokeStyle = S2.b;
          c.lineWidth = 2.6;
          c.stroke();
        }
        E(c, 0, -4, 12, 11, S2.b);
        shine(c, -5, -10, 4, 2);
        for (const [x, y] of [[-7, -5], [6, -10], [8, -2]]) circ(c, x, y, 1.4, S2.l);
        if (big) {
          c.beginPath();
          c.moveTo(-13, -4);
          c.quadraticCurveTo(-14, -20, 0, -20);
          c.quadraticCurveTo(14, -20, 13, -4);
          c.quadraticCurveTo(0, -12, -13, -4);
          c.fillStyle = S2.d;
          c.fill();
          c.strokeStyle = OUT;
          c.lineWidth = 1.2;
          c.stroke();
          for (const [x, y] of [[-6, -6], [0, -4], [6, -6], [-3, -1], [3, -1]]) glowEyes2(c, x, y, 0, S2.a, 1.3);
        } else {
          E(c, -3.5, -4, 3, 3.4, "#fff", 1);
          E(c, 4.5, -4, 3, 3.4, "#fff", 1);
          circ(c, -3, -3.5, 1.6, OUT);
          circ(c, 5, -3.5, 1.6, OUT);
          smile(c, 1, 1, 1.8);
        }
        break;
      }
      case "beetle": {
        for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) line(c, -4 + i * 5, 8, -6 + i * 6, 14, S2.d, 1.6);
        E(c, 11, 3, 5, 4.5, S2.d);
        c.beginPath();
        c.moveTo(14, 1);
        c.quadraticCurveTo(20, -2, 18, -9);
        c.strokeStyle = S2.a;
        c.lineWidth = 2.4;
        c.stroke();
        eyes2(c, 13, 2, 0, "#fff", 1.2);
        E(c, -1, 3, 12, 9.5, S2.b);
        line(c, -1, -6, -1, 12, S2.d, 1.4);
        shine(c, -6, -2, 3.5, 2);
        shine(c, 4, -2, 3, 1.6);
        for (const [x, y] of [[-6, 5], [4, 6]]) circ(c, x, y, 1.6, S2.a);
        break;
      }
      case "serpent": {
        const w = Math.sin(t2 * 6) * 2, dr = has(S2, "dragon"), sk = has(S2, "shark");
        c.beginPath();
        c.moveTo(-16, 10);
        c.quadraticCurveTo(-12, 2 + w, -4, 8);
        c.quadraticCurveTo(4, 14 - w, 6, 2);
        c.quadraticCurveTo(7, -4, 5, -7);
        c.strokeStyle = OUT;
        c.lineWidth = 9;
        c.stroke();
        c.strokeStyle = S2.b;
        c.lineWidth = 7;
        c.stroke();
        c.strokeStyle = S2.l;
        c.lineWidth = 2.5;
        c.stroke();
        if (sk) P(c, [-6, 4, -2, -6, 1, 6], S2.b);
        else for (const [x, y] of [[-12, 4], [-6, 5], [2, 8]]) P(c, [x - 2, y, x, y - 4, x + 2, y], S2.a, 0.8);
        if (dr) {
          line(c, -8, 9, -9, 14, S2.d, 2);
          line(c, 0, 12, 0, 16, S2.d, 2);
        }
        E(c, 6, -9, 7, 5.5, S2.b);
        E(c, 12, -7, 4, 3, S2.b, 1.2);
        if (dr) {
          line(c, 3, -13, 0, -19, "#e8b23a", 1.6);
          line(c, 7, -14, 7, -20, "#e8b23a", 1.6);
          c.beginPath();
          c.moveTo(14, -6);
          c.quadraticCurveTo(18, -4, 17, 0);
          c.strokeStyle = S2.a;
          c.lineWidth = 1;
          c.stroke();
        } else if (!sk) P(c, [0, -12, -4, -17, 3, -14], S2.a, 1);
        if (sk) {
          P(c, [9, -5, 10, -3, 11, -5], "#fff", 0.6);
          P(c, [12, -5, 13, -3, 14, -5], "#fff", 0.6);
          glowEyes2(c, 6, -10, 0, S2.a, 1.8);
        } else eyes2(c, 6.5, -10, 0, OUT, 1.8);
        break;
      }
      case "fox": {
        c.beginPath();
        c.ellipse(-11, 3 + bob, 7, 4, -0.5, 0, TAU3);
        c.fillStyle = S2.b;
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.3;
        c.stroke();
        ell(c, -16, 6 + bob, 2.6, 2, S2.l);
        line(c, -3, 9, -4, 14, S2.d, 2.2);
        line(c, 4, 9, 5, 14, S2.d, 2.2);
        E(c, 0, 6, 8, 6, S2.b);
        P(c, [-4, -8, -9, -23, 1, -11], S2.b);
        P(c, [-4, -10, -7, -19, -1, -11], S2.a, 0.6);
        P(c, [6, -9, 11, -24, 11, -9], S2.b);
        P(c, [7, -10, 10, -20, 10, -10], S2.a, 0.6);
        E(c, 3, -4, 8, 6.5, S2.b);
        E(c, 5, -2, 5, 3.6, S2.l, 0.8);
        eyes2(c, 3, -5, 3, OUT, 1.8);
        circ(c, 9, -2, 1, OUT);
        break;
      }
      case "lion": {
        const nm = has(S2, "nemes"), jd = has(S2, "jade"), ql = has(S2, "qilin");
        c.beginPath();
        c.moveTo(-10, 5);
        c.quadraticCurveTo(-18, 2, -16, -6);
        c.strokeStyle = S2.b;
        c.lineWidth = 2;
        c.stroke();
        circ(c, -16, -6, 2.4, ql ? S2.a : S2.d);
        line(c, -6, 10, -6, 15, S2.d, 2.6);
        line(c, 2, 10, 2, 15, S2.d, 2.6);
        E(c, -2, 6, 10, 7, S2.b);
        if (nm) {
          P(c, [-6, -12, 14, -12, 16, 4, 10, 6, 10, -2, -2, -2, -2, 6, -8, 4], S2.a);
          for (const y of [-8, -4, 0]) line(c, -6, y, 14, y, "#ffd35a", 1);
        } else {
          for (let i = 0; i < 10; i++) {
            const a = i * Math.PI / 5;
            E(c, 5 + Math.cos(a) * 8, -4 + Math.sin(a) * 8, 4, 4, ql ? S2.a : jd ? S2.d : S2.a, 1);
          }
        }
        if (ql) {
          line(c, 2, -12, -2, -20, "#ffe08a", 1.6);
          line(c, 8, -12, 11, -20, "#ffe08a", 1.6);
        }
        E(c, 5, -4, 7, 6.5, S2.b);
        E(c, 7, -1, 4, 2.6, S2.l, 0.8);
        eyes2(c, 5, -6, 2.8, jd ? "#e8463c" : OUT, 1.7);
        circ(c, 7, -2.4, 1, OUT);
        break;
      }
      case "mummy": {
        line(c, -4, 10, -5, 16, S2.d, 3);
        line(c, 4, 10, 5, 16, S2.d, 3);
        line(c, -8, 0, -15, 2 + bob, S2.b, 3.4);
        line(c, 8, 0, 15, 2 - bob, S2.b, 3.4);
        c.beginPath();
        c.roundRect(-8, -4, 16, 16, 5);
        c.fillStyle = S2.b;
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.5;
        c.stroke();
        for (const y of [0, 4, 8]) line(c, -7, y, 7, y + 2, S2.d, 1);
        E(c, 0, -9, 8, 8, S2.b);
        line(c, -7, -12, 7, -10, S2.d, 1);
        line(c, -7, -6, 7, -8, S2.d, 1);
        c.fillStyle = "#2a1f33";
        c.fillRect(-5, -10, 10, 3);
        glowEyes2(c, 2, -8.6, 2.4, S2.a, 1.2);
        c.save();
        c.globalAlpha = 0.8;
        line(c, 7, -6, 12, 0 + bob, S2.l, 1.4);
        c.restore();
        break;
      }
      case "wolf": {
        const cos = has(S2, "cosmic");
        c.beginPath();
        c.moveTo(-12, 2);
        c.quadraticCurveTo(-19, -4 + bob, -17, -9);
        c.strokeStyle = S2.b;
        c.lineWidth = 4;
        c.stroke();
        for (const x of [-8, -3, 4, 8]) line(c, x, 8, x + Math.sin(t2 * 12 + x) * 1.6, 14, S2.d, 2.4);
        E(c, -1, 3, 12, 7, S2.b);
        for (const x of [-7, -3, 1]) P(c, [x - 2, -3, x, -8, x + 2, -3], S2.d, 0.8);
        E(c, 9, -4, 7, 6, S2.b);
        c.beginPath();
        c.roundRect(12, -4, 7, 4.5, 2);
        c.fillStyle = S2.l;
        c.fill();
        c.strokeStyle = OUT;
        c.lineWidth = 1.2;
        c.stroke();
        circ(c, 18.5, -3, 1, OUT);
        P(c, [4, -8, 5, -16, 9, -9], S2.b);
        P(c, [9, -9, 12, -16, 13, -8], S2.b);
        glowEyes2(c, 10, -6, 0, S2.a, 1.6);
        if (cos) for (let i = 0; i < 5; i++) star(c, -9 + i * 4, 1 + i % 2 * 3, 1.2, "#ffffff");
        break;
      }
      case "fiend": {
        const big = has(S2, "tyrant");
        wing(c, -1, S2.d, f * 0.6, big ? 1.1 : 1);
        wing(c, 1, S2.d, f * 0.6, big ? 1.1 : 1);
        c.beginPath();
        c.moveTo(-8, 10);
        c.quadraticCurveTo(-18, 14, -17, 4);
        c.strokeStyle = S2.d;
        c.lineWidth = 2;
        c.stroke();
        P(c, [-17, 4, -20, 0, -14, 1], S2.a, 0.8);
        E(c, 0, 3, 11, 11, S2.b);
        E(c, 1, 7, 6, 5, S2.l, 1);
        c.shadowColor = S2.a;
        c.shadowBlur = 8;
        line(c, -6, -2, -3, 3, S2.a, 1.2);
        line(c, 5, 6, 8, 2, S2.a, 1.2);
        c.shadowBlur = 0;
        P(c, [-6, -6, -11, -17, -2, -9], "#2a1f33");
        P(c, [6, -6, 11, -17, 2, -9], "#2a1f33");
        glowEyes2(c, 2, -3, 3.8, S2.e ?? "#ffe07a", 2);
        P(c, [-1, 2, 1, 5, 3, 2], "#fff", 0.7);
        P(c, [4, 2, 6, 5, 8, 2], "#fff", 0.7);
        if (big) P(c, [-6, -10, -5, -16, -2, -12, 1, -18, 4, -12, 7, -16, 8, -10], S2.a, 1);
        break;
      }
      case "cloud": {
        for (const [x, y, r] of [[-9, 3, 7], [9, 3, 7], [-4, -4, 8], [5, -5, 8], [0, 5, 8]]) E(c, x, y + bob * 0.5, r, r * 0.9, S2.b, 1.3);
        for (const [x, y, r] of [[-9, 3, 6], [9, 3, 6], [-4, -4, 7], [5, -5, 7], [0, 5, 7]]) ell(c, x, y + bob * 0.5, r, r * 0.85, S2.b);
        shine(c, -4, -7, 4, 2);
        eyes2(c, 1, 0, 3.4, OUT, 1.8);
        smile(c, 1, 3, 1.8);
        ell(c, -5, 3, 1.8, 1, "#ffb8c8");
        ell(c, 7, 3, 1.8, 1, "#ffb8c8");
        for (let i = 0; i < 3; i++) star(c, -14 + i * 14, -12 + Math.sin(t2 * 3 + i) * 2, 1.4, S2.a);
        break;
      }
      case "bird": {
        featherWing(c, -1, S2.l, f);
        P(c, [-10, 6, -18, 9, -17, 3], S2.l, 1);
        E(c, 0, 2, 10, 9, S2.b);
        shine(c, -3, -3, 3, 1.6);
        featherWing(c, 1, S2.l, -f);
        P(c, [8, -1, 15, 1, 8, 4], S2.a, 1);
        for (const a of [-0.4, 0, 0.4]) {
          c.save();
          c.rotate(a);
          E(c, 0, -12, 1.6, 4, S2.a, 0.8);
          c.restore();
        }
        eyes2(c, 5, -2, 0, OUT, 1.8);
        line(c, -2, 10, -3, 14, S2.a, 1.6);
        line(c, 3, 10, 3, 14, S2.a, 1.6);
        break;
      }
      case "monk": {
        E(c, 0, 7, 11, 8, S2.b);
        c.beginPath();
        c.moveTo(-9, 2);
        c.lineTo(9, 12);
        c.strokeStyle = S2.d;
        c.lineWidth = 2.4;
        c.stroke();
        E(c, 0, -6, 7.5, 7.5, S2.l);
        shine(c, -3, -10, 2.4, 1.3);
        for (const x of [-2, 0, 2]) circ(c, x, -11.5, 0.7, S2.d);
        c.beginPath();
        c.arc(-2.5, -6, 1.6, 0.2, Math.PI - 0.2);
        c.moveTo(4.1, -6);
        c.arc(2.5, -6, 1.6, 0.2, Math.PI - 0.2);
        c.strokeStyle = OUT;
        c.lineWidth = 1.2;
        c.stroke();
        P(c, [-2, 1, 0, -4, 2, 1], S2.l, 1);
        for (let i = 0; i < 7; i++) circ(c, -6 + i * 2, 1.2 + Math.abs(i - 3) * 0.3, 1, "#8a4a2a");
        c.shadowColor = S2.a;
        c.shadowBlur = 10;
        c.globalAlpha = 0.6;
        c.beginPath();
        c.arc(0, -6, 10, 0, TAU3);
        c.strokeStyle = S2.a;
        c.lineWidth = 1.2;
        c.stroke();
        c.globalAlpha = 1;
        c.shadowBlur = 0;
        break;
      }
      case "comet": {
        for (let i = 0; i < 4; i++) {
          c.globalAlpha = 0.55 - i * 0.1;
          c.beginPath();
          c.moveTo(-4, -6 + i * 4);
          c.quadraticCurveTo(-16, -8 + i * 4 + Math.sin(t2 * 8 + i) * 2, -26, -10 + i * 6);
          c.strokeStyle = i % 2 ? S2.l : S2.a;
          c.lineWidth = 4 - i * 0.6;
          c.stroke();
        }
        c.globalAlpha = 1;
        c.shadowColor = S2.a;
        c.shadowBlur = 14;
        E(c, 2, 0, 9, 9, S2.b);
        c.shadowBlur = 0;
        E(c, 2, 0, 5.5, 5.5, S2.l, 0.4);
        eyes2(c, 3, -1, 3, OUT, 1.6);
        smile(c, 3, 2, 1.4);
        break;
      }
      case "vortex": {
        c.save();
        c.rotate(t2 * 1.5);
        for (let i = 0; i < 3; i++) {
          c.rotate(TAU3 / 3);
          c.beginPath();
          for (let a = 0; a < 4; a += 0.2) c.lineTo(Math.cos(a) * (4 + a * 3.4), Math.sin(a) * (4 + a * 3.4));
          c.strokeStyle = i % 2 ? S2.b : S2.a;
          c.lineWidth = 3.5;
          c.stroke();
        }
        c.restore();
        E(c, 0, 0, 8, 8, S2.d);
        E(c, 0, 0, 5.5, 5.5, "#ffffff", 1);
        c.shadowColor = S2.a;
        c.shadowBlur = 8;
        circ(c, 1, 0, 3, S2.a);
        c.shadowBlur = 0;
        circ(c, 1, 0, 1.4, OUT);
        break;
      }
      case "caster": {
        for (let i = 0; i < 5; i++) {
          const a = i * 1.256 + t2;
          circ(c, Math.cos(a) * 19, -2 + Math.sin(a) * 7, 1.6, S2.a);
        }
        line(c, 16, -4, 15, 14, "#7a5a3a", 2);
        c.shadowColor = S2.a;
        c.shadowBlur = 10;
        E(c, 16, -8 + Math.sin(t2 * 4) * 2, 4, 4, S2.a, 1);
        c.shadowBlur = 0;
        P(c, [-13, 15, -9, -4, 9, -4, 13, 15], S2.d);
        P(c, [-9, -4, 0, 5, 9, -4], S2.b);
        line(c, -12, 10, 12, 10, S2.a, 1.6);
        if (has(S2, "skull")) {
          E(c, 0, -10, 8, 8, S2.l);
          glowEyes2(c, 1, -10, 3, S2.a, 2);
          for (const x of [-2, 1, 4]) line(c, x, -5, x, -3, OUT, 1);
          c.beginPath();
          c.moveTo(-10, -4);
          c.quadraticCurveTo(-11, -22, 0, -21);
          c.quadraticCurveTo(11, -22, 10, -4);
          c.quadraticCurveTo(0, -16, -10, -4);
          c.fillStyle = S2.d;
          c.fill();
          c.strokeStyle = OUT;
          c.lineWidth = 1.2;
          c.stroke();
        } else {
          E(c, 0, -10, 8, 8, S2.l);
          eyes2(c, 1, -10, 3, has(S2, "crystal") ? S2.a : OUT, 1.7);
          if (has(S2, "nemes")) {
            P(c, [-10, -10, -8, -20, 8, -20, 10, -10, 9, 0, 6, -10, -6, -10, -9, 0], S2.b);
            for (const y of [-17, -14]) line(c, -8, y, 8, y, S2.d, 1.4);
            P(c, [-2, -21, 0, -25, 2, -21], S2.a, 0.8);
          }
          if (has(S2, "crown")) {
            P(c, [-8, -16, -8, -24, -4, -19, 0, -26, 4, -19, 8, -24, 8, -16], S2.a);
            line(c, -6, -4, 6, -4, S2.l, 1);
            E(c, 1, -3, 4, 3, "#f4f4f4", 0.8);
          }
          if (has(S2, "crystal")) {
            c.shadowColor = S2.a;
            c.shadowBlur = 10;
            P(c, [-8, -14, -6, -24, -3, -15], S2.a);
            P(c, [-2, -16, 1, -28, 4, -16], S2.a);
            P(c, [4, -15, 7, -24, 9, -14], S2.a);
            c.shadowBlur = 0;
          }
        }
        break;
      }
    }
    if (S2.acc) accessory(c, S2.acc, 0, S2.shape === "golem" ? -17 : -15, t2, { glow: S2.a, metal: S2.a, alt: S2.d, main: S2.b, eye: S2.a }, 0.7);
  }

  // src/fx.ts
  var TAU4 = Math.PI * 2;
  var ease = (k) => 1 - (1 - k) ** 3;
  function ring(c, x, y, r, col, w) {
    c.beginPath();
    c.arc(x, y, Math.max(0.1, r), 0, TAU4);
    c.strokeStyle = col;
    c.lineWidth = w;
    c.stroke();
  }
  function disc(c, x, y, r, col) {
    c.beginPath();
    c.arc(x, y, Math.max(0.1, r), 0, TAU4);
    c.fillStyle = col;
    c.fill();
  }
  function zigzag(c, x1, y1, x2, y2, seg, jit, seed) {
    c.beginPath();
    c.moveTo(x1, y1);
    for (let i = 1; i < seg; i++) {
      const k = i / seg, j = Math.sin(seed * 12.9 + i * 78.2) * jit;
      c.lineTo(x1 + (x2 - x1) * k + j, y1 + (y2 - y1) * k);
    }
    c.lineTo(x2, y2);
  }
  var S_CUR = null;
  var S_MON = (id) => S_CUR?.monsters.find((m) => m.id === id && m.hp > 0);
  function drawSkill(c, f, t2) {
    if (f.t < 0) return;
    const k = f.t / f.life, r = f.r ?? 50, col = f.color ?? "#fff";
    c.save();
    c.shadowColor = col;
    c.shadowBlur = 12;
    switch (f.sub) {
      case "ring":
        c.globalAlpha = 1 - k;
        ring(c, f.x, f.y, r * ease(k), col, 4);
        break;
      case "whirl": {
        c.globalAlpha = 1 - k * 0.8;
        const a0 = k * 14;
        for (let i = 0; i < 3; i++) {
          c.beginPath();
          c.arc(f.x, f.y, r * (0.45 + 0.55 * ease(k)), a0 + i * 2.09, a0 + i * 2.09 + 1.3);
          c.strokeStyle = "#eef4ff";
          c.lineWidth = 6 * (1 - k) + 1.5;
          c.lineCap = "round";
          c.stroke();
        }
        c.globalAlpha = (1 - k) * 0.25;
        disc(c, f.x, f.y, r * ease(k), "#ffffff");
        break;
      }
      case "eclipse": {
        c.globalAlpha = (1 - k) * 0.7;
        disc(c, f.x, f.y, 28 * ease(Math.min(1, k * 2)), "#140c22");
        c.globalAlpha = 1 - k * 0.6;
        for (let i = 0; i < 6; i++) {
          if (k < i / 9) break;
          const a = i * 1.05 + 0.4, L = 30;
          c.beginPath();
          c.moveTo(f.x - Math.cos(a) * L, f.y - Math.sin(a) * L);
          c.lineTo(f.x + Math.cos(a) * L, f.y + Math.sin(a) * L);
          c.strokeStyle = "#ff4d6a";
          c.lineWidth = 3;
          c.stroke();
        }
        break;
      }
      case "blizzard": {
        c.globalAlpha = (1 - k) * 0.35;
        disc(c, f.x, f.y, r * ease(Math.min(1, k * 3)), "#bff6ff");
        c.globalAlpha = 1 - k;
        ring(c, f.x, f.y, r * ease(Math.min(1, k * 3)), "#e6fbff", 2);
        for (let i = 0; i < 14; i++) {
          const a = i * 0.45 + k * 5, rr3 = r * (0.2 + i * 37 % 80 / 100);
          const x = f.x + Math.cos(a) * rr3, y = f.y + Math.sin(a) * rr3 * 0.8;
          c.strokeStyle = "#ffffff";
          c.lineWidth = 1.4;
          for (let j = 0; j < 3; j++) {
            const b = j * Math.PI / 3;
            c.beginPath();
            c.moveTo(x - Math.cos(b) * 3, y - Math.sin(b) * 3);
            c.lineTo(x + Math.cos(b) * 3, y + Math.sin(b) * 3);
            c.stroke();
          }
        }
        break;
      }
      case "quake": {
        c.shadowBlur = 0;
        c.globalAlpha = 1 - k;
        for (let i = 0; i < 7; i++) {
          const a = i * 0.9 + 0.3;
          const L = r * ease(Math.min(1, k * 2.5));
          zigzag(c, f.x, f.y, f.x + Math.cos(a) * L, f.y + Math.sin(a) * L * 0.7, 4, 4, i);
          c.strokeStyle = "#5a4026";
          c.lineWidth = 2.5;
          c.stroke();
        }
        c.globalAlpha = (1 - k) * 0.5;
        ring(c, f.x, f.y, r * ease(k), "#c9a774", 10);
        break;
      }
      case "harvest": {
        const el = f.t, X = f.x, Y = f.y, flip = Y < 150, PX = X, PY = flip ? Y + 92 : Y - 92, H = 64, B = 62;
        const LAV = "#b9a8ff", PALE = "#efe8ff";
        c.shadowBlur = 0;
        // the moon rises and glows, then fades once the scythe has swung
        const mA = el < 0.3 ? ease(el / 0.3) : el < 0.75 ? 1 : Math.max(0, 1 - (el - 0.75) / 0.3);
        if (mA > 0) {
          const R = 30 * (0.6 + 0.4 * Math.min(1, el / 0.3));
          c.globalAlpha = mA * 0.35;
          disc(c, PX, PY, R * 1.9, LAV);
          c.globalAlpha = mA;
          c.shadowColor = LAV;
          c.shadowBlur = 24;
          c.beginPath();
          c.arc(PX, PY, R, 0, Math.PI * 2);
          c.arc(PX + R * 0.45, PY - R * 0.2, R * 0.82, 0, Math.PI * 2, true);
          c.fillStyle = PALE;
          c.fill("evenodd");
          c.shadowBlur = 0;
        }
        // the scythe swings from the moon across the group, leaving a crescent trail
        const s0 = (flip ? 0 : Math.PI) + 1.45, s1 = (flip ? 0 : Math.PI) - 1.45;
        if (el > 0.22 && el < 0.85) {
          const q = Math.min(1, Math.max(0, (el - 0.25) / 0.2)), sw = q < 0.5 ? 2 * q * q : 1 - 2 * (1 - q) * (1 - q);
          const rot = s0 + (s1 - s0) * sw, a = el < 0.62 ? Math.min(1, (el - 0.22) / 0.08) : Math.max(0, 1 - (el - 0.62) / 0.23);
          // trail
          if (q > 0) {
            c.globalAlpha = a * 0.4;
            c.shadowColor = LAV;
            c.shadowBlur = 14;
            c.beginPath();
            const toA = (r2) => r2 - Math.PI / 2, tail = rot + 1.1;
            c.arc(PX, PY, H + B * 0.85, toA(Math.min(s0, tail)), toA(rot), true);
            c.strokeStyle = LAV;
            c.lineWidth = 16;
            c.lineCap = "round";
            c.stroke();
            c.globalAlpha = a * 0.9;
            c.beginPath();
            c.arc(PX, PY, H + B * 1.05, toA(Math.min(s0, rot + 1.1)), toA(rot), true);
            c.strokeStyle = PALE;
            c.lineWidth = 3;
            c.stroke();
          }
          c.globalAlpha = a;
          c.save();
          c.translate(PX, PY);
          c.rotate(rot);
          c.shadowBlur = 0;
          line(c, 0, 0, 0, -H, OUT, 6);
          line(c, 0, 0, 0, -H, "#3a2f5e", 3.6);
          c.shadowColor = LAV;
          c.shadowBlur = 16;
          c.beginPath();
          c.moveTo(-2, -H - 4);
          c.quadraticCurveTo(B * 0.75, -H - B * 0.45, B * 1.15, -H + B * 0.5);
          c.quadraticCurveTo(B * 0.55, -H - B * 0.08, -2, -H + 6);
          c.closePath();
          c.fillStyle = "#ded4ff";
          c.fill();
          c.strokeStyle = OUT;
          c.lineWidth = 1.8;
          c.stroke();
          c.beginPath();
          c.moveTo(0, -H - 2);
          c.quadraticCurveTo(B * 0.72, -H - B * 0.38, B * 1.1, -H + B * 0.46);
          c.strokeStyle = "#ffffff";
          c.lineWidth = 2;
          c.stroke();
          circ(c, 0, -H, 3.4, "#c9b8ff");
          c.restore();
        }
        // souls rising from the monsters it reaped
        if (el > 0.44) {
          const q = (el - 0.44) / (f.life - 0.44), p = f.souls ?? [];
          for (let i = 0; i < p.length; i += 2) {
            const x = p[i] + Math.sin(el * 8 + i) * 4, y = p[i + 1] - 10 - q * 50;
            c.save();
            c.translate(x, y);
            c.scale(1.5, 1.5);
            c.translate(-x, -y);
            c.globalAlpha = (1 - q) * 0.85;
            c.shadowColor = LAV;
            c.shadowBlur = 10;
            c.beginPath();
            c.moveTo(x - 5, y);
            c.quadraticCurveTo(x - 5, y - 9, x, y - 10);
            c.quadraticCurveTo(x + 5, y - 9, x + 5, y);
            c.quadraticCurveTo(x + 2, y + 2, x, y + 8);
            c.quadraticCurveTo(x - 2, y + 2, x - 5, y);
            c.fillStyle = PALE;
            c.fill();
            c.shadowBlur = 0;
            circ(c, x - 1.6, y - 4, 0.9, "#3a2f5e");
            circ(c, x + 1.6, y - 4, 0.9, "#3a2f5e");
            c.restore();
          }
          // the cut line across the group
          if (el < 0.75) {
            c.globalAlpha = 1 - (el - 0.44) / 0.31;
            c.shadowColor = LAV;
            c.shadowBlur = 14;
            line(c, X - f.r, Y + 8, X + f.r, Y - 8, PALE, 4);
          }
        }
        c.globalAlpha = 1;
        break;
      }
      case "breath": {
        const sx = f.sx, sy = f.sy;
        const a = Math.atan2(f.y - sy, f.x - sx), d = Math.hypot(f.x - sx, f.y - sy);
        c.globalAlpha = 1 - k;
        c.translate(sx, sy);
        c.rotate(a);
        const g = c.createLinearGradient(0, 0, d, 0);
        g.addColorStop(0, "rgba(255,240,150,.9)");
        g.addColorStop(0.5, "rgba(255,140,40,.8)");
        g.addColorStop(1, "rgba(220,50,30,.6)");
        const L = d * ease(Math.min(1, k * 3));
        c.beginPath();
        c.moveTo(0, -4);
        c.lineTo(L, -r * 0.6);
        c.quadraticCurveTo(L + 18, 0, L, r * 0.6);
        c.lineTo(0, 4);
        c.closePath();
        c.fillStyle = g;
        c.fill();
        break;
      }
      case "prison": {
        const g = ease(Math.min(1, k * 3));
        c.globalAlpha = 1 - k * 0.7;
        ring(c, f.x, f.y, r * g, "#6fd2ff", 3);
        ring(c, f.x, f.y, r * g * 0.7, "rgba(111,210,255,.6)", 1.5);
        for (let i = 0; i < 6; i++) {
          const a = i * TAU4 / 6 + t2 * 1.5, x = f.x + Math.cos(a) * r * g, y = f.y + Math.sin(a) * r * g * 0.7;
          c.fillStyle = "rgba(160,230,255,.85)";
          c.fillRect(x - 2.5, y - 26 * g, 5, 26 * g);
          c.save();
          c.translate(x, y - 30 * g);
          c.rotate(t2 * 3);
          c.fillStyle = "#9fe2ff";
          c.beginPath();
          c.moveTo(0, -4);
          c.lineTo(3, 0);
          c.lineTo(0, 4);
          c.lineTo(-3, 0);
          c.closePath();
          c.fill();
          c.restore();
        }
        break;
      }
      case "rain": {
        c.globalAlpha = Math.min(1, (1 - k) * 2);
        c.shadowBlur = 0;
        c.globalAlpha *= 0.4;
        disc(c, f.x, f.y, r, f.item === "arrow" ? "#3e8a4f" : "#2f5a3e");
        c.globalAlpha = Math.min(1, (1 - k) * 2);
        for (let i = 0; i < 14; i++) {
          const p = Math.min(1, Math.max(0, k * 1.7 - i / 22));
          if (p <= 0 || p >= 1) continue;
          const ox = Math.sin(i * 91.7) * r * 0.85, oy = Math.cos(i * 53.3) * r * 0.6;
          drawProj(c, f.item ?? "arrow", f.x + ox - 30 * (1 - p), f.y + oy - 140 * (1 - p), 1.35, t2, f.item === "skull" ? "#9dff9a" : "#b7ff7a");
        }
        break;
      }
      case "chains": {
        const p = f.pts ?? [];
        c.globalAlpha = 1 - k;
        c.beginPath();
        c.moveTo(f.x, f.y);
        for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
        c.strokeStyle = "#c08bff";
        c.lineWidth = 3.5;
        c.setLineDash([6, 4]);
        c.lineDashOffset = -t2 * 40;
        c.stroke();
        c.setLineDash([]);
        for (let i = 0; i < p.length; i += 2) ring(c, p[i], p[i + 1], 10 + 6 * Math.sin(t2 * 10), "#e2c4ff", 2);
        break;
      }
      case "tide":
      case "blaze": {
        const fire = f.sub === "blaze";
        const R2 = r * ease(k);
        c.globalAlpha = (1 - k) * 0.22;
        disc(c, f.x, f.y, R2, fire ? "#ff8a2a" : "#8a4ae0");
        c.globalAlpha = 1 - k;
        ring(c, f.x, f.y, R2, fire ? "#ff8a2a" : "#8a4ae0", 20 * (1 - k) + 4);
        ring(c, f.x, f.y, R2 * 0.85, fire ? "#ffe07a" : "#d1a6ff", 3);
        for (let i = 0; i < 18; i++) {
          const a = i * TAU4 / 18 + k * 2, x = f.x + Math.cos(a) * R2, y = f.y + Math.sin(a) * R2;
          disc(c, x, y - 6 * Math.sin(t2 * 8 + i), fire ? 4 : 5, fire ? "#ffcf4a" : "#b46bff");
        }
        break;
      }
      case "meteor": {
        const p = Math.min(1, k / 0.95);
        const x = f.x - 70 * (1 - p), y = f.y - 280 * (1 - p);
        c.globalAlpha = 0.25 + p * 0.35;
        c.shadowBlur = 0;
        disc(c, f.x, f.y, 10 + p * 22, "rgba(60,20,10,.6)");
        c.globalAlpha = 1;
        c.shadowColor = "#ffb02e";
        c.shadowBlur = 20;
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x - 30, y - 110);
        c.lineTo(x + 8, y - 4);
        c.closePath();
        c.fillStyle = "rgba(255,180,60,.55)";
        c.fill();
        disc(c, x, y, 11, "#ffcf4a");
        disc(c, x + 2, y + 1, 6, "#fff3c0");
        break;
      }
      case "thunder": {
        const p = f.pts ?? [], el = f.t;
        const P = { core: "#ffffff", glow: "#2a9cff", dark: "#06204a", ring: "#8ad8ff", cloud: "#2e3a52", lw: 7 };
        for (let i = 0, j = 0; i < p.length; i += 2, j++) {
          const x = p[i], y = p[i + 1], top = Math.max(-10, y - 230), lt = el - j * 0.04;
          if (lt < 0) continue;
          // storm cloud the bolt drops from
          const ca = Math.min(1, lt * 6) * Math.max(0, 1 - Math.max(0, lt - 0.4) * 3);
          c.save();
          c.shadowBlur = 0;
          c.globalAlpha = ca * 0.9;
          for (const [dx, dy, rr] of [[-16, 2, 14], [0, -4, 18], [16, 2, 14], [6, 6, 12], [-8, 6, 12]]) disc(c, x + dx, top + dy, rr, P.cloud);
          c.restore();
          // scorch mark that stays a moment
          if (lt < 0.8) {
            c.save();
            c.shadowBlur = 0;
            c.globalAlpha = 0.35 * (1 - lt / 0.8);
            ell(c, x, y + 4, 22, 9, P.dark);
            c.restore();
          }
          if (lt > 0.35) continue;
          const q = lt / 0.35, a = 1 - q;
          zigzag(c, x, top + 6, x, y, 9, 13, j * 7 + Math.floor(el * 25));
          c.lineJoin = "round";
          c.shadowBlur = 0;
          c.globalAlpha = a * 0.75;
          c.strokeStyle = P.dark;
          c.lineWidth = P.lw + 6;
          c.stroke();
          c.shadowColor = P.glow;
          c.shadowBlur = 22;
          c.globalAlpha = a * 0.7;
          c.strokeStyle = P.glow;
          c.lineWidth = P.lw + 4;
          c.stroke();
          c.globalAlpha = a;
          c.strokeStyle = P.core;
          c.lineWidth = P.lw * 0.6;
          c.stroke();
          // impact: flash, expanding ring, sparks
          c.globalAlpha = a;
          disc(c, x, y, 30 * (1 - q * 0.6), P.glow);
          disc(c, x, y, 16 * (1 - q * 0.5), P.core);
          ring(c, x, y, 12 + q * 64, P.ring, 6 * a + 1);
          for (let r2 = 0; r2 < 8; r2++) {
            const g = r2 * 0.785 + j, d1 = 14 + q * 18, d2 = 26 + q * 30;
            line(c, x + Math.cos(g) * d1, y + Math.sin(g) * d1 * 0.7, x + Math.cos(g) * d2, y + Math.sin(g) * d2 * 0.7, P.core, 2.4 * a + 0.5);
          }
        }
        break;
      }
      case "beam": {
        const w = r * (1 - k * 0.6);
        const g = c.createLinearGradient(0, 0, 0, f.y);
        g.addColorStop(0, "rgba(255,255,255,0)");
        g.addColorStop(1, col);
        c.globalAlpha = (1 - k) * 0.85;
        c.fillStyle = g;
        c.fillRect(f.x - w / 2, 0, w, f.y);
        c.globalAlpha = 1 - k;
        ring(c, f.x, f.y, 10 + k * 40, col, 4 * (1 - k) + 1);
        break;
      }
      case "rise": {
        c.globalAlpha = 1 - k;
        c.beginPath();
        c.ellipse(f.x, f.y + 8, 16 * ease(Math.min(1, k * 3)), 5, 0, 0, TAU4);
        c.fillStyle = "rgba(30,20,40,.55)";
        c.fill();
        for (let i = 0; i < 6; i++) {
          const a = i * 1.05, rr3 = 6 + k * 14;
          disc(c, f.x + Math.cos(a) * rr3, f.y + 6 - k * 26 + Math.sin(a) * 3, 2.2 * (1 - k) + 0.5, col);
        }
        ring(c, f.x, f.y + 8, 6 + k * 16, col, 2);
        break;
      }
      case "web": {
        const g = ease(Math.min(1, k * 4));
        c.globalAlpha = k > 0.8 ? (1 - k) * 5 : 0.9;
        c.shadowBlur = 4;
        c.strokeStyle = "#eef8ee";
        c.lineWidth = 1.3;
        for (let i = 0; i < 10; i++) {
          const a = i * TAU4 / 10;
          c.beginPath();
          c.moveTo(f.x, f.y);
          c.lineTo(f.x + Math.cos(a) * r * g, f.y + Math.sin(a) * r * g * 0.75);
          c.stroke();
        }
        for (let j = 1; j <= 4; j++) {
          c.beginPath();
          for (let i = 0; i <= 10; i++) {
            const a = i * TAU4 / 10, rr3 = r * g * j / 4;
            const x = f.x + Math.cos(a) * rr3, y = f.y + Math.sin(a) * rr3 * 0.75;
            i ? c.lineTo(x, y) : c.moveTo(x, y);
          }
          c.stroke();
        }
        c.globalAlpha *= 0.25;
        disc(c, f.x, f.y, r * g, "#7dff9a");
        break;
      }

      case "redo": {
        for (let i = 0; i < 2; i++) {
          const q = Math.min(1, Math.max(0, (k - i * 0.35) * 2.2));
          if (q <= 0) continue;
          c.globalAlpha = (1 - q) * (i ? 1 : 0.55);
          c.save();
          c.translate(f.x, f.y);
          c.rotate(-0.8 + i * 0.5);
          c.beginPath();
          c.moveTo(-34 + q * 10, -6);
          c.quadraticCurveTo(0, 14, 34 - q * 10, -6);
          c.strokeStyle = i ? "#ffffff" : "#9fc8ff";
          c.lineWidth = 6 * (1 - q) + 2;
          c.lineCap = "round";
          c.stroke();
          c.restore();
        }
        break;
      }
      case "crescent": {
        c.globalAlpha = (1 - k) * 0.6;
        c.translate(f.x, f.y);
        c.rotate(-2 + ease(k) * 4.4);
        c.beginPath();
        c.arc(0, 0, r, -1.1, 1.1);
        c.arc(-r * 0.2, 0, r * 0.9, 0.95, -0.95, true);
        c.closePath();
        c.fillStyle = col;
        c.fill();
        c.globalAlpha = 1 - k;
        c.strokeStyle = "#ffffff";
        c.lineWidth = 2;
        c.stroke();
        break;
      }
      case "flask": {
        const fly = Math.min(1, k / 0.32);
        if (fly < 1) {
          const x = f.sx + (f.x - f.sx) * fly, y = f.sy + (f.y - f.sy) * fly - Math.sin(fly * Math.PI) * 70;
          c.save();
          c.translate(x, y);
          c.rotate(fly * 12);
          c.scale(1.6, 1.6);
          ell(c, 0, 1, 5, 5.5, "#ff5d73");
          poly2(c, [-2, -4, 2, -4, 2, -8, -2, -8], "#f4efe2", "#2a1f33");
          c.restore();
        } else {
          const q = (k - 0.32) / 0.68;
          c.globalAlpha = (1 - q) * 0.5;
          disc(c, f.x, f.y, r * (0.6 + 0.4 * ease(Math.min(1, q * 4))), "#3fae5a");
          c.globalAlpha = 1 - q;
          for (let i = 0; i < 9; i++) {
            const a = i * 0.7, rr3 = r * (0.25 + (i * 31 % 70) / 100);
            const by = f.y + Math.sin(a) * rr3 * 0.7 - q * 26 * (0.5 + (i % 3) / 3);
            ring(c, f.x + Math.cos(a) * rr3, by, 3 + (i % 3) * 1.5, i % 2 ? "#7dff9a" : "#ff8aa0", 1.6);
          }
          if (q < 0.25) {
            c.globalAlpha = 1 - q * 4;
            for (let i = 0; i < 6; i++) {
              const a = i * 1.05;
              line(c, f.x + Math.cos(a) * 6, f.y + Math.sin(a) * 6, f.x + Math.cos(a) * (14 + q * 60), f.y + Math.sin(a) * (14 + q * 60), "#f4efe2", 2);
            }
          }
        }
        break;
      }
      case "seals": {
        const ms = (f.ids ?? []).map((id) => S_MON(id)).filter(Boolean);
        c.globalAlpha = Math.min(1, (1 - k) * 4);
        for (let i = 0; i < ms.length; i++) {
          const m = ms[i], n = ms[(i + 1) % ms.length];
          if (ms.length > 1) {
            c.setLineDash([5, 4]);
            line(c, m.x, m.y - 6, n.x, n.y - 6, "#ff8aa0", 2);
            c.setLineDash([]);
          }
          c.save();
          c.translate(m.x, m.y - 26);
          c.rotate(Math.sin(t2 * 4 + i) * 0.2);
          poly2(c, [-5, -9, 5, -9, 5, 9, -5, 9], "#ffe9b0", "#2a1f33");
          talismanGlyph(c, 3.8, 7.6);
          c.restore();
        }
        break;
      }
      case "starslash": {
        c.globalAlpha = 1 - k;
        const g = ease(Math.min(1, k * 2.5));
        for (let i = 0; i < 5; i++) {
          const a1 = -Math.PI / 2 + i * TAU4 * 2 / 5, a2 = -Math.PI / 2 + (i + 1) * TAU4 * 2 / 5;
          line(c, f.x + Math.cos(a1) * 34 * g, f.y + Math.sin(a1) * 34 * g, f.x + Math.cos(a2) * 34 * g, f.y + Math.sin(a2) * 34 * g, "#ffe999", 3.4);
        }
        c.globalAlpha = (1 - k) * 0.4;
        disc(c, f.x, f.y, 18 * g, "#fff3c0");
        break;
      }
      case "miasma": {
        for (let i = 0; i < 8; i++) {
          const a = i * 0.8 + k * 1.5, rr3 = r * (0.3 + (i * 37 % 60) / 100);
          c.globalAlpha = (1 - k) * 0.35;
          disc(c, f.x + Math.cos(a) * rr3, f.y + Math.sin(a) * rr3 * 0.7, r * 0.42 * ease(Math.min(1, k * 4)), i % 2 ? "#5fd07a" : "#3a8a4a");
        }
        c.globalAlpha = (1 - k) * 0.8;
        ring(c, f.x, f.y, r * ease(Math.min(1, k * 3)), "#7dff9a", 2);
        break;
      }
      case "anvil": {
        for (let i = 0; i < 3; i++) {
          const q = (k + i / 3) % 1;
          c.globalAlpha = (1 - q) * (1 - k * 0.5);
          ring(c, f.x, f.y - 6, r * q, "#ff9a3c", 3);
        }
        c.globalAlpha = 1 - k;
        for (let i = 0; i < 8; i++) {
          const a = i * 0.785 + 0.3, d = 10 + k * 40;
          circ(c, f.x + Math.cos(a) * d, f.y - 8 + Math.sin(a) * d - k * 10, 2.2, "#ffd36a");
        }
        break;
      }
      case "maw": {
        const g = ease(Math.min(1, k * 2.5));
        c.globalAlpha = (1 - k) * 0.95;
        c.shadowColor = "#b46bff";
        c.shadowBlur = 22;
        disc(c, f.x, f.y, r * 0.95 * g, "#7a3ad8");
        c.shadowBlur = 0;
        disc(c, f.x, f.y, r * 0.85 * g, "#140820");
        for (let i = 0; i < 3; i++) {
          c.beginPath();
          c.arc(f.x, f.y, r * (0.3 + i * 0.22) * g, k * 9 + i * 2, k * 9 + i * 2 + 4);
          c.strokeStyle = i === 1 ? "#d08bff" : "#7a3ad8";
          c.lineWidth = 3;
          c.stroke();
        }
        if (k > 0.4) {
          const bite = Math.min(1, (k - 0.4) * 4);
          for (const sd of [-1, 1]) for (let i = 0; i < 5; i++) {
            const x = f.x - r * 0.6 + i * r * 0.3, y = f.y + sd * r * 0.6 * (1 - bite);
            poly2(c, [x - 10, y, x + 10, y, x, y - sd * 24], "#f0e6ff", "#2a1f33");
          }
        }
        break;
      }
      case "zap": {
        // lightning arc jumping between two monsters
        c.globalAlpha = 1 - k;
        zigzag(c, f.x, f.y, f.x2, f.y2, 6, 7, f.seed + Math.floor(f.t * 30));
        c.lineJoin = "round";
        c.shadowBlur = 0;
        c.strokeStyle = "#06204a";
        c.lineWidth = 6;
        c.stroke();
        c.shadowColor = "#2a9cff";
        c.shadowBlur = 14;
        c.strokeStyle = "#2a9cff";
        c.lineWidth = 4;
        c.stroke();
        c.strokeStyle = "#ffffff";
        c.lineWidth = 1.8;
        c.stroke();
        break;
      }
      case "bite": {
        // two rows of fangs close in from the left and right and snap shut on the target
        const W = r * 0.4, H = r * 0.6, L = W * 1.55, open = 0.28, snap = 0.4;
        const g = k < open ? W * 1.8 : k < snap ? W * 1.8 * (1 - ease((k - open) / (snap - open))) : 0;
        const sc = k < open ? 0.75 + 0.25 * ease(k / open) : 1;
        const shake = k > snap && k < snap + 0.15 ? Math.sin(k * 120) * 2 : 0;
        const fade = k < 0.75 ? 1 : 1 - (k - 0.75) / 0.25;
        const TEETH = "#2e5f96", GLOW = "#5ab8ff";
        c.save();
        c.translate(f.x, f.y + shake);
        c.scale(sc, sc);
        c.globalAlpha = fade;
        c.shadowBlur = 0;
        // glowing light inside the mouth
        const gl = c.createRadialGradient(0, 0, 2, 0, 0, H * 1.3);
        gl.addColorStop(0, k >= snap ? "rgba(200,240,255,.95)" : "rgba(120,200,255,.55)");
        gl.addColorStop(1, "rgba(90,184,255,0)");
        c.fillStyle = gl;
        c.beginPath();
        c.ellipse(0, 0, W * 1.3 + g / 2, H * 1.3, 0, 0, Math.PI * 2);
        c.fill();
        c.shadowColor = GLOW;
        c.shadowBlur = 12;
        for (const side of [-1, 1]) {
          const n = side < 0 ? 5 : 4, x0 = side * (W * 0.95 + g / 2);
          // the curved jaw holding the teeth
          c.beginPath();
          c.moveTo(x0, -H);
          c.quadraticCurveTo(x0 + side * W * 0.7, 0, x0, H);
          c.lineCap = "round";
          c.strokeStyle = TEETH;
          c.lineWidth = W * 0.42;
          c.stroke();
          for (let i = 0; i < n; i++) {
            const u = (i + 0.5) / n * 2 - 1, by = u * H * 0.92, bx = x0 + side * W * 0.3 * (1 - u * u), w = H / n * 0.92;
            const len = L * (1 - Math.abs(u) * 0.3), tx = bx - side * len, ty = by * 0.8;
            c.beginPath();
            c.moveTo(bx, by - w);
            c.quadraticCurveTo(bx - side * len * 0.5, by - w * 0.55, tx, ty);
            c.quadraticCurveTo(bx - side * len * 0.5, by + w * 0.55, bx, by + w);
            c.closePath();
            c.fillStyle = TEETH;
            c.fill();
          }
        }
        c.restore();
        if (k > snap) {
          // glowing ring and spikes bursting out of the bite
          const q = (k - snap) / (1 - snap), R2 = H * (1.15 + q * 0.6);
          c.globalAlpha = 1 - q;
          c.shadowColor = GLOW;
          c.shadowBlur = 12;
          ring(c, f.x, f.y, R2, GLOW, 5 * (1 - q) + 1.5);
          if (q < 0.6)
            for (let i = 0; i < 6; i++) {
              const a2 = i * 1.047 + 0.5, d1 = R2 * 0.95, d2 = R2 * (1.12 + q * 0.4);
              line(c, f.x + Math.cos(a2) * d1, f.y + Math.sin(a2) * d1, f.x + Math.cos(a2) * d2, f.y + Math.sin(a2) * d2, GLOW, 3 * (1 - q) + 1);
            }
        }
        break;
      }
      case "zaphit": {
        const a = 1 - k;
        c.globalAlpha = a;
        disc(c, f.x, f.y, r * (1 - k * 0.5), "#2a9cff");
        disc(c, f.x, f.y, r * 0.5 * (1 - k * 0.4), "#ffffff");
        ring(c, f.x, f.y, r * 0.6 + k * r * 1.4, "#8ad8ff", 4 * a + 1);
        for (let i = 0; i < 6; i++) {
          const g = i * 1.047 + f.x * 0.1, d1 = r * (0.6 + k * 0.6), d2 = r * (1.1 + k);
          line(c, f.x + Math.cos(g) * d1, f.y + Math.sin(g) * d1, f.x + Math.cos(g) * d2, f.y + Math.sin(g) * d2, "#ffffff", 2 * a + 0.4);
        }
        break;
      }
      case "zone": {
        // a glowing area: quick flash, filled disc, thick ring
        const g = ease(Math.min(1, k * 4)), a = (k < 0.6 ? 1 : (1 - k) / 0.4) * 0.6;
        c.shadowColor = f.color;
        c.shadowBlur = 10;
        c.globalAlpha = a * 0.25;
        disc(c, f.x, f.y, f.r * g, f.color);
        c.globalAlpha = a;
        ring(c, f.x, f.y, f.r * g, f.color, 5);
        c.shadowBlur = 0;
        ring(c, f.x, f.y, f.r * g, "#ffffff", 1.6);
        c.globalAlpha = 1;
        break;
      }
      case "hasted": {
        // the hero glows and arrows rise to show the speed buff
        // kept small and faint: in big fights many heroes get it at once
        const a = (k < 0.7 ? Math.min(1, k * 5) : (1 - k) / 0.3) * 0.5;
        c.globalAlpha = a;
        c.save();
        c.translate(f.x, f.y + 18);
        c.scale(1, 0.32);
        ring(c, 0, 0, 15, f.color, 4);
        c.restore();
        for (let i = 0; i < 2; i++) {
          const ax = f.x - 16 + i * 32, ay = f.y + 6 - ((k * 36 + i * 14) % 26);
          if (f.power) {
            // damage buff: glowing plus signs and sparks
            line(c, ax - 5, ay - 4, ax + 5, ay - 4, f.color, 3);
            line(c, ax, ay - 9, ax, ay + 1, f.color, 3);
          } else {
            poly2(c, [ax - 5, ay, ax + 5, ay, ax, ay - 8], f.color);
            line(c, ax, ay, ax, ay + 8, f.color, 2.4);
          }
        }
        c.globalAlpha = 1;
        break;
      }
      case "mark": {
        const m = S_MON(f.mid), x = m ? m.x : f.x, y = m ? m.y : f.y, C = f.color;
        // kept soft so the hit reads without covering the monster
        const pop = Math.min(1, k * 5), fade = (k < 0.7 ? 1 : (1 - k) / 0.3) * 0.38;
        c.shadowColor = C;
        c.shadowBlur = 6;
        c.globalAlpha = fade;
        if (f.style === "flame") {
          // flames licking up the monster
          for (let i = 0; i < 3; i++) {
            const h = (16 + i % 2 * 6) * pop * (1 + Math.sin(f.t * 20 + i * 2 + f.seed) * 0.15), fx2 = x - 7 + i * 7;
            c.beginPath();
            c.moveTo(fx2 - 5, y + 6);
            c.quadraticCurveTo(fx2 - 6, y - h * 0.4, fx2, y - h);
            c.quadraticCurveTo(fx2 + 6, y - h * 0.4, fx2 + 5, y + 6);
            c.closePath();
            c.fillStyle = C;
            c.fill();
          }
          c.shadowBlur = 0;
          disc(c, x, y + 2, 5 * pop, "#fff3d0");
        } else if (f.style === "clock") {
          // a frozen clock over the monster's head
          const R = 9 * pop, yy = y - 26;
          disc(c, x, yy, R + 2, "#ffffff");
          c.shadowBlur = 0;
          disc(c, x, yy, R, "#d8f0ff");
          ring(c, x, yy, R, "#4fb8ff", 1.6);
          line(c, x, yy, x, yy - R * 0.75, "#1a3a6a", 1.6);
          line(c, x, yy, x + R * 0.5, yy, "#1a3a6a", 1.6);
          c.globalAlpha = fade * 0.35;
          disc(c, x, y, 14, "#9fdcff");
        } else if (f.style === "rewind") {
          // a golden arrow spinning backwards around the monster
          const a0 = -f.t * 9 + f.seed;
          c.beginPath();
          c.arc(x, y - 4, 15 * pop, a0, a0 + 4.4);
          c.strokeStyle = C;
          c.lineWidth = 3;
          c.stroke();
          const ax = x + Math.cos(a0) * 15 * pop, ay = y - 4 + Math.sin(a0) * 15 * pop;
          disc(c, ax, ay, 3.5, "#ffffff");
        } else if (f.style === "slash") {
          for (let i = 0; i < 3; i++) line(c, x - 10 + i * 7, y - 14, x - 4 + i * 7, y + 10, C, 4 * fade + 1);
          c.shadowBlur = 0;
          for (let i = 0; i < 3; i++) line(c, x - 10 + i * 7, y - 14, x - 4 + i * 7, y + 10, "#ffe0d0", 1.4);
        } else if (f.style === "burst") {
          // a starburst on the monster
          const R = 6 + pop * 14;
          for (let i = 0; i < 8; i++) {
            const a = i * Math.PI / 4 + f.seed;
            line(c, x + Math.cos(a) * R * 0.35, y - 4 + Math.sin(a) * R * 0.35, x + Math.cos(a) * R, y - 4 + Math.sin(a) * R, C, 3.2);
          }
          c.shadowBlur = 0;
          disc(c, x, y - 4, 4 + 3 * (1 - k), "#ffffff");
        } else if (f.style === "cage") {
          // glowing rune bars around the monster
          for (const dx of [-10, -3.5, 3.5, 10]) line(c, x + dx, y + 8, x + dx, y + 8 - 26 * pop, C, 2.6);
          line(c, x - 12, y + 8 - 26 * pop, x + 12, y + 8 - 26 * pop, C, 3);
          line(c, x - 12, y + 8, x + 12, y + 8, C, 3);
        } else if (f.style === "rift") {
          // a purple swirl dragging the monster back
          c.beginPath();
          for (let i = 0; i <= 20; i++) {
            const a = i * 0.6 + f.t * 10, rr = (2 + i * 0.75) * pop;
            i ? c.lineTo(x + Math.cos(a) * rr, y + 4 + Math.sin(a) * rr * 0.5) : c.moveTo(x + Math.cos(a) * rr, y + 4 + Math.sin(a) * rr * 0.5);
          }
          c.strokeStyle = C;
          c.lineWidth = 2.6;
          c.stroke();
        }
        c.globalAlpha = 1;
        break;
      }
      case "sunrise": {
        const el = f.t, GOLD = "#ffcf4a", PALE = "#fff6d6";
        c.shadowBlur = 0;
        // wings of light open behind the Seraph
        if (el < 0.9) {
          const q = Math.min(1, el / 0.25), a = el < 0.6 ? 1 : 1 - (el - 0.6) / 0.3;
          c.globalAlpha = a * 0.8;
          c.shadowColor = GOLD;
          c.shadowBlur = 14;
          for (const sd of [-1, 1]) for (const [ang, len] of [[-0.5, 46], [0.15, 38]]) {
            c.save();
            c.translate(f.hx, f.hy - 12);
            c.scale(sd, 1);
            c.rotate(ang - 0.6 * (1 - q));
            c.beginPath();
            c.moveTo(4, 0);
            c.quadraticCurveTo(len * 0.6 * q, -16 * q, len * q, -4);
            c.quadraticCurveTo(len * 0.6 * q, 6, 4, 6);
            c.closePath();
            c.fillStyle = PALE;
            c.fill();
            c.strokeStyle = GOLD;
            c.lineWidth = 1.5;
            c.stroke();
            c.restore();
          }
        }
        // the sun rises into place and shines
        const rise = ease(Math.min(1, el / 0.45)), sy = f.y + 50 * (1 - rise), sa = el < 1.05 ? 1 : Math.max(0, 1 - (el - 1.05) / 0.45);
        const R = 26 + 6 * rise;
        c.globalAlpha = sa * rise;
        c.save();
        c.translate(f.x, sy);
        c.rotate(el * 0.8);
        c.shadowColor = GOLD;
        c.shadowBlur = 26;
        for (let i = 0; i < 12; i++) {
          c.rotate(Math.PI / 6);
          poly2(c, [-5, -R - 2, 5, -R - 2, 0, -R - (i % 2 ? 14 : 24)], GOLD);
        }
        c.restore();
        c.globalAlpha = sa * rise * 0.3;
        disc(c, f.x, sy, R * 2.2, GOLD);
        c.globalAlpha = sa * rise;
        c.shadowColor = GOLD;
        c.shadowBlur = 30;
        disc(c, f.x, sy, R, "#ffe07a");
        c.shadowBlur = 0;
        disc(c, f.x, sy, R * 0.68, PALE);
        // rays of light shoot from the sun to every monster
        if (el > 0.42 && el < 1.2) {
          const q = Math.min(1, (el - 0.42) / 0.13), a = el < 0.8 ? 1 : 1 - (el - 0.8) / 0.4;
          c.shadowColor = GOLD;
          c.shadowBlur = 12;
          for (const id of f.ids) {
            const m = S_MON(id);
            if (!m) continue;
            const ex = f.x + (m.x - f.x) * q, ey = sy + (m.y - sy) * q;
            c.globalAlpha = a * 0.5;
            line(c, f.x, sy, ex, ey, GOLD, 5);
            c.globalAlpha = a;
            line(c, f.x, sy, ex, ey, PALE, 1.6);
            if (q >= 1) {
              c.globalAlpha = a * 0.8;
              c.beginPath();
              c.ellipse(m.x, m.y + 6, 12, 4.5, 0, 0, Math.PI * 2);
              c.strokeStyle = GOLD;
              c.lineWidth = 2;
              c.stroke();
            }
          }
        }
        c.globalAlpha = 1;
        break;
      }
      case "edict": {
        const el = f.t, GOLD = "#ffcf4a", PALE = "#fff6d6";
        c.shadowBlur = 0;
        // a golden seal turns open above her
        const sa = f.noSeal ? 0 : el < 0.3 ? el / 0.3 : el < f.t0 + 0.3 ? 1 : Math.max(0, 1 - (el - f.t0 - 0.3) / 0.3);
        if (sa > 0) {
          c.save();
          c.translate(f.x, f.y - 58);
          c.globalAlpha = sa;
          c.shadowColor = GOLD;
          c.shadowBlur = 14;
          const R = 30 * (0.5 + 0.5 * Math.min(1, el / 0.3));
          c.rotate(el * 1.6);
          c.strokeStyle = GOLD;
          c.lineWidth = 2.5;
          c.beginPath();
          c.arc(0, 0, R, 0, Math.PI * 2);
          c.stroke();
          c.lineWidth = 1.5;
          c.beginPath();
          c.arc(0, 0, R * 0.72, 0, Math.PI * 2);
          c.stroke();
          for (let i = 0; i < 2; i++) {
            c.beginPath();
            for (let j = 0; j < 3; j++) {
              const a2 = i * Math.PI / 3 + j * Math.PI * 2 / 3;
              j ? c.lineTo(Math.cos(a2) * R * 0.72, Math.sin(a2) * R * 0.72) : c.moveTo(Math.cos(a2) * R * 0.72, Math.sin(a2) * R * 0.72);
            }
            c.closePath();
            c.stroke();
          }
          for (let i = 0; i < 8; i++) {
            const a2 = i * Math.PI / 4;
            disc(c, Math.cos(a2) * R * 0.86, Math.sin(a2) * R * 0.86, 2, PALE);
          }
          c.rotate(-el * 1.6);
          disc(c, 0, 0, 6, PALE);
          c.restore();
        }
        // the wall of light sweeps from left to right and leaves a fading glow behind it
        if (el >= f.t0) {
          const q = Math.min(1, (el - f.t0) / f.dur), bx = f.x0 + (f.x1 - f.x0) * ease(q), end = Math.max(0, el - f.t0 - f.dur), a = Math.max(0, 1 - end / 0.5);
          const tg = c.createLinearGradient(bx - 160, 0, bx, 0);
          tg.addColorStop(0, "rgba(255,230,150,0)");
          tg.addColorStop(1, "rgba(255,230,150,.35)");
          c.globalAlpha = a;
          c.fillStyle = tg;
          c.fillRect(bx - 160, 0, 160, BH);
          const g = c.createLinearGradient(bx - 22, 0, bx + 22, 0);
          g.addColorStop(0, "rgba(255,207,74,0)");
          g.addColorStop(0.35, "rgba(255,207,74,.85)");
          g.addColorStop(0.5, "rgba(255,255,240,1)");
          g.addColorStop(0.65, "rgba(255,207,74,.85)");
          g.addColorStop(1, "rgba(255,207,74,0)");
          c.globalAlpha = a * (end > 0 ? 0.6 : 1);
          c.shadowColor = GOLD;
          c.shadowBlur = 24;
          c.fillStyle = g;
          c.fillRect(bx - 22, 0, 44, BH);
          c.shadowBlur = 0;
          // sparks along the front
          for (let i = 0; i < 9; i++) {
            const y = (i * 57 + el * 300) % BH;
            c.globalAlpha = a * 0.9;
            disc(c, bx + Math.sin(i * 3 + el * 20) * 10, y, 2.2, PALE);
          }
        }
        c.globalAlpha = 1;
        break;
      }
      case "bonearc": {
        const el = f.t, dx = Math.cos(f.ang), dy = Math.sin(f.ang), nx = -dy, ny = dx, TEAL = "#6ff0e0";
        c.shadowBlur = 0;
        // his sword grows over his head, then swings down toward the target
        if (el < f.start + 0.3) {
          const grow = ease(Math.min(1, el / 0.3)), L = 24 + grow * 86;
          const sw = el < 0.3 ? 0 : ease(Math.min(1, (el - 0.3) / (f.start - 0.3)));
          const sx2 = Math.cos(f.sang), up = -Math.PI / 2 - (sx2 >= 0 ? 0.5 : -0.5), rot = up + (f.sang - up) * sw;
          c.globalAlpha = el < f.start ? 1 : 1 - (el - f.start) / 0.3;
          c.save();
          c.translate(f.x, f.y - 14);
          c.shadowColor = TEAL;
          c.shadowBlur = 18 * grow;
          if (sw > 0 && sw < 1) {
            c.beginPath();
            c.arc(0, 0, L * 0.85, up, rot, sx2 < 0);
            c.strokeStyle = "rgba(111,240,224,.5)";
            c.lineWidth = 12;
            c.stroke();
          }
          c.rotate(rot);
          captainSword(c, L);
          c.restore();
        }
        if (el >= f.start) {
          // a teal cut races out, then the ground splits open along it and slowly closes
          const run = Math.min(f.dist, (el - f.start) * f.speed), after = el - f.start - f.dist / f.speed;
          const open = after <= 0 ? 0.35 : after < 0.15 ? 0.35 + 0.65 * ease(after / 0.15) : Math.max(0, 1 - (after - 0.15) / 0.6);
          const fade = after < 0.5 ? 1 : Math.max(0, 1 - (after - 0.5) / 0.25);
          const N = 22, pts = [];
          for (let i = 0; i <= N; i++) {
            const u = i / N, d = u * f.dist;
            if (d > run) break;
            const j = i === 0 || i === N ? 0 : Math.sin(f.seed + i * 2.7) * 6;
            pts.push([f.rx + dx * d + nx * j, f.ry + dy * d + ny * j, Math.sin(u * Math.PI) * 0.7 + 0.3]);
          }
          if (pts.length > 1) {
            const edge = (sd, wd) => {
              c.beginPath();
              pts.forEach(([x, y, tp], i) => {
                const o = sd * f.w * 0.5 * open * tp + (sd * wd);
                i ? c.lineTo(x + nx * o, y + ny * o) : c.moveTo(x + nx * o, y + ny * o);
              });
            };
            // teal glow along the rift
            c.globalAlpha = fade * 0.45;
            c.shadowColor = TEAL;
            c.shadowBlur = 20;
            edge(0, 0);
            c.lineCap = "round";
            c.lineJoin = "round";
            c.strokeStyle = TEAL;
            c.lineWidth = f.w * (0.6 + open * 0.9);
            c.stroke();
            // the dark split in the ground with glowing lips
            c.globalAlpha = fade;
            c.beginPath();
            pts.forEach(([x, y, tp], i) => {
              const o = f.w * 0.5 * open * tp;
              i ? c.lineTo(x + nx * o, y + ny * o) : c.moveTo(x + nx * o, y + ny * o);
            });
            for (let i = pts.length - 1; i >= 0; i--) {
              const [x, y, tp] = pts[i], o = f.w * 0.5 * open * tp;
              c.lineTo(x - nx * o, y - ny * o);
            }
            c.closePath();
            c.shadowBlur = 0;
            c.fillStyle = "#0a2a2a";
            c.fill();
            for (const sd of [-1, 1]) {
              edge(sd, 0);
              c.shadowColor = TEAL;
              c.shadowBlur = 10;
              c.strokeStyle = "#dffffb";
              c.lineWidth = 2.2;
              c.stroke();
            }
            // the bright cutting line racing ahead
            if (after <= 0.05) {
              const [hx, hy] = pts[pts.length - 1];
              c.shadowBlur = 16;
              disc(c, hx, hy, 9, "#dffffb");
            }
            // rock chips flying out of the split
            c.shadowBlur = 0;
            for (let i = 1; i < pts.length; i += 2) {
              const q = Math.max(0, Math.min(1, after / 0.5)), [x, y] = pts[i], sd = i % 4 === 1 ? 1 : -1;
              if (q <= 0 || q >= 1) continue;
              c.globalAlpha = (1 - q) * fade;
              disc(c, x + nx * sd * (10 + q * 22), y + ny * sd * (10 + q * 22) - q * 14 + q * q * 18, 2.6, i % 3 ? "#8a8070" : TEAL);
            }
          }
        }
        c.globalAlpha = 1;
        break;
      }
      case "shadowstrike": {
        const m = S_MON(f.mid), x = m ? m.x : f.x, y = m ? m.y : f.y, sd = f.side;
        c.shadowBlur = 0;
        // smoke where the shadow rises
        if (k < 0.55) {
          const q = k / 0.55;
          c.globalAlpha = (1 - q) * 0.7;
          for (let i = 0; i < 5; i++) disc(c, x + sd * 20 + Math.cos(i * 1.3) * 8 * (1 + q), y + 4 - q * 10 + Math.sin(i * 2.1) * 4, 6 + q * 6, i % 2 ? "#2a1640" : "#45266a");
        }
        // the shadow: hooded figure with glowing eyes, rises, then dashes through the monster
        if (k < 0.6) {
          const rise = Math.min(1, k / 0.3), dash = k < 0.36 ? 0 : Math.min(1, (k - 0.36) / 0.1);
          const fx2 = x + sd * 20 * (1 - 2 * dash);
          c.globalAlpha = k < 0.48 ? 0.95 : (0.6 - k) / 0.12;
          ell(c, fx2, y + 8, 14 * rise, 4.5 * rise, "rgba(20,8,36,.45)");
          c.save();
          c.translate(fx2, y + 8);
          c.scale(1.7, 1.7 * rise);
          c.shadowColor = "#c88cff";
          c.shadowBlur = 16;
          // pale rim first so the dark body stands out on any map
          poly2(c, [-9.4, 0.8, 9.4, 0.8, 6.2, -19, 0, -26, -6.2, -19], "#c88cff");
          disc(c, 0, -22, 7.3, "#c88cff");
          c.shadowBlur = 0;
          poly2(c, [-8, 0, 8, 0, 5, -18, 0, -24, -5, -18], "#170a26");
          disc(c, 0, -22, 6, "#170a26");
          c.shadowColor = "#ffffff";
          c.shadowBlur = 8;
          disc(c, -2.3, -22, 1.5, "#f2dcff");
          disc(c, 2.3, -22, 1.5, "#f2dcff");
          c.shadowColor = "#c88cff";
          c.shadowBlur = 10;
          line(c, -sd * 3, -12, -sd * 18, -28, "#e0c2ff", 2.2);
          c.restore();
          if (dash > 0) {
            c.globalAlpha = 0.7 * (1 - dash * 0.3);
            c.shadowColor = "#c88cff";
            c.shadowBlur = 12;
            line(c, x + sd * 20, y - 10, fx2, y - 10, "#9b6bff", 9);
            line(c, x + sd * 20, y - 10, fx2, y - 10, "#f2e6ff", 2.5);
            c.shadowBlur = 0;
          }
        }
        // X slash on the monster
        if (k > 0.4) {
          const q = (k - 0.4) / 0.6, len = 20 + Math.min(1, q * 4) * 14;
          c.globalAlpha = 1 - q;
          c.shadowColor = "#b46bff";
          c.shadowBlur = 12;
          for (const s3 of [-1, 1]) {
            line(c, x - len, y - 6 - s3 * len * 0.8, x + len, y - 6 + s3 * len * 0.8, "#9b6bff", 6 * (1 - q) + 1.5);
            line(c, x - len, y - 6 - s3 * len * 0.8, x + len, y - 6 + s3 * len * 0.8, "#f2e6ff", 2 * (1 - q) + 0.6);
          }
        }
        c.globalAlpha = 1;
        break;
      }
      case "giantstaff": {
        // 0-0.15 a small staff glints in the sky, 0.15-0.5 it grows upright, 0.5-0.66 it slams down, then shockwave
        const el = f.t, grow0 = 0.12, grow1 = 0.5, imp = 0.66, X = f.x, Y = f.y;
        const lift = 90, Lmax = 230, Wmax = 22;
        c.shadowBlur = 0;
        let tip, L, W;
        const Lfull = Math.max(90, Math.min(Lmax, Y - lift - 8));
        if (el < grow1) {
          const q = el < grow0 ? 0 : ease((el - grow0) / (grow1 - grow0));
          L = 18 + q * (Lfull - 18);
          W = 3 + q * (Wmax - 3);
          tip = Y - lift - (1 - q) * 40 + Math.sin(el * 20) * (1 - q) * 2;
        } else if (el < imp) {
          const q = (el - grow1) / (imp - grow1);
          L = Lfull;
          W = Wmax;
          tip = Y - lift * (1 - q * q);
        } else {
          L = Lfull;
          W = Wmax;
          tip = Y;
        }
        // target marker growing on the ground
        if (el < imp) {
          const q = Math.min(1, el / imp);
          c.globalAlpha = 0.25 + q * 0.35;
          ell(c, X, Y + 4, f.r * (0.3 + q * 0.7), f.r * (0.12 + q * 0.28), "rgba(60,30,0,.55)");
          c.globalAlpha = 0.5 + q * 0.4;
          c.beginPath();
          c.ellipse(X, Y + 4, f.r * (0.3 + q * 0.7), f.r * (0.12 + q * 0.28), 0, 0, Math.PI * 2);
          c.strokeStyle = "#ffcf4a";
          c.lineWidth = 2;
          c.setLineDash([8, 6]);
          c.stroke();
          c.setLineDash([]);
        }
        // shockwave, cracks and dust after the impact
        if (el >= imp) {
          const q = (el - imp) / (f.life - imp), a = 1 - q;
          c.globalAlpha = a * 0.5;
          ell(c, X, Y + 4, f.r * (0.6 + q * 0.5), f.r * (0.25 + q * 0.2), "#ffcf4a");
          c.globalAlpha = a;
          for (const [d, w] of [[0, 7], [0.18, 4]]) {
            const qq = Math.max(0, q - d);
            c.beginPath();
            c.ellipse(X, Y + 4, f.r * (0.3 + qq * 1.1), f.r * (0.12 + qq * 0.45), 0, 0, Math.PI * 2);
            c.strokeStyle = "#fff1a8";
            c.lineWidth = w * a + 1;
            c.stroke();
          }
          for (let i = 0; i < 8; i++) {
            const g = i * 0.785 + 0.3, len = f.r * (0.45 + (i % 3) * 0.15) * Math.min(1, q * 4);
            c.beginPath();
            c.moveTo(X, Y + 4);
            c.lineTo(X + Math.cos(g) * len * 0.5 + Math.sin(i * 7) * 5, Y + 4 + Math.sin(g) * len * 0.2);
            c.lineTo(X + Math.cos(g) * len, Y + 4 + Math.sin(g) * len * 0.4);
            c.strokeStyle = "#5a3a10";
            c.lineWidth = 2.6 * a + 0.6;
            c.stroke();
          }
          for (let i = 0; i < 10; i++) {
            const g = i * 0.628, d = f.r * (0.35 + q * 0.75);
            c.globalAlpha = a * 0.75;
            disc(c, X + Math.cos(g) * d, Y + 2 + Math.sin(g) * d * 0.4 - q * 16, 6 + q * 10, "#e9dcc0");
          }
          c.globalAlpha = 1;
        }
        // the staff itself, standing upright with its bottom end at "tip"
        const fade = el < f.life - 0.3 ? 1 : (f.life - el) / 0.3;
        c.globalAlpha = Math.max(0, fade);
        if (el < imp) {
          c.save();
          c.shadowColor = "#ffcf4a";
          c.shadowBlur = 18;
          c.globalAlpha *= 0.35 + 0.25 * Math.sin(el * 14);
          disc(c, X, tip - L / 2, W * 1.4, "#fff1a8");
          c.restore();
        }
        if (el >= grow1 && el < imp) {
          // speed lines while it falls
          c.globalAlpha = 0.6;
          for (const dx of [-W, -W * 0.4, W * 0.4, W]) line(c, X + dx, tip - L - 30, X + dx, tip - L * 0.3, "#fff1a8", 2);
          c.globalAlpha = Math.max(0, fade);
        }
        c.save();
        c.translate(X, tip);
        c.rotate(-Math.PI / 2);
        c.shadowColor = "#ffcf4a";
        c.shadowBlur = 14;
        staffSwirl(c, L, W, el);
        staffShape(c, L, W);
        c.restore();
        if (el < grow0 + 0.05) {
          // the first glint
          const q = el / (grow0 + 0.05);
          c.globalAlpha = 1 - q;
          star(c, X, tip - L / 2, 10 + q * 14, "#ffffff");
        }
        c.globalAlpha = 1;
        break;
      }
      case "slippers": {
        const el = f.t;
        f.pts.forEach(([tx, ty, delay], i) => {
          const start = delay - 0.4;
          if (el < start || el > delay) return;
          const q = (el - start) / 0.4;
          const x = f.x + (tx - f.x) * q, y = f.y + (ty - f.y) * q - Math.sin(Math.PI * q) * 50;
          c.globalAlpha = 0.6;
          for (let j = 1; j <= 4; j++) {
            const qq = Math.max(0, q - j * 0.06);
            disc(c, f.x + (tx - f.x) * qq, f.y + (ty - f.y) * qq - Math.sin(Math.PI * qq) * 50, 5 - j, j < 2 ? "#ffd84a" : "#ff7a2a");
          }
          c.globalAlpha = 1;
          c.save();
          c.translate(x, y);
          c.rotate(el * 14 + i);
          slipperShape(c, 1.8);
          c.restore();
        });
        break;
      }
      case "bigspit": {
        const el = f.t;
        if (el < 0.45) {
          const q = el / 0.45;
          const x = f.sx + (f.x - f.sx) * q, y = f.sy + (f.y - f.sy) * q - Math.sin(Math.PI * q) * 60;
          c.globalAlpha = 0.5;
          for (let j = 1; j <= 5; j++) {
            const qq = Math.max(0, q - j * 0.05);
            disc(c, f.sx + (f.x - f.sx) * qq, f.sy + (f.y - f.sy) * qq - Math.sin(Math.PI * qq) * 60, 10 - j * 1.4, "#bfe8ff");
          }
          c.globalAlpha = 0.9;
          disc(c, x, y, 13, "#8fdcff");
          disc(c, x - 3, y - 4, 5, "#ffffff");
          c.globalAlpha = 1;
        } else {
          const q = (el - 0.45) / 0.65;
          c.globalAlpha = (1 - q) * 0.45;
          c.save();
          c.translate(f.x, f.y);
          c.scale(1, 0.6);
          disc(c, 0, 0, r * (0.5 + q * 0.6), "#8fdcff");
          c.restore();
          c.globalAlpha = 1 - q;
          ring(c, f.x, f.y, r * (0.4 + q * 0.7), "#e6f8ff", 3 * (1 - q) + 1);
          for (let i = 0; i < 10; i++) {
            const a = i * TAU4 / 10, d = r * (0.3 + q * 0.8);
            disc(c, f.x + Math.cos(a) * d, f.y + Math.sin(a) * d * 0.7 - Math.sin(q * Math.PI) * 14, 4 * (1 - q) + 1, "#bfe8ff");
          }
        }
        break;
      }
      case "bananas": {
        const el = f.t;
        f.pts.forEach(([tx, ty, delay], i) => {
          if (el > delay) return;
          const q = Math.max(0, el / delay);
          const x = f.x + (tx - f.x) * q, y = f.y + (ty - f.y) * q - Math.sin(Math.PI * q) * 70;
          c.save();
          c.translate(x, y);
          c.rotate(el * 16 + i);
          c.scale(1.5, 1.5);
          bananaShape(c, 1);
          c.restore();
        });
        break;
      }
      case "bubbletrap": {
        const hold = f.life - 0.35, el = f.t;
        let cx = f.x, cy = f.y, n = 0, sx = 0, sy = 0;
        for (const m of S_CUR?.monsters ?? []) if (f.ids.includes(m.id)) {
          sx += m.x;
          sy += m.y;
          n++;
        }
        if (n) {
          cx = sx / n;
          cy = sy / n;
        }
        if (el < hold) {
          const g = ease(Math.min(1, el * 4)), lift = Math.min(1, el * 4, (hold - el) * 5) * 18;
          const R = r * 0.85 * g * (1 + Math.sin(el * 9) * 0.03);
          cy -= lift;
          c.globalAlpha = 0.22;
          disc(c, cx, cy, R, "#9fe4ff");
          c.globalAlpha = 0.9;
          ring(c, cx, cy, R, "#dff6ff", 2.5);
          c.beginPath();
          c.arc(cx, cy, R * 0.75, 3.5, 4.6);
          c.strokeStyle = "rgba(255,255,255,.95)";
          c.lineWidth = 3;
          c.stroke();
          c.globalAlpha = 0.6;
          disc(c, cx + R * 0.5, cy + R * 0.45, 3, "#ffc8ff");
          for (let i = 0; i < 5; i++) {
            const a = el * 1.5 + i * 1.3;
            ring(c, cx + Math.cos(a) * R * 0.6, cy + R * 0.7 - (el * 30 + i * 9) % (R * 1.4), 2 + i % 2, "#dff6ff", 1);
          }
        } else {
          const q = (el - hold) / 0.35;
          c.globalAlpha = 1 - q;
          ring(c, cx, cy, r * (0.85 + q * 0.5), "#ffffff", 3 * (1 - q) + 1);
          for (let i = 0; i < 12; i++) {
            const a = i * TAU4 / 12, d = r * (0.6 + q * 0.8);
            disc(c, cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.8, 3 * (1 - q) + 1, "#bfe8ff");
          }
        }
        break;
      }
      case "overcharge": {
        const el = f.t, ang = Math.atan2(f.ey - f.y, f.ex - f.x);
        if (el < 0.5) {
          const g = el / 0.5;
          c.globalAlpha = 0.9;
          disc(c, f.x, f.y, 4 + g * 10, "#6ff7ff");
          disc(c, f.x, f.y, 2 + g * 6, "#ffffff");
          for (let i = 0; i < 8; i++) {
            const a = i * TAU4 / 8 + el * 6, d = 34 * (1 - g) + 8;
            line(c, f.x + Math.cos(a) * d, f.y + Math.sin(a) * d, f.x + Math.cos(a) * (d - 6), f.y + Math.sin(a) * (d - 6), "#bff", 2);
          }
        } else {
          const q = (el - 0.5) / 0.55, w = r * (1 - q * 0.8);
          c.save();
          c.translate(f.x, f.y);
          c.rotate(ang);
          const L = Math.hypot(f.ex - f.x, f.ey - f.y);
          c.globalAlpha = (1 - q) * 0.5;
          c.fillStyle = "#6ff7ff";
          c.fillRect(0, -w, L, w * 2);
          c.globalAlpha = 1 - q;
          c.fillStyle = "#ffffff";
          c.fillRect(0, -w * 0.35, L, w * 0.7);
          disc(c, 0, 0, w * 1.1, "#ffffff");
          c.restore();
          c.globalAlpha = 1 - q;
          zigzag(c, f.x, f.y, f.ex, f.ey, 40, 10, el * 40);
          c.strokeStyle = "#bff";
          c.lineWidth = 1.6;
          c.stroke();
        }
        break;
      }
      case "missiles": {
        const el = f.t;
        f.pts.forEach(([tx, ty, delay], i) => {
          const start = delay - 0.55;
          if (el < start || el > delay) return;
          const q = (el - start) / 0.55;
          const side = i % 2 ? -1 : 1;
          const ax = f.x + side * 30, ay = f.y - 120;
          const pt = (u) => [(1 - u) ** 2 * f.x + 2 * (1 - u) * u * ax + u * u * tx, (1 - u) ** 2 * f.y + 2 * (1 - u) * u * ay + u * u * ty];
          const [x, y] = pt(q), [px, py] = pt(Math.max(0, q - 0.06));
          c.globalAlpha = 0.45;
          for (let j = 1; j <= 4; j++) {
            const [sx, sy] = pt(Math.max(0, q - j * 0.05));
            disc(c, sx, sy, 2 + j * 1.2, "#b8b2c4");
          }
          c.globalAlpha = 1;
          c.save();
          c.translate(x, y);
          c.rotate(Math.atan2(y - py, x - px));
          c.scale(1.4, 1.4);
          poly2(c, [-9, 0, -6, -2, -6, 2], "#ffb347");
          poly2(c, [-6, -1.8, 4, -1.8, 4, 1.8, -6, 1.8], "#c3cad4", "#2a1f33");
          poly2(c, [4, -1.8, 8, 0, 4, 1.8], "#ff8a1a", "#2a1f33");
          c.restore();
        });
        break;
      }
      case "stasis": {
        const g = ease(Math.min(1, k * 4));
        c.globalAlpha = (1 - k) * 0.45;
        disc(c, f.x, f.y, r * g, "#7fd0ff");
        c.globalAlpha = 1 - k * 0.7;
        c.shadowColor = "#4fb8ff";
        c.shadowBlur = 16;
        ring(c, f.x, f.y, r * g, "#ffffff", 5);
        ring(c, f.x, f.y, r * g * 0.92, "#4fb8ff", 3);
        for (let i = 0; i < 12; i++) {
          const a = i * TAU4 / 12;
          line(c, f.x + Math.cos(a) * r * g * 0.85, f.y + Math.sin(a) * r * g * 0.85, f.x + Math.cos(a) * r * g, f.y + Math.sin(a) * r * g, "#e6f6ff", i % 3 ? 1.4 : 3);
        }
        const ha = -k * TAU4 * 1.5;
        line(c, f.x, f.y, f.x + Math.cos(ha) * r * 0.7 * g, f.y + Math.sin(ha) * r * 0.7 * g, "#4fb8ff", 3.4);
        line(c, f.x, f.y, f.x + Math.cos(ha / 12) * r * 0.45 * g, f.y + Math.sin(ha / 12) * r * 0.45 * g, "#4fb8ff", 4);
        break;
      }
      case "fist": {
        const drop = Math.min(1, k / 0.45), size = r / 46;
        if (drop < 1) {
          const y = f.y - 260 * (1 - ease(drop)) - 20 * size;
          c.globalAlpha = 0.35 * drop;
          ell(c, f.x, f.y + 6, r * 0.7 * drop, r * 0.22 * drop, "#000000");
          c.globalAlpha = 1;
          c.save();
          c.translate(f.x, y);
          c.scale(size * 1.6, size * 1.6);
          c.shadowColor = col;
          c.shadowBlur = 24;
          for (let i = 0; i < 4; i++) {
            c.globalAlpha = 0.25;
            ell(c, 0, -26 - i * 14, 13 - i * 2, 8, col);
          }
          c.globalAlpha = 1;
          line(c, -11, -30, 11, -30, "#d8282e", 7);
          c.beginPath();
          c.moveTo(-15, -26);
          c.quadraticCurveTo(-19, 6, -6, 13);
          c.lineTo(10, 13);
          c.quadraticCurveTo(19, 4, 15, -26);
          c.closePath();
          c.fillStyle = col;
          c.fill();
          c.strokeStyle = "#7a4a00";
          c.lineWidth = 2;
          c.stroke();
          for (let i = 0; i < 4; i++) {
            c.beginPath();
            c.moveTo(-12 + i * 7.5, 4);
            c.quadraticCurveTo(-8.5 + i * 7.5, 15, -5 + i * 7.5, 4);
            c.stroke();
          }
          ell(c, -16, -6, 5, 9, col);
          c.restore();
        } else {
          const q = (k - 0.45) / 0.55;
          c.globalAlpha = 1 - q;
          ring(c, f.x, f.y, r * (0.4 + q * 0.9), col, 8 * (1 - q) + 2);
          ring(c, f.x, f.y, r * (0.2 + q * 0.6), "#ffffff", 3);
          for (let i = 0; i < 10; i++) {
            const a = i * 0.628, d = r * (0.3 + q * 0.9);
            poly2(c, [f.x + Math.cos(a) * d, f.y + Math.sin(a) * d * 0.6, f.x + Math.cos(a + 0.08) * (d - 14), f.y + Math.sin(a + 0.08) * (d - 14) * 0.6, f.x + Math.cos(a - 0.08) * (d - 14), f.y + Math.sin(a - 0.08) * (d - 14) * 0.6], "#9a7a4a");
          }
          c.globalAlpha = (1 - q) * 0.5;
          disc(c, f.x, f.y, r * 0.5 * (1 - q), "#fff3c0");
        }
        break;
      }
      case "rewind": {
        c.globalAlpha = (1 - k) * 0.8;
        for (let i = 0; i < 3; i++) {
          c.beginPath();
          c.arc(f.x, f.y, r * (0.4 + i * 0.25) * (1 - k * 0.3), -k * 8 - i, -k * 8 - i + 4.5);
          c.strokeStyle = i === 1 ? "#ffffff" : "#ffcf4a";
          c.lineWidth = 6;
          c.stroke();
        }
        break;
      }
      case "claw": {
        const drop = Math.min(1, k / 0.4);
        if (drop < 1) {
          const y = f.y - 200 * (1 - ease(drop));
          c.save();
          c.translate(f.x + 60 * (1 - drop), y);
          c.scale(1.8, 1.8);
          c.shadowColor = f.gold ? "#ffcf4a" : "#ff4a1a";
          c.shadowBlur = 20;
          disc(c, 0, 0, 22, f.gold ? "#8a5a10" : "#5a1214");
          for (let i = 0; i < 3; i++) poly2(c, [-14 + i * 12, 10, -6 + i * 12, 10, -10 + i * 12, 34], "#fff0e0", "#2a1f33");
          c.restore();
        } else {
          const q = (k - 0.4) / 0.6, C1 = f.gold ? "#ffcf4a" : "#ff4a3a", C2 = f.gold ? "#fff3c0" : "#ffd0b8";
          c.globalAlpha = 1 - q;
          c.shadowColor = C1;
          c.shadowBlur = 16;
          for (let i = 0; i < 3; i++) {
            line(c, f.x - 60 + i * 45, f.y - 60, f.x - 15 + i * 45, f.y + 60, C1, 14 * (1 - q) + 3);
            line(c, f.x - 60 + i * 45, f.y - 60, f.x - 15 + i * 45, f.y + 60, C2, 4 * (1 - q) + 1);
          }
          c.globalAlpha = (1 - q) * 0.25;
          disc(c, f.x, f.y, r * (0.3 + q), C1);
          c.globalAlpha = 1 - q;
          ring(c, f.x, f.y, r * (0.3 + q), C1, 8 * (1 - q) + 3);
        }
        break;
      }
      case "swords": {
        const n = f.pts.length, el = f.t;
        f.pts.forEach(([tx, ty, delay], i) => {
          const rise = 0.35, ang0 = i / n * TAU4 + el * 3;
          const ox = f.x + Math.cos(ang0) * 34, oy = f.y - 24 + Math.sin(ang0) * 12;
          let x, y, a;
          if (el < delay - 0.2) {
            const g = ease(Math.min(1, el / rise));
            x = f.x + (ox - f.x) * g;
            y = f.y + (oy - f.y) * g - 10 * g;
            a = -Math.PI / 2;
          } else if (el < delay) {
            const q = (el - (delay - 0.2)) / 0.2;
            x = ox + (tx - ox) * q * q;
            y = oy + (ty - oy) * q * q;
            a = Math.atan2(ty - oy, tx - ox);
            c.globalAlpha = 0.4;
            line(c, ox + (tx - ox) * Math.max(0, q * q - 0.25), oy + (ty - oy) * Math.max(0, q * q - 0.25), x, y, "#c8d8ff", 2);
          } else return;
          c.globalAlpha = 1;
          c.save();
          c.translate(x, y);
          c.rotate(a);
          c.scale(1.5, 1.5);
          poly2(c, [-10, -1.6, 8, -1.6, 13, 0, 8, 1.6, -10, 1.6], "#eef4ff", "#5a6a9a");
          line(c, -10, -5, -10, 5, "#c8a040", 2.2);
          line(c, -14, 0, -10, 0, "#5a3a1a", 2.4);
          c.restore();
        });
        break;
      }
      case "howl": {
        for (let i = 0; i < 3; i++) {
          const q = (k + i / 3) % 1;
          c.globalAlpha = (1 - q) * (1 - k * 0.5);
          ring(c, f.x, f.y - 6, r * q, f.color === "#ff6b2b" ? "#ff6b2b" : "#9fd0ff", 3);
        }
        break;
      }
    }
    c.restore();
  }
  function drawAmbient(c, t2, T) {
    for (let i = 0; i < 2; i++) {
      const x = (t2 * 10 + i * 300) % (BW + 320) - 160, y = 130 + i * 230;
      c.fillStyle = "rgba(20,60,30,.07)";
      c.beginPath();
      c.ellipse(x, y, 110, 46, 0, 0, TAU4);
      c.ellipse(x + 70, y + 14, 70, 34, 0, 0, TAU4);
      c.fill();
    }
    c.save();
    c.translate(PATH.x0, PATH.y0);
    for (let i = 0; i < 3; i++) {
      c.rotate(t2 * (1.6 + i * 0.4));
      c.beginPath();
      c.arc(0, 0, 10 + i * 5, 0, 4.2);
      c.strokeStyle = T.portal[i];
      c.lineWidth = 2.5;
      c.stroke();
    }
    c.restore();
    const A = T.ambient;
    if (A === "snow") {
      for (let i = 0; i < 40; i++) {
        const p = (t2 * (0.05 + i % 5 * 0.012) + i * 0.137) % 1;
        const x = (i * 53 + Math.sin(t2 + i) * 12) % BW, y = p * BH;
        c.globalAlpha = 0.8;
        disc(c, x, y, 1.2 + i % 3 * 0.6, "#ffffff");
      }
      c.globalAlpha = 1;
      return;
    }
    if (A === "embers" || A === "bubbles") {
      const col = A === "embers" ? "#ffb02e" : "#bfffe8";
      for (let i = 0; i < 26; i++) {
        const p = (t2 * (0.06 + i % 4 * 0.015) + i * 0.173) % 1;
        const x = (i * 71 + Math.sin(t2 * 1.5 + i) * 10) % BW, y = BH - p * BH;
        c.globalAlpha = (1 - p) * 0.85;
        c.shadowColor = col;
        c.shadowBlur = A === "embers" ? 8 : 0;
        if (A === "embers") disc(c, x, y, 1.6, col);
        else ring(c, x, y, 2 + i % 3, col, 1.2);
      }
      c.shadowBlur = 0;
      c.globalAlpha = 1;
      return;
    }
    const fcol = A === "stars" ? "#e2d4ff" : "#f4ff9a";
    for (let i = 0; i < (A === "stars" ? 30 : 16); i++) {
      const x = (i * 97 + Math.sin(t2 * 0.4 + i) * 30 + t2 * 6) % BW;
      const y = (i * 61 + Math.cos(t2 * 0.5 + i * 2) * 24) % BH;
      const a = 0.3 + 0.5 * Math.max(0, Math.sin(t2 * 2 + i * 1.7));
      c.globalAlpha = a;
      c.shadowColor = fcol;
      c.shadowBlur = 8;
      disc(c, x, y, 1.8, fcol);
    }
    c.shadowBlur = 0;
    c.globalAlpha = 1;
    if (A === "stars") return;
    for (let i = 0; i < 5; i++) {
      const p = (t2 * 0.08 + i * 0.21) % 1;
      const x = (i * 113 + p * 120 + Math.sin(t2 + i) * 20) % BW, y = p * BH;
      c.save();
      c.translate(x, y);
      c.rotate(t2 * 2 + i);
      c.fillStyle = i % 2 ? "#9ed65a" : "#ffcf6a";
      c.beginPath();
      c.ellipse(0, 0, 4, 2, 0, 0, TAU4);
      c.fill();
      c.restore();
    }
  }
  function drawCoin(c, f) {
    const k = f.t / f.life;
    c.globalAlpha = 1 - k * k;
    const y = f.y - 22 * ease(k);
    disc(c, f.x - 6, y, 4.5, "#ffc83a");
    ring(c, f.x - 6, y, 4.5, "#b36b00", 1.2);
    c.font = "700 11px Fredoka, system-ui, sans-serif";
    c.textAlign = "left";
    c.lineWidth = 3;
    c.strokeStyle = "rgba(40,20,50,.8)";
    c.strokeText(f.text, f.x, y + 4);
    c.fillStyle = "#ffe07a";
    c.fillText(f.text, f.x, y + 4);
    c.globalAlpha = 1;
  }
  function drawOverlays(c, s2, hideBanner = false) {
    if (s2.flash) {
      c.fillStyle = s2.flash.color + Math.min(0.45, s2.flash.t) + ")";
      c.fillRect(0, 0, BW, BH);
    }
    const b = s2.banner;
    if (!b || hideBanner) return;
    const k = b.t / b.life;
    const inK = ease(Math.min(1, k * 5)), outK = k > 0.75 ? (k - 0.75) / 0.25 : 0;
    const sc = 0.6 + 0.4 * inK, y = BH * 0.46;
    c.save();
    c.globalAlpha = 1 - outK;
    c.translate(BW / 2, y - outK * 30);
    c.scale(sc, sc);
    c.font = "700 28px Fredoka, system-ui, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    const w = Math.min(BW - 40, c.measureText(b.text).width + 70), h = 50;
    c.shadowColor = b.color;
    c.shadowBlur = 18;
    const g = c.createLinearGradient(0, -h / 2, 0, h / 2);
    g.addColorStop(0, "rgba(44,35,80,.95)");
    g.addColorStop(1, "rgba(20,14,40,.95)");
    c.fillStyle = g;
    c.beginPath();
    c.roundRect(-w / 2, -h / 2, w, h, h / 2);
    c.fill();
    c.shadowBlur = 0;
    c.lineWidth = 2.5;
    c.strokeStyle = b.color;
    c.stroke();
    c.fillStyle = "rgba(255,255,255,.12)";
    c.beginPath();
    c.roundRect(-w / 2 + 6, -h / 2 + 4, w - 12, h / 2 - 4, 14);
    c.fill();
    c.lineWidth = 5;
    c.strokeStyle = "#140e28";
    c.strokeText(b.text, 0, 2);
    c.fillStyle = b.color;
    c.fillText(b.text, 0, 2);
    c.restore();
  }

  // src/render.ts
  var bgCache = /* @__PURE__ */ new Map();
  function getBg(mapId, dpr2) {
    const key = mapId + "@" + dpr2;
    let cv2 = bgCache.get(key);
    if (!cv2) {
      cv2 = makeBg(dpr2, MAP_BY_ID[mapId].theme);
      bgCache.set(key, cv2);
    }
    return cv2;
  }
  function makeBg(dpr2, T) {
    const cv2 = document.createElement("canvas");
    cv2.width = BW * dpr2;
    cv2.height = BH * dpr2;
    const c = cv2.getContext("2d");
    c.scale(dpr2, dpr2);
    const g = c.createLinearGradient(0, 0, 0, BH);
    g.addColorStop(0, T.grass[0]);
    g.addColorStop(1, T.grass[1]);
    c.fillStyle = g;
    c.fillRect(0, 0, BW, BH);
    let seed = 7;
    const rnd2 = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 160; i++) {
      const x = rnd2() * BW, y = rnd2() * BH;
      c.fillStyle = rnd2() > 0.5 ? "rgba(255,255,255,.10)" : "rgba(30,90,30,.18)";
      c.beginPath();
      c.ellipse(x, y, 3 + rnd2() * 5, 1.5 + rnd2() * 2, 0, 0, Math.PI * 2);
      c.fill();
    }
    const onRoad = (x, y) => {
      const m = PATH.w / 2 + 8;
      const inOuter = x > PATH.x0 - m && x < PATH.x1 + m && y > PATH.y0 - m && y < PATH.y1 + m;
      const inInner = x > PATH.x0 + m && x < PATH.x1 - m && y > PATH.y0 + m && y < PATH.y1 - m;
      return inOuter && !inInner;
    };
    const onPlatform = (x, y) => x > GX - 16 && x < GX + COLS * CELL + 16 && y > GY - 16 && y < GY + ROWS * CELL + 16;
    for (let i = 0; i < 70; i++) {
      const x = rnd2() * BW, y = rnd2() * BH;
      if (onRoad(x, y) || onPlatform(x, y)) continue;
      c.save();
      c.translate(x, y);
      if (T.deco === "tree") {
        if (i % 3) {
          c.strokeStyle = "#3f8a3a";
          c.lineWidth = 1.4;
          for (const a of [-0.4, 0, 0.4]) {
            c.beginPath();
            c.moveTo(0, 4);
            c.quadraticCurveTo(a * 6, -2, a * 10, -6);
            c.stroke();
          }
        } else {
          const col = ["#ff8ab0", "#ffe07a", "#ffffff", "#b98cff"][i % 4];
          for (let k = 0; k < 5; k++) {
            const a = k * 1.256;
            c.fillStyle = col;
            c.beginPath();
            c.arc(Math.cos(a) * 2.4, Math.sin(a) * 2.4, 1.8, 0, 7);
            c.fill();
          }
          c.fillStyle = "#ffcf4a";
          c.beginPath();
          c.arc(0, 0, 1.3, 0, 7);
          c.fill();
        }
      } else if (T.deco === "pine") {
        if (i % 2) {
          c.fillStyle = "rgba(255,255,255,.75)";
          c.beginPath();
          c.ellipse(0, 0, 8, 3.5, 0, 0, 7);
          c.fill();
        } else {
          c.strokeStyle = "rgba(160,210,255,.9)";
          c.lineWidth = 1.2;
          for (let k = 0; k < 3; k++) {
            const a = k * 1.047;
            c.beginPath();
            c.moveTo(-Math.cos(a) * 4, -Math.sin(a) * 4);
            c.lineTo(Math.cos(a) * 4, Math.sin(a) * 4);
            c.stroke();
          }
        }
      } else if (T.deco === "rock") {
        if (i % 2) {
          c.strokeStyle = "#ff8a2a";
          c.lineWidth = 1.6;
          c.shadowColor = "#ff8a2a";
          c.shadowBlur = 6;
          c.beginPath();
          c.moveTo(-6, -2);
          c.lineTo(-1, 1);
          c.lineTo(2, -3);
          c.lineTo(7, 1);
          c.stroke();
          c.shadowBlur = 0;
        } else {
          c.fillStyle = "#1f0e0e";
          c.beginPath();
          c.ellipse(0, 0, 4, 2.6, 0.3, 0, 7);
          c.fill();
        }
      } else if (T.deco === "tomb") {
        if (i % 2) {
          c.fillStyle = "#e8dcc8";
          c.fillRect(-1, -1, 2, 5);
          c.fillStyle = ["#7fd6c8", "#c08bff"][i % 2];
          c.beginPath();
          c.arc(0, -1, 4, Math.PI, 0);
          c.fill();
        } else {
          c.fillStyle = "rgba(120,220,200,.25)";
          c.beginPath();
          c.ellipse(0, 0, 9, 3.5, 0, 0, 7);
          c.fill();
        }
      } else {
        c.fillStyle = ["#a35cff", "#d1a6ff", "#7a52b0"][i % 3];
        c.beginPath();
        c.moveTo(0, -6);
        c.lineTo(2.5, 0);
        c.lineTo(0, 3);
        c.lineTo(-2.5, 0);
        c.closePath();
        c.fill();
      }
      c.restore();
    }
    const w = PATH.w;
    c.lineJoin = "round";
    c.strokeStyle = T.pathEdge;
    c.lineWidth = w + 8;
    c.strokeRect(PATH.x0, PATH.y0, PATH.x1 - PATH.x0, PATH.y1 - PATH.y0);
    c.strokeStyle = T.path;
    c.lineWidth = w;
    c.strokeRect(PATH.x0, PATH.y0, PATH.x1 - PATH.x0, PATH.y1 - PATH.y0);
    c.setLineDash([6, 14]);
    c.strokeStyle = "rgba(0,0,0,.14)";
    c.lineWidth = 3;
    c.strokeRect(PATH.x0, PATH.y0, PATH.x1 - PATH.x0, PATH.y1 - PATH.y0);
    c.setLineDash([]);
    for (let side = 0; side < 4; side++) {
      const len = side % 2 ? PATH.y1 - PATH.y0 : PATH.x1 - PATH.x0;
      for (let d = 6; d < len; d += 13) for (const o of [-12, 0, 12]) {
        const jitter = (rnd2() - 0.5) * 3, oo = o + (rnd2() - 0.5) * 2;
        let x = 0, y = 0;
        if (side === 0) {
          x = PATH.x0 + d + jitter;
          y = PATH.y0 + oo;
        }
        if (side === 1) {
          x = PATH.x1 + oo;
          y = PATH.y0 + d + jitter;
        }
        if (side === 2) {
          x = PATH.x1 - d - jitter;
          y = PATH.y1 + oo;
        }
        if (side === 3) {
          x = PATH.x0 + oo;
          y = PATH.y1 - d - jitter;
        }
        c.fillStyle = `rgba(0,0,0,${0.05 + rnd2() * 0.06})`;
        rr(c, x - 5, y - 4, 10, 8, 3);
        c.fill();
        c.fillStyle = `rgba(255,255,255,${0.05 + rnd2() * 0.05})`;
        rr(c, x - 4, y - 4, 8, 3, 2);
        c.fill();
      }
    }
    for (let i = 0; i < 90; i++) {
      const side = Math.floor(rnd2() * 4), u = rnd2();
      let x = 0, y = 0;
      const o = (rnd2() - 0.5) * (w - 10);
      if (side === 0) {
        x = PATH.x0 + u * (PATH.x1 - PATH.x0);
        y = PATH.y0 + o;
      }
      if (side === 1) {
        x = PATH.x1 + o;
        y = PATH.y0 + u * (PATH.y1 - PATH.y0);
      }
      if (side === 2) {
        x = PATH.x0 + u * (PATH.x1 - PATH.x0);
        y = PATH.y1 + o;
      }
      if (side === 3) {
        x = PATH.x0 + o;
        y = PATH.y0 + u * (PATH.y1 - PATH.y0);
      }
      c.fillStyle = "rgba(0,0,0,.13)";
      c.beginPath();
      c.ellipse(x, y, 2 + rnd2() * 2, 1.5, 0, 0, Math.PI * 2);
      c.fill();
    }
    const pg = c.createRadialGradient(PATH.x0, PATH.y0, 2, PATH.x0, PATH.y0, 26);
    pg.addColorStop(0, T.portal[0]);
    pg.addColorStop(0.5, T.portal[2]);
    pg.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = pg;
    c.beginPath();
    c.arc(PATH.x0, PATH.y0, 26, 0, Math.PI * 2);
    c.fill();
    c.save();
    c.shadowColor = "rgba(0,0,0,.45)";
    c.shadowBlur = 24;
    c.shadowOffsetY = 10;
    c.fillStyle = T.platform;
    rr(c, GX - 8, GY - 8, COLS * CELL + 16, ROWS * CELL + 16, 14);
    c.fill();
    c.restore();
    c.fillStyle = "rgba(40,90,40,.35)";
    rr(c, GX - 10, GY - 6, COLS * CELL + 20, ROWS * CELL + 20, 16);
    c.fill();
    c.fillStyle = T.platform;
    rr(c, GX - 8, GY - 8, COLS * CELL + 16, ROWS * CELL + 16, 14);
    c.fill();
    for (let i = 0; i < COLS * ROWS; i++) {
      const cx = GX + i % COLS * CELL, cy = GY + Math.floor(i / COLS) * CELL;
      c.fillStyle = T.tiles[(i + Math.floor(i / COLS)) % 2 ? 0 : 1];
      rr(c, cx + 3, cy + 3, CELL - 6, CELL - 6, 10);
      c.fill();
      c.fillStyle = "rgba(255,255,255,.35)";
      rr(c, cx + 6, cy + 4, CELL - 12, 4, 2);
      c.fill();
      c.fillStyle = "rgba(0,0,0,.08)";
      rr(c, cx + 5, cy + CELL - 9, CELL - 10, 5, 3);
      c.fill();
    }
    const tree = (x, y, s2) => {
      c.fillStyle = "rgba(0,0,0,.2)";
      c.beginPath();
      c.ellipse(x, y + 10 * s2, 12 * s2, 4 * s2, 0, 0, 7);
      c.fill();
      c.fillStyle = "#7a4a24";
      c.fillRect(x - 2 * s2, y, 4 * s2, 10 * s2);
      c.fillStyle = "#2f8a3a";
      c.beginPath();
      c.arc(x, y - 4 * s2, 11 * s2, 0, 7);
      c.fill();
      c.fillStyle = "#45a84a";
      c.beginPath();
      c.arc(x - 3 * s2, y - 7 * s2, 6 * s2, 0, 7);
      c.fill();
    };
    const deco = (x, y, sc) => {
      if (T.deco === "tree") return tree(x, y, sc);
      c.save();
      c.translate(x, y);
      c.scale(sc, sc);
      c.fillStyle = "rgba(0,0,0,.2)";
      c.beginPath();
      c.ellipse(0, 10, 11, 3.5, 0, 0, 7);
      c.fill();
      if (T.deco === "pine") {
        c.fillStyle = "#6a4a2a";
        c.fillRect(-2, 4, 4, 7);
        for (const [y0, w0] of [[6, 11], [-1, 9], [-8, 6]]) {
          c.fillStyle = "#2f7a5a";
          c.beginPath();
          c.moveTo(-w0, y0);
          c.lineTo(0, y0 - 11);
          c.lineTo(w0, y0);
          c.fill();
          c.fillStyle = "#ffffff";
          c.beginPath();
          c.moveTo(-w0 * 0.5, y0 - 5);
          c.lineTo(0, y0 - 11);
          c.lineTo(w0 * 0.5, y0 - 5);
          c.fill();
        }
      } else if (T.deco === "rock") {
        c.fillStyle = "#2a1a1a";
        c.beginPath();
        c.moveTo(-11, 10);
        c.lineTo(-7, -4);
        c.lineTo(2, -9);
        c.lineTo(10, -1);
        c.lineTo(11, 10);
        c.fill();
        c.strokeStyle = "#ff8a2a";
        c.lineWidth = 1.5;
        c.beginPath();
        c.moveTo(-5, 8);
        c.lineTo(-2, 0);
        c.lineTo(3, -4);
        c.stroke();
      } else if (T.deco === "tomb") {
        c.fillStyle = "#8a9a94";
        c.beginPath();
        c.moveTo(-7, 10);
        c.lineTo(-7, -4);
        c.arc(0, -4, 7, Math.PI, 0);
        c.lineTo(7, 10);
        c.fill();
        c.fillStyle = "#5a6a64";
        c.fillRect(-1, -6, 2, 9);
        c.fillRect(-4, -3, 8, 2);
      } else {
        for (const [dx, h, col] of [[-5, 16, "#a35cff"], [3, 22, "#d1a6ff"], [8, 12, "#7a52b0"]]) {
          c.fillStyle = col;
          c.beginPath();
          c.moveTo(dx - 3, 10);
          c.lineTo(dx, 10 - h);
          c.lineTo(dx + 3, 10);
          c.fill();
        }
      }
      c.restore();
    };
    deco(BW - 12, 12, 0.8);
    deco(10, BH - 14, 0.8);
    deco(BW - 10, BH - 10, 0.9);
    deco(BW / 2 - 60, 10, 0.55);
    deco(BW / 2 + 70, BH - 8, 0.6);
    deco(8, BH / 2 + 40, 0.6);
    deco(BW - 8, BH / 2 - 60, 0.6);
    for (const [x, y] of [[66, 120], [384, 150], [70, 400], [380, 380]]) deco(x, y, 0.42);
    const vg = c.createRadialGradient(BW / 2, BH / 2, BW * 0.35, BW / 2, BH / 2, BW * 0.78);
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(0,0,0,.28)");
    c.fillStyle = vg;
    c.fillRect(0, 0, BW, BH);
    return cv2;
  }
  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  // boss moves: warning marks on the hero cells, stopped cells, and the cast effects
  function drawBossMarks(c, s2, t2) {
    const cellBox = (i, pad = 3) => {
      const p = cellCenter(i);
      return [p.x - CW / 2 + pad, p.y - CH / 2 + pad, CW - pad * 2, CH - pad * 2];
    };
    for (const m of s2.monsters) {
      if (!m.mvWarn || !m.mvCells?.length) continue;
      const [, , color, st] = BOSS_MOVES[m.type], A = BOSS_ABIL[m.mv], q = 1 - Math.max(0, m.mvT) / A.warn;
      for (const i of m.mvCells) {
        const [x, y, w, h] = cellBox(i), p = cellCenter(i);
        c.save();
        c.globalAlpha = 0.3;
        c.fillStyle = "#1a1028";
        rr(c, x, y, w, h, 10);
        c.fill();
        c.globalAlpha = 0.18 + q * 0.22 + Math.sin(t2 * 10) * 0.05;
        c.fillStyle = color;
        rr(c, x, y, w, h, 10);
        c.fill();
        c.globalAlpha = 0.95;
        c.strokeStyle = color;
        c.lineWidth = 2.5;
        c.setLineDash([7, 5]);
        c.lineDashOffset = -t2 * 30;
        rr(c, x, y, w, h, 10);
        c.stroke();
        c.setLineDash([]);
        // the boss's color closes in on the cell as the move gets ready
        c.beginPath();
        c.arc(p.x, p.y, 36 - q * 22, 0, Math.PI * 2);
        c.lineWidth = 2 + q * 2.5;
        c.stroke();
        // what will happen: the effect's icon and name
        statusIcon(c, st, p.x, p.y - 6, 1 + Math.sin(t2 * 8) * 0.06, t2, color);
        c.font = "800 10px Fredoka, system-ui, sans-serif";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.lineWidth = 3;
        c.strokeStyle = "rgba(30,15,40,.9)";
        c.strokeText(BOSS_STATUS[st].label, p.x, p.y + 15);
        c.fillStyle = "#fff";
        c.fillText(BOSS_STATUS[st].label, p.x, p.y + 15);
        c.restore();
      }
    }
    s2.cells.forEach((cell, i) => {
      const st = cell.dazeT > 0 ? "stun" : cell.burnT > 0 ? "burn" : cell.blindT > 0 ? "blind" : null;
      if (!st) return;
      const left = st === "stun" ? cell.dazeT : st === "burn" ? cell.burnT : cell.blindT, full = BOSS_STATUS[st].t;
      const [x, y, w, h] = cellBox(i), p = cellCenter(i), fade = Math.min(1, left * 3);
      c.save();
      if (st === "stun") {
        c.globalAlpha = fade * 0.35;
        c.fillStyle = "#2a1f40";
        rr(c, x, y, w, h, 10);
        c.fill();
        c.globalAlpha = fade;
        // dizzy stars circling over the heroes
        for (let k = 0; k < 3; k++) {
          const a = t2 * 4 + k * 2.1;
          star(c, p.x + Math.cos(a) * 16, p.y - 22 + Math.sin(a) * 5, 4, "#ffe86a");
        }
      } else if (st === "burn") {
        c.globalAlpha = fade * 0.25;
        c.fillStyle = "#ff5a1a";
        rr(c, x, y, w, h, 10);
        c.fill();
        c.globalAlpha = fade * 0.9;
        // flames licking up from the floor of the cell
        for (let k = 0; k < 4; k++) {
          const fx2 = x + 10 + k * (w - 20) / 3, fl = 0.7 + Math.sin(t2 * 13 + k * 1.9) * 0.3;
          flame(c, fx2, y + h - 4, 7 * fl + 3, 14 * fl + 6);
        }
      } else {
        // a cloud of sand or light covers the heroes' view
        const col = BOSS_MOVES_COLOR_CACHE[i] ?? "#8a6638";
        c.globalAlpha = fade * 0.3;
        c.fillStyle = "#1a1028";
        rr(c, x, y, w, h, 10);
        c.fill();
        for (let k = 0; k < 8; k++) {
          const a = k * 0.8 + t2 * 0.7, rr2 = 10 + (k % 3) * 4;
          c.globalAlpha = fade * 0.62;
          disc(c, p.x + Math.cos(a) * 18, p.y - 4 + Math.sin(a * 1.3) * 12, rr2, col);
        }
        c.globalAlpha = fade;
        statusIcon(c, "blind", p.x, p.y - 22, 0.75, t2, col);
      }
      c.globalAlpha = fade;
      c.fillStyle = "rgba(20,10,30,.7)";
      c.fillRect(p.x - 16, p.y + 27, 32, 3);
      c.fillStyle = st === "burn" ? "#ff8a3a" : st === "blind" ? "#e8e0c8" : "#ffe86a";
      c.fillRect(p.x - 16, p.y + 27, 32 * Math.min(1, left / full), 3);
      c.restore();
    });
    for (const f of s2.bfx ?? []) {
      const k = f.t / f.life, m = s2.monsters.find((o) => o.id === f.id), bx = m?.x ?? f.x, by = m?.y ?? f.y;
      c.save();
      c.globalAlpha = Math.max(0, 1 - k);
      switch (f.k) {
        case "death": {
          const im = BOSS_SHEETS[f.type], sz = MONSTERS[f.type].size;
          c.globalAlpha = 1;
          c.translate(f.x, f.y + sz * 0.8);
          c.scale(f.dir * sz / 14 * US, sz / 14 * US);
          c.translate(0, -14 * 0.8);
          bossFrame(c, im, 12 + Math.min(3, Math.floor(k * 4)), false, f.type);
          break;
        }
        case "slam":
          for (const i of f.cells ?? []) {
            const p = cellCenter(i);
            for (const d of [0, 0.25]) {
              const kk = Math.min(1, k * 1.6 + d);
              c.beginPath();
              c.ellipse(p.x, p.y + 14, 10 + kk * 34, 4 + kk * 13, 0, 0, Math.PI * 2);
              c.lineWidth = 4 * (1 - kk) + 1;
              c.strokeStyle = f.color;
              c.stroke();
            }
          }
          break;
        case "breath":
          if (f.st === "blind") {
            // a blinding wave of starlight across the row
            for (const i of f.cells ?? []) {
              const p = cellCenter(i);
              disc(c, p.x, p.y - 4, 30 * (0.6 + k), "rgba(255,255,255,.55)");
              for (let j = 0; j < 6; j++) {
                const a = j / 6 * Math.PI * 2 + k * 2;
                c.beginPath();
                c.moveTo(p.x, p.y - 4);
                c.lineTo(p.x + Math.cos(a) * 34 * (0.5 + k), p.y - 4 + Math.sin(a) * 34 * (0.5 + k));
                c.lineWidth = 3;
                c.strokeStyle = f.color;
                c.stroke();
              }
            }
            break;
          }
          for (const i of f.cells ?? []) {
            const p = cellCenter(i);
            for (let j = 0; j < 5; j++) {
              const a = j * 1.3 + i;
              disc(c, p.x + Math.sin(a) * 18, p.y + 10 - k * 40 - j * 6, (9 - j) * (1 - k * 0.5), j % 2 ? "#ffd04a" : f.color);
            }
          }
          break;
        case "storm":
          if (f.st === "blind") {
            // a whirl of sand spins down onto each cell
            for (const i of f.cells ?? []) {
              const p = cellCenter(i);
              for (let j = 0; j < 10; j++) {
                const a = j * 0.63 + k * 9, r = 30 - k * 14 + j;
                disc(c, p.x + Math.cos(a) * r, p.y - 6 + Math.sin(a) * r * 0.5, 4 - j * 0.25, j % 2 ? "#fff2c8" : f.color);
              }
            }
            break;
          }
          for (const i of f.cells ?? []) {
            const p = cellCenter(i);
            c.beginPath();
            let x = p.x + 6, y = p.y - 90;
            c.moveTo(x, y);
            for (let j = 0; j < 5; j++) {
              x += (j % 2 ? 9 : -9) + Math.sin(i * 7 + j) * 3;
              y += 20;
              c.lineTo(x, y);
            }
            c.lineWidth = 5;
            c.strokeStyle = f.color;
            c.stroke();
            c.lineWidth = 2;
            c.strokeStyle = "#fff";
            c.stroke();
            disc(c, x, y, 14 * (1 - k), "rgba(255,250,200,.8)");
          }
          break;
        case "drain":
          for (const i of f.cells ?? []) {
            const p = cellCenter(i);
            for (let j = 0; j < 3; j++) {
              const q = Math.min(1, k * 1.4 + j * 0.12);
              const x = p.x + (bx - p.x) * q + Math.sin(q * 9 + j) * 10, y = p.y + (by - p.y) * q - Math.sin(q * Math.PI) * 30;
              disc(c, x, y, 5 - j, j ? "#ffffff" : f.color);
            }
          }
          break;
        case "heal":
        case "rewind":
          c.beginPath();
          c.arc(bx, by, 20 + k * (f.k === "heal" ? 60 : 30), 0, Math.PI * 2);
          c.lineWidth = 4;
          c.strokeStyle = f.color;
          c.stroke();
          if (f.k === "rewind") {
            // clock hands spinning backwards
            for (const [l, sp] of [[22, -14], [14, -4]]) {
              c.beginPath();
              c.moveTo(bx, by - 6);
              c.lineTo(bx + Math.cos(k * sp) * l, by - 6 + Math.sin(k * sp) * l);
              c.lineWidth = 3;
              c.stroke();
            }
          } else for (let j = 0; j < 6; j++) disc(c, bx + Math.cos(j) * 22, by - k * 40 - j * 3, 3, "#ffffff");
          break;
        case "stone":
        case "shell":
        case "phase":
          if (k < 0.3) {
            c.globalAlpha = 1 - k / 0.3;
            c.beginPath();
            c.arc(bx, by - 4, 24 + k * 90, 0, Math.PI * 2);
            c.lineWidth = 5;
            c.strokeStyle = f.color;
            c.stroke();
          }
          break;
      }
      c.restore();
    }
  }
  // the color of the move that covered each cell, for its cloud
  var BOSS_MOVES_COLOR_CACHE = {};
  function flame(c, x, y, w, h) {
    c.beginPath();
    c.moveTo(x - w, y);
    c.quadraticCurveTo(x - w, y - h * 0.6, x, y - h);
    c.quadraticCurveTo(x + w, y - h * 0.6, x + w, y);
    c.closePath();
    c.fillStyle = "#ff6a1a";
    c.fill();
    c.beginPath();
    c.moveTo(x - w * 0.5, y);
    c.quadraticCurveTo(x - w * 0.5, y - h * 0.35, x, y - h * 0.6);
    c.quadraticCurveTo(x + w * 0.5, y - h * 0.35, x + w * 0.5, y);
    c.closePath();
    c.fillStyle = "#ffd84a";
    c.fill();
  }
  // a small picture of what a boss move does: stars (stun), a flame (burn), a crossed eye (blind), a drop (drain)
  function statusIcon(c, st, x, y, k, t2, color) {
    c.save();
    c.translate(x, y);
    c.scale(k, k);
    disc(c, 0, 0, 13, "rgba(30,15,40,.82)");
    c.lineWidth = 2;
    c.strokeStyle = color;
    c.beginPath();
    c.arc(0, 0, 13, 0, Math.PI * 2);
    c.stroke();
    if (st === "stun") {
      for (let j = 0; j < 3; j++) {
        const a = t2 * 3 + j * 2.1;
        star(c, Math.cos(a) * 6, Math.sin(a) * 3.5 - 1, 3.6, "#ffe86a");
      }
    } else if (st === "burn") {
      flame(c, 0, 7, 6, 15);
    } else if (st === "blind") {
      c.beginPath();
      c.moveTo(-9, 0);
      c.quadraticCurveTo(0, -8, 9, 0);
      c.quadraticCurveTo(0, 8, -9, 0);
      c.closePath();
      c.fillStyle = "#ffffff";
      c.fill();
      disc(c, 0, 0, 3, "#2a1f40");
      c.beginPath();
      c.moveTo(-8, 7);
      c.lineTo(8, -7);
      c.lineWidth = 2.6;
      c.strokeStyle = "#ff5a6a";
      c.stroke();
    } else {
      c.beginPath();
      c.moveTo(0, -9);
      c.quadraticCurveTo(7, 0, 5.5, 4);
      c.arc(0, 4, 5.5, 0, Math.PI);
      c.quadraticCurveTo(-7, 0, 0, -9);
      c.fillStyle = "#4fc3ff";
      c.fill();
      c.beginPath();
      c.moveTo(-3, 1);
      c.lineTo(0, 5);
      c.lineTo(3, 1);
      c.lineWidth = 2;
      c.strokeStyle = "#ffffff";
      c.stroke();
    }
    c.restore();
  }
  function drawBossAura(c, m, def, t2) {
    const [, , color] = BOSS_MOVES[m.type], R = def.size * 1.25;
    c.save();
    if (m.mvWarn) {
      // the boss charges up its move
      const q = 1 - Math.max(0, m.mvT) / BOSS_ABIL[m.mv].warn;
      c.globalAlpha = 0.5 + Math.sin(t2 * 20) * 0.2;
      c.beginPath();
      c.arc(m.x, m.y - 2, R * (1.4 - q * 0.4), 0, Math.PI * 2);
      c.lineWidth = 3;
      c.strokeStyle = color;
      c.stroke();
      c.globalAlpha = 1;
      c.beginPath();
      c.arc(m.x, m.y - 2, R * (1.9 - q * 0.8), 0, Math.PI * 2);
      c.lineWidth = 2 + q * 2;
      c.strokeStyle = color;
      c.stroke();
    }
    if (m.stoneT > 0) {
      // grey stone plates around the body
      c.globalAlpha = Math.min(1, m.stoneT * 3) * 0.9;
      for (let k = 0; k < 6; k++) {
        const a = k / 6 * Math.PI * 2 + t2 * 0.6;
        c.save();
        c.translate(m.x + Math.cos(a) * R, m.y - 4 + Math.sin(a) * R * 0.55);
        c.rotate(a);
        c.fillStyle = color;
        c.strokeStyle = "#3a3440";
        c.lineWidth = 1.5;
        c.beginPath();
        c.moveTo(-6, -4);
        c.lineTo(5, -6);
        c.lineTo(7, 3);
        c.lineTo(-4, 6);
        c.closePath();
        c.fill();
        c.stroke();
        c.restore();
      }
    }
    if (m.barrier > 0) {
      c.globalAlpha = 0.35 + 0.4 * m.barrier / m.barrierMax;
      c.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = k / 6 * Math.PI * 2 + Math.PI / 6;
        c.lineTo(m.x + Math.cos(a) * R * 1.1, m.y - 4 + Math.sin(a) * R * 1.1);
      }
      c.closePath();
      c.fillStyle = "rgba(190,240,255,.18)";
      c.fill();
      c.lineWidth = 2.5;
      c.strokeStyle = color;
      c.stroke();
    }
    if (m.phaseT > 0) {
      c.globalAlpha = 0.7;
      for (let k = 0; k < 3; k++) {
        c.beginPath();
        c.ellipse(m.x, m.y - 4, R * (0.8 + k * 0.2), R * (0.35 + k * 0.08), t2 * (2 + k), 0, Math.PI * 1.3);
        c.lineWidth = 2;
        c.strokeStyle = color;
        c.stroke();
      }
    }
    c.restore();
  }
  function render(c, s2, v2, dpr2) {
    const bg = boardCanvas(s2.board, dpr2) ?? getBg(s2.mapId, dpr2);
    const painted = bg !== bgCache.get(s2.mapId + "@" + dpr2);
    const theme2 = MAP_BY_ID[s2.mapId].theme;
    const t2 = v2.t;
    const sh = s2.shake > 0 && !v2.noShake ? Math.min(1, s2.shake * 2) * 6 : 0;
    const ox = sh ? (Math.random() - 0.5) * sh : 0, oy = sh ? (Math.random() - 0.5) * sh : 0;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.fillStyle = theme2.grass[1];
    c.fillRect(0, 0, BW * dpr2, BH * dpr2);
    c.drawImage(bg, ox * dpr2, oy * dpr2);
    c.setTransform(dpr2, 0, 0, dpr2, ox * dpr2, oy * dpr2);
    if (painted) drawBoardAnim(c, t2, !!v2.low);
    else if (!v2.low) drawAmbient(c, t2, theme2);
    v2.juice?.drawUnder(c);
    if (v2.selected >= 0 && s2.cells[v2.selected].units.length) {
      const def = HERO_BY_ID[s2.cells[v2.selected].units[0].hero];
      const p = cellCenter(v2.selected);
      c.beginPath();
      c.arc(p.x, p.y, def.range, 0, Math.PI * 2);
      c.fillStyle = "rgba(255,255,255,.10)";
      c.fill();
      c.setLineDash([5, 6]);
      c.strokeStyle = "rgba(255,255,255,.7)";
      c.lineWidth = 1.5;
      c.stroke();
      c.setLineDash([]);
    }
    s2.cells.forEach((cell, i) => {
      if (!cell.units.length || i === v2.dragFrom) return;
      const p = cellCenter(i), col = RARITIES[HERO_BY_ID[cell.units[0].hero].rarity].color, fy = p.y + 20 * US, R2 = 30 * US;
      const g = c.createRadialGradient(p.x, fy, 0, p.x, fy, R2);
      g.addColorStop(0, col + "aa");
      g.addColorStop(0.6, col + "2a");
      g.addColorStop(1, col + "00");
      c.save();
      c.translate(p.x, fy);
      c.scale(1, 0.42);
      c.translate(-p.x, -fy);
      c.fillStyle = g;
      c.beginPath();
      c.arc(p.x, fy, R2, 0, Math.PI * 2);
      c.fill();
      c.restore();
      c.fillStyle = "rgba(0,0,0,.32)";
      c.beginPath();
      c.ellipse(p.x, fy, 18 * US, 5.5 * US, 0, 0, Math.PI * 2);
      c.fill();
    });
    for (const i of [v2.selected, v2.hover]) {
      if (i < 0) continue;
      const p = cellCenter(i), drop = i === v2.hover && v2.dragFrom >= 0;
      if (i === v2.hover && !drop && i !== v2.selected) continue;
      groundRing(c, p.x, p.y + 20 * US, drop ? "#ffffff" : "#ffcf3a", drop ? [5, 6] : [], 1);
    }
    if (v2.dragFrom >= 0 && v2.hover < 0) {
      for (let i = 0; i < COLS * ROWS; i++) if (!s2.cells[i].units.length) {
        const p = cellCenter(i);
        groundRing(c, p.x, p.y + 20 * US, "#ffffff", [3, 7], 0.35);
      }
    }
    s2.cells.forEach((cell, i) => {
      const n = cell.units.length;
      if (!n || i === v2.dragFrom) return;
      const p = cellCenter(i);
      const def = HERO_BY_ID[cell.units[0].hero];
      if (n === 3 && def.rarity < 3) groundRing(c, p.x, p.y + 20 * US, RARITIES[def.rarity + 1].color, [], 0.6 + Math.sin(t2 * 5) * 0.3);
      cell.units.forEach((u, k) => {
        const o = unitOffset(n, k);
        let ux = p.x + o.x, uy = p.y + o.y, sc = o.s * 0.92;
        if (u.anim > 0 && u.ax !== void 0 && !SPRITE_HEROES[u.hero]) {
          // sprite heroes lunge inside their own animation instead
          const l = Math.sin((1 - u.anim / 0.18) * Math.PI) * 7;
          ux += u.ax * l;
          uy += (u.ay ?? 0) * l;
        }
        if (u.pop && u.pop > 0) {
          const k2 = 1 - u.pop / 0.5;
          if (k2 < 0.55) {
            const f = k2 / 0.55;
            uy -= (1 - f * f) * 70;
            c.globalAlpha = Math.min(1, f * 2);
          } else {
            const b = (k2 - 0.55) / 0.45;
            sc *= 1 + Math.sin(b * Math.PI) * 0.22 * (1 - b);
          }
        }
        drawHero(c, u.hero, ux, uy, sc, t2 + i * 0.7 + k, u.anim, true, u.cast ?? 0, u.haste ?? 0, u);
        c.globalAlpha = 1;
        if (u.pop && u.pop > 0.22 && u.pop < 0.25) v2.juice?.burst(ux, uy + 16, "#ffffff", 6, 70, "smoke", 5);
        const bw = 18 * o.s, by = uy + 22 * o.s;
        c.fillStyle = "rgba(30,20,50,.55)";
        c.fillRect(ux - bw / 2, by, bw, 3);
        c.fillStyle = (u.mana ?? 0) > 85 ? "#ffffff" : "#4fc3ff";
        c.fillRect(ux - bw / 2, by, bw * Math.min(1, (u.mana ?? 0) / 100), 3);
      });
      if (n > 1) badge(c, p.x + 26 * US, p.y - 26 * US, `${n}`, RARITIES[def.rarity].color);
      const mk = RARITY_MARK[def.rarity];
      rarityMark(c, p.x - 26 * US, p.y + 26 * US, 6.5, mk.shape, mk.letter, RARITIES[def.rarity].color);
    });
    drawBossMarks(c, s2, t2);
    {
      // skill effects of common, rare and epic heroes go under the monsters
      const n = s2.fx.reduce((k, f) => k + (f.kind === "sheet" && f.t >= 0 && !f.sig), 0);
      s2.sheetCrowd = n > 4 ? Math.max(0.45, Math.sqrt(4 / n)) : 1;
      for (const f of s2.fx) if (f.kind === "sheet" && f.under) drawSkillSheet(c, f, s2);
    }
    const ms = [...s2.monsters].sort((a, b) => a.y - b.y);
    for (const m of ms) {
      const def = MONSTERS[m.type];
      c.save();
      c.translate(m.x, m.y);
      c.scale(US, US);
      c.translate(-m.x, -m.y);
      if (m.elite) {
        c.save();
        c.globalAlpha = 0.55 + Math.sin(t2 * 6 + m.id) * 0.2;
        c.shadowColor = "#ffd34a";
        c.shadowBlur = 16;
        c.beginPath();
        c.ellipse(m.x, m.y + def.size * 0.6, def.size * 1.2, def.size * 0.45, 0, 0, Math.PI * 2);
        c.fillStyle = "#ffd34a";
        c.fill();
        c.restore();
      }
      if (m.child) {
        c.translate(m.x, m.y);
        c.scale(0.72, 0.72);
        c.translate(-m.x, -m.y);
      }
      if (m.trait === "flying") {
        c.fillStyle = "rgba(0,0,0,.22)";
        c.beginPath();
        c.ellipse(m.x, m.y + def.size * 0.7, def.size * 0.8, def.size * 0.25, 0, 0, Math.PI * 2);
        c.fill();
        const fy = 9 + Math.sin(t2 * 5 + m.id) * 2;
        c.translate(0, -fy);
        // little wings behind the body
        const fl = Math.sin(t2 * 18 + m.id) * 0.35;
        for (const sd of [-1, 1]) {
          c.save();
          c.translate(m.x + sd * def.size * 0.55, m.y - def.size * 0.2);
          c.rotate(sd * (0.5 + fl));
          c.beginPath();
          c.ellipse(sd * 7, -2, 8, 4, 0, 0, Math.PI * 2);
          c.fillStyle = "#f4f8ff";
          c.fill();
          c.strokeStyle = "#2a1f33";
          c.lineWidth = 1.3;
          c.stroke();
          c.restore();
        }
      }
      if (m.liftT > 0) c.translate(0, -Math.min(1, (m.liftMax - m.liftT) * 4, m.liftT * 5) * 18);
      if (m.slipT > 0) {
        c.translate(m.x, m.y);
        c.rotate(Math.sin(m.slipT * 18) * 0.5);
        c.translate(-m.x, -m.y);
      }
      if (s2.annih) drawCorrupt(c, m, t2 + m.id, m.hitFlash > 0, m.slowT > 0, m.stunT > 0 || m.liftT > 0);
      else {
        if (m.phaseT > 0) c.globalAlpha = 0.3 + Math.sin(t2 * 18) * 0.1;
        curMon = m;
        drawMonster(c, m.type, m.x, m.y, m.dir, t2 + m.id, m.hitFlash > 0, m.slowT > 0, m.stunT > 0 || m.liftT > 0);
        curMon = null;
        c.globalAlpha = 1;
      }
      if (m.mv) drawBossAura(c, m, def, t2);
      if (m.shield > 0) {
        c.globalAlpha = 0.35 + m.shield * 0.12;
        c.beginPath();
        c.arc(m.x, m.y - 2, def.size * 1.15, 0, Math.PI * 2);
        c.fillStyle = "rgba(122,216,255,.18)";
        c.fill();
        c.strokeStyle = "#bfeaff";
        c.lineWidth = 2;
        c.stroke();
        c.beginPath();
        c.arc(m.x - def.size * 0.4, m.y - def.size * 0.5, def.size * 0.3, 3.6, 4.6);
        c.strokeStyle = "#ffffff";
        c.stroke();
        c.globalAlpha = 1;
      }
      if (m.trait === "steadfast") {
        // orange chain ring around the feet, drawn over the body so it shows
        c.beginPath();
        c.ellipse(m.x, m.y + def.size * 0.55, def.size * 1.1, def.size * 0.42, 0, 0, Math.PI);
        c.strokeStyle = "#2a1f33";
        c.lineWidth = 4.5;
        c.stroke();
        c.strokeStyle = "#ffa04a";
        c.lineWidth = 2.6;
        c.setLineDash([4, 2.5]);
        c.stroke();
        c.setLineDash([]);
      }
      if (m.trait === "split") {
        for (const sd of [-1, 1]) {
          c.beginPath();
          c.arc(m.x + sd * 3.5, m.y - def.size - 5, 3, 0, Math.PI * 2);
          c.fillStyle = "#9dff7a";
          c.fill();
          c.strokeStyle = "#2a1f33";
          c.lineWidth = 1.1;
          c.stroke();
        }
      }
      if (m.elite) {
        for (let k = 0; k < 3; k++) {
          const a = t2 * 3 + k * 2.1 + m.id;
          c.fillStyle = "#fff3a0";
          c.beginPath();
          c.arc(m.x + Math.cos(a) * def.size, m.y - def.size * 0.4 + Math.sin(a) * 6, 1.8, 0, Math.PI * 2);
          c.fill();
        }
        c.save();
        c.translate(m.x, m.y - def.size - 6);
        c.fillStyle = "#ffd34a";
        c.strokeStyle = "#2a1f33";
        c.lineWidth = 1.2;
        c.beginPath();
        c.moveTo(-6, 2);
        c.lineTo(-6, -4);
        c.lineTo(-3, -1);
        c.lineTo(0, -6);
        c.lineTo(3, -1);
        c.lineTo(6, -4);
        c.lineTo(6, 2);
        c.closePath();
        c.fill();
        c.stroke();
        c.restore();
      }
      if (m.hp < m.maxHp || def.boss) {
        const w = def.boss ? 54 : 26, y = m.y - def.size - (def.boss ? 18 : 10);
        c.fillStyle = "rgba(20,10,30,.75)";
        c.fillRect(m.x - w / 2 - 1, y - 1, w + 2, def.boss ? 7 : 5);
        c.fillStyle = def.boss ? "#ff4d5e" : "#7dff6a";
        c.fillRect(m.x - w / 2, y, w * Math.max(0, m.hp / m.maxHp), def.boss ? 5 : 3);
        if (m.barrier > 0) {
          c.fillStyle = "#bff4ff";
          c.fillRect(m.x - w / 2, y - 3, w * m.barrier / m.barrierMax, 2.5);
        }
        if (m.dotT > 0) {
          c.fillStyle = "#c08bff";
          c.fillRect(m.x - w / 2, y + (def.boss ? 5 : 3), w * Math.min(1, m.dotT / 3), 1.5);
        }
      }
      c.restore();
    }
    for (const a of s2.allies ?? []) {
      c.save();
      c.translate(a.x, a.y);
      c.scale(US, US);
      c.translate(-a.x, -a.y);
      drawAlly(c, a.kind, a.x, a.y - 4, a.dir, t2 + a.id, a.life);
      c.restore();
    }
    for (const b of s2.blades ?? []) {
      let x, y, sc = 1;
      if (b.t < b.fly) {
        const q = b.t / b.fly, p = pathPos(b.dist);
        x = b.sx + (p.x - b.sx) * q;
        y = b.sy + (p.y - b.sy) * q - Math.sin(Math.PI * q) * 40;
        sc = 0.5 + q * 0.5;
      } else {
        x = b.x;
        y = b.y;
        // fading trail along the road behind the blade
        c.globalAlpha = 0.35;
        for (let k = 1; k <= 4; k++) {
          const tp = pathPos(b.dist + k * 14);
          disc(c, tp.x, tp.y - 6, (16 - k * 3) * US, "#cfd8e6");
        }
        c.globalAlpha = 1;
      }
      const bimg = skillSheet(b.hero);
      if (bimg) {
        // the giant shuriken from the ninja's sheet, its spin frames looping as it flies
        c.save();
        c.translate(x, y - 6);
        ell(c, 0, 14 * US * sc, 16 * US * sc, 4 * US * sc, "rgba(0,0,0,.25)");
        c.imageSmoothingEnabled = true;
        c.imageSmoothingQuality = "high";
        // one steady frame of the sheet, turned by the blade's own spin, so it spins smoothly at any speed
        const fit = SKILL_FIT[b.hero] ?? [128, 116, 116], sz = SKILL_SHEET.ninja.size * US * sc * 256 / (2 * fit[1]);
        c.rotate(b.spin);
        drawSheetCell(c, bimg, 5, 1, sz, sz, -sz / 2);
        c.restore();
        continue;
      }
      c.save();
      c.translate(x, y - 6);
      c.scale(US * sc, US * sc);
      ell(c, 0, 14, 16, 4, "rgba(0,0,0,.25)");
      c.globalAlpha = 0.45;
      for (let i = 0; i < 3; i++) {
        c.beginPath();
        c.arc(0, 0, 24 + i * 3, b.spin + i * 2, b.spin + i * 2 + 1.6);
        c.strokeStyle = "#e6eef8";
        c.lineWidth = 2;
        c.stroke();
      }
      c.globalAlpha = 1;
      shurikenShape(c, 22, b.spin);
      c.restore();
    }
    for (const pl of s2.peels ?? []) {
      if (pl.delay > 0) continue;
      c.save();
      c.globalAlpha = Math.min(1, pl.life * 2);
      c.translate(pl.x, pl.y + 6);
      c.scale(US, US);
      ell(c, 0, 3, 8, 2.6, "rgba(0,0,0,.25)");
      c.rotate(pl.rot);
      for (const r of [-1, 0, 1]) {
        c.save();
        c.rotate(r * 1.05);
        c.beginPath();
        c.ellipse(0, -5, 2.6, 5.6, 0, 0, Math.PI * 2);
        c.fillStyle = "#ffd83a";
        c.fill();
        c.strokeStyle = "#2a1f33";
        c.lineWidth = 1.1;
        c.stroke();
        circ(c, 0, -10, 0.9, "#6a4a1a");
        c.restore();
      }
      circ(c, 0, 0, 2.8, "#f6e08a");
      c.restore();
    }
    for (const tu of s2.turrets ?? []) {
      c.save();
      c.globalAlpha = Math.min(1, tu.life * 2);
      ell(c, tu.x, tu.y + 10, 10, 3.5, "rgba(0,0,0,.3)");
      poly2(c, [tu.x - 7, tu.y + 10, tu.x + 7, tu.y + 10, tu.x + 3, tu.y - 14, tu.x - 3, tu.y - 14], "#6a5a3a", "#2a1f33");
      line(c, tu.x - 5, tu.y, tu.x + 5, tu.y, "#ffd86b", 1.6);
      c.shadowColor = "#ffd86b";
      c.shadowBlur = 12;
      circ(c, tu.x, tu.y - 17, 4 + Math.sin(t2 * 12) * 0.8, "#fff3a0");
      if (tu.zap && tu.zap.t > 0) {
        zigzag(c, tu.x, tu.y - 17, tu.zap.x, tu.zap.y, 6, 5, t2 * 30);
        c.strokeStyle = "#fff3a0";
        c.lineWidth = 2.2;
        c.stroke();
      }
      c.restore();
    }
    for (const p of s2.projs) {
      if (p.wait > 0) continue;
      const m = s2.monsters.find((mm) => mm.id === p.target);
      const ang = m ? Math.atan2(m.y - p.y, m.x - p.x) : 0;
      const sheetImg = attackSheet(p.hero);
      if (sheetImg) {
        drawAttackFrame(c, sheetImg, Math.floor(p.age * 20) % 8, p.x, p.y, ang, ATTACK_SIZE[p.hero] * fxTier(p.hero).atk * (p.big ? 1.6 : 1));
        continue;
      }
      if (p.big) {
        c.save();
        c.translate(p.x, p.y);
        c.scale(1.6, 1.6);
        drawProj(c, p.kind, 0, 0, ang, t2, p.col ?? projColor(p.kind));
        c.restore();
      } else drawProj(c, p.kind, p.x, p.y, ang, t2, p.col ?? projColor(p.kind));
    }
    S_CUR = s2;
    for (const f of s2.fx) {
      if (f.kind === "skill") {
        drawSkill(c, f, t2);
        continue;
      }
      if (f.kind === "coin") {
        drawCoin(c, f);
        continue;
      }
      if (f.kind === "sheet") {
        if (!f.under) drawSkillSheet(c, f, s2);
        continue;
      }
      if (f.kind === "atk") {
        const img = attackSheet(f.hero);
        if (img) drawAttackFrame(c, img, 8 + Math.min(7, Math.floor(f.t / f.life * 8)), f.x, f.y, 0, f.size);
        continue;
      }
      const k = f.t / f.life;
      c.globalAlpha = 1 - k;
      if (f.kind === "num" && v2.nums === false) continue;
      if (f.kind === "num" || f.kind === "text") {
        const crit = f.color === "#ffcc33", pop = k < 0.15 ? 1 + (1 - k / 0.15) * (crit ? 0.9 : 0.5) : 1;
        const size = f.kind === "text" ? 14 : crit ? 16 : 11;
        c.save();
        c.translate(f.x + (f.kind === "num" ? Math.sin(f.x) * k * 10 : 0), f.y - k * (crit ? 26 : 18));
        c.scale(pop, pop);
        c.font = `800 ${size}px Fredoka, system-ui, sans-serif`;
        c.textAlign = "center";
        c.lineWidth = crit ? 4 : 3;
        c.strokeStyle = "rgba(40,20,50,.9)";
        c.strokeText(f.text, 0, 0);
        c.fillStyle = f.color;
        c.fillText(f.text, 0, 0);
        if (crit) {
          c.font = "800 8px Fredoka, system-ui, sans-serif";
          c.lineWidth = 2.5;
          c.strokeText("CRIT", 0, -12);
          c.fillStyle = "#fff";
          c.fillText("CRIT", 0, -12);
        }
        c.restore();
      } else if (f.kind === "boom") {
        c.beginPath();
        c.arc(f.x, f.y, (f.r ?? 20) * (0.4 + k * 0.6), 0, Math.PI * 2);
        c.fillStyle = f.color;
        c.globalAlpha = (1 - k) * 0.45;
        c.fill();
      } else if (f.kind === "spark") {
        for (let i = 0; i < 5; i++) {
          const a = i * 1.256 + f.x, r = 4 + k * 12;
          c.fillStyle = f.color;
          c.fillRect(f.x + Math.cos(a) * r - 1.5, f.y + Math.sin(a) * r - 1.5, 3, 3);
        }
      } else if (f.kind === "summon" || f.kind === "merge") {
        const R2 = f.kind === "merge" ? 46 : 30;
        c.beginPath();
        c.arc(f.x, f.y, R2 * k + 6, 0, Math.PI * 2);
        c.strokeStyle = f.color;
        c.lineWidth = 5 * (1 - k) + 1;
        c.stroke();
        if (f.kind === "merge") for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4;
          c.fillStyle = "#fff";
          c.fillRect(f.x + Math.cos(a) * R2 * k - 2, f.y + Math.sin(a) * R2 * k - 2, 4, 4);
        }
      }
      c.globalAlpha = 1;
    }
    if (v2.dragFrom >= 0 && s2.cells[v2.dragFrom].units.length) {
      const cell = s2.cells[v2.dragFrom];
      c.globalAlpha = 0.85;
      cell.units.forEach((u, k) => {
        const o = unitOffset(cell.units.length, k);
        drawHero(c, u.hero, v2.dragX + o.x, v2.dragY + o.y, o.s * 1.05, t2, 0);
      });
      c.globalAlpha = 1;
    }
    v2.juice?.drawWorld(c, t2);
    if (v2.tut) drawTutorial(c, v2.tut, t2);
    drawOverlays(c, s2, !!v2.juice?.holdsBanner());
    v2.juice?.drawOverlay(c, s2, t2);
  }
  function groundRing(c, x, y, col, dash, a, grow = 1) {
    c.save();
    c.globalAlpha = Math.max(0, Math.min(1, a));
    c.setLineDash(dash);
    c.shadowColor = col;
    c.shadowBlur = 12;
    c.strokeStyle = col;
    c.lineWidth = 3;
    c.beginPath();
    c.ellipse(x, y, 30 * US * grow, 12 * US * grow, 0, 0, Math.PI * 2);
    c.stroke();
    c.restore();
  }
  function badge(c, x, y, txt, col) {
    c.beginPath();
    c.arc(x, y, 8, 0, Math.PI * 2);
    c.fillStyle = "#2a1f33";
    c.fill();
    c.lineWidth = 2;
    c.strokeStyle = col;
    c.stroke();
    c.fillStyle = "#fff";
    c.font = "700 10px Fredoka, system-ui, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(txt, x, y + 0.5);
    c.textBaseline = "alphabetic";
  }
  function drawTutorial(c, tut2, t2) {
    for (const i of tut2.cells) {
      const p = cellCenter(i);
      groundRing(c, p.x, p.y + 20 * US, "#ffffff", [], 0.55 + Math.sin(t2 * 6) * 0.35, 1.25);
    }
    if (tut2.drag) {
      const a = cellCenter(tut2.drag[0]), b = cellCenter(tut2.drag[1]);
      const k = t2 % 1.6 / 1.2, p = Math.min(1, k), e = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
      c.save();
      c.setLineDash([6, 6]);
      c.strokeStyle = "rgba(255,255,255,.8)";
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(a.x, a.y);
      c.lineTo(b.x, b.y);
      c.stroke();
      c.setLineDash([]);
      const hx = a.x + (b.x - a.x) * e, hy = a.y + (b.y - a.y) * e + 14;
      c.globalAlpha = k > 1.2 ? 0 : 1;
      c.fillStyle = "#ffffff";
      c.strokeStyle = "#2a1f33";
      c.lineWidth = 2;
      c.beginPath();
      c.roundRect(hx - 5, hy - 4, 10, 18, 5);
      c.fill();
      c.stroke();
      c.beginPath();
      c.roundRect(hx - 9, hy + 8, 20, 16, 7);
      c.fill();
      c.stroke();
      c.beginPath();
      c.arc(hx, hy - 4, 7 + (p < 0.1 ? 4 : 0), 0, Math.PI * 2);
      c.strokeStyle = "rgba(255,255,255,.7)";
      c.stroke();
      c.restore();
    }
  }

  // src/showcase.ts
  // The living scene on the loading and home screens: a slice of a real map with its road,
  // the hero sprites standing above it, that map's monsters walking the road, and the heroes'
  // real attack and skill sheets. The canvas fills whatever room the screen gives it.
  var SCENE_MAPS = {};
  function sceneMap(board) {
    let im = SCENE_MAPS[board];
    if (!im) {
      im = SCENE_MAPS[board] = new Image();
      im.src = asset(`assets/maps/${board}.jpg`);
    }
    return im.complete && im.naturalWidth ? im : null;
  }
  // in the 950 x 1056 map pictures the bottom road runs at y 916-990 and the floor above it ends at y 840
  var SCENE_ROAD = 953, SCENE_FLOOR = 836, SCENE_BOTTOM = 1046, SCENE_CROP_W = 600;
  function makeScene(canvas2, ids, board) {
    keyArt();
    const sc = { canvas: canvas2, ids, board, w: 0, h: 0, foes: [], shots: [], hits: [], skills: [], units: ids.map(() => ({ anim: 0, cast: 0, st: {}, seen: -1, castFoe: -1, castAt: 0 })), next: 0.6, nextCast: 1.6, running: false, t: 0, last: 0 };
    sceneMap(board);
    sceneResize(sc);
    return sc;
  }
  function sceneResize(sc) {
    const r = sc.canvas.getBoundingClientRect();
    const w = Math.max(160, Math.round(r.width || 340)), h = Math.max(90, Math.round(r.height || 230)), dpr2 = Math.min(2, window.devicePixelRatio || 1);
    if (sc.w === w && sc.h === h) return;
    sc.w = w, sc.h = h;
    sc.canvas.width = Math.round(w * dpr2);
    sc.canvas.height = Math.round(h * dpr2);
    // map px -> scene px, so the road sits near the bottom and the floor above it holds the heroes
    // zoom out on short scenes so the heroes on the floor always fit above the road
    sc.k = Math.max(w / 950, Math.min(w / SCENE_CROP_W, h / 340));
    sc.top = Math.max(0, SCENE_BOTTOM - h / sc.k);
    sc.laneY = (SCENE_ROAD - sc.top) * sc.k;
    sc.floorY = (SCENE_FLOOR - sc.top) * sc.k;
    sc.zs = sc.k / 0.45;
  }
  var sceneHeroX = (sc, i) => sc.w / (sc.ids.length + 0.6) * (i + 0.8);
  // body height of a standing hero: its feet are 19 units below this point
  var sceneHeroY = (sc, i) => sc.floorY - 8 * sc.k - 19 * sceneHeroScale(sc) - (i % 2) * 16 * sc.k;
  var sceneHeroScale = (sc) => Math.min(1.7, 1.18 * sc.zs);
  function sceneFoe(sc) {
    const types = BOARD_MONSTERS[sc.board]?.normal ?? ["ruins_0"];
    return { type: types[Math.floor(Math.random() * types.length)], x: sc.w + 20 + Math.random() * 60, hit: 0, hp: 4, spd: 24 + Math.random() * 14, id: Math.random() };
  }
  function step(sc, dt) {
    sc.t += dt;
    while (sc.foes.length < Math.max(3, Math.round(sc.w / 90))) {
      const f = sceneFoe(sc);
      f.x += sc.foes.length * 70;
      sc.foes.push(f);
    }
    for (const f of sc.foes) {
      f.x -= f.spd * sc.zs * dt;
      if (f.hit > 0) f.hit -= dt;
      if (f.x < -30) Object.assign(f, sceneFoe(sc));
    }
    sc.units.forEach((u) => {
      u.anim = Math.max(0, u.anim - dt);
      u.cast = Math.max(0, u.cast - dt);
    });
    const vis = sc.foes.filter((f) => f.x > 16 && f.x < sc.w - 16);
    const ready = sc.ids.map((id, i) => i).filter((i) => sc.units[i].seen >= 0 && sc.units[i].cast <= 0);
    sc.next -= dt;
    if (sc.next <= 0 && vis.length && ready.length) {
      // a normal attack: the projectile leaves on the sprite's hit frame
      const i = ready[Math.floor(Math.random() * ready.length)], f = vis[Math.floor(Math.random() * vis.length)];
      sc.next = 0.32 + Math.random() * 0.3;
      sc.units[i].anim = 0.18;
      sc.shots.push({ from: i, foe: f, t: -SPRITE_HIT * SPRITE_ATTACK_PLAY, age: 0 });
    }
    sc.nextCast -= dt;
    if (sc.nextCast <= 0 && vis.length && ready.length) {
      // now and then a hero casts its skill; the sheet plays on a monster at the release frame
      const i = ready[Math.floor(Math.random() * ready.length)], f = vis[Math.floor(Math.random() * vis.length)], id = sc.ids[i];
      sc.nextCast = 2.4 + Math.random() * 1.6;
      sc.units[i].cast = SPRITE_CAST;
      const T = fxTier(id);
      sc.skills.push({ kind: "sheet", hero: id, foe: f, x: f.x, y: sc.laneY, t: -SPRITE_CAST * SPRITE_POWER, life: 0.95, size: Math.min(T.one, 54 + HERO_BY_ID[id].rarity * 12) * sc.zs * 0.8, alpha: T.a });
    }
    sc.shots = sc.shots.filter((p) => {
      p.t += dt * 2.2;
      p.age += dt;
      if (p.t < 1) return true;
      const f = p.foe, id = sc.ids[p.from];
      f.hit = 0.12;
      if (--f.hp <= 0) Object.assign(f, sceneFoe(sc));
      sc.hits.push({ hero: id, x: f.x, y: sc.laneY - 8 * sc.zs, t: 0, life: 0.34 });
      return false;
    });
    sc.hits = sc.hits.filter((h) => (h.t += dt) < h.life);
    sc.skills = sc.skills.filter((f) => {
      f.t += dt;
      if (f.t >= 0 && f.t - dt < 0) f.foe.hit = 0.2;
      if (f.t < 0.6) f.x = f.foe.x;
      return f.t < f.life;
    });
  }
  // the painted key art: a hero squad charging along a castle wall, a tower under a beam of light
  var KEY_ART = null;
  function keyArt() {
    if (!KEY_ART) {
      KEY_ART = new Image();
      KEY_ART.src = asset("assets/art/keyart.webp");
    }
    return KEY_ART.complete && KEY_ART.naturalWidth ? KEY_ART : null;
  }
  // where the picture keeps its focus when the frame crops it (the heroes and the tower), and its light source
  var ART_FOCUS = { x: 0.56, y: 0.6 }, ART_LIGHT = { x: 0.42, y: 0.03 };
  function drawKeyArt(c, sc, art) {
    const W2 = sc.w, H2 = sc.h, t2 = sc.t, iw = art.naturalWidth, ih = art.naturalHeight;
    // cover the frame, with a very slow zoom in and out so the scene never looks frozen
    const zoom = 1.03 + 0.03 * Math.sin(t2 * 0.18);
    const sc0 = Math.max(W2 / iw, H2 / ih) * zoom, cw = W2 / sc0, ch = H2 / sc0;
    const sx = clamp(ART_FOCUS.x * iw - cw / 2, 0, iw - cw), sy = clamp(ART_FOCUS.y * ih - ch / 2, 0, ih - ch);
    c.drawImage(art, sx, sy, cw, ch, 0, 0, W2, H2);
    // the tower's light breathes
    const lx = (ART_LIGHT.x * iw - sx) * sc0, ly = (ART_LIGHT.y * ih - sy) * sc0, R2 = Math.max(W2, H2) * 0.55;
    const g = c.createRadialGradient(lx, ly, 0, lx, ly, R2);
    g.addColorStop(0, `rgba(255,236,170,${0.16 + 0.1 * Math.sin(t2 * 1.3)})`);
    g.addColorStop(1, "rgba(255,236,170,0)");
    c.globalCompositeOperation = "lighter";
    c.fillStyle = g;
    c.fillRect(0, 0, W2, H2);
    // embers and sparkles drifting up
    for (let i = 0; i < 26; i++) {
      const sp = 10 + i % 5 * 4, x = (i * 97.3 + Math.sin(t2 * 0.6 + i) * 14) % W2, y = H2 - (t2 * sp + i * 53.7) % (H2 + 20);
      const a = 0.35 + 0.45 * Math.max(0, Math.sin(t2 * 2.2 + i * 1.7));
      c.fillStyle = i % 3 ? `rgba(255,214,120,${a})` : `rgba(190,220,255,${a})`;
      c.beginPath();
      c.arc(x, y, i % 4 ? 1.3 : 2, 0, (Math.PI * 2));
      c.fill();
    }
    c.globalCompositeOperation = "source-over";
  }
  function draw(sc) {
    const c = sc.canvas.getContext("2d");
    const dpr2 = sc.canvas.width / sc.w, t2 = sc.t, W2 = sc.w, H2 = sc.h, k = sc.k;
    const art = keyArt();
    if (art) {
      c.setTransform(dpr2, 0, 0, dpr2, 0, 0);
      c.imageSmoothingEnabled = true;
      c.imageSmoothingQuality = "high";
      drawKeyArt(c, sc, art);
      return;
    }
    c.setTransform(dpr2, 0, 0, dpr2, 0, 0);
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = "high";
    const map = sceneMap(sc.board);
    if (map) {
      const cw = W2 / k, ch = H2 / k;
      c.drawImage(map, 475 - cw / 2, sc.top, cw, ch, 0, 0, W2, H2);
    } else {
      c.fillStyle = "#2a2050";
      c.fillRect(0, 0, W2, H2);
    }
    // soft light on the heroes and a darker top, so the figures read first
    const g = c.createLinearGradient(0, 0, 0, H2);
    g.addColorStop(0, "rgba(20,12,48,.55)");
    g.addColorStop(0.45, "rgba(20,12,48,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, W2, H2);
    const lane = sc.laneY;
    for (const f of [...sc.foes].sort((a, b) => a.x - b.x)) {
      c.save();
      c.translate(f.x, lane);
      c.scale(sc.zs * 1.15, sc.zs * 1.15);
      drawMonster(c, f.type, 0, -4, -1, t2 + f.id * 9, f.hit > 0, false, false);
      c.restore();
    }
    const hs = sceneHeroScale(sc);
    sc.ids.forEach((id, i) => {
      const u = sc.units[i], sp = SPRITE_HEROES[id];
      if (!(sp && sp.img.complete && sp.img.naturalWidth)) return;
      if (u.seen < 0) u.seen = t2;
      c.globalAlpha = Math.min(1, (t2 - u.seen) / 0.4);
      drawHero(c, id, sceneHeroX(sc, i), sceneHeroY(sc, i), hs, t2 + i * 0.7, u.anim, true, u.cast, 0, u.st);
      c.globalAlpha = 1;
    });
    for (const p of sc.shots) {
      if (p.t < 0) continue;
      const id = sc.ids[p.from], i = p.from;
      const x0 = sceneHeroX(sc, i) + 8 * hs, y0 = sceneHeroY(sc, i) - 4 * hs, x1 = p.foe.x, y1 = lane - 8 * sc.zs;
      const x = x0 + (x1 - x0) * p.t, y = y0 + (y1 - y0) * p.t - Math.sin(p.t * Math.PI) * 22 * sc.zs;
      const ang = Math.atan2(y1 - y0 - Math.cos(p.t * Math.PI) * 22 * sc.zs * Math.PI, x1 - x0), img = attackSheet(id);
      if (img) drawAttackFrame(c, img, Math.floor(p.age * 20) % 8, x, y, ang, (ATTACK_SIZE[id] ?? 44) * fxTier(id).atk * sc.zs * 0.8);
      else drawProj(c, HERO_BY_ID[id].proj, x, y, ang, t2, projColor(HERO_BY_ID[id].proj));
    }
    for (const h of sc.hits) {
      const img = attackSheet(h.hero);
      if (img) drawAttackFrame(c, img, 8 + Math.min(7, Math.floor(h.t / h.life * 8)), h.x, h.y, 0, 44 * fxTier(h.hero).atk * sc.zs);
    }
    for (const f of sc.skills) drawSkillSheet(c, f, { monsters: [] });
    c.globalAlpha = 1;
  }
  function startScene(sc) {
    if (sc.running) return;
    sc.running = true;
    sc.last = performance.now();
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loop = (now) => {
      if (!sc.running) return;
      const dt = Math.min(0.05, (now - sc.last) / 1e3);
      sc.last = now;
      sceneResize(sc);
      if (!reduce) {
        if (keyArt()) sc.t += dt;
        else step(sc, dt);
      }
      draw(sc);
      if (!sc.canvas.isConnected && sc.t > 1) {
        sc.running = false;
        return;
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  function stopScene(sc) {
    if (sc) sc.running = false;
  }

  // src/profile.ts
  var KEY = "hero-pact-defense-profile";
  var TESTER_KEY = "hero-pact-defense-profile-tester";
  var testerMode = false;
  var profileKey = () => testerMode ? TESTER_KEY : KEY;
  function testerProfile() {
    const p = freshProfile();
    p.tutorialDone = true;
    p.gems = 999999;
    p.heroes = HEROES.map((h) => h.id);
    p.crafted = HEROES.filter((h) => h.rarity === 4).map((h) => h.id);
    return p;
  }
  // what the old crystals, Legend Sigils and Mythic Cores of a save are worth in gems
  function gemsFromOldSave(p) {
    let g = 0;
    for (const t2 of Object.values(p.inv ?? {})) if (Array.isArray(t2)) t2.forEach((n, tier) => g += (n || 0) * GEM_DROP[tier]);
    return Math.round(g + (p.sigils || 0) * GEM_PILE + (p.cores || 0) * GEM_HOARD);
  }
  function freshProfile() {
    return {
      v: 3,
      gems: 0,
      pity: 0,
      corePity: 0,
      heroes: [...START_HEROES],
      heroLv: {},
      crafted: [],
      levels: {},
      endless: {},
      runs: [],
      totalRuns: 0,
      totalKills: 0,
      tutorialDone: false
    };
  }
  function migrate(p) {
    const n = freshProfile();
    n.heroes = Array.from(/* @__PURE__ */ new Set([...p.heroes ?? [], ...START_HEROES])).filter((id) => HEROES.some((h) => h.id === id && h.rarity < 4));
    n.heroLv = p.heroLv ?? {};
    n.tutorialDone = p.tutorialDone ?? (p.totalRuns ?? 0) > 0;
    n.totalRuns = p.totalRuns ?? 0;
    n.totalKills = p.totalKills ?? 0;
    n.gems = Math.round(p.crystals ?? 0) * GEM_DROP[0];
    return n;
  }
  function cleanProfile(p) {
    p.heroes = (p.heroes ?? []).filter((id) => HERO_BY_ID[id]);
    p.crafted = (p.crafted ?? []).filter((id) => HERO_BY_ID[id]);
    for (const id of Object.keys(p.heroLv ?? {})) if (!HERO_BY_ID[id]) delete p.heroLv[id];
    // players who beat a chapter boss before boss gifts existed get theirs now
    for (const id of Object.keys(BOSS_GIFTS)) if ((p.levels?.[id]?.clears ?? 0) > 0) giftHero(p, id);
    return p;
  }
  function loadProfile() {
    try {
      const raw = localStorage.getItem(profileKey());
      if (raw) {
        const p = JSON.parse(raw);
        if (p?.v === 2) {
          // crystal save: everything becomes gems, heroes, levels and stars stay
          const { inv, sigils, cores, ...rest } = p;
          const n = cleanProfile({ ...freshProfile(), ...rest, v: 3, gems: gemsFromOldSave(p) });
          n.converted = n.gems;
          saveProfile(n);
          return n;
        }
        if (p?.v === 3) {
          const n = cleanProfile({ ...freshProfile(), ...p });
          if ((n.bossGifts?.length ?? 0) !== (p.bossGifts?.length ?? 0)) saveProfile(n);
          return n;
        }
        if (p?.v === 1) {
          const m = migrate(p);
          saveProfile(m);
          return m;
        }
      }
    } catch {
    }
    if (testerMode) {
      const t2 = testerProfile();
      saveProfile(t2);
      return t2;
    }
    return freshProfile();
  }
  function saveProfile(p) {
    try {
      localStorage.setItem(profileKey(), JSON.stringify(p));
    } catch {
    }
  }
  function resetProfile() {
    try {
      localStorage.removeItem(profileKey());
    } catch {
    }
    const p = testerMode ? testerProfile() : freshProfile();
    saveProfile(p);
    return p;
  }
  var canPay = (p, c) => !c || p.gems >= c.gems;
  function pay(p, c) {
    if (c) p.gems -= c.gems;
  }
  var isUnlocked = (p, id) => testerMode || p.heroes.includes(id);
  var ownedHeroes = (p) => testerMode ? HEROES.map((h) => h.id) : p.heroes;
  // ---------- team: the heroes a run can summon. Fewer heroes per rarity = more merges ----------
  var TEAM_SIZE = [4, 5, 5, 4];
  var heroPower = (p, id) => {
    const h = HERO_BY_ID[id], lv = p.heroLv[id] || 0;
    return h.dmg * h.rate * (1 + HERO_LEVEL_BONUS * lv) * (1 + HERO_LEVEL_SPEED * lv);
  };
  // strongest owned heroes of one rarity
  var strongest = (p, r, n) => ownedHeroes(p).filter((id) => HERO_BY_ID[id].rarity === r).sort((a, b) => heroPower(p, b) - heroPower(p, a)).slice(0, n);
  // exactly what the player picked (or the strongest team if they never edited it)
  function pickedTeam(p) {
    if (!Array.isArray(p.team)) return TEAM_SIZE.flatMap((n, r) => strongest(p, r, n));
    const owned = ownedHeroes(p);
    return TEAM_SIZE.flatMap((n, r) => p.team.filter((id) => owned.includes(id) && HERO_BY_ID[id]?.rarity === r).slice(0, n));
  }
  // the run pool: the picks, with every empty slot filled by the strongest other heroes,
  // so a tiny team can't make the same hero drop every time
  function teamOf(p) {
    const picked = pickedTeam(p);
    return TEAM_SIZE.flatMap((n, r) => {
      const mine = picked.filter((id) => HERO_BY_ID[id].rarity === r);
      return [...mine, ...strongest(p, r, n + mine.length).filter((id) => !mine.includes(id))].slice(0, n);
    });
  }
  var teamMythics = (team) => RECIPES.filter((r) => r.needs.every((id) => team.includes(id))).map((r) => r.mythic);
  function canUnlock(p, id) {
    if (isUnlocked(p, id)) return false;
    const h = HEROES.find((x) => x.id === id);
    if (h.rarity === 4 && !p.crafted.includes(id)) return false;
    return canPay(p, unlockCost(id));
  }
  function unlockHero(p, id) {
    if (!canUnlock(p, id)) return false;
    const c = unlockCost(id);
    if (c) pay(p, c);
    p.heroes.push(id);
    saveProfile(p);
    return true;
  }
  function levelUp(p, id) {
    const lv = p.heroLv[id] || 0;
    if (!isUnlocked(p, id) || lv >= HERO_LEVEL_MAX) return false;
    const c = levelCost(id, lv);
    if (!canPay(p, c)) return false;
    pay(p, c);
    p.heroLv[id] = lv + 1;
    saveProfile(p);
    return true;
  }
  // is there anything to spend gems on right now? (the dot on the home screen's Upgrade button)
  var canUpgradeSomething = (p) => ownedHeroes(p).some((id) => (p.heroLv[id] || 0) < HERO_LEVEL_MAX && canPay(p, levelCost(id, p.heroLv[id] || 0))) || HEROES.some((h) => canUnlock(p, h.id));
  var starsOf = (p, id) => p.levels[id]?.stars ?? 0;
  var cleared = (p, id) => (p.levels[id]?.clears ?? 0) > 0;
  var totalStars = (p) => LEVELS.reduce((a, l) => a + (l.kind === "level" || l.kind === "boss" ? starsOf(p, l.id) : 0), 0);
  var chapterStars = (p, c) => chapterLevels(c).reduce((a, l) => a + starsOf(p, l.id), 0);
  function chapterOpen(p, c) {
    if (c === 0 || testerMode) return true;
    return cleared(p, `${c}-8`) && totalStars(p) >= STAR_GATE[c];
  }
  function levelOpen(p, id) {
    const L = LEVEL_BY_ID[id];
    if (testerMode) return true;
    if (!chapterOpen(p, L.chapter)) return false;
    return !L.after || cleared(p, L.after) && (L.num !== 1 || chapterOpen(p, L.chapter));
  }
  function currentLevel(p) {
    return LEVELS.find((l) => (l.kind === "level" || l.kind === "boss") && levelOpen(p, l.id) && !cleared(p, l.id))?.id ?? "5-8";
  }
  function starsFor(s2) {
    const L = LEVEL_BY_ID[s2.levelId];
    const bonus = L.bonus === "nosell" ? !s2.flags.sold : L.bonus === "nolucky" ? !s2.flags.lucky : L.bonus === "nolegend" ? !s2.flags.legend : true;
    return [s2.won, s2.won && s2.peakWeight <= 50, s2.won && bonus];
  }
  var runScore = (s2) => Math.round((s2.wave + s2.offset) * 100 * MAP_BY_ID[s2.mapId].crystalMult + s2.kills);
  function finishRun(p, s2) {
    const L = LEVEL_BY_ID[s2.levelId];
    p.gems += s2.loot.gems;
    p.pity = s2.pity;
    p.corePity = s2.corePity;
    for (const id of s2.pool) if (HEROES.find((h) => h.id === id)?.rarity === 4 && !p.crafted.includes(id)) p.crafted.push(id);
    const score = runScore(s2), date = (/* @__PURE__ */ new Date()).toLocaleDateString();
    const stars = L.kind === "level" || L.kind === "boss" ? starsFor(s2) : [s2.won, false, false];
    const nStars = stars.filter(Boolean).length;
    const prev = p.levels[L.id] ?? { stars: 0, clears: 0 };
    const firstClear = s2.won && prev.clears === 0;
    let chest = 0;
    let heroReward;
    if (s2.won && L.kind !== "endless") {
      let rolls = firstClear ? CHEST.firstRolls : CHEST.repeatRolls;
      if (nStars === 3 && prev.stars < 3) rolls += CHEST.starBonusRolls;
      for (let i = 0; i < rolls; i++) {
        chest += gemRoll(L.chapter, L.tierShift, true).n;
      }
      if (firstClear && L.reward && !p.heroes.includes(L.reward)) {
        p.heroes.push(L.reward);
        heroReward = L.reward;
      }
      if (!heroReward) heroReward = giftHero(p, L.id) ?? void 0;
      // a chapter boss's first clear adds a gem pile to the chest
      if (firstClear && L.kind === "boss") chest += GEM_PILE;
      p.gems += chest;
    }
    p.levels[L.id] = { stars: Math.max(prev.stars, L.kind === "level" || L.kind === "boss" ? nStars : 0), clears: prev.clears + (s2.won ? 1 : 0) };
    let newBest = false;
    if (L.kind === "endless") {
      const b = p.endless[L.id];
      if (!b || score > b.score) {
        p.endless[L.id] = { wave: s2.wave, score, kills: s2.kills, date };
        newBest = true;
      }
    }
    p.runs.push({ level: L.id, wave: s2.wave, kills: s2.kills, score, date, won: s2.won });
    p.runs.sort((a, b) => b.score - a.score);
    p.runs = p.runs.slice(0, 10);
    p.totalRuns++;
    p.totalKills += s2.kills;
    saveProfile(p);
    return { score, newBest, stars, newStars: Math.max(0, nStars - prev.stars), firstClear, chest, heroReward };
  }

  // src/audio.ts
  var ctx = null;
  var master;
  var sfxBus;
  var musicBus;
  var noiseBuf;
  var vol = { on: true, music: 0.5, sfx: 0.8 };
  // ---------- sound files: assets/audio/ (see assets/audio/README.md) ----------
  // List each file here once it is in the folder. "merge.mp3" replaces the merge sound,
  // "coin-1.mp3" and "coin-2.mp3" are picked at random, "music_frost.mp3" loops as the frost music.
  // Any sound without a file keeps its built-in synth version.
  var AUDIO_FILES = [];
  // optional loudness per sound or music track (1 = as recorded)
  var AUDIO_GAIN = {};
  var audioBufs = {};
  var audioLoading = false;
  function loadAudioFiles() {
    if (audioLoading || !ctx || !AUDIO_FILES.length) return;
    audioLoading = true;
    for (const file of AUDIO_FILES) {
      const name = file.replace(/\.[a-z0-9]+$/i, "").replace(/-\d+$/, "");
      fetch("assets/audio/" + file).then((r) => r.ok ? r.arrayBuffer() : Promise.reject(r.status)).then((data) => new Promise((ok, no) => ctx.decodeAudioData(data, ok, no))).then((buf) => {
        (audioBufs[name] ??= []).push(buf);
        // a music file that arrives while its track is already playing takes over at once
        if (name === "music_" + songName) {
          const n = songName;
          songName = "";
          playMusic(n);
        }
      }).catch(() => {
      });
    }
  }
  function playFile(name) {
    const list = audioBufs[name];
    if (!list?.length) return false;
    const src = ctx.createBufferSource(), g = ctx.createGain();
    src.buffer = list[Math.floor(Math.random() * list.length)];
    // small pitch changes so repeated sounds don't feel copy-pasted
    if (list.length === 1 && !/^(click|wave|boss|clear|lose|unlock|mythic|legendary)$/.test(name)) src.playbackRate.value = 0.96 + Math.random() * 0.08;
    g.gain.value = (AUDIO_GAIN[name] ?? 1) * 2;
    src.connect(g).connect(sfxBus);
    src.start();
    return true;
  }
  var musicSrc = null;
  var musicGain = null;
  function stopMusicFile(fade = 0.6) {
    if (!musicSrc) return;
    const src = musicSrc, g = musicGain, t2 = ctx.currentTime;
    g.gain.setTargetAtTime(0, t2, fade / 3);
    setTimeout(() => {
      try {
        src.stop();
      } catch {
      }
    }, fade * 1000 + 100);
    musicSrc = musicGain = null;
  }
  var audioWanted = false;
  function unlockAudio() {
    audioWanted = true;
    try {
      if (navigator.audioSession && navigator.audioSession.type !== "playback") navigator.audioSession.type = "playback";
    } catch {
    }
    try {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        ctx = new AC();
        master = ctx.createGain();
        master.connect(ctx.destination);
        sfxBus = ctx.createGain();
        sfxBus.connect(master);
        musicBus = ctx.createGain();
        musicBus.connect(master);
        noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
        const d = noiseBuf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        applyVolumes();
        loadAudioFiles();
      }
      if (ctx.state !== "running") {
        ctx.resume().catch(() => {
        });
        // a tiny silent buffer played inside the tap wakes Safari's audio
        const b = ctx.createBufferSource();
        b.buffer = ctx.createBuffer(1, 1, 22050);
        b.connect(ctx.destination);
        b.start(0);
      }
    } catch {
      ctx = null;
    }
  }
  function setVolumes(on, music, sfx) {
    vol.on = on;
    vol.music = music;
    vol.sfx = sfx;
    applyVolumes();
  }
  function applyVolumes() {
    if (!ctx) return;
    const t2 = ctx.currentTime;
    master.gain.setTargetAtTime(vol.on ? 1 : 0, t2, 0.02);
    sfxBus.gain.setTargetAtTime(vol.sfx * 0.5, t2, 0.02);
    musicBus.gain.setTargetAtTime(vol.music * 0.22, t2, 0.05);
  }
  for (const ev of ["pointerdown", "touchend", "keydown", "click"]) {
    document.addEventListener(ev, () => {
      if (audioWanted && (!ctx || ctx.state !== "running")) unlockAudio();
    }, { capture: true, passive: true });
  }
  document.addEventListener("visibilitychange", () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend().catch(() => {
    });
    else ctx.resume().catch(() => {
    });
  });
  var midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
  function tone(freq, dur, opt = {}) {
    if (!ctx) return;
    const t2 = ctx.currentTime + (opt.at ?? 0);
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = opt.type ?? "sine";
    o.frequency.setValueAtTime(freq, t2);
    if (opt.detune) o.detune.value = opt.detune;
    if (opt.slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq * opt.slide), t2 + dur);
    const a = opt.attack ?? 5e-3, peak = opt.gain ?? 0.3;
    g.gain.setValueAtTime(1e-4, t2);
    g.gain.exponentialRampToValueAtTime(peak, t2 + a);
    g.gain.exponentialRampToValueAtTime(1e-4, t2 + dur);
    o.connect(g);
    g.connect(opt.bus ?? sfxBus);
    o.start(t2);
    o.stop(t2 + dur + 0.05);
  }
  function noise(dur, opt = {}) {
    if (!ctx) return;
    const t2 = ctx.currentTime + (opt.at ?? 0);
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = opt.type ?? "bandpass";
    f.Q.value = opt.q ?? 1;
    f.frequency.setValueAtTime(opt.freq ?? 1200, t2);
    if (opt.freqEnd) f.frequency.exponentialRampToValueAtTime(opt.freqEnd, t2 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(opt.gain ?? 0.3, t2);
    g.gain.exponentialRampToValueAtTime(1e-4, t2 + dur);
    src.connect(f);
    f.connect(g);
    g.connect(opt.bus ?? sfxBus);
    src.start(t2, Math.random() * 0.5);
    src.stop(t2 + dur + 0.05);
  }
  var arp = (notes, step2, type, gain, dur = 0.18) => notes.forEach((n, i) => tone(midi(n), dur, { type, gain, at: i * step2 }));
  var SFX = {
    click: () => tone(880, 0.06, { type: "triangle", gain: 0.15, slide: 1.4 }),
    summon: () => {
      arp([72, 76, 79], 0.05, "triangle", 0.18);
      noise(0.15, { freq: 3e3, gain: 0.05 });
    },
    rare: () => {
      arp([72, 76, 79, 84], 0.05, "triangle", 0.2);
      arp([96, 100], 0.08, "sine", 0.06, 0.3);
    },
    epic: () => {
      arp([69, 72, 76, 81, 84], 0.055, "square", 0.08, 0.22);
      arp([93, 96, 100], 0.07, "sine", 0.08, 0.4);
    },
    legendary: () => {
      [60, 64, 67, 72].forEach((n) => tone(midi(n), 1.2, { type: "sawtooth", gain: 0.05, attack: 0.05 }));
      arp([72, 76, 79, 84, 88, 91], 0.07, "triangle", 0.2, 0.3);
      noise(1, { freq: 6e3, freqEnd: 9e3, gain: 0.05, type: "highpass", at: 0.2 });
    },
    mythic: () => {
      [57, 64, 69, 73, 76].forEach((n, i) => tone(midi(n), 1.8, { type: "sawtooth", gain: 0.045, attack: 0.08, at: i * 0.05 }));
      arp([81, 85, 88, 93, 97, 100, 105], 0.06, "triangle", 0.18, 0.4);
      tone(55, 1, { type: "sine", gain: 0.5, slide: 0.5, at: 0.05 });
      noise(1.4, { freq: 7e3, freqEnd: 1e4, gain: 0.06, type: "highpass", at: 0.3 });
    },
    crystal: () => {
      arp([88, 95, 100], 0.045, "sine", 0.12, 0.35);
      noise(0.25, { freq: 9e3, type: "highpass", gain: 0.05 });
    },
    merge: () => {
      noise(0.35, { freq: 400, freqEnd: 4e3, gain: 0.2, q: 3 });
      arp([79, 84, 88], 0.06, "sine", 0.2, 0.35);
    },
    stack: () => {
      tone(330, 0.08, { type: "triangle", gain: 0.18 });
      tone(495, 0.1, { type: "triangle", gain: 0.15, at: 0.06 });
    },
    sell: () => {
      tone(988, 0.07, { type: "square", gain: 0.07 });
      tone(1319, 0.12, { type: "square", gain: 0.07, at: 0.07 });
    },
    coin: () => {
      tone(1568, 0.05, { type: "square", gain: 0.04 });
      tone(2093, 0.08, { type: "square", gain: 0.035, at: 0.04 });
    },
    fail: () => {
      tone(330, 0.25, { type: "triangle", gain: 0.18, slide: 0.6 });
      tone(247, 0.35, { type: "triangle", gain: 0.14, at: 0.15, slide: 0.7 });
    },
    lucky: () => {
      arp([76, 81, 85, 88, 93], 0.06, "triangle", 0.18, 0.3);
    },
    upgrade: () => arp([67, 71, 74, 79], 0.05, "square", 0.07),
    wave: () => {
      tone(110, 0.25, { type: "sine", gain: 0.4, slide: 0.5 });
      noise(0.12, { freq: 200, type: "lowpass", gain: 0.25 });
    },
    boss: () => {
      [41, 48].forEach((n) => tone(midi(n), 1.4, { type: "sawtooth", gain: 0.12, attack: 0.08 }));
      for (let i = 0; i < 3; i++) {
        tone(70, 0.3, { type: "sine", gain: 0.5, slide: 0.5, at: 0.15 + i * 0.25 });
        noise(0.15, { freq: 180, type: "lowpass", gain: 0.3, at: 0.15 + i * 0.25 });
      }
    },
    bosskill: () => {
      noise(0.8, { freq: 300, type: "lowpass", gain: 0.35 });
      arp([72, 79, 84, 88], 0.08, "triangle", 0.2, 0.4);
    },
    unlock: () => arp([72, 76, 79, 84, 79, 84, 88], 0.07, "triangle", 0.18, 0.25),
    clear: () => {
      [60, 64, 67].forEach((n, i) => tone(midi(n + 12), 0.9, { type: "triangle", gain: 0.14, at: i * 0.12 }));
      arp([84, 88, 91, 96], 0.1, "sine", 0.12, 0.5);
    },
    lose: () => arp([67, 63, 60, 55], 0.22, "triangle", 0.2, 0.5),
    faction: () => {
      arp([69, 74, 78, 81], 0.06, "sine", 0.14, 0.4);
    },
    rise: () => {
      for (let i = 0; i < 4; i++) noise(0.04, { freq: 2500 + i * 300, q: 8, gain: 0.18, at: i * 0.05 });
      tone(140, 0.3, { type: "sawtooth", gain: 0.05, slide: 1.6 });
    },
    // skill families
    slash: () => noise(0.18, { freq: 1500, freqEnd: 6e3, q: 2, gain: 0.25 }),
    spark: () => {
      arp([88, 91, 95], 0.03, "square", 0.05, 0.08);
      noise(0.1, { freq: 5e3, gain: 0.08 });
    },
    dark: () => {
      tone(98, 0.6, { type: "sawtooth", gain: 0.1, slide: 0.6, detune: 12 });
      tone(103, 0.6, { type: "sawtooth", gain: 0.08, slide: 0.6 });
      noise(0.5, { freq: 500, type: "lowpass", gain: 0.12 });
    },
    ice: () => {
      arp([96, 100, 103, 108], 0.04, "sine", 0.1, 0.4);
      noise(0.5, { freq: 8e3, type: "highpass", gain: 0.08 });
    },
    fire: () => noise(0.6, { freq: 600, freqEnd: 200, type: "lowpass", gain: 0.35 }),
    thunder: () => {
      noise(0.08, { freq: 4e3, type: "highpass", gain: 0.4 });
      noise(0.9, { freq: 160, type: "lowpass", gain: 0.4, at: 0.05 });
    },
    holy: () => [84, 88, 91].forEach((n, i) => tone(midi(n), 0.9, { type: "sine", gain: 0.1, at: i * 0.04 })),
    quake: () => {
      tone(55, 0.6, { type: "sine", gain: 0.6, slide: 0.6 });
      noise(0.5, { freq: 120, type: "lowpass", gain: 0.4 });
    },
    arrows: () => {
      for (let i = 0; i < 6; i++) noise(0.06, { freq: 3e3, q: 4, gain: 0.12, at: i * 0.05 });
    },
    meteor: () => {
      noise(0.5, { freq: 3e3, freqEnd: 300, gain: 0.2 });
      tone(60, 0.5, { type: "sine", gain: 0.5, slide: 0.5, at: 0.45 });
    },
    buff: () => arp([67, 74, 79, 86], 0.05, "triangle", 0.12, 0.3),
    howl: () => {
      tone(400, 0.7, { type: "sawtooth", gain: 0.06, slide: 1.6, attack: 0.1 });
      tone(404, 0.7, { type: "triangle", gain: 0.08, slide: 1.6, attack: 0.1 });
    },
    web: () => {
      for (let i = 0; i < 3; i++) tone(midi(84 - i * 5), 0.12, { type: "triangle", gain: 0.12, at: i * 0.05 });
    }
  };
  var SKILL_SFX = {
    whirl: "slash",
    eclipse: "slash",
    harvest: "slash",
    burst: "spark",
    fox: "fire",
    rain: "arrows",
    prison: "holy",
    chains: "dark",
    tide: "dark",
    blizzard: "ice",
    meteor: "meteor",
    howl: "howl",
    quake: "quake",
    breath: "fire",
    judgment: "holy",
    blaze: "fire",
    thunder: "thunder",
    legion: "rise",
    bonearc: "slash",
    shadowstrike: "slash",
    horde: "rise",
    web: "web",
    archon: "dark",
    daybreak: "holy",
    sunrise: "holy",
    edict: "holy",
    cataclysm: "thunder",
    shadowrise: "rise",
    domain: "dark",
    redo: "slash",
    pylon: "thunder",
    flask: "web",
    crescent: "ice",
    seals: "fire",
    aegis: "quake",
    starslash: "slash",
    miasma: "web",
    anvil: "howl",
    maw: "dark",
    roar: "fire",
    stasis: "ice",
    fist: "meteor",
    rewind: "holy",
    claw: "meteor",
    swords: "slash",
    bananas: "slash",
    bubbletrap: "ice",
    overcharge: "thunder",
    missilestorm: "fire",
    slippers: "slash",
    bigspit: "ice",
    giantshuriken: "slash",
    giantstaff: "meteor"
  };
  var lastPlayed = {};
  var MIN_GAP = { crystal: 0.08, coin: 0.07, slash: 0.05, spark: 0.05, rise: 0.1 };
  function play(name) {
    if (!ctx || !vol.on || !SFX[name] && !audioBufs[name]) return;
    const now = ctx.currentTime, gap = MIN_GAP[name] ?? 0.04;
    if (lastPlayed[name] && now - lastPlayed[name] < gap) return;
    lastPlayed[name] = now;
    try {
      if (!playFile(name)) SFX[name]();
    } catch {
    }
  }
  var SONGS = {
    menu: { bpm: 92, root: 60, scale: [0, 2, 4, 7, 9], chords: [0, 5, 3, 4], lead: "triangle", pad: "sine", bass: "triangle", drums: 0, seed: 3 },
    meadow: { bpm: 108, root: 62, scale: [0, 2, 4, 7, 9], chords: [0, 4, 5, 3], lead: "triangle", pad: "triangle", bass: "triangle", drums: 1, seed: 7 },
    frost: { bpm: 84, root: 64, scale: [0, 2, 4, 6, 7, 11], chords: [0, 2, 5, 4], lead: "sine", pad: "sine", bass: "sine", drums: 0, seed: 11 },
    ember: { bpm: 126, root: 57, scale: [0, 1, 3, 5, 7, 8], chords: [0, 1, 0, 6], lead: "square", pad: "sawtooth", bass: "square", drums: 2, seed: 5 },
    crypt: { bpm: 76, root: 55, scale: [0, 2, 3, 7, 8], chords: [0, 5, 3, 4], lead: "triangle", pad: "sawtooth", bass: "sine", drums: 1, seed: 13 },
    void: { bpm: 96, root: 58, scale: [0, 2, 4, 6, 8, 10], chords: [0, 4, 2, 6], lead: "sine", pad: "sawtooth", bass: "triangle", drums: 2, seed: 17 }
  };
  var CHORD_OF = { 0: [0, 4, 7], 1: [1, 5, 8], 2: [2, 5, 9], 3: [5, 9, 12], 4: [7, 11, 14], 5: [9, 12, 16], 6: [10, 14, 17] };
  var song = null;
  var songName = "";
  var nextNote = 0;
  var stepN = 0;
  var timer = null;
  function playMusic(name) {
    if (!ctx || songName === name) return;
    songName = name;
    stopMusicFile();
    const file = audioBufs["music_" + name];
    if (file?.length) {
      // a music file loops in place of the built-in tune
      song = null;
      musicGain = ctx.createGain();
      musicGain.gain.value = 0;
      musicGain.gain.setTargetAtTime((AUDIO_GAIN["music_" + name] ?? 1) * 0.35, ctx.currentTime, 0.4);
      musicSrc = ctx.createBufferSource();
      musicSrc.buffer = file[0];
      musicSrc.loop = true;
      musicSrc.connect(musicGain).connect(musicBus);
      musicSrc.start();
      return;
    }
    song = SONGS[name] ?? SONGS.menu;
    nextNote = ctx.currentTime + 0.1;
    stepN = 0;
    if (timer === null) timer = window.setInterval(schedule, 100);
  }
  function rnd(seed) {
    const x = Math.sin(seed * 9301.7 + 49297.3) * 233280;
    return x - Math.floor(x);
  }
  function schedule() {
    if (!ctx || !song || ctx.state !== "running") return;
    const S2 = song, sixteenth = 60 / S2.bpm / 4;
    while (nextNote < ctx.currentTime + 0.25) {
      const at = nextNote - ctx.currentTime;
      const bar = Math.floor(stepN / 16) % 8, beat = stepN % 16;
      const ch = CHORD_OF[S2.chords[bar % S2.chords.length]] ?? CHORD_OF[0];
      if (beat === 0) ch.forEach((n) => tone(midi(S2.root + n - 12), sixteenth * 15, { type: S2.pad, gain: 0.045, attack: 0.25, at, bus: musicBus }));
      if (beat % 8 === 0 || S2.drums === 2 && beat % 4 === 2)
        tone(midi(S2.root + ch[0] - 24), sixteenth * 3, { type: S2.bass, gain: 0.16, at, bus: musicBus });
      const k = bar % 2 * 16 + beat;
      if (rnd(S2.seed * 100 + k) < (S2.bpm > 110 ? 0.42 : 0.32) && beat % 2 === 0) {
        const deg = S2.scale[Math.floor(rnd(S2.seed * 31 + k) * S2.scale.length)];
        const oct = rnd(S2.seed * 7 + k) < 0.3 ? 12 : 0;
        tone(midi(S2.root + deg + oct), sixteenth * 2.5, { type: S2.lead, gain: S2.lead === "square" ? 0.035 : 0.07, at, bus: musicBus });
      }
      if (S2.drums) {
        if (beat % 8 === 0) {
          tone(90, 0.2, { type: "sine", gain: 0.35, slide: 0.4, at, bus: musicBus });
        }
        if (beat % 8 === 4) noise(0.12, { freq: 1800, gain: 0.1, at, bus: musicBus });
        if (S2.drums === 2 && beat % 2 === 1) noise(0.03, { freq: 8e3, type: "highpass", gain: 0.05, at, bus: musicBus });
      } else if (beat % 8 === 0) {
        tone(midi(S2.root + 24 + ch[1]), 0.6, { type: "sine", gain: 0.03, at, bus: musicBus });
      }
      nextNote += sixteenth;
      stepN++;
    }
  }

  // src/settings.ts
  var KEY2 = "hero-pact-defense-settings";
  var DEFAULT_SETTINGS = { v: 2, sound: true, music: 0.5, sfx: 0.8, fx: "high", numbers: true, speed: 1.5, cinematic: true, shake: true, tester: false };
  function loadSettings() {
    try {
      const raw = localStorage.getItem(KEY2);
      if (raw) {
        const p = JSON.parse(raw);
        if (p?.v === 2) return { ...DEFAULT_SETTINGS, ...p };
        if (p?.v === 1) return { ...DEFAULT_SETTINGS, ...p, v: 2, speed: p.speed === 1 ? 1.5 : p.speed };
      }
    } catch {
    }
    return { ...DEFAULT_SETTINGS };
  }
  function saveSettings(st) {
    try {
      localStorage.setItem(KEY2, JSON.stringify(st));
    } catch {
    }
  }
  function applyFxQuality(ctx4, low) {
    if (low) Object.defineProperty(ctx4, "shadowBlur", { configurable: true, get: () => 0, set: () => {
    } });
    else delete ctx4.shadowBlur;
  }

  // src/juice.ts
  var TAU6 = Math.PI * 2;
  var easeOut = (k) => 1 - (1 - k) ** 3;
  var easeBack = (k) => {
    const c = 1.9;
    return 1 + (c + 1) * (k - 1) ** 3 + c * (k - 1) ** 2;
  };
  var clamp = (v2, a = 0, b = 1) => Math.max(a, Math.min(b, v2));
  var MON_COLOR = {
    ghoul: "#8fae7e",
    bat: "#7a52b0",
    imp: "#e05a3a",
    knight: "#8a94aa",
    wraith: "#7fd6c8",
    snowslime: "#dff2ff",
    yeti: "#f4f8ff",
    magmaslime: "#ff7a2a",
    salamander: "#ff8a3a",
    bogslime: "#6a9a4a",
    skeleton: "#f4efe2",
    toad: "#4a7a5a",
    voidslime: "#7a52d0",
    voideye: "#ff4d6a",
    colossus: "#e9e2d0",
    lich: "#5fd0ff",
    abyss: "#c43b4e",
    frostgiant: "#9fe2ff",
    magmatitan: "#ffb02e",
    herald: "#d1a6ff"
  };
  var Juice = class {
    constructor() {
      this.parts = [];
      this.ghosts = [];
      this.swipes = [];
      this.charges = [];
      this.reveal = null;
      this.cutin = null;
      this.bossCard = null;
      this.hitstop = 0;
      this.lastHitstop = 0;
      this.lastCut = -99;
      this.clock = 0;
      this.low = false;
      this.cinematic = true;
      this.onCoin = null;
    }
    reset() {
      this.parts = [];
      this.ghosts = [];
      this.swipes = [];
      this.charges = [];
      this.reveal = this.cutin = this.bossCard = null;
      this.hitstop = 0;
    }
    // How fast game time runs right now (hit-stop, slow-motion during cinematics)
    timeScale() {
      if (this.hitstop > 0) return 0.06;
      if (this.reveal) return 0.12;
      if (this.cutin) return 0.3;
      if (this.bossCard && this.bossCard.t < 1.7) return 0.25;
      return 1;
    }
    busy() {
      return !!this.reveal;
    }
    holdsBanner() {
      return !!(this.reveal || this.cutin || this.bossCard);
    }
    skip() {
      if (this.reveal) this.reveal.t = Math.max(this.reveal.t, this.reveal.max - 0.2);
    }
    add(p) {
      if (this.parts.length > (this.low ? 160 : 520)) this.parts.shift();
      this.parts.push({ vx: 0, vy: 0, life: 0, max: 0.6, size: 3, color: "#fff", grav: 0, drag: 0.9, rot: 0, vr: 0, ...p });
    }
    n(k) {
      return Math.max(1, Math.round(this.low ? k * 0.35 : k));
    }
    burst(x, y, color, count, speed2, kind = "spark", size = 3, grav = 0) {
      for (let i = 0; i < this.n(count); i++) {
        const a = Math.random() * TAU6, v2 = speed2 * (0.4 + Math.random() * 0.8);
        this.add({
          kind,
          x,
          y,
          vx: Math.cos(a) * v2,
          vy: Math.sin(a) * v2 - (grav ? speed2 * 0.4 : 0),
          max: 0.35 + Math.random() * 0.35,
          size: size * (0.6 + Math.random() * 0.7),
          color,
          grav,
          drag: 0.88,
          rot: Math.random() * TAU6,
          vr: (Math.random() - 0.5) * 12
        });
      }
    }
    consume(s2, events) {
      for (const e of events) {
        if (e.k === "hit") {
          this.burst(e.x, e.y, e.color, e.crit ? 9 : 4, e.crit ? 220 : 130, "spark", e.crit ? 3.5 : 2.5);
          if (e.crit) {
            this.burst(e.x, e.y, "#fff6c0", 3, 90, "star", 4);
            this.add({ kind: "ring", x: e.x, y: e.y, max: 0.25, size: 18, color: "#ffffff" });
          }
          if (e.crit && e.big && this.clock - this.lastHitstop > 0.45) {
            this.hitstop = 0.05;
            this.lastHitstop = this.clock;
          }
        } else if (e.k === "die") {
          const def = MONSTERS[e.type], col = MON_COLOR[e.type] ?? MON_MAIN_COLOR[e.type] ?? "#ffffff", boss = !!def?.boss;
          this.burst(e.x, e.y, col, boss ? 42 : 11, boss ? 260 : 150, "debris", boss ? 5 : 3.2, 420);
          this.burst(e.x, e.y, "#ffffff", boss ? 12 : 4, boss ? 160 : 90, "smoke", boss ? 10 : 6);
          this.add({ kind: "ring", x: e.x, y: e.y, max: boss ? 0.6 : 0.3, size: boss ? 70 : 22, color: col });
          this.add({ kind: "soul", x: e.x, y: e.y - 6, vy: -55, max: 0.9, size: boss ? 9 : 5, color: "#e8f6ff", drag: 1 });
          const coins = boss ? 8 : 1;
          for (let i = 0; i < this.n(coins); i++)
            this.add({ kind: "coin", x: e.x, y: e.y, sx: e.x, sy: e.y, tx: BW - 34, ty: -8, max: 0.55 + i * 0.05 + Math.random() * 0.1, size: 4.5, color: "#ffc83a" });
          if (boss) {
            s2.shake = Math.max(s2.shake, 0.6);
            s2.flash = { color: "rgba(255,240,200,", t: 0.3 };
          }
        } else if (e.k === "reveal") {
          if (this.cinematic) this.reveal = { hero: e.hero, t: 0, max: 1.7 };
          const p = { x: BW / 2, y: BH / 2 };
          this.burst(p.x, p.y, RARITIES[HERO_BY_ID[e.hero].rarity].glow, 30, 300, "star", 4);
        } else if (e.k === "merge") {
          const p = cellCenter(e.cell);
          for (let k = 0; k < 3; k++) {
            const o = unitOffset(3, k), a = k * TAU6 / 3;
            this.ghosts.push({ hero: e.hero, x0: p.x + o.x * 1.6 + Math.cos(a) * 18, y0: p.y + o.y * 1.6 + Math.sin(a) * 18, x1: p.x, y1: p.y, t: 0, max: 0.4, ang: a });
          }
          setTimeout(() => {
            this.burst(p.x, p.y, "#ffffff", 18, 220, "star", 3.5);
            this.add({ kind: "ring", x: p.x, y: p.y, max: 0.4, size: 52, color: "#ffffff" });
          }, 380);
        } else if (e.k === "cutin") {
          if (this.cinematic && !this.cutin && !this.reveal && this.clock - this.lastCut > 6) {
            this.cutin = { hero: e.hero, t: 0, max: 1.05 };
            this.lastCut = this.clock;
          }
        } else if (e.k === "charge") {
          const p = cellCenter(e.cell);
          this.charges.push({ x: p.x, y: p.y, t: 0, color: e.color });
          for (let i = 0; i < this.n(10); i++) {
            const a = Math.random() * TAU6, r = 40 + Math.random() * 20;
            this.add({ kind: "ember", x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r, tx: p.x, ty: p.y, sx: p.x + Math.cos(a) * r, sy: p.y + Math.sin(a) * r, max: 0.4, size: 2.6, color: e.color });
          }
        } else if (e.k === "swipe") {
          if (this.swipes.length < 30) this.swipes.push({ x: e.x, y: e.y, ang: Math.atan2(e.ay, e.ax), t: 0, color: e.color });
        } else if (e.k === "drop") {
          const big = e.tier >= 2;
          this.add({ kind: "gem", x: e.x, y: e.y, sx: e.x + (Math.random() - 0.5) * 30, sy: e.y - 30, tx: BW - 34, ty: -8, max: big ? 1.3 : 0.95, size: big ? 7 : 5, color: e.color, rot: e.tier });
          this.burst(e.x, e.y, e.color, big ? 16 : 7, big ? 200 : 120, "star", big ? 4 : 3);
          this.add({ kind: "ring", x: e.x, y: e.y, max: 0.4, size: big ? 40 : 24, color: e.color });
        } else if (e.k === "bossin") {
          if (this.cinematic) this.bossCard = { type: e.type, t: 0, max: 2.2 };
        }
      }
    }
    // realDt for cinematic timers; game-time dt for particles so they slow down with the game
    update(realDt, s2) {
      if (realDt <= 0) return;
      this.clock += realDt;
      if (this.hitstop > 0) this.hitstop -= realDt;
      for (const k of ["reveal", "cutin", "bossCard"]) {
        const v2 = this[k];
        if (v2 && (v2.t += realDt) >= v2.max) this[k] = null;
      }
      const dt = realDt * this.timeScale();
      for (const p of this.parts) {
        p.life += p.kind === "coin" || p.kind === "ember" || p.kind === "gem" ? realDt : dt;
        if (p.kind === "coin" || p.kind === "ember" || p.kind === "gem") continue;
        p.vy += p.grav * dt;
        p.vx *= Math.pow(p.drag, dt * 60);
        p.vy *= Math.pow(p.drag, dt * 60);
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
      }
      this.parts = this.parts.filter((p) => {
        if (p.life < p.max) return true;
        if (p.kind === "coin") this.onCoin?.();
        return false;
      });
      this.ghosts = this.ghosts.filter((g) => (g.t += realDt) < g.max);
      this.swipes = this.swipes.filter((w) => (w.t += dt) < 0.2);
      this.charges = this.charges.filter((c) => (c.t += dt) < 0.55);
      if (!this.low) for (const pr of s2.projs) {
        if (!(pr.wait > 0) && Math.random() < 0.8) this.add({ kind: "trail", x: pr.x, y: pr.y, max: pr.big ? 0.35 : 0.22, size: pr.big ? 5 : 3, color: trailColor(pr.kind) });
      }
    }
    // ---------- drawing in board space (under the overlays) ----------
    drawUnder(c) {
      for (const ch of this.charges) {
        const k = ch.t / 0.55;
        c.save();
        c.translate(ch.x, ch.y + 18);
        c.scale(1, 0.38);
        c.rotate(k * 5);
        c.globalAlpha = (1 - k) * 0.95;
        c.strokeStyle = ch.color;
        c.lineWidth = 3;
        const r = 14 + easeOut(k) * 22;
        c.beginPath();
        c.arc(0, 0, r, 0, TAU6);
        c.stroke();
        c.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = i * TAU6 / 6;
          c.lineTo(Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8);
        }
        c.closePath();
        c.stroke();
        c.restore();
      }
    }
    drawWorld(c, t2) {
      c.save();
      for (const p of this.parts) {
        const k = p.life / p.max;
        if (p.kind === "trail") {
          c.globalAlpha = (1 - k) * 0.6;
          disc2(c, p.x, p.y, p.size * (1 - k * 0.7), p.color);
          continue;
        }
        if (p.kind === "spark") {
          c.globalAlpha = 1 - k;
          c.strokeStyle = p.color;
          c.lineWidth = p.size * (1 - k) + 0.5;
          c.beginPath();
          c.moveTo(p.x, p.y);
          c.lineTo(p.x - p.vx * 0.03, p.y - p.vy * 0.03);
          c.stroke();
          continue;
        }
        if (p.kind === "debris") {
          c.globalAlpha = 1 - k * k;
          c.save();
          c.translate(p.x, p.y);
          c.rotate(p.rot);
          c.fillStyle = p.color;
          c.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
          c.strokeStyle = "rgba(42,31,51,.6)";
          c.lineWidth = 1;
          c.strokeRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
          c.restore();
          continue;
        }
        if (p.kind === "smoke") {
          c.globalAlpha = (1 - k) * 0.45;
          disc2(c, p.x, p.y, p.size * (0.6 + k), p.color);
          continue;
        }
        if (p.kind === "star") {
          c.globalAlpha = 1 - k;
          star2(c, p.x, p.y, p.size * (1 - k * 0.5), p.color, p.rot);
          continue;
        }
        if (p.kind === "ring") {
          c.globalAlpha = (1 - k) * 0.9;
          c.strokeStyle = p.color;
          c.lineWidth = 4 * (1 - k) + 1;
          c.beginPath();
          c.arc(p.x, p.y, p.size * easeOut(k), 0, TAU6);
          c.stroke();
          continue;
        }
        if (p.kind === "soul") {
          c.globalAlpha = (1 - k) * 0.8;
          const wob = Math.sin(t2 * 10 + p.x) * 3;
          disc2(c, p.x + wob, p.y, p.size, p.color);
          disc2(c, p.x + wob * 0.6, p.y + p.size, p.size * 0.6, p.color);
          continue;
        }
        if (p.kind === "gem") {
          const hold = 0.35 / p.max, kk = clamp(k);
          let x, y;
          if (kk < hold) {
            const e = easeOut(kk / hold);
            x = p.x + (p.sx - p.x) * e;
            y = p.y + (p.sy - p.y) * e - Math.sin(e * Math.PI) * 14;
          } else {
            const e = easeOut((kk - hold) / (1 - hold));
            x = p.sx + (p.tx - p.sx) * e;
            y = p.sy + (p.ty - p.sy) * e - Math.sin(e * Math.PI) * 40;
          }
          c.globalAlpha = 1;
          c.save();
          c.translate(x, y);
          c.rotate(Math.sin(t2 * 6 + p.x) * 0.3);
          c.shadowColor = p.color;
          c.shadowBlur = 12;
          const r = p.size;
          c.beginPath();
          c.moveTo(0, -r * 1.3);
          c.lineTo(r, -r * 0.2);
          c.lineTo(0, r * 1.3);
          c.lineTo(-r, -r * 0.2);
          c.closePath();
          c.fillStyle = p.color;
          c.fill();
          c.shadowBlur = 0;
          c.strokeStyle = "#2a1f33";
          c.lineWidth = 1.2;
          c.stroke();
          c.fillStyle = "rgba(255,255,255,.7)";
          c.beginPath();
          c.moveTo(0, -r * 1.1);
          c.lineTo(r * 0.45, -r * 0.25);
          c.lineTo(0, -r * 0.1);
          c.closePath();
          c.fill();
          c.restore();
          continue;
        }
        if (p.kind === "ember" || p.kind === "coin") {
          const e = easeOut(clamp(k)), mx = (p.sx + p.tx) / 2 + (p.kind === "coin" ? -40 : 0), my = Math.min(p.sy, p.ty) - (p.kind === "coin" ? 70 : 0);
          const x = (1 - e) ** 2 * p.sx + 2 * (1 - e) * e * mx + e * e * p.tx, y = (1 - e) ** 2 * p.sy + 2 * (1 - e) * e * my + e * e * p.ty;
          c.globalAlpha = p.kind === "ember" ? 1 - k * 0.5 : 1;
          if (p.kind === "coin") {
            disc2(c, x, y, p.size, "#ffc83a");
            c.strokeStyle = "#b36b00";
            c.lineWidth = 1.2;
            c.beginPath();
            c.arc(x, y, p.size, 0, TAU6);
            c.stroke();
            disc2(c, x - 1.2, y - 1.2, 1.4, "#fff3b0");
          } else disc2(c, x, y, p.size, p.color);
        }
      }
      c.restore();
      for (const w of this.swipes) {
        const k = w.t / 0.2;
        c.save();
        c.translate(w.x, w.y);
        c.rotate(w.ang - 1.2 + k * 2.4);
        c.globalAlpha = (1 - k) * 0.9;
        c.strokeStyle = w.color;
        c.lineCap = "round";
        c.lineWidth = 5 * (1 - k) + 1;
        c.beginPath();
        c.arc(0, 0, 16, -0.6, 0.6);
        c.stroke();
        c.globalAlpha = (1 - k) * 0.5;
        c.lineWidth = 2;
        c.beginPath();
        c.arc(0, 0, 22, -0.5, 0.5);
        c.stroke();
        c.restore();
      }
      for (const g of this.ghosts) {
        const k = easeOut(g.t / g.max), a = g.ang + k * 3;
        const x = g.x1 + (g.x0 - g.x1) * (1 - k) + Math.cos(a) * 10 * (1 - k), y = g.y1 + (g.y0 - g.y1) * (1 - k) + Math.sin(a) * 10 * (1 - k);
        c.globalAlpha = 0.85 * (1 - k * 0.6);
        drawHero(c, g.hero, x, y, 0.8 * (1 - k * 0.4), t2, 0, false);
        c.globalAlpha = 1;
      }
    }
    // ---------- full-board overlays ----------
    drawOverlay(c, s2, t2) {
      const boss = s2.monsters.find((m) => MONSTERS[m.type].boss && m.hp > 0);
      if (boss && !this.bossCard) {
        const def = MONSTERS[boss.type], w = 300, x = (BW - w) / 2, y = 6, k = clamp(boss.hp / boss.maxHp);
        const left = bossTimeLeft(s2), urgent = left !== null && left < 20;
        c.save();
        const pg = c.createLinearGradient(0, y, 0, y + 34);
        pg.addColorStop(0, "rgba(60,14,30,.92)");
        pg.addColorStop(1, "rgba(24,8,18,.92)");
        c.fillStyle = pg;
        rr2(c, x, y, w, 34, 12);
        c.fill();
        c.strokeStyle = urgent ? `rgba(255,90,110,${0.6 + Math.sin(t2 * 12) * 0.4})` : "rgba(255,120,140,.55)";
        c.lineWidth = 1.5;
        rr2(c, x, y, w, 34, 12);
        c.stroke();
        c.save();
        c.translate(x + 18, y + 17);
        disc2(c, 0, 0, 13, "#ff4d5e");
        c.strokeStyle = "#2a1f33";
        c.lineWidth = 1.5;
        c.beginPath();
        c.arc(0, 0, 13, 0, TAU6);
        c.stroke();
        c.fillStyle = "#fff3f0";
        c.beginPath();
        c.arc(0, -1, 7, 0, TAU6);
        c.fill();
        c.fillRect(-4, 3, 8, 4);
        disc2(c, -2.6, -1, 1.8, "#2a1f33");
        disc2(c, 2.6, -1, 1.8, "#2a1f33");
        c.restore();
        c.font = "700 11px Fredoka, system-ui, sans-serif";
        c.textAlign = "left";
        c.textBaseline = "alphabetic";
        c.fillStyle = "#ffe6ea";
        c.fillText(def.name.toUpperCase(), x + 38, y + 14);
        c.textAlign = "right";
        c.fillStyle = urgent ? "#ff8a9a" : "#ffd35a";
        if (left !== null) c.fillText(`${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, "0")}`, x + w - 10, y + 14);
        const bx = x + 38, bw = w - 48, by = y + 19, seg = 10;
        c.fillStyle = "rgba(0,0,0,.45)";
        rr2(c, bx, by, bw, 9, 4);
        c.fill();
        const hg = c.createLinearGradient(bx, 0, bx + bw, 0);
        hg.addColorStop(0, "#ff3d55");
        hg.addColorStop(1, "#ffb02e");
        c.fillStyle = hg;
        rr2(c, bx, by, Math.max(3, bw * k), 9, 4);
        c.fill();
        c.fillStyle = "rgba(255,255,255,.25)";
        c.fillRect(bx, by + 1, bw * k, 2);
        c.strokeStyle = "rgba(24,8,18,.9)";
        c.lineWidth = 1.5;
        for (let i = 1; i < seg; i++) {
          const sx = bx + bw / seg * i;
          c.beginPath();
          c.moveTo(sx, by);
          c.lineTo(sx, by + 9);
          c.stroke();
        }
        c.restore();
      }
      if (this.bossCard) this.drawBossCard(c, t2);
      if (this.cutin) this.drawCutin(c, t2);
      if (this.reveal) this.drawReveal(c, t2);
    }
    // Boss entrance: cinema bars, hazard tape, a red burst behind the boss, name and traits
    drawBossCard(c, t2) {
      const b = this.bossCard, k = b.t / b.max, def = MONSTERS[b.type];
      const inK = easeOut(clamp(b.t / 0.35)), outK = k > 0.82 ? (k - 0.82) / 0.18 : 0, vis = 1 - outK;
      c.save();
      c.fillStyle = `rgba(12,4,10,${0.55 * vis})`;
      c.fillRect(0, 0, BW, BH);
      const v2 = c.createRadialGradient(BW / 2, BH * 0.45, 30, BW / 2, BH * 0.45, BW * 0.8);
      v2.addColorStop(0, `rgba(255,60,80,${0.35 * vis})`);
      v2.addColorStop(0.5, `rgba(120,10,30,${0.25 * vis})`);
      v2.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = v2;
      c.fillRect(0, 0, BW, BH);
      c.save();
      c.translate(BW / 2, BH * 0.45);
      c.rotate(t2 * 0.8);
      c.globalAlpha = 0.35 * vis;
      for (let i = 0; i < 12; i++) {
        c.rotate(TAU6 / 12);
        c.fillStyle = i % 2 ? "#ff3d55" : "#8a1020";
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(BW, -40);
        c.lineTo(BW, 40);
        c.closePath();
        c.fill();
      }
      c.restore();
      const bar = 46 * inK * vis;
      c.fillStyle = "#05020a";
      c.fillRect(0, 0, BW, bar);
      c.fillRect(0, BH - bar, BW, bar);
      const tape = (y, ang, dir) => {
        c.save();
        c.translate(BW / 2, y);
        c.rotate(ang);
        c.globalAlpha = vis;
        const off = (1 - inK) * BW * 1.4 * dir;
        c.translate(off, 0);
        c.fillStyle = "#ffcf1a";
        c.fillRect(-BW, -13, BW * 2, 26);
        c.save();
        c.beginPath();
        c.rect(-BW, -13, BW * 2, 26);
        c.clip();
        c.fillStyle = "#1d1220";
        const sh = t2 * 60 * dir % 28;
        for (let x = -BW - 28; x < BW + 28; x += 28) {
          c.beginPath();
          c.moveTo(x + sh, -13);
          c.lineTo(x + sh + 12, -13);
          c.lineTo(x + sh - 4, 13);
          c.lineTo(x + sh - 16, 13);
          c.closePath();
          c.fill();
        }
        c.restore();
        c.font = "700 14px Fredoka, system-ui, sans-serif";
        c.textAlign = "center";
        c.textBaseline = "middle";
        for (let x = -BW; x < BW; x += 150) {
          c.fillStyle = "#1d1220";
          c.fillRect(x + t2 * 40 * dir % 150 - 48, -9, 96, 18);
          c.fillStyle = "#ffcf1a";
          c.fillText("WARNING", x + t2 * 40 * dir % 150, 1);
        }
        c.restore();
      };
      tape(BH * 0.17, -0.08, 1);
      tape(BH * 0.8, -0.08, -1);
      const drop = easeBack(clamp((b.t - 0.15) / 0.5));
      c.save();
      c.globalAlpha = vis;
      c.translate(BW / 2, BH * 0.43 - (1 - drop) * 120);
      c.scale(2.4 * drop + 0.01, 2.4 * drop + 0.01);
      drawMonster(c, b.type, 0, 0, 1, t2, false, false, false);
      c.restore();
      const nk = easeOut(clamp((b.t - 0.45) / 0.3));
      c.globalAlpha = vis * nk;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = `700 ${Math.round(46 + (1 - nk) * 24)}px Fredoka, system-ui, sans-serif`;
      c.lineWidth = 10;
      c.strokeStyle = "#1d0a14";
      c.strokeText("BOSS", BW / 2, BH * 0.62);
      const tg = c.createLinearGradient(0, BH * 0.58, 0, BH * 0.66);
      tg.addColorStop(0, "#ffb3bf");
      tg.addColorStop(1, "#ff3d55");
      c.fillStyle = tg;
      c.fillText("BOSS", BW / 2, BH * 0.62);
      c.font = "700 22px Fredoka, system-ui, sans-serif";
      c.lineWidth = 6;
      c.strokeText(def.name, BW / 2, BH * 0.69);
      c.fillStyle = "#ffffff";
      c.fillText(def.name, BW / 2, BH * 0.69);
      const traits = [def.armor ? `Armor ${Math.round(def.armor * 100)}%` : "", def.regen ? `Heals ${(def.regen * 100).toFixed(1)}%/s` : "", "Must die before the next boss"].filter(Boolean).join("  \xB7  ");
      c.font = "600 12px Fredoka, system-ui, sans-serif";
      c.fillStyle = "#ffd0d6";
      c.fillText(traits, BW / 2, BH * 0.735);
      const mv = BOSS_MOVES[b.type];
      if (mv) {
        c.font = "700 13px Fredoka, system-ui, sans-serif";
        c.lineWidth = 4;
        const line = `${mv[1]}: ${bossMoveDesc(b.type)}`;
        c.strokeText(line, BW / 2, BH * 0.77);
        c.fillStyle = mv[2];
        c.fillText(line, BW / 2, BH * 0.77);
      }
      c.restore();
    }
    drawCutin(c, t2) {
      const ci = this.cutin, k = ci.t / ci.max, def = HERO_BY_ID[ci.hero], rc = RARITIES[def.rarity];
      const inK = easeOut(clamp(k / 0.2)), outK = k > 0.8 ? (k - 0.8) / 0.2 : 0;
      const off = (1 - inK) * -BW + outK * BW * 1.2;
      c.save();
      c.fillStyle = `rgba(10,6,24,${0.45 * (1 - outK)})`;
      c.fillRect(0, 0, BW, BH);
      c.translate(off, 0);
      const y0 = BH * 0.3, h = 150;
      c.beginPath();
      c.moveTo(-40, y0 + 40);
      c.lineTo(BW + 40, y0 - 20);
      c.lineTo(BW + 40, y0 + h - 20);
      c.lineTo(-40, y0 + h + 40);
      c.closePath();
      const g = c.createLinearGradient(0, y0, BW, y0 + h);
      g.addColorStop(0, rc.color);
      g.addColorStop(1, "#2a1f4a");
      c.fillStyle = g;
      c.fill();
      c.save();
      c.clip();
      c.strokeStyle = "rgba(255,255,255,.35)";
      c.lineWidth = 2;
      for (let i = 0; i < 14; i++) {
        const yy = y0 - 20 + (i * 37 + t2 * 900) % (h + 60), xx = (i * 113 + t2 * 1600) % (BW + 200) - 100;
        c.beginPath();
        c.moveTo(xx, yy);
        c.lineTo(xx - 90, yy + 14);
        c.stroke();
      }
      c.restore();
      c.strokeStyle = "#ffffff";
      c.lineWidth = 3;
      c.stroke();
      drawHero(c, def.id, 100, y0 + h / 2 + 18, 2.9, t2, t2 % 0.4 < 0.18 ? 0.18 : 0, true, 0.3);
      c.font = "700 13px Fredoka, system-ui, sans-serif";
      c.textAlign = "left";
      c.fillStyle = "#fff";
      c.fillText(def.name.toUpperCase(), 190, y0 + 52);
      c.font = "italic 700 34px Fredoka, system-ui, sans-serif";
      c.lineWidth = 7;
      c.strokeStyle = "#1d1636";
      const words = def.skill.name.split(" "), line1 = words.slice(0, Math.ceil(words.length / 2)).join(" "), line2 = words.slice(Math.ceil(words.length / 2)).join(" ");
      c.strokeText(line1, 186, y0 + 88);
      c.fillStyle = "#fff6c8";
      c.fillText(line1, 186, y0 + 88);
      if (line2) {
        c.strokeText(line2, 206, y0 + 122);
        c.fillText(line2, 206, y0 + 122);
      }
      c.restore();
    }
    drawReveal(c, t2) {
      const r = this.reveal, k = r.t / r.max, def = HERO_BY_ID[r.hero], rc = RARITIES[def.rarity];
      const fade = k > 0.85 ? 1 - (k - 0.85) / 0.15 : clamp(k / 0.08);
      c.save();
      c.globalAlpha = fade;
      c.fillStyle = "rgba(10,6,24,.78)";
      c.fillRect(0, 0, BW, BH);
      c.save();
      c.translate(BW / 2, BH * 0.45);
      c.rotate(t2 * 0.6);
      for (let i = 0; i < 16; i++) {
        c.rotate(TAU6 / 16);
        const g = c.createLinearGradient(0, 0, BW, 0);
        g.addColorStop(0, rc.glow);
        g.addColorStop(1, "rgba(255,255,255,0)");
        c.fillStyle = g;
        c.globalAlpha = fade * 0.35;
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(BW, -28);
        c.lineTo(BW, 28);
        c.closePath();
        c.fill();
      }
      c.restore();
      c.globalAlpha = fade;
      const halo2 = c.createRadialGradient(BW / 2, BH * 0.45, 10, BW / 2, BH * 0.45, 140);
      halo2.addColorStop(0, rc.glow);
      halo2.addColorStop(1, "rgba(255,255,255,0)");
      c.fillStyle = halo2;
      c.fillRect(0, 0, BW, BH);
      const pk = clamp((r.t - 0.12) / 0.45);
      if (pk > 0) drawHero(c, def.id, BW / 2, BH * 0.45 + 10, 3.4 * easeBack(pk), t2, 0, true, pk < 1 ? 0.5 * (1 - pk) : 0);
      const tk = clamp((r.t - 0.35) / 0.3);
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = `700 ${Math.round(40 + (1 - easeOut(tk)) * 30)}px Fredoka, system-ui, sans-serif`;
      c.globalAlpha = fade * tk;
      c.lineWidth = 9;
      c.strokeStyle = "#1d1636";
      const title = `${rc.name.toUpperCase()}!`;
      c.strokeText(title, BW / 2, BH * 0.16);
      c.fillStyle = rc.color;
      c.fillText(title, BW / 2, BH * 0.16);
      c.font = "700 24px Fredoka, system-ui, sans-serif";
      c.lineWidth = 6;
      c.strokeText(def.name, BW / 2, BH * 0.76);
      c.fillStyle = "#ffffff";
      c.fillText(def.name, BW / 2, BH * 0.76);
      c.font = "600 14px Fredoka, system-ui, sans-serif";
      c.fillStyle = "#e8dcff";
      c.fillText(`${def.role} \xB7 ${def.skill.name}`, BW / 2, BH * 0.82);
      c.globalAlpha = fade * 0.7;
      c.font = "600 12px Fredoka, system-ui, sans-serif";
      c.fillText("tap to continue", BW / 2, BH * 0.93);
      c.restore();
    }
  };
  function trailColor(kind) {
    return {
      fire: "#ff8a2a",
      spark: "#ffd84a",
      ice: "#bff6ff",
      shade: "#b46bff",
      holy: "#ffe07a",
      bolt: "#5ab8ff",
      fin: "#7fd8ff",
      star: "#fff3a0",
      spirit: "#ffb04a",
      skull: "#9dff9a",
      venom: "#7dff9a",
      rot: "#9dff7a",
      chain: "#c08bff",
      rune: "#6fd2ff"
    }[kind] ?? "#ffffff";
  }
  function disc2(c, x, y, r, col) {
    c.beginPath();
    c.arc(x, y, Math.max(0.1, r), 0, TAU6);
    c.fillStyle = col;
    c.fill();
  }
  function star2(c, x, y, r, col, rot = 0) {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = rot - Math.PI / 2 + i * Math.PI / 5, rr3 = i % 2 ? r * 0.45 : r;
      c.lineTo(x + Math.cos(a) * rr3, y + Math.sin(a) * rr3);
    }
    c.closePath();
    c.fillStyle = col;
    c.fill();
  }
  function rr2(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  // src/backdrop.ts
  var PALS = {
    menu: { sky: ["#0f0a26", "#2a1f5a", "#5a3a8e"], glow: "rgba(255,190,120,.35)", hills: ["#1f1645", "#2a1f5a", "#3a2a70"], fog: "rgba(150,120,230,.10)", part: "spark" },
    meadow: { sky: ["#1f3f86", "#4f8fd6", "#a8dcf2"], glow: "rgba(255,240,180,.45)", hills: ["#2a5a46", "#2f7a44", "#4fa84a"], fog: "rgba(255,255,255,.10)", part: "firefly" },
    frost: { sky: ["#1a2f5e", "#5a86c0", "#d6ecff"], glow: "rgba(220,240,255,.45)", hills: ["#5a78a8", "#8aaad0", "#e0f0ff"], fog: "rgba(255,255,255,.16)", part: "snow" },
    ember: { sky: ["#12030a", "#4a0f14", "#b0381a"], glow: "rgba(255,120,40,.45)", hills: ["#1a0808", "#2e0e0e", "#4a1712"], fog: "rgba(255,90,40,.10)", part: "ember" },
    crypt: { sky: ["#050f12", "#12302e", "#2f6a5e"], glow: "rgba(150,255,210,.25)", hills: ["#0a1c1a", "#12302b", "#1f463e"], fog: "rgba(160,255,220,.10)", part: "bubble" },
    void: { sky: ["#03020a", "#160c3a", "#3a1f7a"], glow: "rgba(200,150,255,.40)", hills: ["#0c0620", "#160d36", "#22154e"], fog: "rgba(180,140,255,.10)", part: "star" }
  };
  var cv = null;
  var ctx2 = null;
  var theme = "menu";
  var animate = true;
  var last = 0;
  var t = 0;
  var W = 0;
  var H = 0;
  var S = 1;
  var ridges = [];
  function makeRidges() {
    ridges.length = 0;
    for (let l = 0; l < 3; l++) {
      const pts = [], n = 48;
      let seed = 13 + l * 31;
      const rnd2 = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      const ph = rnd2() * 10;
      for (let i = 0; i <= n; i++) {
        const x = i / n;
        pts.push(Math.sin(x * (5 + l * 2) + ph) * 0.45 + Math.sin(x * (13 + l * 3) + ph * 2) * 0.2 + rnd2() * 0.12);
      }
      ridges.push(pts);
    }
  }
  function resize() {
    if (!cv) return;
    S = Math.min(1.25, window.devicePixelRatio || 1);
    W = window.innerWidth;
    H = window.innerHeight;
    cv.width = Math.round(W * S);
    cv.height = Math.round(H * S);
    draw2();
  }
  function initBackdrop() {
    cv = document.getElementById("backdrop");
    if (!cv) return;
    ctx2 = cv.getContext("2d");
    makeRidges();
    resize();
    addEventListener("resize", resize);
    const loop = (now) => {
      const dt = Math.min(0.1, (now - last) / 1e3);
      if (animate && !document.hidden && mode !== "run" && mode !== "bf" && dt >= 1 / 30) {
        last = now;
        t += dt;
        draw2();
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  function setBackdrop(id) {
    if (PALS[id] && id !== theme) {
      theme = id;
      draw2();
    }
  }
  function setBackdropAnimated(on) {
    animate = on && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    draw2();
  }
  function draw2() {
    if (!ctx2 || !cv) return;
    const c = ctx2, P2 = PALS[theme];
    c.setTransform(S, 0, 0, S, 0, 0);
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, P2.sky[0]);
    g.addColorStop(0.55, P2.sky[1]);
    g.addColorStop(1, P2.sky[2]);
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);
    const gx = W * 0.72, gy = H * 0.3, gr = Math.max(W, H) * 0.45;
    const rg = c.createRadialGradient(gx, gy, 10, gx, gy, gr);
    rg.addColorStop(0, P2.glow);
    rg.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = rg;
    c.fillRect(0, 0, W, H);
    if (theme === "void" || theme === "menu") {
      for (let i = 0; i < 90; i++) {
        const x = i * 137.5 % W, y = i * 71.3 % (H * 0.7), a = 0.3 + 0.5 * Math.abs(Math.sin(t * 0.8 + i));
        c.fillStyle = `rgba(255,255,255,${a * 0.7})`;
        c.fillRect(x, y, 1.5, 1.5);
      }
    }
    for (let l = 0; l < 3; l++) {
      const base = H * (0.62 + l * 0.12), amp = H * (0.12 - l * 0.025), drift = t * (4 + l * 6) % W;
      c.fillStyle = P2.hills[l];
      c.beginPath();
      c.moveTo(0, H);
      const pts = ridges[l], n2 = pts.length - 1;
      for (let i = 0; i <= n2; i++) {
        const x = i / n2 * (W + 200) - 100 - drift * 0.15;
        c.lineTo(x, base - pts[i] * amp);
      }
      c.lineTo(W + 100, H);
      c.closePath();
      c.fill();
      const fg = c.createLinearGradient(0, base - amp, 0, base + amp);
      fg.addColorStop(0, "rgba(0,0,0,0)");
      fg.addColorStop(1, P2.fog);
      c.fillStyle = fg;
      c.fillRect(0, base - amp, W, amp * 2);
    }
    const n = Math.round(Math.min(90, W * H / 18e3));
    for (let i = 0; i < n; i++) {
      const sp = 0.02 + i % 7 * 6e-3, p = (t * sp + i * 0.137) % 1;
      let x = i * 97.3 % W + Math.sin(t * 0.7 + i) * 18, y = 0, r = 1.6 + i % 3, col = "rgba(255,255,255,.8)";
      switch (P2.part) {
        case "snow":
          y = p * H;
          col = "rgba(255,255,255,.85)";
          break;
        case "ember":
          y = H - p * H;
          col = `rgba(255,${120 + i % 5 * 20},40,${0.9 * (1 - p)})`;
          r = 1.5 + i % 2;
          break;
        case "bubble":
          y = H - p * H * 0.8;
          col = `rgba(180,255,230,${0.5 * (1 - p)})`;
          break;
        case "firefly":
          y = H * 0.45 + i * 53 % (H * 0.5) + Math.cos(t + i) * 10;
          col = `rgba(240,255,150,${0.25 + 0.6 * Math.max(0, Math.sin(t * 2 + i))})`;
          r = 2;
          break;
        case "star":
        case "spark":
          y = i * 61.7 % H + Math.sin(t * 0.5 + i) * 8;
          col = `rgba(220,200,255,${0.2 + 0.6 * Math.abs(Math.sin(t * 1.3 + i * 2))})`;
          r = 1.4;
          break;
      }
      if (P2.part === "bubble") {
        c.strokeStyle = col;
        c.lineWidth = 1.2;
        c.beginPath();
        c.arc(x, y, r + 1, 0, Math.PI * 2);
        c.stroke();
      } else {
        c.fillStyle = col;
        c.beginPath();
        c.arc(x, y, r, 0, Math.PI * 2);
        c.fill();
      }
    }
    const v2 = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.75);
    v2.addColorStop(0, "rgba(8,5,20,0)");
    v2.addColorStop(1, "rgba(8,5,20,.55)");
    c.fillStyle = v2;
    c.fillRect(0, 0, W, H);
  }

  // src/main.ts
  var $ = (id) => document.getElementById(id);
  var canvas = $("board");
  var ctx3 = canvas.getContext("2d");
  var dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = BW * dpr;
  canvas.height = BH * dpr;
  function fitCanvas() {
    const want = Math.max(1, Math.min(2, Math.round(canvas.clientWidth * (window.devicePixelRatio || 1) / BW * 4) / 4));
    if (!canvas.clientWidth || want === dpr) return;
    dpr = want;
    canvas.width = BW * dpr;
    canvas.height = BH * dpr;
    applyFxQuality(ctx3, settings.fx === "low");
  }
  new ResizeObserver(fitCanvas).observe(canvas);
  function fitLayout() {
    const app = $("app"), top = document.querySelector(".side.left"), bot = document.querySelector(".side.right");
    if (!top || !bot) return;
    const vw = document.documentElement.clientWidth, vh = window.innerHeight, maxW = Math.min(560, vw - 12);
    let W2 = maxW;
    for (let k = 0; k < 3; k++) {
      app.style.setProperty("--W", `${W2}px`);
      const avail = vh - top.offsetHeight - bot.offsetHeight - 34;
      W2 = Math.max(250, Math.min(maxW, Math.floor((avail - 6) * 450 / 500 + 6)));
    }
    app.style.setProperty("--W", `${W2}px`);
    app.classList.toggle("narrow", W2 < 318);
    app.classList.toggle("compact", W2 < 430);
  }
  var fitRaf = 0;
  var queueFit = () => {
    cancelAnimationFrame(fitRaf);
    fitRaf = requestAnimationFrame(fitLayout);
  };
  window.addEventListener("resize", queueFit);
  document.fonts?.ready.then(queueFit);
  var wideMq = matchMedia("(min-width:99999px)");
  function placePanel() {
    const p = $("panel");
    if (wideMq.matches) $("paneldock").prepend(p);
    else document.querySelector(".boardwrap").appendChild(p);
  }
  wideMq.addEventListener("change", placePanel);
  var settings = loadSettings();
  testerMode = !!settings.tester;
  var profile = loadProfile();
  var juice = new Juice();
  juice.onCoin = () => {
    const g = $("gold").parentElement;
    g.classList.remove("bump");
    void g.offsetWidth;
    g.classList.add("bump");
  };
  function applySettings() {
    setVolumes(settings.sound, settings.music, settings.sfx);
    applyFxQuality(ctx3, settings.fx === "low");
    view.low = settings.fx === "low";
    view.nums = settings.numbers;
    view.noShake = !settings.shake;
    juice.low = settings.fx === "low";
    juice.cinematic = settings.cinematic;
    setBackdropAnimated(settings.fx !== "low");
  }
  var s = newGame();
  var mode = "loading";
  var paused = false;
  var speed = 1;
  var view = { selected: -1, dragFrom: -1, dragX: 0, dragY: 0, hover: -1, t: 0 };
  view.juice = juice;
  applySettings();
  var PORTRAIT_PX = 128;
  var portraitCache = /* @__PURE__ */ new Map();
  function renderPortrait(id) {
    const cv2 = document.createElement("canvas");
    cv2.width = cv2.height = PORTRAIT_PX;
    const c = cv2.getContext("2d");
    drawHero(c, id, PORTRAIT_PX / 2, PORTRAIT_PX / 2 + PORTRAIT_PX * 0.08, PORTRAIT_PX / 52, 0.6, 0, true);
    portraitCache.set(id, cv2);
    return cv2;
  }
  function refreshPortrait(id) {
    // a sheet finished loading: redraw its cached portrait and any already on screen
    portraitCache.delete(id);
    document.querySelectorAll(`[data-portrait="${id}"]`).forEach((el) => {
      const old = el.querySelector("canvas");
      if (old) old.replaceWith(portrait(id, Number(el.dataset.size || 52), el.dataset.locked === "1"));
    });
  }
  function portrait(id, size, locked = false) {
    const src = portraitCache.get(id) ?? renderPortrait(id);
    const cv2 = document.createElement("canvas");
    cv2.width = cv2.height = size * 2;
    cv2.style.width = cv2.style.height = size + "px";
    const c = cv2.getContext("2d");
    c.drawImage(src, 0, 0, size * 2, size * 2);
    if (locked) {
      c.globalCompositeOperation = "source-atop";
      c.fillStyle = "rgba(18,13,36,.92)";
      c.fillRect(0, 0, size * 2, size * 2);
    }
    return cv2;
  }
  function fillPortraits(root) {
    root.querySelectorAll("[data-portrait]").forEach((el) => {
      el.appendChild(portrait(el.dataset.portrait, Number(el.dataset.size || 52), el.dataset.locked === "1"));
    });
  }
  function special(d) {
    const out = [];
    if (d.splash) out.push(`Splash ${d.splash}`);
    if (d.slow) out.push(`Slow ${Math.round(d.slow.pct * 100)}%`);
    if (d.stun) out.push(`${Math.round(d.stun.chance * 100)}% stun`);
    if (d.dot) out.push(`Curse ${d.dot.dps}/s`);
    if (d.crit) out.push(`${Math.round(d.crit.chance * 100)}% crit \xD7${d.crit.mult}`);
    if (d.chain) out.push(`Hits +${d.chain} foes`);
    if (d.execute) out.push(`Reaps below ${Math.round(d.execute * 100)}%`);
    return out.join(" \xB7 ") || "Single target";
  }
  var facTag = (id) => {
    const f = factionOf(id);
    const F = FACTIONS[f];
    return `<span class="ftag" style="--fc:${F.color}">${F.name}</span>`;
  };
  var rarityTag = (r) => `<span class="tag" style="--rc:${RARITIES[r].color}">${RARITIES[r].name}</span>`;
  var gem = '<i class="gem"></i>';
  var coin = '<i class="coin"></i>';
  var TIPS = [
    "Three of the same hero on one spot can merge into a rarer one: double-tap them.",
    "Drag a hero onto the same hero to stack them.",
    "Bosses drop luck stones. Two stones = a 25% shot at a Legendary.",
    "Golden elite monsters drop gems. Treasure levels are full of them.",
    "Spend gems in Heroes to unlock new heroes and upgrade the ones you have.",
    "Bosses sometimes drop a whole pile of gems.",
    "Earn 3 stars on a level: clear it, keep the road under 50 monsters, and meet its bonus goal.",
    "Iron Fang's howl makes nearby heroes attack 50% faster.",
    "Three Necro heroes on the board make slain monsters burst into soul fire.",
    "Three Holy heroes give every hero +20% damage against bosses.",
    "The Bone Captain's legion marches straight into the monsters.",
    "Bone Captain + Graveyard Kid + Bone Weaver craft the Mythic Ossuary Archon.",
    "Kill each boss before the next one arrives, or the run ends."
  ];
  async function boot() {
    const bar = $("loadbar"), pct = $("loadpct"), tip = $("loadtip");
    let tipI = Math.floor(Math.random() * TIPS.length);
    const showTip = () => {
      tip.innerHTML = `<b>TIP:</b> ${TIPS[tipI]}`;
    };
    showTip();
    $("herocount").textContent = String(HEROES.length);
    $("levelcount").textContent = String(LEVELS.length);
    $("mapcount").textContent = String(Object.keys(BOARDS).length);
    if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js").catch(() => {});
    const tipTimer = setInterval(() => {
      tipI = (tipI + 1) % TIPS.length;
      showTip();
    }, 2600);
    const t0 = performance.now();
    let startBoard = CHAPTER_BOARDS[0][0];
    try {
      startBoard = levelBoard(LEVEL_BY_ID[currentLevel(profile)]);
    } catch {
    }
    // one hero of each rarity, common to mythic
    const scene = makeScene($("loadscene"), ["squire", "archer", "frost", "phoenix", "calamity"], startBoard);
    startScene(scene);
    const steps = [
      { label: "Loading fonts", run: () => Promise.race([Promise.all([document.fonts?.load("700 20px Fredoka"), document.fonts?.load('20px "Lilita One"')]).then(() => void 0), new Promise((r) => setTimeout(r, 2500))]) },
      { label: "Unrolling the tower maps", run: () => preloadBoards() },
      ...MAPS.map((m) => ({ label: `Painting ${m.name}`, run: () => {
        getBg(m.id, dpr);
      } })),
      ...HEROES.map((h) => ({ label: `Summoning ${h.name}`, run: () => {
        renderPortrait(h.id);
      } })),
      { label: "Reading your save", run: () => {
        profile = loadProfile();
        const L = LEVEL_BY_ID[currentLevel(profile)];
        $("loadribbon").textContent = L.annih ? "After Annihilation" : `Chapter ${L.chapter + 1} \xB7 ${BOARDS[levelBoard(L)].name}`;
      } }
    ];
    for (let i = 0; i < steps.length; i++) {
      $("loadstep").textContent = steps[i].label + "\u2026";
      await steps[i].run();
      const p = Math.round((i + 1) / steps.length * 100);
      bar.style.width = p + "%";
      pct.textContent = p + "%";
      await new Promise((r) => setTimeout(r, 35));
    }
    const left = 2200 - (performance.now() - t0);
    if (left > 0) await new Promise((r) => setTimeout(r, left));
    $("loadstep").textContent = "Ready!";
    const btn = $("tapstart");
    $("tapwrap").hidden = false;
    $("loading").classList.add("ready");
    btn.focus();
    await new Promise((r) => btn.addEventListener("click", () => {
      unlockAudio();
      applySettings();
      play("legendary");
      r();
    }, { once: true }));
    clearInterval(tipTimer);
    $("loading").classList.add("done");
    setTimeout(() => {
      $("loading").hidden = true;
      stopScene(scene);
    }, 400);
  }
  var screen = $("screen");
  var screenName = "home";
  var homeScene = null;
  var GEM = `<i class="cg t1" style="--c:${GEM_COLOR};--l:#dff8ff" title="Gems"></i>`;
  var fmtGems = (n) => n >= 1e4 ? `${Math.floor(n / 1e3)}k` : `${n}`;
  function costHtml(c) {
    if (!c) return "Free";
    return `<span class="cost"><span class="${profile.gems < c.gems ? "short" : ""}">${GEM}${c.gems}</span></span>`;
  }
  function walletHtml() {
    return `<span class="wallet"><span>${GEM}<b>${fmtGems(profile.gems)}</b></span><span><i class="st">\u2605</i><b>${totalStars(profile)}</b></span></span>`;
  }
  // average gems of a level's chest: first clear and replays
  function chestGems(L, first) {
    const o = TIER_ODDS[L.chapter], sh = L.tierShift ?? 0;
    const per = [0, 1, 2].reduce((a, t2) => a + (o[t2] ?? 0) * ((t2 + sh >= 1 ? 1 : 4) * GEM_DROP[Math.min(2, t2 + sh)]), 0);
    return Math.round(((first ? CHEST.firstRolls : CHEST.repeatRolls) * per + (first && L.kind === "boss" ? GEM_PILE : 0)) / 5) * 5;
  }
  function showScreen(name) {
    mode = "menu";
    screenName = name;
    screen.hidden = false;
    setBackdrop("menu");
    $("mapbg").classList.remove("on");
    const head2 = (title) => `<header class="sh"><button class="back" data-act="home" aria-label="Back">\u2039</button>
    <h2>${title}</h2>${walletHtml()}</header>`;
    if (name === "home") screen.innerHTML = homeHtml();
    if (name === "roadmap") screen.innerHTML = head2("Roadmap") + roadmapHtml() + tabBar("roadmap");
    if (name === "heroes") screen.innerHTML = head2("Heroes") + heroesHtml();
    if (name === "scores") screen.innerHTML = head2("Scoreboard") + scoresHtml();
    if (name === "help") screen.innerHTML = head2("How to play") + helpHtml();
    if (name === "settings") screen.innerHTML = head2("Settings") + settingsHtml(false) + tabBar("settings");
    if (name === "bestiary") screen.innerHTML = head2("Bestiary") + bestiaryHtml() + tabBar("bestiary");
    if (name === "bf") screen.innerHTML = head2("Battlefield") + bfListHtml() + tabBar("home");
    // the roadmap header sticks just under the back bar instead of covering it
    const shBar = screen.querySelector(".sh"), rmHead = screen.querySelector(".rmhead");
    if (shBar && rmHead) rmHead.style.top = shBar.offsetHeight + "px";
    playMusic("menu");
    fillPortraits(screen);
    stopScene(homeScene);
    homeScene = null;
    const hs = screen.querySelector("#homescene");
    if (hs) {
      // the player's own strongest heroes on the map of the level they are on
      const own = [...ownedHeroes(profile)].sort((a, b) => HERO_BY_ID[b].rarity - HERO_BY_ID[a].rarity).slice(0, 4);
      homeScene = makeScene(hs, own.length ? own : ["squire"], levelBoard(LEVEL_BY_ID[currentLevel(profile)]));
      startScene(homeScene);
    }
    if (name === "home" && profile.converted) {
      // once, for a save from before gems: say what happened to the crystals
      openModal(`<h2>${GEM} Crystals are now gems</h2>
      <p class="lead">Unlocking and upgrading heroes is simpler: one currency for everything. Your crystals, Legend Sigils and Mythic Cores were turned into <b>${profile.converted} gems</b>. Your heroes, levels and stars are all kept.</p>
      <div class="row"><button class="big" data-act="upgrade">See my heroes</button><button data-act="close">OK</button></div>`);
      delete profile.converted;
      saveProfile(profile);
    }
    screen.querySelectorAll("canvas[data-map]").forEach((cv2) => {
      const bg = getBg(cv2.dataset.map, dpr);
      cv2.width = 180;
      cv2.height = 200;
      const c = cv2.getContext("2d");
      c.drawImage(bg, 0, 0, 180, 200);
      if (cv2.dataset.locked === "1") {
        c.fillStyle = "rgba(18,13,36,.65)";
        c.fillRect(0, 0, 180, 200);
      }
    });
    screen.querySelectorAll("canvas[data-mon]").forEach((cv2) => {
      const boss = cv2.dataset.boss === "1", size = boss ? 84 : 64, k2 = 2;
      cv2.width = cv2.height = size * k2;
      cv2.style.width = cv2.style.height = size + "px";
      const c = cv2.getContext("2d");
      c.scale(k2, k2);
      c.translate(size / 2, size / 2 + 4);
      const def = MONSTERS[cv2.dataset.mon], k = size / ((def?.size ?? 14) * (boss ? 3.1 : 3.4));
      c.scale(k, k);
      drawMonster(c, cv2.dataset.mon, 0, 0, 1, 1.3, false, false, false);
      if (cv2.dataset.locked === "1") {
        c.setTransform(k2, 0, 0, k2, 0, 0);
        c.globalCompositeOperation = "source-atop";
        c.fillStyle = "rgba(22,16,44,.9)";
        c.fillRect(0, 0, size, size);
      }
    });
    screen.scrollTop = 0;
    screen.onscroll = name === "roadmap" ? roadmapScrolled : null;
    if (name === "roadmap") {
      const n = screen.querySelector(".node.current");
      if (n) screen.scrollTop = Math.max(0, n.getBoundingClientRect().top - screen.getBoundingClientRect().top + screen.scrollTop - screen.clientHeight * 0.55);
      syncRoadmapHead();
    }
  }
  var IC = {
    swords: '<svg viewBox="0 0 32 32" aria-hidden="true"><g stroke="#3a1c00" stroke-width="2" stroke-linejoin="round"><path d="M5 4l3 0 14 14-3 3L5 7z" fill="#eef2fa"/><path d="M27 4l-3 0-14 14 3 3 14-14z" fill="#dfe6f2"/><path d="M8 18l6 6M18 24l6-6" stroke-width="3.4" stroke-linecap="round"/><path d="M8 18l6 6M18 24l6-6" stroke="#c98a2a" stroke-width="1.6" stroke-linecap="round"/><circle cx="6" cy="27" r="2.6" fill="#e8463c"/><circle cx="26" cy="27" r="2.6" fill="#3f7ad8"/><path d="M9 23l-3 4M23 23l3 4" stroke-width="2.6"/></g></svg>',
    anvil: '<svg viewBox="0 0 32 32" aria-hidden="true"><g stroke="#1d1530" stroke-width="1.8" stroke-linejoin="round"><path d="M4 9h20c0 3 2 5 5 5v2H20l-2 4h3v4H9v-4h3l-2-4c-4 0-6-3-6-7z" fill="#5a6070"/><path d="M5 10h18" stroke="#8a90a2"/><path d="M14 2l3 5M20 3l-1 4M24 6l-3 2" stroke="#ffb02e" stroke-linecap="round"/></g></svg>',
    trophy: '<svg viewBox="0 0 32 32" aria-hidden="true"><g stroke="#3a1c00" stroke-width="1.8" stroke-linejoin="round"><path d="M9 4h14v7a7 7 0 0 1-14 0z" fill="#ffc83a"/><path d="M9 7H5c0 5 2 7 5 7M23 7h4c0 5-2 7-5 7" fill="none"/><path d="M14 18h4v5h-4z" fill="#e89a12"/><rect x="9" y="23" width="14" height="5" rx="1.5" fill="#8a5a2a"/><path d="M13 7v4" stroke="#fff4b0" stroke-linecap="round"/></g></svg>',
    book: '<svg viewBox="0 0 32 32" aria-hidden="true"><g stroke="#1d1530" stroke-width="1.8" stroke-linejoin="round"><path d="M3 7c4-2 9-2 13 1v19c-4-3-9-3-13-1z" fill="#f4e2b8"/><path d="M29 7c-4-2-9-2-13 1v19c4-3 9-3 13-1z" fill="#fff0d0"/><text x="22" y="20" font-size="10" font-weight="700" fill="#2f9a5a" stroke="none" text-anchor="middle">?</text><text x="9.5" y="20" font-size="10" font-weight="700" fill="#2f9a5a" stroke="none" text-anchor="middle">?</text></g></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z" fill="#e8dcc0" stroke="#1d1530" stroke-width="1.6"/><circle cx="12" cy="10" r="2.6" fill="#4a3a6a"/></svg>',
    home: '<svg viewBox="0 0 32 32" aria-hidden="true"><g stroke="#1d1530" stroke-width="1.8" stroke-linejoin="round"><path d="M4 28V13h4v3h3v-3h4v3h2v-3h4v3h3v-3h4v15z" fill="currentColor"/><path d="M13 28v-6a3 3 0 0 1 6 0v6z" fill="#4a2a0c"/><path d="M16 13V4l5 2-5 2" fill="#e8463c"/></g></svg>',
    beast: '<svg viewBox="0 0 32 32" aria-hidden="true"><g stroke="#1d1530" stroke-width="1.8" stroke-linejoin="round"><rect x="5" y="3" width="22" height="26" rx="3" fill="#3f8a4a"/><rect x="5" y="3" width="5" height="26" rx="2" fill="#2f6a3a"/><circle cx="18.5" cy="15" r="6" fill="#9fe86a"/><circle cx="16.5" cy="14" r="1.4" fill="#1d1530" stroke="none"/><circle cx="20.5" cy="14" r="1.4" fill="#1d1530" stroke="none"/><path d="M14 10l1.5 2.5M23 10l-1.5 2.5"/></g></svg>',
    tower: '<svg viewBox="0 0 32 32" aria-hidden="true"><g stroke="#1d1530" stroke-width="1.8" stroke-linejoin="round"><path d="M9 29V12h14v17z" fill="currentColor"/><path d="M7 12V6h3v3h3V6h6v3h3V6h3v6z" fill="currentColor"/><path d="M14 29v-6a2 2 0 0 1 4 0v6z" fill="#4a2a0c"/><rect x="14" y="14" width="4" height="4" rx="1" fill="#4a2a0c"/></g></svg>',
    gear: '<svg viewBox="0 0 32 32" aria-hidden="true"><g stroke="#1d1530" stroke-width="1.8" stroke-linejoin="round"><path d="M14 3h4l1 4 3 1.5 3.5-2 3 3-2 3.5L28 16l-.5 1 0 0L27 19l2 3.5-3 3-3.5-2L19 25l-1 4h-4l-1-4-3-1.5-3.5 2-3-3 2-3.5L4 16l1-3-2-3.5 3-3 3.5 2L13 7z" fill="currentColor"/><circle cx="16" cy="16" r="4.5" fill="#2a2140"/></g></svg>'
  };
  function tabBar(active) {
    const t2 = (act, ic, label) => `<button class="tab ${act === active ? "on" : ""}" data-act="${act}" ${act === active ? 'aria-current="page"' : ""}>${ic}<span>${label}</span></button>`;
    return `<nav class="tabbar" aria-label="Main">${t2("home", IC.home, "Home")}${t2("bestiary", IC.beast, "Bestiary")}${t2("roadmap", IC.tower, "Maps")}${t2("settings", IC.gear, "Settings")}</nav>`;
  }
  var titleHtml = (cls) => `<div class="tw"><h1 class="gtitle ${cls}" aria-label="Hero Pact Defense"><span class="ln" data-t="Hero Pact"><span class="fg">Hero Pact</span></span><span class="ln" data-t="Defense"><span class="fg">Defense</span></span></h1><i class="spk" style="left:-16px;top:18%">\u2726</i><i class="spk" style="right:-14px;top:52%;animation-delay:.8s">\u2726</i><i class="spk" style="right:-4px;top:-4%;font-size:13px;animation-delay:1.4s">\u2726</i></div>`;
  function homeHtml() {
    const stars = totalStars(profile), done = LEVELS.filter((l) => (l.kind === "level" || l.kind === "boss") && cleared(profile, l.id)).length;
    const cur = currentLevel(profile), L = LEVEL_BY_ID[cur], board = BOARDS[levelBoard(L)];
    const best = [...ownedHeroes(profile)].sort((a, b) => HERO_BY_ID[b].rarity - HERO_BY_ID[a].rarity)[0] ?? "squire";
    return `<div class="home dungeon2">
    <header class="htop">
      <div class="who"><span class="ava"><span data-portrait="${best}" data-size="46"></span><b>Lv ${done + 1}</b></span><span><b>Commander</b><small>${ownedHeroes(profile).length}/${HEROES.length} heroes${testerMode ? " \xB7 Tester mode" : ""}</small></span></div>
      <div class="cur"><span class="cpill">${GEM}<b>${fmtGems(profile.gems)}</b></span><span class="cpill"><i class="st">\u2605</i><b>${stars}</b></span></div>
    </header>
    <p class="gsub hsub">Summon<i>\u2726</i>Stack<i>\u2726</i>Merge<i>\u2726</i>Defend</p>
    ${titleHtml("htitle")}
    <div class="oframe hframe"><canvas id="homescene" aria-hidden="true"></canvas><span class="loc">${IC.pin}Level ${cur} \xB7 ${board.name}</span></div>
    <button class="goldbtn wide playbtn" data-act="roadmap">${IC.swords}Play \xB7 Level ${cur}</button>
    <button class="goldbtn wide playbtn bfbtn" data-act="bf">${IC.swords}Battlefield<span class="newtag">NEW</span></button>
    <div class="cgrid">
      <button class="cbtn c1" data-act="heroes"><span data-portrait="sage" data-size="34"></span>Heroes</button>
      <button class="cbtn c2" data-act="upgrade">${IC.anvil}Upgrade${canUpgradeSomething(profile) ? '<i class="dot" aria-label="Something to upgrade"></i>' : ""}</button>
      <button class="cbtn c3" data-act="scores">${IC.trophy}Scoreboard</button>
      <button class="cbtn c4" data-act="help">${IC.book}How to play</button>
    </div>
  </div>${tabBar("home")}`;
  }
  function bestiaryHtml() {
    return `<div class="bestiary">${CHAPTER_BOARDS.map((pair, c) => pair.map((bid) => {
      const open = chapterOpen(profile, c), f = BOARD_MONSTERS[bid];
      const ids = [...f.normal, ...f.bosses];
      return `<section class="bsec" data-board="${bid}"><h3><small>Chapter ${c + 1}</small>${BOARDS[bid].name}${open ? "" : ' <span class="lock">Locked</span>'}</h3>
      <div class="bgrid">${ids.map((id) => {
        const boss = MONSTERS[id]?.boss;
        return `<div class="bcell ${boss ? "boss" : ""}"><canvas data-mon="${id}" ${boss ? 'data-boss="1"' : ""} ${open ? "" : 'data-locked="1"'}></canvas><small>${open ? MONSTERS[id]?.name ?? id : "???"}</small></div>`;
      }).join("")}</div></section>`;
    }).join("")).join("")}</div>`;
  }
  var MAIN_X = [50, 74, 50, 26, 50, 74, 50, 26];
  var STEP = 138;
  function nodeIcon(kind) {
    if (kind === "treasure") return '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="9" width="18" height="11" rx="2" fill="#c97a2a" stroke="#2a1f33" stroke-width="1.6"/><path d="M3 9a9 5 0 0 1 18 0" fill="#e89a3a" stroke="#2a1f33" stroke-width="1.6"/><rect x="10" y="11" width="4" height="5" rx="1" fill="#ffd35a" stroke="#2a1f33"/></svg>';
    if (kind === "elite") return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c-5 0-8 3-8 7 0 3 2 4 3 5v3h10v-3c1-1 3-2 3-5 0-4-3-7-8-7z" fill="#f4efe2" stroke="#2a1f33" stroke-width="1.6"/><circle cx="9" cy="11" r="2" fill="#c43b4e"/><circle cx="15" cy="11" r="2" fill="#c43b4e"/></svg>';
    if (kind === "endless") return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9c-3 0-3 6 0 6s9-6 12-6 3 6 0 6-9-6-12-6z" fill="none" stroke="#fff" stroke-width="2.4"/></svg>';
    return "";
  }
  function starsRow(n, max = 3) {
    return `<span class="stars">${Array.from({ length: max }, (_, i) => `<i class="${i < n ? "on" : ""}">\u2605</i>`).join("")}</span>`;
  }
  function levelMonster(l) {
    const f = BOARD_MONSTERS[boardFor(l.chapter, l.kind, l.num)];
    if (l.kind === "boss") return { type: f.bosses[(Math.floor(l.waves / CFG.bossEvery) - 1) % f.bosses.length], boss: true };
    return { type: f.normal[(l.num - 1) % 4 * 2 + (l.num > 4 ? 1 : 0)], boss: false };
  }
  // keep the roadmap header (title, cleared count, chapter button) on the chapter in view
  // hide the roadmap header while scrolling and bring it back, updated, once scrolling stops
  var rmScrollT = 0;
  function roadmapScrolled() {
    const head = screen.querySelector(".rmhead");
    if (!head) return;
    head.classList.add("away");
    clearTimeout(rmScrollT);
    rmScrollT = setTimeout(() => {
      syncRoadmapHead();
      head.classList.remove("away");
    }, 220);
  }
  function syncRoadmapHead() {
    const head = screen.querySelector(".rmhead");
    if (!head) return;
    const line = head.getBoundingClientRect().bottom + 40;
    let best = null;
    for (const sec of screen.querySelectorAll(".chapter[data-ch]")) {
      const r = sec.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) best = sec;
    }
    best ??= screen.querySelector(".chapter[data-ch]");
    if (!best || head.dataset.ch === best.dataset.ch) return;
    const c = Number(best.dataset.ch);
    head.dataset.ch = best.dataset.ch;
    $("rmch").textContent = `Chapter ${c + 1}`;
    $("rmname").textContent = best.dataset.name;
    $("rmdone").textContent = `${best.dataset.done}/8 cleared`;
    head.querySelectorAll(".rmrail button").forEach((b) => {
      const on = Number(b.dataset.ch) === c;
      b.classList.toggle("on", on);
      on ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current");
    });
  }
  function roadmapHtml() {
    const cur = currentLevel(profile), curCh = LEVEL_BY_ID[cur]?.chapter ?? 0;
    const lvls = chapterLevels(curCh).filter((l) => l.kind === "level" || l.kind === "boss"), doneCur = lvls.filter((l) => cleared(profile, l.id)).length;
    const nOpen = MAPS.filter((m, c) => chapterOpen(profile, c)).length;
    const rail = `<div class="rmhead"><div class="rmtitle"><small id="rmch">Chapter ${curCh + 1}</small><b id="rmname">${MAPS[curCh].name}</b><span id="rmdone">${doneCur}/8 cleared</span></div>
    <div class="rmprogrow"><div class="rmprog" role="progressbar" aria-label="Chapters unlocked" aria-valuemin="0" aria-valuemax="${MAPS.length}" aria-valuenow="${nOpen}"><i style="width:${nOpen / MAPS.length * 100}%"></i></div><span>${nOpen}/${MAPS.length} chapters</span></div>
    <div class="rmrail">${MAPS.map((m, c) => `<button data-act="jumpch" data-ch="${c}" class="${c === curCh ? "on" : ""} ${chapterOpen(profile, c) ? "" : "lockedch"}" ${c === curCh ? 'aria-current="true"' : ""}>${c + 1}</button>`).join("")}</div></div>`;
    const AN = levelOpen(profile, "ANH"), ab = profile.endless.ANH;
    const annCard = `<section class="annih ${AN ? "" : "locked"}"><button data-act="level" data-id="ANH" aria-label="After Annihilation${AN ? "" : " (locked)"}">
      <img src="${asset("assets/maps/wasteland.jpg")}" alt="" aria-hidden="true"><span class="vortex" aria-hidden="true"></span>
      <div><small>Endless \xB7 Hard mode</small><h3>After Annihilation</h3>
      <p class="small">${AN ? ab ? `Best: wave <b>${ab.wave}</b> \xB7 score <b>${ab.score}</b>` : "Infected monsters, mid bosses every 5 waves, a dragon every 10." : "<b>Locked:</b> beat 5-8"}</p></div></button></section>`;
    return rail + `<div class="roadmap">${annCard}${MAPS.map((m, c) => {
      const open = chapterOpen(profile, c), st = chapterStars(profile, c);
      const lv = chapterLevels(c);
      const H2 = 8 * STEP + 150;
      const pos = {};
      lv.forEach((l) => {
        if (l.kind === "level" || l.kind === "boss") pos[l.id] = [MAIN_X[l.num - 1], H2 - 75 - (l.num - 1) * STEP];
      });
      lv.forEach((l) => {
        if (l.kind === "level" || l.kind === "boss") return;
        const a = pos[l.after], next = LEVEL_BY_ID[l.after].num;
        const nx = MAIN_X[Math.min(7, next)];
        if (l.kind === "treasure" || l.kind === "elite") pos[l.id] = [nx < 50 ? 84 : 16, a[1] - STEP / 2];
        if (l.kind === "endless") pos[l.id] = [a[0] < 50 ? 78 : 22, a[1] - 40];
      });
      const main = lv.filter((l) => l.kind === "level" || l.kind === "boss");
      const seg = (i) => {
        const [x, y] = pos[main[i].id], [px, py] = pos[main[i - 1].id];
        return ` M${px} ${py} C${px} ${py - STEP / 2} ${x} ${y + STEP / 2} ${x} ${y}`;
      };
      let all = "", lit = "";
      main.forEach((l, i) => {
        if (!i) return;
        all += seg(i);
        if (cleared(profile, main[i - 1].id)) lit += seg(i);
      });
      const branches = lv.filter((l) => !(l.kind === "level" || l.kind === "boss")).map((l) => {
        const [x, y] = pos[l.id], [ax, ay] = pos[l.after];
        return `<path d="M${ax} ${ay} Q${(ax + x) / 2} ${ay} ${x} ${y}" class="branch ${cleared(profile, l.after) ? "lit" : ""}"/>`;
      }).join("");
      const doneCount = main.filter((l) => cleared(profile, l.id)).length;
      const nodes = lv.map((l) => {
        const [x, y] = pos[l.id], isOpen = levelOpen(profile, l.id), done = cleared(profile, l.id);
        const state = !isOpen ? "locked" : l.id === cur ? "current" : done ? "done" : "open";
        const main2 = l.kind === "level" || l.kind === "boss";
        const mon = main2 ? levelMonster(l) : null;
        return `<button class="node ${l.kind} ${state}" style="left:${x}%;top:${y}px" data-act="level" data-id="${l.id}" aria-label="${l.kind === "level" ? "Level " + l.id : l.label + " " + l.id}${isOpen ? "" : " (locked)"}">
        ${l.id === cur ? `<span class="marker"><span data-portrait="${ownedHeroes(profile).includes("captain") ? "captain" : "squire"}" data-size="44"></span><em>You</em></span>` : ""}
        ${l.kind === "boss" ? '<span class="ribbon">BOSS</span>' : ""}
        <span class="disc">${mon ? `<canvas data-mon="${mon.type}" data-boss="${mon.boss ? 1 : 0}" data-locked="${isOpen ? 0 : 1}"></canvas>` : nodeIcon(l.kind)}
          ${!isOpen ? '<i class="lock"></i>' : ""}${main2 ? `<b class="num">${l.id}</b>` : ""}</span>
        ${main2 ? state === "current" ? '<span class="play">PLAY</span>' : starsRow(starsOf(profile, l.id)) : `<small class="nl">${l.label}</small>`}
      </button>`;
      }).join("");
      const pair = CHAPTER_BOARDS[c];
      return `<section class="chapter ${open ? "" : "locked"}" id="ch${c}" data-ch="${c}" data-name="${m.name}" data-done="${doneCount}" style="--bg1:url(${asset(`assets/maps/${pair[0]}.jpg`)});--bg2:url(${asset(`assets/maps/${pair[1]}.jpg`)})">
      <header class="chead">
        <img src="${asset(`assets/maps/${pair[0]}.jpg`)}" alt="" aria-hidden="true">
        <div><small>Chapter ${c + 1}</small><h3>${m.name}</h3>
          <p class="small">${m.traits}</p>
          <p class="small">${starsRow(1, 1)} <b>${st}/${MAX_STARS_PER_CHAPTER}</b> \xB7 ${doneCount}/8 levels${open ? "" : ` \xB7 <b>Locked:</b> beat ${c}-8 and collect ${STAR_GATE[c]} \u2605 (you have ${totalStars(profile)})`}</p></div>
      </header>
      <div class="road" style="height:${H2}px">
        <svg class="path" viewBox="0 0 100 ${H2}" preserveAspectRatio="none" aria-hidden="true">
          <path d="${all}" class="bed"/><path d="${all}" class="track"/><path d="${lit}" class="litpath"/>${branches}
        </svg>
        ${nodes}
      </div>
    </section>`;
    }).reverse().join("")}</div>`;
  }
  function levelSheet(id) {
    const L = LEVEL_BY_ID[id], m = MAP_BY_ID[L.mapId], isOpen = levelOpen(profile, id), done = cleared(profile, id);
    const kindText = {
      level: `Survive <b>${L.waves} waves</b>${L.waves >= 5 ? ` \xB7 ${Math.floor(L.waves / 5)} boss${L.waves >= 10 ? "es" : ""}` : ""}`,
      boss: `Chapter boss: survive <b>${L.waves} waves</b> and <b>3 bosses</b>`,
      treasure: `Treasure hunt: <b>${L.waves} waves</b> full of elite monsters. Every elite drops gems`,
      elite: `Elite challenge: <b>${L.waves} waves</b>, monsters +25% HP. Bigger gem drops`,
      endless: "Endless: survive as long as you can. Your best score is kept"
    };
    const st = starsOf(profile, id);
    const objectives2 = L.kind === "level" || L.kind === "boss" ? `<ul class="obj">
      <li class="${st >= 1 ? "got" : ""}">\u2605 Clear the level</li>
      <li class="${st >= 2 ? "got" : ""}">\u2605 Never more than 50 monsters on the road</li>
      <li class="${st >= 3 ? "got" : ""}">\u2605 ${BONUS_TEXT[L.bonus]}</li></ul>` : "";
    const best = profile.endless[id];
    const reward = L.reward ? `<div class="reward"><span data-portrait="${L.reward}" data-size="44" data-locked="${ownedHeroes(profile).includes(L.reward) ? 0 : 1}"></span>
      <div><small>First clear reward</small><b>${HERO_BY_ID[L.reward].name}</b> ${rarityTag(HERO_BY_ID[L.reward].rarity)}${done ? ' <span class="ok">Claimed</span>' : ""}</div></div>` : L.kind === "boss" ? `<div class="reward">${GEM}<div><small>First clear reward</small><b>Gem pile +${GEM_PILE}</b>${done ? ' <span class="ok">Claimed</span>' : ""}</div></div>` : "";
    openModal(`<h2>${L.kind === "level" ? `Level ${L.id}` : L.kind === "boss" ? `Boss level ${L.id}` : L.annih ? "After Annihilation" : `${L.label} \xB7 Chapter ${L.chapter + 1}`}</h2>
    <p class="lead">${L.annih ? "After Annihilation \xB7 Endless hard mode: every wave mixes 2 infected races, a mid boss comes every 5 waves and a dragon every 10. Monsters are about 20% tougher than normal Endless at first, 30% by wave 30 and 50% from wave 50. <b>Upgrade your heroes</b> and save luck stones for lucky pulls." : `${m.name} \xB7 ${kindText[L.kind]}`}</p>
    ${objectives2}
    ${reward}
    ${isOpen && profile.tutorialDone ? `<h3>Team</h3>${teamStrip(id)}` : ""}
    <h3>${GEM} Gems</h3>
    <p class="small dim">Elite monsters (golden glow) ${L.kind === "treasure" ? "always" : `${Math.round(DROP.eliteDropChance * L.dropBoost * 100)}% of the time`} drop gems; bosses always do. ${L.kind === "endless" ? "" : `Winning opens a chest: about <b>${chestGems(L, true)}</b> ${GEM} on the first clear, <b>${chestGems(L, false)}</b> ${GEM} on a replay.`}</p>
    ${best ? `<p class="small">Best: wave ${best.wave} \xB7 score ${best.score}</p>` : ""}
    <div class="row">${isOpen ? `<button class="big" data-act="play" data-id="${id}">${done ? "Play again" : "Play"}</button>` : "<button disabled>Locked</button>"}<button data-act="close">Close</button></div>`);
  }
  function teamStrip(id) {
    const team = teamOf(profile);
    return `<div class="teamrow"><div class="teamfaces">${team.map((h) => `<span data-portrait="${h}" data-size="42"></span>`).join("")}</div>
    <button class="teamedit" data-act="team" data-id="${id ?? ""}">Edit team</button></div>
    <p class="small">${rarityTag(4)} ${(() => {
      const m = teamMythics(team);
      return m.length ? m.map((x) => `<b>${HERO_BY_ID[x].name}</b>`).join(", ") : '<span class="dim">No Mythic ready: tap Edit team to pick one</span>';
    })()}</p>`;
  }
  function teamModal(back) {
    const team = pickedTeam(profile), owned = ownedHeroes(profile);
    const rows = [3, 2, 1, 0].map((r) => {
      const list = HEROES.filter((h) => h.rarity === r && owned.includes(h.id));
      if (!list.length) return "";
      const n = team.filter((id) => HERO_BY_ID[id].rarity === r).length, max = Math.min(TEAM_SIZE[r], list.length), full = n >= max;
      const note = n === 0 ? "none picked: your strongest are used" : full ? "full: tap a picked hero to remove it" : "tap to add or remove";
      return `<h3>${rarityTag(r)} <span class="small dim">${n}/${max} \xB7 ${note}</span></h3>
      <div class="tgrid">${list.map((h) => `<button class="tpick ${team.includes(h.id) ? "on" : full ? "full" : ""}" data-act="teamtoggle" data-id="${h.id}" data-back="${back ?? ""}" style="--rc:${RARITIES[r].color}">
        <span data-portrait="${h.id}" data-size="44"></span><small>${h.name}</small></button>`).join("")}</div>`;
    }).join("");
    const mcards = RECIPES.map((rc) => {
      const have = rc.needs.filter((id) => team.includes(id)).length, ready = have === rc.needs.length;
      const locked = rc.needs.filter((id) => !owned.includes(id));
      const status = locked.length ? `Locked: ${locked.map((id) => HERO_BY_ID[id].name).join(", ")}` : ready ? "Ready to craft" : `${have}/3 in team \xB7 tap to add`;
      return `<button class="mpick ${ready ? "on" : ""} ${locked.length ? "lock" : ""}" data-act="teammythic" data-id="${rc.mythic}" data-back="${back ?? ""}">
        <span data-portrait="${rc.mythic}" data-size="46" data-locked="${owned.includes(rc.mythic) || profile.crafted.includes(rc.mythic) ? 0 : 1}"></span>
        <span class="mtxt"><b>${HERO_BY_ID[rc.mythic].name}</b>
        <span class="mneeds">${rc.needs.map((id) => `<span class="mneed ${team.includes(id) ? "in" : ""}"><span data-portrait="${id}" data-size="24" data-locked="${owned.includes(id) ? 0 : 1}"></span></span>`).join("")}</span>
        <small>${status}</small></span></button>`;
    }).join("");
    openModal(`<h2>Team</h2>
    <p class="lead">Summons and merges only give heroes from your team. Empty slots are filled with your strongest heroes when the run starts. Up to ${TEAM_SIZE[0]} Common, ${TEAM_SIZE[1]} Rare, ${TEAM_SIZE[2]} Epic and ${TEAM_SIZE[3]} Legendary.</p>
    <h3>${rarityTag(4)} <span class="small dim">tap one to put its 3 heroes in your team</span></h3>
    <div class="mgrid">${mcards}</div>
    ${rows}
    <div class="row"><button data-act="teamauto" data-back="${back ?? ""}">Strongest team</button><button class="big" data-act="teamdone" data-back="${back ?? ""}">Done</button></div>`);
  }
  // put a Mythic's 3 heroes in the team (making room in full rarities), or take them out if it is ready
  function teamMythic(mid) {
    const rc = RECIPES.find((x) => x.mythic === mid), owned = ownedHeroes(profile);
    if (!rc || rc.needs.some((id) => !owned.includes(id))) return;
    let team = pickedTeam(profile);
    if (rc.needs.every((id) => team.includes(id))) {
      profile.team = team.filter((id) => !rc.needs.includes(id));
      saveProfile(profile);
      return;
    }
    // heroes that complete another Mythic are kept if possible
    const keep = new Set(RECIPES.filter((x) => x !== rc && x.needs.every((id) => team.includes(id))).flatMap((x) => x.needs));
    for (const id of rc.needs) {
      if (team.includes(id)) continue;
      const r = HERO_BY_ID[id].rarity, same = team.filter((x) => HERO_BY_ID[x].rarity === r);
      if (same.length >= TEAM_SIZE[r]) {
        const out = same.find((x) => !rc.needs.includes(x) && !keep.has(x)) ?? same.find((x) => !rc.needs.includes(x));
        if (!out) continue;
        team = team.filter((x) => x !== out);
      }
      team.push(id);
    }
    profile.team = team;
    saveProfile(profile);
  }
  function teamToggle(id) {
    const r = HERO_BY_ID[id].rarity;
    let team = pickedTeam(profile);
    if (team.includes(id)) team = team.filter((x) => x !== id);
    else if (team.filter((x) => HERO_BY_ID[x].rarity === r).length < TEAM_SIZE[r]) team.push(id);
    else return;
    profile.team = team;
    saveProfile(profile);
  }
  function heroesHtml() {
    // your heroes first (strongest first, to upgrade), then the ones still locked, cheapest first
    const owned = HEROES.filter((h) => isUnlocked(profile, h.id)).sort((a, b) => b.rarity - a.rarity || (profile.heroLv[b.id] || 0) - (profile.heroLv[a.id] || 0));
    const locked = HEROES.filter((h) => !isUnlocked(profile, h.id)).sort((a, b) => a.rarity - b.rarity);
    const groups = [{ title: `Your heroes <span class="small dim">${owned.length}/${HEROES.length}</span>`, list: owned }];
    for (const r of [1, 2, 3, 4]) {
      const list = locked.filter((h) => h.rarity === r);
      if (list.length) groups.push({ title: `To unlock \xB7 ${rarityTag(r)} <span class="small dim">${r < 4 ? `${GEM} ${UNLOCK_GEMS[r]} each` : "craft once in a run first"}</span>`, list });
    }
    const rows = groups.map(({ title, list }) => {
      return `<h3>${title}</h3>
    <div class="hgrid">${list.map((h) => {
        const own = isUnlocked(profile, h.id), lv = profile.heroLv[h.id] || 0;
        const rc = recipeFor(h.id);
        let body2 = "";
        if (own) {
          const lc = levelCost(h.id, lv), ok = lv < HERO_LEVEL_MAX && canPay(profile, lc);
          body2 = `<span class="small dim">${h.role} \xB7 Lv ${lv}/${HERO_LEVEL_MAX}</span>
          <span class="small skl">${h.skill.name}: ${h.skill.desc}</span>
          <span class="small lvdmg">Damage <b>${fmt(h.dmg * (1 + HERO_LEVEL_BONUS * lv))}</b>${lv < HERO_LEVEL_MAX ? ` \u2192 ${fmt(h.dmg * (1 + HERO_LEVEL_BONUS * (lv + 1)))}` : ""} \xB7 Speed <b>${+(h.rate * (1 + HERO_LEVEL_SPEED * lv)).toFixed(2)}</b>${lv < HERO_LEVEL_MAX ? ` \u2192 ${+(h.rate * (1 + HERO_LEVEL_SPEED * (lv + 1))).toFixed(2)}` : ""}/s</span>
          <button class="lvl" data-act="lvl" data-id="${h.id}" ${ok ? "" : "disabled"}>${lv >= HERO_LEVEL_MAX ? "Max level" : `Upgrade Lv ${lv} \u2192 ${lv + 1} \xB7 ${costHtml(lc)}`}</button>`;
        } else if (rc && !profile.crafted.includes(h.id)) {
          body2 = `<span class="small dim">Craft it once in a run: ${rc.needs.map((n) => HERO_BY_ID[n].name).join(" + ")}. Then unlock it for ${GEM} ${UNLOCK_GEMS[4]}.</span>`;
        } else {
          const c = unlockCost(h.id), ok = canUnlock(profile, h.id);
          const lvlReward = LEVELS.find((l) => l.reward === h.id);
          body2 = `<span class="small dim">${h.role}${lvlReward ? ` \xB7 free for clearing ${lvlReward.id}` : ""}</span>
          <button class="unlock" data-act="unlock" data-id="${h.id}" ${ok ? "" : "disabled"}>Unlock \xB7 ${costHtml(c)}</button>`;
        }
        return `<div class="hcard ${own ? "" : "locked"}" style="--rc:${RARITIES[h.rarity].color}">
        <span class="hpic" data-portrait="${h.id}" data-size="92" data-locked="${own ? 0 : 1}"></span>
        <b>${h.name}</b> <span>${own ? rarityTag(h.rarity) + " " : ""}${facTag(h.id)}</span>${body2}
      </div>`;
      }).join("")}</div>`;
    }).join("");
    return `<div class="pad"><h3>Your team</h3>${teamStrip()}</div><div class="pad gemguide"><b>${GEM} ${fmtGems(profile.gems)} gems</b><span class="small">Win levels, beat bosses and elites to earn gems. Spend them here: <b>unlock</b> a hero (${RARITIES.slice(1, 4).map((r, i) => `${r.name} ${UNLOCK_GEMS[i + 1]}`).join(" \xB7 ")}) or <b>upgrade</b> one (+${HERO_LEVEL_BONUS * 100}% damage, +${HERO_LEVEL_SPEED * 100}% speed per level, up to Lv ${HERO_LEVEL_MAX}).</span></div>
  <p class="small pad dim">Factions: 3+ heroes of one faction on the board switch on its bonus. ${facTag("acolyte")} ${FACTIONS.necro.bonus}. ${facTag("paladin")} ${FACTIONS.holy.bonus}. ${facTag("ninja")} ${FACTIONS.wild.bonus}.</p>${rows}`;
  }
  function scoresHtml() {
    const rows = MAPS.map((m, c) => {
      const e = profile.endless[`${c + 1}-X`];
      const done = chapterLevels(c).filter((l) => (l.kind === "level" || l.kind === "boss") && cleared(profile, l.id)).length;
      return `<tr><td>${c + 1}. ${m.name}</td><td>\u2605 ${chapterStars(profile, c)}/${MAX_STARS_PER_CHAPTER}</td><td>${done}/8</td><td>${e ? `w${e.wave} \xB7 ${e.score}` : "\u2013"}</td></tr>`;
    }).join("");
    const runs = profile.runs.length ? profile.runs.map((r, i) => `<tr><td>${i + 1}</td><td>${r.level === "ANH" ? "After Annihilation" : LEVEL_BY_ID[r.level]?.label === r.level ? r.level : `${LEVEL_BY_ID[r.level]?.label ?? ""} ${r.level}`}</td><td>${r.wave}</td><td><b>${r.score}</b></td><td>${r.won ? "Won" : "Lost"}</td></tr>`).join("") : `<tr><td colspan="5" class="dim">No runs yet.</td></tr>`;
    return `<div class="pad">
    <div class="stats">
      <span>\u2605 <b>${totalStars(profile)}</b> stars</span><span><b>${profile.totalRuns}</b> runs</span><span><b>${profile.totalKills}</b> monsters</span>
    </div>
    <h3>Chapters</h3>
    <table class="tbl"><thead><tr><th>Chapter</th><th>Stars</th><th>Levels</th><th>Endless best</th></tr></thead><tbody>${rows}</tbody></table>
    <h3>Top 10 runs</h3>
    <table class="tbl"><thead><tr><th>#</th><th>Level</th><th>Wave</th><th>Score</th><th>Result</th></tr></thead><tbody>${runs}</tbody></table>
    <p class="small dim">Score = (wave + level difficulty) \xD7 100 \xD7 the chapter's multiplier + monsters defeated.</p>
  </div>`;
  }
  var confirmReset = false;
  function settingsHtml(inRun) {
    const pct = (v2) => Math.round(v2 * 100);
    const seg = (act, cur, opts) => `<div class="seg" role="group">${opts.map(([v2, l]) => `<button data-act="${act}" data-v="${v2}" aria-pressed="${String(v2) === String(cur)}">${l}</button>`).join("")}</div>`;
    return `<div class="settings pad">
    <section><h3>Sound</h3>
      <label class="srow"><span>Sound</span><input type="checkbox" id="set-sound" data-set="sound" ${settings.sound ? "checked" : ""}></label>
      <label class="srow"><span>Music volume <b id="v-music">${pct(settings.music)}%</b></span><input type="range" id="set-music" data-set="music" min="0" max="100" value="${pct(settings.music)}"></label>
      <label class="srow"><span>Effects volume <b id="v-sfx">${pct(settings.sfx)}%</b></span><input type="range" id="set-sfx" data-set="sfx" min="0" max="100" value="${pct(settings.sfx)}"></label>
    </section>
    <section><h3>Graphics</h3>
      <div class="srow col"><span>Effects quality</span>${seg("setfx", settings.fx, [["high", "High"], ["low", "Low"]])}
        <small class="dim">Low turns off glows and background particles and draws at 30 fps. Smoother and cooler on older phones.</small></div>
      <label class="srow"><span>Damage numbers</span><input type="checkbox" id="set-numbers" data-set="numbers" ${settings.numbers ? "checked" : ""}></label>
      <label class="srow"><span>Cinematic moments<br><small class="dim">Summon reveals, skill cut-ins and boss entrances</small></span><input type="checkbox" id="set-cinematic" data-set="cinematic" ${settings.cinematic ? "checked" : ""}></label>
      <label class="srow"><span>Screen shake</span><input type="checkbox" id="set-shake" data-set="shake" ${settings.shake ? "checked" : ""}></label>
    </section>
    <section><h3>Gameplay</h3>
      <div class="srow col"><span>Default game speed</span>${seg("setspeed", settings.speed, [[1, "1\xD7"], [1.5, "1.5\xD7"], [2, "2\xD7"], [3, "3\xD7"]])}</div>
      <div class="srow"><span>Tutorial ${profile.tutorialDone ? "" : '<small class="dim">(plays on level 1-1)</small>'}</span>
        <button data-act="replaytut" ${profile.tutorialDone ? "" : "disabled"}>Replay tutorial</button></div>
    </section>
    ${inRun ? "" : `<section class="tester"><h3>Tester</h3>
      <div class="srow"><span>Tester mode<br><small class="dim">Opens every level, map, hero and bestiary monster, with lots of gems, so you can test anything. Uses a separate save: your real progress is kept and comes back when you turn it off.</small></span>
        <button data-act="settester" aria-pressed="${testerMode}" class="${testerMode ? "on" : ""}">${testerMode ? "On" : "Off"}</button></div>
      ${testerMode ? '<div class="srow"><span>Reset tester save<br><small class="dim">Back to everything unlocked with lots of gems.</small></span><button data-act="resettester">Reset</button></div>' : ""}
    </section>`}
    ${inRun ? '<div class="row"><button class="big" data-act="close">Back to game</button></div>' : `<section class="danger-zone"><h3>Progress${testerMode ? " (tester save)" : ""}</h3>
      ${confirmReset ? `<p>This deletes all heroes, maps, gems, levels and scores. It can't be undone.</p>
           <div class="row"><button data-act="resetno">Cancel</button><button class="danger" data-act="resetyes">Yes, delete everything</button></div>` : `<div class="srow"><span>Reset progress<br><small class="dim">Settings are kept.</small></span><button class="danger" data-act="reset">Reset\u2026</button></div>`}
    </section>`}
  </div>`;
  }
  function onSettingInput(el) {
    const k = el.dataset.set;
    if (k === "sound" || k === "numbers" || k === "cinematic" || k === "shake") settings[k] = el.checked;
    if (k === "music" || k === "sfx") {
      settings[k] = Number(el.value) / 100;
      const lab = document.getElementById("v-" + k);
      if (lab) lab.textContent = el.value + "%";
    }
    saveSettings(settings);
    applySettings();
    if (k === "sfx" || k === "sound") play("coin");
  }
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (el.dataset?.set) onSettingInput(el);
  });
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el.dataset?.set && el.type === "checkbox") onSettingInput(el);
  });
  function settingsAction(act, v2, rerender) {
    if (act === "setfx") {
      settings.fx = v2;
    } else if (act === "setspeed") {
      settings.speed = Number(v2);
    } else if (act === "replaytut") {
      profile.tutorialDone = false;
      saveProfile(profile);
    } else if (act === "settester") {
      settings.tester = !testerMode;
      testerMode = settings.tester;
      profile = loadProfile();
      confirmReset = false;
      play("unlock");
    } else if (act === "resettester") {
      if (!testerMode) return false;
      profile = resetProfile();
      play("coin");
    } else if (act === "reset") {
      confirmReset = true;
    } else if (act === "resetno") {
      confirmReset = false;
    } else if (act === "resetyes") {
      profile = resetProfile();
      confirmReset = false;
      play("fail");
    } else return false;
    saveSettings(settings);
    applySettings();
    rerender();
    return true;
  }
  function helpHtml() {
    return `<ul class="how pad">
    <li><b>Summon</b> costs gold and gives a random hero you own. Odds: Common 70%, Rare 24.5%, Epic 5%, Legendary 0.5%.</li>
    <li><b>3 of the same hero</b> on a tile merge into a random hero one rarity higher. Drag a hero onto the same hero to stack it.</li>
    <li><b>Team:</b> before a level, pick up to 4 Common, 5 Rare, 5 Epic and 4 Legendary heroes (empty slots are filled with your strongest). Summons and merges only give team heroes, and a Mythic needs its 3 heroes in the team.</li>
    <li><b>Boss moves:</b> every boss casts a move every 10 s or so. When hero cells show an effect icon (stun, burn, blind or drain), drag your heroes away before the ring closes in. Stunning the boss during the warning interrupts its move.</li>
    <li>Each hero's <b>blue bar</b> fills as it attacks. When it's full, the hero casts its own skill.</li>
    <li>You lose when ${CFG.maxWeight} monsters are on the road (a boss counts as 20), <b>or</b> if a boss is still alive when the next one is due. Watch the boss timer.</li>
    <li><b>Roadmap:</b> beat a level to open the next. Each chapter ends with a boss level, and opening a new chapter also needs enough stars. Side paths hold <b>Treasure</b> levels (farming), <b>Elite</b> levels (bigger gem drops) and <b>Endless</b> mode.</li>
    <li><b>Stars:</b> \u2605 clear the level, \u2605 never more than 50 monsters on the road, \u2605 meet the level's bonus goal.</li>
    <li><b>Gems</b> are the one currency. Golden elite monsters and bosses drop them, and winning opens a chest (bigger on the first clear). Later chapters pay more. You keep drops even if you lose.</li>
    <li>Spend gems in <b>Heroes</b> (or tap <b>Upgrade</b> on the home screen): <b>unlock</b> a hero for ${UNLOCK_GEMS.slice(1, 4).join(" / ")} gems (Rare / Epic / Legendary), or <b>upgrade</b> one for +${HERO_LEVEL_BONUS * 100}% damage and +${HERO_LEVEL_SPEED * 100}% speed per level, up to Lv ${HERO_LEVEL_MAX}. A Mythic must be crafted once in a run first, then unlocks for ${UNLOCK_GEMS[4]} gems.</li>
    <li><b>Mythic heroes</b> can't be summoned. Put the 3 ingredients of a recipe on the board and craft it from the Mythic button.</li>
    <li><b>Factions:</b> 3+ Necro heroes on the board make slain monsters burst into soul fire that hurts the monsters around them. 3+ Holy heroes give every hero +20% damage to bosses. 3+ Wild heroes (the creatures) give every hero +15% attack speed.</li>
    <li><b>Special monsters:</b> from the middle of a chapter, each wave brings one trait. <b>Shielded</b>: a bubble blocks 2 hits. <b>Flying</b>: area attacks deal half damage. <b>Steadfast</b>: can't be slowed, stuns are halved. <b>Splitter</b>: splits in 2 when it dies.</li>
  </ul>`;
  }
  screen.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const act = b.dataset.act;
    if (settingsAction(act, b.dataset.v, () => showScreenKeepScroll("settings"))) return;
    if (act === "settings") {
      confirmReset = false;
      showScreen("settings");
    }
    if (act === "home" || act === "bestiary" || act === "roadmap" || act === "heroes" || act === "scores" || act === "help") showScreen(act);
    if (act === "upgrade") {
      closeModal();
      // the heroes screen, scrolled to the first hero you can unlock or upgrade right now
      showScreen("heroes");
      const go = screen.querySelector(".hcard button.lvl:not([disabled]), .hcard button.unlock:not([disabled])");
      go?.closest(".hcard")?.scrollIntoView({ block: "center" });
    }
    if (act === "lvl" && levelUp(profile, b.dataset.id)) showScreenKeepScroll("heroes");
    if (act === "unlock" && unlockHero(profile, b.dataset.id)) {
      play("unlock");
      showScreenKeepScroll("heroes");
    }
    if (act === "level") levelSheet(b.dataset.id);
    if (act === "bf") showScreen("bf");
    if (act === "bfgo") bfStart(+b.dataset.gi);
    if (act === "team") teamModal("");
    if (act === "jumpch") {
      const el = screen.querySelector("#ch" + b.dataset.ch);
      if (el) {
        const head = screen.querySelector(".rmhead"), hb = head ? head.getBoundingClientRect().bottom - screen.getBoundingClientRect().top : 120;
        screen.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top - screen.getBoundingClientRect().top + screen.scrollTop - hb - 8), behavior: "smooth" });
      }
    }
  });
  function showScreenKeepScroll(name) {
    const y = screen.scrollTop;
    showScreen(name);
    screen.scrollTop = y;
  }
  function startRun(levelId) {
    const L = LEVEL_BY_ID[levelId];
    for (const e of CORR_CACHE.values()) for (const bm of [...e.back, ...e.vein]) bm?.close?.();
    CORR_CACHE.clear();
    s = newGame({ levelId, pool: teamOf(profile), heroLv: profile.heroLv, best: profile.endless[levelId]?.wave ?? 0, pity: profile.pity, corePity: profile.corePity });
    s.started = true;
    queueFit();
    mode = "run";
    paused = false;
    speed = settings.speed;
    $("speed").textContent = `${speed}\xD7`;
    playMusic(L.mapId);
    juice.reset();
    setBackdrop({ ruins: "meadow", flora: "meadow", aqua: "frost", celestial: "frost", sand: "ember", forge: "ember", clock: "ember", crystal: "void", shadow: "void", astral: "void", wasteland: "void" }[s.board] ?? L.mapId);
    wtKey = "";
    objKey = "";
    $("mapbg").style.backgroundImage = `url(${asset(`assets/maps/${s.board}.jpg`)})`;
    $("mapbg").classList.add("on");
    $("board").classList.add("painted");
    $("app").dataset.board = s.board;
    if (levelId === "1-1" && !profile.tutorialDone) startTutorial();
    else endTutorialUi();
    view.selected = -1;
    hidePanel();
    closeModal();
    screen.hidden = true;
    stopScene(homeScene);
    homeScene = null;
    wasOver = false;
    facKey = "";
  }
  var lastResult = null;
  function endRun() {
    lastResult = finishRun(profile, s);
    play(s.won ? "clear" : "lose");
    endTutorialUi();
    resultsModal();
  }
  var downCell = -1;
  var downX = 0;
  var downY = 0;
  var moved = false;
  var lastTap = { cell: -1, at: 0 };
  function toLogical(e) {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * BW / r.width, y: (e.clientY - r.top) * BH / r.height };
  }
  canvas.addEventListener("pointerdown", (e) => {
    if (juice.busy()) {
      juice.skip();
      downCell = -1;
      return;
    }
    const p = toLogical(e);
    downCell = cellAt(p.x, p.y);
    downX = p.x;
    downY = p.y;
    moved = false;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    const p = toLogical(e);
    if (downCell >= 0 && s.cells[downCell].units.length && !moved && Math.hypot(p.x - downX, p.y - downY) > 8) {
      moved = true;
      view.dragFrom = downCell;
      view.selected = -1;
      hidePanel();
    }
    if (view.dragFrom >= 0) {
      view.dragX = p.x;
      view.dragY = p.y;
      view.hover = cellAt(p.x, p.y);
    }
  });
  canvas.addEventListener("pointerup", (e) => {
    const p = toLogical(e);
    if (view.dragFrom >= 0) {
      const to = cellAt(p.x, p.y);
      if (to >= 0) {
        dropCell(s, view.dragFrom, to);
        view.selected = to;
        showPanel();
      }
      view.dragFrom = -1;
      view.hover = -1;
    } else if (!moved) {
      const i = cellAt(p.x, p.y), now = performance.now();
      if (i >= 0 && s.cells[i].units.length) {
        if (lastTap.cell === i && now - lastTap.at < 380) {
          lastTap = { cell: -1, at: 0 };
          if (canMerge(s, i)) {
            merge(s, i);
            view.selected = -1;
            hidePanel();
          } else {
            toast(s, mergeBlock(s, i));
            showPanel();
          }
        } else {
          lastTap = { cell: i, at: now };
          view.selected = i;
          showPanel();
        }
      } else {
        lastTap = { cell: -1, at: 0 };
        view.selected = -1;
        hidePanel();
      }
    }
    downCell = -1;
  });
  canvas.addEventListener("pointercancel", () => {
    view.dragFrom = -1;
    view.hover = -1;
    downCell = -1;
  });
  var panel = $("panel");
  var sellArm = null;
  var panelKey = "";
  var panelTimer = 0;
  var PANEL_IDLE_MS = 3e3;
  function armPanelTimer() {
    clearTimeout(panelTimer);
    panelTimer = window.setTimeout(() => {
      if (tut && tut.step === 4) return armPanelTimer();
      view.selected = -1;
      hidePanel();
    }, PANEL_IDLE_MS);
  }
  function showPanel() {
    panel.hidden = false;
    panelKey = "";
    refreshPanel();
    armPanelTimer();
  }
  function hidePanel() {
    panel.hidden = true;
    panelKey = "";
    clearTimeout(panelTimer);
  }
  function refreshPanel() {
    if (panel.hidden) return;
    const i = view.selected;
    const cell = s.cells[i];
    if (i < 0 || !cell || !cell.units.length) {
      view.selected = -1;
      hidePanel();
      return;
    }
    const d = HERO_BY_ID[cell.units[0].hero];
    const armed = !!sellArm && sellArm.cell === i;
    const key = `${i}:${d.id}:${cell.units.length}:${s.upg.join()}:${armed}`;
    if (key === panelKey) return;
    panelKey = key;
    const mult = dmgMult(s, d);
    panel.innerHTML = `
    <div class="pp"></div>
    <div class="pinfo">
      <div class="pname">${d.name} ${rarityTag(d.rarity)} ${facTag(d.id)}</div>
      ${(s.heroLv[d.id] || 0) > 0 ? `<div class="plv">Lv ${s.heroLv[d.id]}/${HERO_LEVEL_MAX} \xB7 +${Math.round(HERO_LEVEL_BONUS * 100 * s.heroLv[d.id])}% damage \xB7 +${Math.round(HERO_LEVEL_SPEED * 100 * s.heroLv[d.id])}% speed</div>` : `<div class="plv dim">Lv 0 \xB7 level up in Heroes for more damage and speed</div>`}
      <div class="pstats">${cell.units.length}/${MAX_STACK} \xB7 DMG ${fmt(d.dmg * mult)} \xB7 ${+rateOf(s, d).toFixed(2)}/s \xB7 ${special(d)}</div>
      <div class="pskill"><b>${d.skill.name}</b> \xB7 ${d.skill.desc}</div>
    </div>
    <div class="pbtns">
      <button data-act="merge" class="b-merge" ${canMerge(s, i) ? "" : "disabled"}>Merge<small>${cell.units.length}/${MAX_STACK}</small></button>
      <button data-act="sell" class="b-sell ${armed ? "armed" : ""}">${armed ? "Confirm" : "Sell"} <small>+${RARITIES[d.rarity].sell}</small></button>
    </div>`;
    panel.querySelector(".pp").appendChild(portrait(d.id, 44));
  }
  panel.addEventListener("click", (e) => {
    const act = e.target.closest("button")?.dataset.act;
    if (act === "merge") {
      if (merge(s, view.selected) !== null) {
        view.selected = -1;
        hidePanel();
        return;
      }
    }
    if (act === "sell") {
      if (sellArm && sellArm.cell === view.selected && performance.now() < sellArm.until) {
        sell(s, view.selected);
        sellArm = null;
      } else sellArm = { cell: view.selected, until: performance.now() + 2500 };
    }
    panelKey = "";
    refreshPanel();
    if (!panel.hidden) armPanelTimer();
  });
  var modal = $("modal");
  var card = $("card");
  function openModal(html) {
    // every closable window also gets a close cross that stays in the top corner while the list scrolls
    card.innerHTML = (html.includes('data-act="close"') ? '<button class="mclose" data-act="close" aria-label="Close">\u2715</button>' : "") + html;
    card.scrollTop = 0;
    modal.hidden = false;
    fillPortraits(card);
  }
  function closeModal() {
    modal.hidden = true;
    card.innerHTML = "";
  }
  function poolModal() {
    const own = HEROES.filter((h) => s.pool.includes(h.id));
    openModal(`<h2>Heroes in this run</h2>
    <p class="lead">${own.length} of ${HEROES.length} heroes can be summoned. Unlock more by surviving longer on each map.</p>
    <div class="codex">${own.map((h) => `
    <div class="hc" style="--rc:${RARITIES[h.rarity].color}">
      <span data-portrait="${h.id}" data-size="52"></span>
      <div><b>${h.name}</b> ${rarityTag(h.rarity)} ${facTag(h.id)} <span class="small dim">Lv ${s.heroLv[h.id] || 0}</span>
      <div class="small dim">DMG ${fmt(h.dmg * (1 + HERO_LEVEL_BONUS * (s.heroLv[h.id] || 0)))} \xB7 ${+rateOf(s, h).toFixed(2)}/s \xB7 ${special(h)}</div>
      <div class="small skl"><b>${h.skill.name}</b> \xB7 ${h.skill.desc}</div></div>
    </div>`).join("")}</div>
    <div class="row"><button class="big" data-act="close">Back</button></div>`);
  }
  function mythicModal() {
    openModal(`<h2>Mythic recipes</h2>
    <p class="lead">Put one of each ingredient on the board, then craft. One of each is used up.</p>
    ${[...RECIPES].sort((a, b) => recipeReady(s, b.mythic) - recipeReady(s, a.mythic)).map((r) => {
      const m = HERO_BY_ID[r.mythic], ready = recipeReady(s, r.mythic);
      return `<div class="recipe ${ready ? "ready" : ""}">
        <div class="rtop"><span class="rpic" data-portrait="${m.id}" data-size="52"></span>
          <div><b>${m.name}</b> ${rarityTag(4)} ${facTag(m.id)}
          <div class="small skl"><b>${m.skill.name}</b> \xB7 ${m.skill.desc}</div></div></div>
        <div class="ings">${r.needs.map((id) => {
        const on = s.cells.some((c) => c.units.length && c.units[0].hero === id), own = s.pool.includes(id);
        return `<span class="ing ${on ? "on" : ""}"><span data-portrait="${id}" data-size="38" data-locked="${own ? 0 : 1}"></span>
            <small>${own ? HERO_BY_ID[id].name : "Locked"}</small><i>${on ? "\u2713" : ""}</i></span>`;
      }).join('<span class="plus">+</span>')}</div>
        <button class="${ready ? "big" : ""}" data-act="craft" data-id="${r.mythic}" ${ready ? "" : "disabled"}>${ready ? "Craft" : "Missing ingredients"}</button>
      </div>`;
    }).join("")}
    <div class="row"><button data-act="close">Close</button></div>`);
  }
  function luckyModal() {
    openModal(`<h2>Lucky roll</h2><p class="lead">Spend luck stones for a shot at a rare hero. You have <b>${s.stones}</b> ${gem}.</p>
    ${CFG.lucky.map((o, i) => `<button class="opt" data-act="lucky" data-i="${i}" ${s.stones < o.cost ? "disabled" : ""}>
      ${rarityTag(o.rarity)} ${Math.round(o.chance * 100)}% chance <span class="cost">${o.cost} ${gem}</span></button>`).join("")}
    <div class="row"><button data-act="close">Close</button></div>`);
  }
  function upgradeModal() {
    const groups = [{ g: 0, name: "Common & Rare" }, { g: 1, name: "Epic & Legendary" }];
    openModal(`<h2>Upgrades</h2><p class="lead">For this run only: each level adds +${CFG.upgradeBonus * 100}% damage to that group.</p>
    ${groups.map((x) => `<button class="opt" data-act="upg" data-i="${x.g}" ${s.gold < CFG.upgradeCost(s.upg[x.g]) ? "disabled" : ""}>
      ${x.name} \xB7 Lv ${s.upg[x.g]} <span class="cost">${CFG.upgradeCost(s.upg[x.g])} ${coin}</span></button>`).join("")}
    <div class="row"><button data-act="close">Close</button></div>`);
  }
  function pauseModal() {
    const sp = [1, 1.5, 2, 3].map((v2) => `<button data-act="gspeed" data-v="${v2}" aria-pressed="${v2 === speed}">${v2}\xD7</button>`).join("");
    openModal(`<div class="gmenu"><h2>Menu</h2><p class="lead">${s.annih ? "After Annihilation" : `Level ${s.levelId} \xB7 ${BOARDS[s.board].name}`} \xB7 wave ${s.wave}${s.maxWaves ? `/${s.maxWaves}` : ""} \xB7 ${paused ? "game paused" : "game running"}</p>
    <span class="k">GAME SPEED</span><div class="mspeed" role="group" aria-label="Game speed">${sp}</div>
    <div class="col"><button class="big ptoggle" data-act="togglepause" aria-pressed="${paused}">${paused ? "\u25B6 Resume" : "\u275A\u275A Pause"}</button><button data-act="close">${paused ? "Close (stay paused)" : "Back to game"}</button><button data-act="runsettings">Settings</button><button class="quit" data-act="quit">Quit level</button></div></div>`);
  }
  function quitConfirm() {
    openModal(`<h2>Quit this run?</h2><p class="lead">You keep the gems dropped so far. The level counts as lost.</p>
    <div class="row"><button data-act="close">Keep playing</button><button class="danger" data-act="endnow">Quit</button></div>`);
  }
  function resultsModal() {
    const r = lastResult, L = LEVEL_BY_ID[s.levelId], m = MAP_BY_ID[s.mapId];
    const why = s.loseReason === "boss" ? "A boss was still alive when the next one was due." : s.loseReason === "road" ? `${CFG.maxWeight} monsters reached the road.` : "";
    const title = L.kind === "endless" ? "Run over" : s.won ? "Victory!" : s.loseReason === "boss" ? "Overrun by bosses" : "The road has fallen";
    const loot = s.loot.gems, chest = r.chest;
    const objectives2 = L.kind === "level" || L.kind === "boss" ? ["Clear the level", "Never more than 50 monsters", BONUS_TEXT[L.bonus]] : [];
    const next = LEVELS.find((l) => l.after === L.id && (l.kind === "level" || l.kind === "boss")) ?? (L.kind === "boss" ? LEVEL_BY_ID[`${L.chapter + 2}-1`] : void 0);
    const nextOpen = next && levelOpen(profile, next.id);
    openModal(`<h1>${title}</h1>
    ${why && !s.won ? `<p class="small dim">${why}</p>` : ""}
    <p class="lead">${L.annih ? "After Annihilation" : `${L.kind === "level" || L.kind === "boss" ? `Level ${L.id}` : `${L.label} ${L.id}`} \xB7 ${m.name}`} \xB7 wave ${s.wave}${s.maxWaves ? `/${s.maxWaves}` : ""} \xB7 ${s.kills} monsters</p>
    ${objectives2.length ? `<div class="bigstars">${r.stars.map((on, i) => `<i class="${on ? "on" : ""}" style="animation-delay:${0.15 + i * 0.25}s">\u2605</i>`).join("")}</div>
      <ul class="obj">${objectives2.map((o, i) => `<li class="${r.stars[i] ? "got" : ""}">${o}</li>`).join("")}</ul>` : ""}
    ${L.kind === "endless" ? `<div class="stats"><span>Score <b>${r.score}</b>${r.newBest ? ' <span class="ok">New best</span>' : ""}</span></div>` : ""}
    ${loot || chest ? `<h3>Gems earned</h3><div class="lootrow">${loot ? `<span>${GEM}<b>${loot}</b> <small>drops${s.won ? "" : " (kept)"}</small></span>` : ""}${chest ? `<span>${GEM}<b>${chest}</b> <small>${r.firstClear ? "first clear chest" : "chest"}</small></span>` : ""}<span class="tot">Total&nbsp;<b>${fmtGems(profile.gems)}</b></span></div>` : ""}
    ${r.heroReward ? `<h3>New hero!</h3><div class="unl"><span class="u"><span data-portrait="${r.heroReward}" data-size="56"></span><small>${HERO_BY_ID[r.heroReward].name}</small></span></div>` : ""}
    <div class="row">${s.won && nextOpen ? `<button class="big" data-act="next" data-id="${next.id}">Continue \u2192 ${next.id}</button>` : ""}
      <button class="${s.won && nextOpen ? "" : "big"}" data-act="retry">Retry</button>${s.won && nextOpen ? "" : '<button data-act="toroad">Roadmap</button>'}<button data-act="toheroes">Heroes</button></div>`);
  }
  modal.addEventListener("click", (e) => {
    if (e.target === modal && card.querySelector(".mclose")) {
      closeModal();
      return;
    }
    const b = e.target.closest("button");
    if (!b) return;
    const act = b.dataset.act, i = Number(b.dataset.i);
    if (act === "gspeed") {
      speed = Number(b.dataset.v);
      $("speed").textContent = `${speed}\xD7`;
      pauseModal();
      return;
    }
    if (act === "togglepause") {
      setPaused(!paused);
      closeModal();
      return;
    }
    if (act === "runsettings") {
      openModal(`<h2>Settings</h2>${settingsHtml(true)}`);
      return;
    }
    if (settingsAction(act, b.dataset.v, () => openModal(`<h2>Settings</h2>${settingsHtml(true)}`))) return;
    if (act === "close") closeModal();
    if (act === "lucky") {
      luckyRoll(s, i);
      luckyModal();
    }
    if (act === "craft") {
      if (craft(s, b.dataset.id)) closeModal();
      else mythicModal();
    }
    if (act === "upg") {
      upgrade(s, i);
      upgradeModal();
      panelKey = "";
    }
    if (act === "quit") quitConfirm();
    if (act === "endnow") {
      s.over = true;
    }
    if (act === "retry") startRun(s.levelId);
    if (act === "next") {
      // back to the roadmap, on the next level: the player sees their progress and picks the team and the target
      closeModal();
      showScreen("roadmap");
    }
    if (act === "play") startRun(b.dataset.id);
    if (act === "team") teamModal(b.dataset.id);
    if (act === "teammythic") {
      teamMythic(b.dataset.id);
      teamModal(b.dataset.back);
    }
    if (act === "teamtoggle") {
      teamToggle(b.dataset.id);
      teamModal(b.dataset.back);
    }
    if (act === "teamauto") {
      profile.team = null;
      saveProfile(profile);
      teamModal(b.dataset.back);
    }
    if (act === "teamdone") {
      if (b.dataset.back) levelSheet(b.dataset.back);
      else {
        closeModal();
        if (mode !== "run") showScreenKeepScroll("heroes");
      }
    }
    if (act === "toroad") {
      closeModal();
      showScreen("roadmap");
    }
    if (act === "toheroes") {
      closeModal();
      showScreen("heroes");
    }
  });
  $("summon").addEventListener("click", () => {
    if (mode !== "run") return;
    if (tut) return tutorialSummon();
    summon(s);
  });
  $("lucky").addEventListener("click", luckyModal);
  $("upgrade").addEventListener("click", upgradeModal);
  $("heroes").addEventListener("click", poolModal);
  $("mythic").addEventListener("click", mythicModal);
  $("help").addEventListener("click", pauseModal);
  var SPEEDS = [1, 1.5, 2, 3];
  $("speed").addEventListener("click", () => {
    speed = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length] ?? 1.5;
    $("speed").textContent = `${speed}\xD7`;
  });
  $("pause").addEventListener("click", pauseModal);
  function setPaused(v2) {
    paused = !!v2;
    $("pausedbadge").hidden = !(paused && mode === "run");
  }
  $("pausedbadge").addEventListener("click", () => setPaused(false));
  addEventListener("keydown", (e) => {
    if ((e.key === "p" || e.key === "P") && mode === "run" && modal.hidden) {
      setPaused(!paused);
      return;
    }
    if (e.key === " " && mode === "run" && modal.hidden) {
      e.preventDefault();
      $("summon").click();
    }
  });
  var hudT = 0;
  var facKey = "";
  var wtKey = "";
  var objKey = "";
  function objectives() {
    const L = LEVEL_BY_ID[s.levelId], box = $("objectives"), mini = $("ministars");
    if (L.kind !== "level" && L.kind !== "boss") {
      const k2 = "side:" + L.id;
      if (k2 !== objKey) {
        objKey = k2;
        mini.innerHTML = "";
        box.innerHTML = `<h4>${L.label} level</h4><p class="small">${L.kind === "treasure" ? "Golden elites everywhere: every one drops gems." : L.kind === "elite" ? "Tougher monsters, bigger gem drops." : "Survive as long as you can."}</p>`;
      }
      return;
    }
    const bonusOk = L.bonus === "nosell" ? !s.flags.sold : L.bonus === "nolucky" ? !s.flags.lucky : !s.flags.legend;
    const st = [s.won ? "got" : "wait", s.peakWeight <= 50 ? s.won ? "got" : "ok" : "lost", bonusOk ? s.won ? "got" : "ok" : "lost"];
    const k = st.join() + s.peakWeight;
    if (k === objKey) return;
    objKey = k;
    const txt = ["Clear the level", `Never more than 50 monsters<small>Peak so far: ${s.peakWeight}</small>`, BONUS_TEXT[L.bonus]];
    box.innerHTML = `<h4>Stars for ${L.id}</h4><ul>${txt.map((t2, i) => `<li class="${st[i] === "lost" ? "lost" : st[i] === "wait" ? "wait" : ""}"><b>\u2605</b><span>${t2}</span></li>`).join("")}</ul>`;
    mini.innerHTML = st.map((x) => `<i class="${x === "lost" ? "lost" : x === "wait" ? "wait" : ""}">\u2605</i>`).join("");
  }
  function waveTrack() {
    const el = $("wavetrack"), endless = !s.maxWaves;
    const first = endless ? Math.floor(Math.max(0, s.wave - 1) / CFG.bossEvery) * CFG.bossEvery + 1 : 1;
    const last3 = endless ? first + CFG.bossEvery - 1 : s.maxWaves;
    const key = `${first}:${last3}:${s.wave}`;
    if (key !== wtKey) {
      wtKey = key;
      let html = "";
      for (let w = first; w <= last3; w++)
        html += `<span class="seg${w < s.wave || s.maxWaves && s.wave >= s.maxWaves && w <= s.wave ? " done" : w === s.wave ? " cur" : ""}${isBossWave(w) ? " boss" : ""}">${w === s.wave ? "<b></b>" : ""}</span>`;
      el.innerHTML = html + (endless ? "" : '<i class="flag"></i>');
      el.classList.toggle("endless", endless);
    }
    const cur = el.querySelector(".seg.cur");
    if (cur) cur.style.setProperty("--p", `${Math.round((1 - Math.max(0, s.waveT) / CFG.waveTime) * 100)}%`);
  }
  function hud() {
    const w = weight(s), m = MAP_BY_ID[s.mapId];
    const L = LEVEL_BY_ID[s.levelId], final = s.maxWaves && s.wave >= s.maxWaves;
    $("wave").textContent = !s.wave ? "Get ready" : final ? "Final wave!" : `Wave ${s.wave}${s.maxWaves ? `/${s.maxWaves}` : ""}${isBossWave(s.wave) ? " \xB7 Boss" : ""}`;
    $("timer").textContent = final ? "" : `${Math.max(0, Math.ceil(s.waveT))}s`;
    {
      const lbl = L.kind === "level" || L.kind === "boss" ? "Level" : L.label, mn = $("mapname"), key = `${s.levelId}:${s.board}`;
      if (mn.dataset.k !== key) {
        mn.dataset.k = key;
        mn.innerHTML = L.annih ? "After Annihilation" : `<span class="lvw">${lbl}&nbsp;</span>${L.id} \xB7 ${BOARDS[s.board].name}`;
        mn.title = L.annih ? "After Annihilation" : `${lbl} ${L.id} \xB7 ${BOARDS[s.board].name}`;
      }
    }
    const lootN = s.loot.gems;
    $("loot").textContent = String(lootN);
    $("gold").textContent = String(s.gold);
    $("stones").textContent = String(s.stones);
    $("mcount").textContent = `${w}/${CFG.maxWeight}`;
    const btl = bossTimeLeft(s), bt = $("bosstimer");
    if (btl === null) bt.hidden = true;
    else {
      bt.hidden = false;
      bt.textContent = `\u2620 Boss alive \xB7 defeat it in ${Math.floor(btl / 60)}:${String(Math.floor(btl % 60)).padStart(2, "0")}`;
      bt.classList.toggle("urgent", btl < 20);
    }
    {
      const ready = RECIPES.filter((r) => recipeReady(s, r.mythic)).map((r) => r.mythic);
      $("mythic").classList.toggle("ready", ready.length > 0);
      s.mythSeen ??= [];
      const fresh = ready.filter((id) => !s.mythSeen.includes(id));
      if (fresh.length) {
        toast(s, `${HERO_BY_ID[fresh[0]].name} can be crafted! Tap Mythic`);
        snd(s, "upgrade");
      }
      s.mythSeen = ready;
    }
    if (sellArm && performance.now() > sellArm.until) {
      sellArm = null;
      panelKey = "";
    }
    const bar = $("mbar");
    bar.style.width = `${Math.min(100, w / CFG.maxWeight * 100)}%`;
    bar.style.background = w > 75 ? "linear-gradient(90deg,#ff8a5a,#ff3d55)" : w > 50 ? "linear-gradient(90deg,#ffd35a,#ff9a2e)" : "linear-gradient(90deg,#4fdc7a,#9dff6a)";
    waveTrack();
    objectives();
    const fk = `${s.fac.necro}:${s.fac.holy}:${s.fac.wild}`;
    if (fk !== facKey) {
      facKey = fk;
      $("facs").innerHTML = ["necro", "holy", "wild"].map((f) => {
        const F = FACTIONS[f], n = s.fac[f], on = n >= F.need;
        return `<span class="fchip ${on ? "on" : ""}" style="--fc:${F.color}" title="${F.bonus}" aria-label="${F.name} ${n}/${F.need}: ${F.bonus}"><i></i><span class="fn">${F.name}</span> ${on ? `<b>\xD7${n}</b>` : `<b>${n}/${F.need}</b>`}</span>`;
      }).join("");
    }
    const cost = summonCost(s);
    $("scost").textContent = String(cost);
    if (!tut) $("summon").disabled = s.gold < cost;
    const t2 = $("toast");
    if (s.toast && !juice.holdsBanner()) {
      t2.textContent = s.toast.text;
      t2.classList.add("on");
    } else t2.classList.remove("on");
    panel.style.visibility = juice.busy() ? "hidden" : "";
    refreshPanel();
  }
  // ---------- Battlefield mode ----------
  // A separate mode: heroes and monsters both have health. Each map has a dungeon gate at the top of the
  // field that sends monster waves down at your army; your camp wall is at the bottom. Clear 4 waves,
  // beat the gate's guardian boss, then break the gate. Heroes that fall are gone for the rest of the battle.
  var BF_GATES = ["ruins", "flora", "aqua", "sand", "forge", "crystal", "clock", "celestial", "shadow", "astral"];
  var BF_W = 400;
  var BF_H = 640;
  var BF_CAMP = 618;
  var BF_GATE = { x: 200, y: 62 };
  var BF_SLOT_X = [58, 152, 248, 342];
  var BF_SLOT_Y = [404, 482, 560];
  var BF_WAVES = 4;
  // heroes are drawn a bit larger than on the main board, so they stand as tall as the monsters they fight
  var BF_HERO_K = 1.5;
  // front-line heroes: tanks hold the line, melee heroes fight up close; everyone else shoots from range
  var BF_TANK = new Set(["warden", "golem", "paladin", "bastion", "captain", "legion"]);
  var BF_MELEE = new Set(["squire", "ironwolf", "duelist", "reaper", "heavenfist", "monkeyking", "swordgod"]);
  var BF_HP = [130, 210, 340, 540, 860];
  // Battlefield body sheets (assets/heroes/bf/<id>.webp, tools/heroes/BATTLEFIELD.md): frames 1-8 walk,
  // 9-10 attack, 11-12 skill, 13 hurt, 14-16 knocked out. Number list = when each walk frame starts
  var BF_WALK = {
    paladin: [0, 0.062, 0.257, 0.47, 0.504, 0.565, 0.722, 0.896],
    duelist: [0, 0.092, 0.238, 0.397, 0.527, 0.58, 0.716, 0.873],
    archer: [0, 0.086, 0.247, 0.425, 0.537, 0.646, 0.785, 0.942],
    frost: [0, 0.059, 0.247, 0.43, 0.489, 0.566, 0.758, 0.931],
    foxshaman: [0, 0.141, 0.231, 0.4, 0.509, 0.642, 0.755, 0.925]
  };
  var BF_SHEETS = {};
  for (const id of Object.keys(BF_WALK)) {
    const img = new Image();
    img.src = `assets/heroes/bf/${id}.webp`;
    BF_SHEETS[id] = { id, img, feet: 240, cx: 128, k: SPRITE_K * (SPRITE_SIZE[id] ?? 1) };
  }
  var BF_STRIDE = 44, BF_KO_LIE = 2.6;
  // the Battlefield uses only the heroes drawn for it; three of the same hero merge into one with a star more
  var BF_ROSTER = Object.keys(BF_WALK);
  // every Battlefield hero has the same strength for its role, whatever its rarity in the main game
  var BF_MAX_STAR = 3, BF_STAR_HP = [0, 1, 2.1, 4.4], BF_STAR_DMG = [0, 1, 2.3, 5.6];
  var BF_BASE_HP = 150, BF_BASE_DPS = { tank: 12, melee: 19, ranged: 19 };
  var BF_STAR_COL = [0, "#5fb0ff", "#c06bff", "#ffc83a"];
  function bfSheetReady(id) {
    const sp = BF_SHEETS[id];
    return sp && sp.img.complete && sp.img.naturalWidth > 0;
  }
  // the frame a Battlefield hero shows now
  function bfHeroFrame(h) {
    const t = bf.t;
    if (h.u.hp <= 0) {
      const a = t - (h.koAt ?? t);
      return a < 0.14 ? 13 : a < 0.3 ? 14 : 15;
    }
    if (h.castAt !== void 0 && t - h.castAt < 0.7) return t - h.castAt < 0.25 ? 10 : 11;
    if (h.atkAt !== void 0 && t - h.atkAt < 0.3) return t - h.atkAt < 0.09 ? 8 : 9;
    if (h.flash > 0) return 12;
    if (t - (h.movedAt ?? -9) > 0.15) return 0;
    const st = BF_WALK[h.id], p = (h.walk ?? 0) / BF_STRIDE % 1;
    let f = 0;
    while (f < 7 && p >= st[f + 1]) f++;
    return f;
  }
  function bfDrawSheetHero(c, h, t2) {
    const sp = BF_SHEETS[h.id], f = bfHeroFrame(h), ko = h.u.hp <= 0;
    c.save();
    c.translate(h.x, h.y);
    c.scale(BF_HERO_K, BF_HERO_K);
    if (!ko) {
      ell(c, 0, 19, 15, 5, "rgba(0,0,0,.22)");
      c.beginPath();
      c.ellipse(0, 19, 16, 5.5, 0, 0, TAU3);
      c.strokeStyle = BF_STAR_COL[h.u.st ?? 1];
      c.lineWidth = 2.2;
      c.stroke();
    }
    c.translate(0, 19);
    // standing still: a soft breath on frame 1
    if (f === 0 && bf.t - (h.movedAt ?? -9) > 0.15) c.scale(1, 1 + Math.sin(t2 * 3 + h.slot) * 0.012);
    const fv = Math.abs(h.fv) < 0.15 ? Math.sign(h.fv || 1) * 0.15 : h.fv;
    c.scale(fv, 1);
    const m = c.getTransform(), [src, n] = spriteSource(sp, 256 * sp.k * Math.hypot(m.a, m.b)), k = sp.k;
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = "high";
    c.drawImage(src, f % 4 * n, (f >> 2) * n, n, n, -sp.cx * k, -sp.feet * k, 256 * k, 256 * k);
    c.restore();
    if (!ko && (h.u.st ?? 1) > 1) bfStarRow(c, h.x, h.y + 28, h.u.st);
  }
  // little stars under a hero's health bar
  function bfStarRow(c, x, y, n) {
    c.save();
    c.fillStyle = BF_STAR_COL[n];
    c.strokeStyle = "rgba(30,15,40,.85)";
    c.lineWidth = 1.2;
    for (let i = 0; i < n; i++) {
      const sx = x + (i - (n - 1) / 2) * 9;
      c.beginPath();
      for (let j = 0; j < 10; j++) {
        const a = -Math.PI / 2 + j * Math.PI / 5, r = j % 2 ? 1.9 : 4.4;
        c.lineTo(sx + Math.cos(a) * r, y + Math.sin(a) * r);
      }
      c.closePath();
      c.fill();
      c.stroke();
    }
    c.restore();
  }
  var BF_STATUS_T = { stun: 2, burn: 3, blind: 3 };
  var bf = null;
  var bfCv = null;
  var bfCtx = null;
  var bfView = { k: 1, ox: 0, oy: 0, dpr: 1 };
  var bfHudT = 0;
  function bfGateName(gi) {
    return BOARDS[BF_GATES[gi]].name;
  }
  function bfSecondOf(b) {
    return Object.keys(BOSS_MOVES).find((k) => k.startsWith(b + "_") && k !== b + "_boss");
  }
  function bfStars(gi) {
    return profile.bf?.stars?.[gi] ?? 0;
  }
  function bfOpen(gi) {
    return testerMode || gi === 0 || bfStars(gi - 1) > 0;
  }
  function bfClass(id) {
    return BF_TANK.has(id) ? "tank" : BF_MELEE.has(id) ? "melee" : "ranged";
  }
  function bfHeroMax(id, st = 1) {
    const lv = profile.heroLv[id] || 0, cl = bfClass(id);
    return Math.round(BF_BASE_HP * BF_STAR_HP[st] * (cl === "tank" ? 2.3 : cl === "melee" ? 1.5 : 1) * (1 + lv * 0.04));
  }
  function bfUnit(id, st = 1) {
    const m = bfHeroMax(id, st);
    return { id, st, hp: m, max: m };
  }
  // a monster's strength grows with the gate and the wave
  function bfMonster(type, wave, k = 1) {
    const def = MONSTERS[type], G = bf.G * (1 + (wave - 1) * 0.18);
    const look = LOOKS[type] ?? {}, shape = look.shape ?? look.arch ?? "";
    // the role comes from what the monster is: a few drawn looks reuse another shape, so the name decides
    const nm = def.name ?? "", fly = !def.boss && /\b(Bat|Wisp|Ghost|Spirit|Sprite|Pixie|Seraph|Cherub|Bird|Eye)\b|Stone Gargoyle/.test(nm) && !/Cloud Spirit/.test(nm);
    const caster = /hood|caster|mage|lich/.test(shape) || /\b(Wraith|Shaman|Priest)\b/.test(nm) || type.endsWith("_caster");
    // normal monsters have a little less health: their patterns (guard, heal, split, reassemble) make up for it
    const hp = Math.round(def.hp * (def.boss ? 60 : 52) * G * k);
    return {
      id: ++bf.nid, type, x: BF_GATE.x + (Math.random() - 0.5) * 70, y: BF_GATE.y + 30, hp, max: hp,
      dmg: (def.boss ? 5 : 4.6 * (1 - bf.gi * 0.028)) * Math.sqrt(def.hp) * Math.pow(G, 0.85), rate: def.boss ? 1.3 : 1.05, cd: 0.6 + Math.random() * 0.6,
      range: caster ? 110 : (def.size ?? 14) + 14, speed: (def.speed ?? 60) * (def.boss ? 0.55 : 0.5), size: def.size ?? 14,
      fly, boss: !!def.boss, gold: def.boss ? 40 : (def.gold ?? 2) * 2, dir: 1, dist: 0, flash: 0, stunT: 0,
      mv: def.boss ? BOSS_MOVES[type]?.[0] : null, mvT: 5, mvWarn: false, castT: 0, stoneT: 0, shell: 0, phaseT: 0,
      pat: bfPattern(nm, fly, caster, !!def.boss), patT: 2 + Math.random() * 2.5, patWarn: 0
    };
  }
  // ---------- Battlefield monster patterns: each normal monster fights in its own way ----------
  // every: seconds between uses; warn: how long the warning shows before it lands
  var BF_PAT = {
    charge: { name: "Charge!", col: "#ff6a4a", every: 7.5, warn: 0.75 },
    slam: { name: "Slam!", col: "#ff9a3a", every: 8.5, warn: 0.9 },
    spit: { name: "Spit!", col: "#9aff5a", every: 6.5, warn: 0.4 },
    heal: { name: "Heal!", col: "#7dffa0", every: 7.5, warn: 0.6 },
    guard: { name: "Guard!", col: "#8ad8ff", every: 9 },
    frenzy: { name: "Frenzy!", col: "#ff5a7a", every: 8.5 },
    ink: { name: "Ink!", col: "#b98aff", every: 7.5, warn: 0.45 },
    bolt: { name: "", col: "#c9a8ff" },
    dive: { name: "", col: "#ffd24a" },
    split: { name: "Split!", col: "#ffd24a" },
    revive: { name: "Reassemble!", col: "#e8e0ff" }
  };
  function bfPattern(nm, fly, caster, boss) {
    if (boss) return null;
    if (fly) return "dive";
    if (/\b(Shaman|Priest|Monk)\b/.test(nm)) return "heal";
    if (caster) return "bolt";
    if (/Boar|Hound|Wolf|Lion|Qilin|Fennec|Centaur|Beast|Sphinx Cub/.test(nm)) return "charge";
    if (/Golem|Bear|Walrus|Toad|\bEnt\b/.test(nm)) return "slam";
    if (/Lizard|Drake|Salamander|Basilisk|Newt|Wyrm|Serpent|Dragonling|Seahorse/.test(nm)) return "spit";
    if (/Crab|Turtle|Beetle|Scarab|Hedgehog|Knight|Guard|Warrior|Sentinel/.test(nm)) return "guard";
    if (/Bones/.test(nm)) return "revive";
    if (/Kraken|Jelly|Watcher|Galaxy Eye/.test(nm)) return "ink";
    if (/Slime|Blob|Slag|Cloud Spirit/.test(nm)) return "split";
    return "frenzy";
  }
  function bfPatSay(m, text) {
    if (text && bf.fx.length < 160) bf.fx.push({ k: "text", x: m.x, y: m.y - m.size * 1.35 - 20, text, col: BF_PAT[m.pat].col, t: 0, life: 0.8, size: 11 });
  }
  // spitting maps: what a glob does on top of its damage
  function bfGlobStatus() {
    return { forge: "burn", sand: "burn", flora: "burn", shadow: "burn", astral: "blind" }[bf.board] ?? null;
  }
  // try to start the monster's pattern; true when it is now winding up (and so stands still)
  function bfPatStart(m, heroes) {
    const P = BF_PAT[m.pat], near = (r0, r1 = 0) => {
      let best = null, bd = 1e9;
      for (const h of heroes) {
        const d = Math.hypot(h.x - m.x, h.y - m.y);
        if (d >= r1 && d <= r0 && d < bd) {
          bd = d;
          best = h;
        }
      }
      return best;
    };
    m.patT = 0.5;
    switch (m.pat) {
      case "charge": {
        const h = near(200, 46);
        if (!h) return false;
        m.chg = { x: h.x, y: h.y };
        break;
      }
      case "slam":
        if (!near(m.range + 40)) return false;
        break;
      case "spit":
      case "ink": {
        const h = near(m.pat === "ink" ? 150 : 170, 20);
        if (!h) return false;
        m.aim = h;
        break;
      }
      case "heal":
        if (!bf.mons.some((o) => o.hp > 0 && o.hp < o.max * 0.85 && Math.hypot(o.x - m.x, o.y - m.y) < 110)) return false;
        break;
      case "guard":
        if (!near(90)) return false;
        m.guardT = 2.6;
        m.patT = P.every;
        bfPatSay(m, P.name);
        return false;
      case "frenzy":
        if (!near(m.range + 30)) return false;
        m.frenzyT = 2.2;
        m.patT = P.every;
        bfPatSay(m, P.name);
        return false;
      default:
        m.patT = 99;
        return false;
    }
    m.patT = P.every * (0.85 + Math.random() * 0.3);
    m.patWarn = P.warn;
    m.patWarnMax = P.warn;
    bfPatSay(m, P.name);
    return true;
  }
  function bfPatFire(m, heroes) {
    switch (m.pat) {
      case "charge": {
        const dx = m.chg.x - m.x, dy = m.chg.y - m.y, d = Math.hypot(dx, dy) || 1;
        m.dash = { vx: dx / d * 380, vy: dy / d * 380, t: Math.min(0.55, (d + 30) / 380), hit: new Set() };
        m.dir = dx > 0 ? 1 : -1;
        play("slash");
        break;
      }
      case "slam": {
        const r = 52;
        for (const h of heroes) if (Math.hypot(h.x - m.x, h.y - m.y) < r) {
          bfHitHero(h, m.dmg * 1.2);
          h.stunT = Math.max(h.stunT, 0.4);
        }
        bf.fx.push({ k: "ring", x: m.x, y: m.y + 4, r, col: BF_PAT.slam.col, t: 0, life: 0.45 });
        play("quake");
        break;
      }
      case "spit":
      case "ink": {
        const h = m.aim?.u.hp > 0 ? m.aim : null;
        if (!h) break;
        bf.shots.push({ kind: m.pat === "ink" ? "ink" : "glob", x: m.x, y: m.y - 10, x0: m.x, y0: m.y - 10, tx: h.x, ty: h.y, t: 0, life: 0.55, dmg: m.dmg * (m.pat === "ink" ? 0.6 : 1.1), st: m.pat === "ink" ? "blind" : bfGlobStatus() });
        play("spark");
        break;
      }
      case "heal":
        for (const o of bf.mons) if (o.hp > 0 && Math.hypot(o.x - m.x, o.y - m.y) < 110) {
          const a = Math.min(o.max - o.hp, o.max * (o.boss ? 0.03 : 0.15));
          if (a < 1) continue;
          o.hp += a;
          if (bf.fx.length < 160) bf.fx.push({ k: "text", x: o.x, y: o.y - o.size - 16, text: `+${fmt(a)}`, col: "#7dffa0", t: 0, life: 0.7, size: 11 });
        }
        bf.fx.push({ k: "ring", x: m.x, y: m.y, r: 110, col: BF_PAT.heal.col, t: 0, life: 0.6 });
        play("holy");
        break;
    }
  }
  // a charging monster: rushes along its line and knocks over every hero it runs into
  function bfDash(m, dt, heroes) {
    const d = m.dash;
    d.t -= dt;
    m.x = Math.max(14, Math.min(BF_W - 14, m.x + d.vx * dt));
    m.y = Math.max(BF_WALL_Y + 20, Math.min(BF_CAMP - 30, m.y + d.vy * dt));
    m.dist += Math.hypot(d.vx, d.vy) * dt;
    m.movedAt = bf.t;
    for (const h of heroes) {
      if (d.hit.has(h) || Math.hypot(h.x - m.x, h.y - m.y) > 24) continue;
      d.hit.add(h);
      bfHitHero(h, m.dmg * 1.4);
      h.stunT = Math.max(h.stunT, 0.6);
      const k = Math.hypot(d.vx, d.vy);
      h.x = Math.max(16, Math.min(BF_W - 16, h.x + d.vx / k * 18));
      h.y = Math.max(BF_WALL_Y + 20, Math.min(BF_CAMP - 8, h.y + d.vy / k * 18));
      bf.fx.push({ k: "burst", x: h.x, y: h.y - 6, r: 20, col: BF_PAT.charge.col, t: 0, life: 0.3 });
    }
    if (d.t <= 0) m.dash = null;
  }
  // bolts fly straight at their hero; globs and ink arc through the air and splash where they land
  function bfShots(dt) {
    for (const s of bf.shots) {
      s.t += dt;
      if (s.kind === "bolt") {
        const h = s.to, tx = h.u.hp > 0 ? h.x : s.tx, ty = h.u.hp > 0 ? h.y - 10 : s.ty;
        s.tx = tx;
        s.ty = ty;
        const dx = tx - s.x, dy = ty - s.y, d = Math.hypot(dx, dy), v = 260 * dt;
        if (d <= v) {
          s.done = true;
          if (h.u.hp > 0) bfHitHero(h, s.dmg);
          bf.fx.push({ k: "burst", x: tx, y: ty, r: 12, col: s.col, t: 0, life: 0.25 });
        } else {
          s.x += dx / d * v;
          s.y += dy / d * v;
        }
        continue;
      }
      const q = Math.min(1, s.t / s.life);
      s.x = s.x0 + (s.tx - s.x0) * q;
      s.y = s.y0 + (s.ty - s.y0) * q - Math.sin(q * Math.PI) * 40;
      if (q >= 1) {
        s.done = true;
        const r = s.kind === "ink" ? 30 : 26;
        for (const h of bfAlive()) if (Math.hypot(h.x - s.tx, h.y - s.ty) < r) {
          bfHitHero(h, s.dmg);
          if (s.st === "burn") h.burnT = Math.max(h.burnT, 2.5);
          if (s.st === "blind") h.blindT = Math.max(h.blindT, 3);
        }
        bf.fx.push({ k: "splat", x: s.tx, y: s.ty, r, col: s.kind === "ink" ? "#5a3a8a" : s.st === "burn" ? "#ff8a2a" : "#8ad84a", t: 0, life: 0.6 });
      }
    }
    bf.shots = bf.shots.filter((s) => !s.done);
  }
  function bfDrawShots(c, t2) {
    for (const s of BF25.on ? bf25Shots(bf.shots) : bf.shots) {
      c.save();
      if (s.kind === "bolt") {
        const a = Math.atan2(s.ty - s.y, s.tx - s.x);
        c.translate(s.x, s.y);
        c.rotate(a);
        const g = c.createLinearGradient(-22, 0, 6, 0);
        g.addColorStop(0, s.col + "00");
        g.addColorStop(1, s.col);
        c.fillStyle = g;
        c.beginPath();
        c.ellipse(-8, 0, 14, 3.5, 0, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = "#fff";
        c.beginPath();
        c.arc(2, 0, 3.6, 0, Math.PI * 2);
        c.fill();
        c.strokeStyle = s.col;
        c.lineWidth = 2;
        c.stroke();
      } else {
        // shadow where it will land, then the blob itself
        c.fillStyle = "rgba(0,0,0,.2)";
        c.beginPath();
        c.ellipse(s.tx, s.ty, 14, 5, 0, 0, Math.PI * 2);
        c.fill();
        const col = s.kind === "ink" ? "#6a4aa8" : s.st === "burn" ? "#ff8a2a" : "#8ad84a";
        c.fillStyle = col;
        c.strokeStyle = "rgba(20,10,30,.7)";
        c.lineWidth = 1.5;
        c.beginPath();
        c.arc(s.x, s.y, 5.5, 0, Math.PI * 2);
        c.fill();
        c.stroke();
        c.fillStyle = "rgba(255,255,255,.55)";
        c.beginPath();
        c.arc(s.x - 1.5, s.y - 2, 1.8, 0, Math.PI * 2);
        c.fill();
      }
      c.restore();
    }
  }
  // warnings on the ground: a charge's arrow, a slam's circle
  function bfDrawPatWarn(c, t2) {
    for (const m of bf.mons) {
      if (m.hp <= 0 || !(m.patWarn > 0)) continue;
      const q = 1 - m.patWarn / m.patWarnMax, pulse = 0.5 + Math.sin(t2 * 18) * 0.5;
      c.save();
      const an = (m.pat === "spit" || m.pat === "ink") && m.aim ? m.aim : m;
      bfGnd(c, an.x, an.y);
      if (m.pat === "charge" && m.chg) {
        const dx = m.chg.x - m.x, dy = m.chg.y - m.y, d = Math.hypot(dx, dy) || 1, L = d + 30, a = Math.atan2(dy, dx);
        c.translate(m.x, m.y + 4);
        c.rotate(a);
        c.fillStyle = `rgba(255,70,50,${0.14 + q * 0.2})`;
        rr(c, 0, -11, L, 22, 11);
        c.fill();
        c.fillStyle = `rgba(255,90,60,${0.35 + q * 0.35})`;
        rr(c, 0, -11, L * q, 22, 11);
        c.fill();
        c.fillStyle = `rgba(255,220,200,${0.6 + pulse * 0.3})`;
        c.beginPath();
        c.moveTo(L + 8, 0);
        c.lineTo(L - 8, -13);
        c.lineTo(L - 8, 13);
        c.closePath();
        c.fill();
      } else if (m.pat === "slam") {
        c.fillStyle = `rgba(255,120,40,${0.12 + q * 0.18})`;
        c.beginPath();
        c.ellipse(m.x, m.y + 4, 52, 52 * 0.6, 0, 0, Math.PI * 2);
        c.fill();
        c.strokeStyle = `rgba(255,150,60,${0.6 + pulse * 0.4})`;
        c.lineWidth = 2.5;
        c.setLineDash([7, 5]);
        c.stroke();
        c.setLineDash([]);
        c.fillStyle = "rgba(255,120,40,.3)";
        c.beginPath();
        c.ellipse(m.x, m.y + 4, 52 * q, 52 * 0.6 * q, 0, 0, Math.PI * 2);
        c.fill();
      } else if (m.pat === "heal") {
        c.strokeStyle = `rgba(125,255,160,${0.35 + pulse * 0.4})`;
        c.lineWidth = 3;
        c.beginPath();
        c.arc(m.x, m.y - 8, 18 + q * 16, 0, Math.PI * 2);
        c.stroke();
      } else if (m.aim?.u.hp > 0) {
        // spit and ink: a mark on the hero it aims at
        const h = m.aim;
        c.strokeStyle = m.pat === "ink" ? `rgba(185,138,255,${0.5 + pulse * 0.5})` : `rgba(160,255,90,${0.5 + pulse * 0.5})`;
        c.lineWidth = 2;
        c.beginPath();
        c.ellipse(h.x, h.y + 14, 22 - q * 6, 8 - q * 2, 0, 0, Math.PI * 2);
        c.stroke();
      }
      c.restore();
    }
  }
  // the guard shield and the frenzy glow around a monster
  function bfDrawPatAura(c, m, k, t2) {
    if (m.guardT > 0) {
      c.save();
      c.globalAlpha = Math.min(1, m.guardT * 2) * 0.8;
      c.strokeStyle = "#8ad8ff";
      c.fillStyle = "rgba(138,216,255,.14)";
      c.lineWidth = 2.5;
      c.beginPath();
      c.arc(m.x, m.y - m.size * k * 0.55, m.size * k * 0.95, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.restore();
    }
    if (m.frenzyT > 0) {
      c.save();
      c.globalAlpha = 0.35 + Math.sin(t2 * 20) * 0.15;
      c.fillStyle = "#ff3a5a";
      c.beginPath();
      c.ellipse(m.x, m.y + 6, m.size * k * 0.9, m.size * k * 0.3, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }
  }
  // ---------- Battlefield particles: charged heroes, skill bursts, boss hits and boss moves ----------
  var BF_PART_MAX = 700;
  // each hero's own colour for its charge and skill
  var BF_HERO_COL = { paladin: "#ffd86a", duelist: "#ff6a6a", archer: "#9aff6a", frost: "#8ae0ff", foxshaman: "#ff9ae0" };
  function bfHeroCol(h) {
    return BF_HERO_COL[h.id] ?? RARITIES[h.def.rarity].color;
  }
  // one particle: kind dot | spark | star | chip | smoke | plus | ember | home
  function bfPart(o) {
    if (!bf.parts) bf.parts = [];
    if (bf.parts.length >= BF_PART_MAX) return;
    bf.parts.push(Object.assign({ x: 0, y: 0, vx: 0, vy: 0, g: 0, drag: 0, t: 0, life: 0.6, r: 2.5, col: "#fff", kind: "dot", rot: Math.random() * 6.3, spin: 0 }, o));
  }
  function bfBurstParts(x, y, n, col, o = {}) {
    const sp = o.speed ?? 120;
    for (let i = 0; i < n; i++) {
      const a = o.a0 !== void 0 ? o.a0 + (Math.random() - 0.5) * (o.spread ?? 1) : Math.random() * Math.PI * 2;
      const v = sp * (0.35 + Math.random() * 0.75);
      bfPart({ x: x + (Math.random() - 0.5) * (o.jit ?? 6), y: y + (Math.random() - 0.5) * (o.jit ?? 6), vx: Math.cos(a) * v, vy: Math.sin(a) * v * (o.flat ?? 0.7) + (o.up ?? 0), g: o.g ?? 0, drag: o.drag ?? 2.5, life: (o.life ?? 0.55) * (0.7 + Math.random() * 0.6), r: (o.r ?? 2.6) * (0.6 + Math.random() * 0.8), col: Array.isArray(col) ? col[i % col.length] : col, kind: o.kind ?? "dot", spin: (Math.random() - 0.5) * 12 });
    }
  }
  function bfShake(s) {
    bf.shake = Math.max(bf.shake ?? 0, s);
  }
  // a jagged lightning bolt from the sky onto (x, y)
  function bfLightning(x, y, col) {
    const pts = [];
    let px = x + (Math.random() - 0.5) * 30;
    for (let i = 0; i <= 9; i++) {
      const q = i / 9;
      pts.push([i === 9 ? x : px + (Math.random() - 0.5) * 26, y - 230 * (1 - q)]);
      px += (x - px) * 0.3;
    }
    bf.fx.push({ k: "bolt", pts, col, t: 0, life: 0.35 });
    bfBurstParts(x, y, 16, [col, "#ffffff"], { kind: "spark", speed: 190, life: 0.4 });
  }
  // what keeps emitting while something lasts: charged heroes and bosses winding up a move
  function bfEmit(dt) {
    const k = Math.min(1, dt * 60);
    for (const h of bf.units) {
      if (h.u.hp <= 0) continue;
      const every = h.def.skill.every, col = bfHeroCol(h);
      // nearly charged: light flows in toward the hero
      if (h.mana < every) {
        h.fullAt = void 0;
        if (h.mana > every * 0.7 && Math.random() < 0.35 * k) {
          const a = Math.random() * Math.PI * 2, r = 26 + Math.random() * 12;
          bfPart({ x: h.x + Math.cos(a) * r, y: h.y - 8 + Math.sin(a) * r * 0.8, tx: h.x, ty: h.y - 8, kind: "home", life: 0.4, r: 1.6, col, spd: 7 });
        }
        continue;
      }
      // just charged: a flash of stars
      if (h.fullAt === void 0) {
        h.fullAt = bf.t;
        bfBurstParts(h.x, h.y - 10, 14, [col, "#ffffff"], { kind: "star", speed: 90, life: 0.55, r: 2.2 });
        bf.fx.push({ k: "ring", x: h.x, y: h.y + 12, r: 30, col, t: 0, life: 0.35 });
      }
      if (Math.random() < 0.55 * k) {
        const a = Math.random() * Math.PI * 2;
        bfPart({ x: h.x + Math.cos(a) * 14, y: h.y + 14 + Math.sin(a) * 5, vx: 0, vy: -38 - Math.random() * 30, drag: 0.5, life: 0.75, r: 1.8 + Math.random() * 1.6, col, kind: Math.random() < 0.3 ? "star" : "dot" });
      }
    }
    for (const m of bf.mons) {
      if (m.hp <= 0 || !m.boss) continue;
      const mv = BOSS_MOVES[m.type], col = mv?.[2] ?? "#ffd24a", top = m.y - m.size * 1.4;
      if (m.mvWarn) {
        // the move gathers: sparks stream in toward the boss
        for (let i = 0; i < 2; i++) if (Math.random() < 0.9 * k) {
          const a = Math.random() * Math.PI * 2, r = 60 + Math.random() * 40;
          bfPart({ x: m.x + Math.cos(a) * r, y: top + Math.sin(a) * r * 0.7, tx: m.x, ty: top, kind: "home", life: 0.55, r: 2.2 + Math.random() * 1.5, col, spd: 7 });
        }
      } else if (Math.random() < 0.18 * k) {
        // a faint aura all the time, so a boss reads as a boss
        bfPart({ x: m.x + (Math.random() - 0.5) * m.size * 2.2, y: m.y + 8, vy: -26 - Math.random() * 20, drag: 0.3, life: 1, r: 2 + Math.random() * 2, col, kind: "ember" });
      }
    }
  }
  function bfPartsUpdate(dt) {
    bfEmit(dt);
    bf.shake = Math.max(0, (bf.shake ?? 0) - dt);
    if (!bf.parts) return;
    for (const p of bf.parts) {
      p.t += dt;
      if (p.kind === "home") {
        const q = Math.min(1, dt * p.spd);
        p.x += (p.tx - p.x) * q;
        p.y += (p.ty - p.y) * q;
        continue;
      }
      const d = Math.max(0, 1 - p.drag * dt);
      p.vx *= d;
      p.vy = p.vy * d + p.g * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.spin * dt;
    }
    bf.parts = bf.parts.filter((p) => p.t < p.life);
  }
  function bfStarPath(c, x, y, r, rot, pts = 4) {
    c.beginPath();
    for (let j = 0; j < pts * 2; j++) {
      const a = rot + j * Math.PI / pts, rr2 = j % 2 ? r * 0.38 : r;
      c.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2);
    }
    c.closePath();
  }
  function bfDrawParts(c) {
    if (!bf.parts?.length) return;
    const parts = BF25.on ? bf25Parts(bf.parts) : bf.parts;
    c.save();
    // solid bits first (rock chips, smoke), then the glowing ones added on top
    for (const p of parts) {
      const q = p.t / p.life;
      if (p.kind === "chip") {
        c.globalAlpha = Math.min(1, (1 - q) * 2);
        c.fillStyle = p.col;
        c.save();
        c.translate(p.x, p.y);
        c.rotate(p.rot);
        c.fillRect(-p.r, -p.r * 0.7, p.r * 2, p.r * 1.4);
        c.restore();
      } else if (p.kind === "smoke") {
        c.globalAlpha = (1 - q) * 0.45;
        c.fillStyle = p.col;
        c.beginPath();
        c.arc(p.x, p.y, p.r * (1 + q * 1.8), 0, Math.PI * 2);
        c.fill();
      }
    }
    c.globalCompositeOperation = "lighter";
    for (const p of parts) {
      const q = p.t / p.life, a = q < 0.15 ? q / 0.15 : 1 - (q - 0.15) / 0.85;
      if (p.kind === "chip" || p.kind === "smoke") continue;
      c.globalAlpha = Math.max(0, a);
      c.fillStyle = p.col;
      c.strokeStyle = p.col;
      if (p.kind === "spark") {
        c.lineWidth = p.r * 0.8;
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(p.x, p.y);
        c.lineTo(p.x - p.vx * 0.05, p.y - p.vy * 0.05);
        c.stroke();
      } else if (p.kind === "star") {
        bfStarPath(c, p.x, p.y, p.r * 2, p.rot);
        c.fill();
      } else if (p.kind === "plus") {
        c.fillRect(p.x - p.r * 1.6, p.y - p.r * 0.5, p.r * 3.2, p.r);
        c.fillRect(p.x - p.r * 0.5, p.y - p.r * 1.6, p.r, p.r * 3.2);
      } else {
        // dot, ember and home: a soft glow with a bright core
        c.globalAlpha = Math.max(0, a) * 0.35;
        c.beginPath();
        c.arc(p.x, p.y, p.r * 2.4, 0, Math.PI * 2);
        c.fill();
        c.globalAlpha = Math.max(0, a);
        c.beginPath();
        c.arc(p.x, p.y, p.r * (p.kind === "ember" ? 0.8 : 1), 0, Math.PI * 2);
        c.fill();
      }
    }
    c.restore();
  }
  // the charged-hero ring under its feet, pulsing until the skill goes off
  function bfDrawCharged(c, h, t2) {
    if (h.u.hp <= 0 || !(h.mana >= h.def.skill.every)) return;
    const col = bfHeroCol(h), p = 0.5 + Math.sin(t2 * 9 + h.slot) * 0.5;
    c.save();
    c.globalCompositeOperation = "lighter";
    c.globalAlpha = 0.35 + p * 0.35;
    c.strokeStyle = col;
    c.lineWidth = 2.5;
    c.beginPath();
    c.ellipse(h.x, h.y + 19 * BF_HERO_K, 19 + p * 4, 7 + p * 1.5, 0, 0, Math.PI * 2);
    c.stroke();
    const g = c.createRadialGradient(h.x, h.y - 8, 2, h.x, h.y - 8, 34);
    g.addColorStop(0, col + "55");
    g.addColorStop(1, col + "00");
    c.globalAlpha = 0.6 + p * 0.4;
    c.fillStyle = g;
    c.beginPath();
    c.arc(h.x, h.y - 8, 34, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }
  // a hero's skill goes off: a flash around the hero and a burst where it lands
  function bfSkillParts(h, tg, r) {
    const col = bfHeroCol(h);
    bfBurstParts(h.x, h.y - 10, 16, [col, "#ffffff"], { kind: "star", speed: 110, life: 0.5, r: 2.2 });
    bf.fx.push({ k: "ring", x: h.x, y: h.y + 12, r: 34, col, t: 0, life: 0.4 });
    bfBurstParts(tg.x, tg.y - 8, 26, [col, "#ffffff", col], { kind: "spark", speed: 60 + r * 2.4, life: 0.5 });
    bfBurstParts(tg.x, tg.y - 8, 10, col, { kind: "dot", speed: 40, life: 0.7, r: 3.2, up: -20 });
  }
  // a boss's plain hit: sparks, rock bits and dust where it lands, and a jolt
  function bfBossHitParts(m, tg) {
    const col = BOSS_MOVES[m.type]?.[2] ?? "#ffd24a", a = Math.atan2(tg.y - m.y, tg.x - m.x);
    bfBurstParts(tg.x, tg.y - 6, 14, [col, "#ffffff"], { kind: "spark", speed: 200, a0: a, spread: 1.8, life: 0.35 });
    bfBurstParts(tg.x, tg.y + 14, 8, ["#7a6a5a", "#a8957e", "#5a4a3e"], { kind: "chip", speed: 110, up: -90, g: 420, drag: 1, life: 0.6, r: 2.4 });
    bfBurstParts(tg.x, tg.y + 16, 5, "rgba(200,190,170,1)", { kind: "smoke", speed: 30, life: 0.6, r: 6 });
    bf.fx.push({ k: "ring", x: tg.x, y: tg.y + 14, r: 40, col, t: 0, life: 0.35 });
    bfShake(0.12);
  }
  // a boss move lands: particles for what kind of move it is
  function bfBossMoveParts(m, kind, col, zones) {
    const top = m.y - m.size * 1.4;
    if (kind === "slam") for (const z of zones ?? []) {
      bfBurstParts(z.x, z.y, 26, ["#8a7a68", "#b8a58e", "#5a4a3e", col], { kind: "chip", speed: 170, up: -140, g: 480, drag: 1, life: 0.8, r: 3, jit: z.r });
      bfBurstParts(z.x, z.y, 12, "rgba(210,200,180,1)", { kind: "smoke", speed: 60, life: 0.9, r: 9, jit: z.r });
      bfBurstParts(z.x, z.y, 18, [col, "#ffffff"], { kind: "spark", speed: 240, life: 0.4 });
      bf.fx.push({ k: "ring", x: z.x, y: z.y, r: z.r * 1.5, col, t: 0, life: 0.5 });
      bfShake(0.35);
    }
    else if (kind === "breath") for (const z of zones ?? []) {
      const dir = z.x1 > m.x ? 1 : -1, x0 = dir > 0 ? z.x0 : z.x1;
      for (let i = 0; i < 70; i++) {
        const v = 260 + Math.random() * 200;
        bfPart({ x: x0 + (Math.random() - 0.5) * 10, y: z.y + (Math.random() - 0.5) * 20, vx: dir * v, vy: (Math.random() - 0.5) * 90, drag: 1.6, life: 0.5 + Math.random() * 0.5, r: 3 + Math.random() * 3, col: [col, "#ffe08a", "#ffffff"][i % 3], kind: i % 4 ? "dot" : "ember" });
      }
      bfBurstParts((z.x0 + z.x1) / 2, z.y, 14, "rgba(90,80,80,1)", { kind: "smoke", speed: 50, up: -30, life: 1, r: 8, jit: Math.abs(z.x1 - z.x0) * 0.8 });
      bfShake(0.22);
    }
    else if (kind === "storm") {
      for (const z of zones ?? []) bfLightning(z.x, z.y, col);
      bf.flashT = 0.12;
      bfShake(0.25);
    }
    else if (kind === "drain") {
      for (const z of zones ?? []) for (let i = 0; i < 18; i++) {
        const a = Math.random() * Math.PI * 2, r = Math.random() * z.r;
        bfPart({ x: z.x + Math.cos(a) * r, y: z.y + Math.sin(a) * r * 0.6, tx: m.x, ty: top, kind: "home", life: 0.9, r: 2.5 + Math.random() * 2, col, spd: 3.5 + Math.random() * 2 });
      }
      bfBurstParts(m.x, top, 20, [col, "#ffffff"], { kind: "star", speed: 90, life: 0.7, r: 2.4 });
    }
    else if (kind === "stone" || kind === "shell") {
      bfBurstParts(m.x, top, 24, kind === "shell" ? [col, "#ffffff", "#c8f0ff"] : ["#a8a8b0", "#d8d8e0", col], { kind: kind === "shell" ? "star" : "chip", speed: 160, up: -60, g: kind === "shell" ? 0 : 300, drag: 1.5, life: 0.8, r: 3, jit: m.size });
      bf.fx.push({ k: "ring", x: m.x, y: m.y, r: m.size * 2.4, col, t: 0, life: 0.6 });
    }
    else if (kind === "heal" || kind === "rewind") {
      for (let i = 0; i < 30; i++) {
        const a = Math.random() * Math.PI * 2, r = 20 + Math.random() * 90;
        bfPart({ x: m.x + Math.cos(a) * r, y: m.y + Math.sin(a) * r * 0.5, vx: kind === "rewind" ? -Math.sin(a) * 60 : 0, vy: -40 - Math.random() * 50, drag: 0.8, life: 0.9 + Math.random() * 0.4, r: 2.6, col: i % 3 ? col : "#ffffff", kind: kind === "heal" ? "plus" : "star" });
      }
      bf.fx.push({ k: "ring", x: m.x, y: m.y, r: 110, col, t: 0, life: 0.7 });
    }
    else if (kind === "summon") {
      bfBurstParts(m.x, m.y - 10, 18, "rgba(120,100,140,1)", { kind: "smoke", speed: 90, life: 1, r: 9, jit: 60 });
      bfBurstParts(m.x, m.y - 10, 20, [col, "#ffffff"], { kind: "star", speed: 140, life: 0.6 });
    }
    else if (kind === "phase") {
      for (let i = 0; i < 30; i++) {
        const a = Math.random() * Math.PI * 2, r = 70 + Math.random() * 30;
        bfPart({ x: m.x + Math.cos(a) * r, y: top + Math.sin(a) * r * 0.7, tx: m.x, ty: top, kind: "home", life: 0.5, r: 2.5, col: i % 2 ? col : "#1a0a3a", spd: 9 });
      }
      bf.fx.push({ k: "ring", x: m.x, y: m.y, r: m.size * 3, col, t: 0, life: 0.5 });
    }
    // and always a wave of light out of the boss
    bfBurstParts(m.x, top, 16, [col, "#ffffff"], { kind: "spark", speed: 220, life: 0.45 });
  }
  // a boss goes down: a big burst of light and rubble
  function bfBossDeathParts(m) {
    const col = BOSS_MOVES[m.type]?.[2] ?? "#ffd24a", top = m.y - m.size * 1.2;
    bfBurstParts(m.x, top, 40, [col, "#ffffff", "#ffe08a"], { kind: "spark", speed: 300, life: 0.7 });
    bfBurstParts(m.x, top, 24, [col, "#ffffff"], { kind: "star", speed: 150, life: 1, r: 3 });
    bfBurstParts(m.x, m.y + 6, 16, "rgba(200,190,170,1)", { kind: "smoke", speed: 80, life: 1.1, r: 10, jit: m.size * 2 });
    bf.fx.push({ k: "ring", x: m.x, y: m.y, r: 140, col, t: 0, life: 0.8 });
    bfShake(0.4);
  }
  // ---------- Battlefield hero specials: each hero's own skill, not just a bigger hit ----------
  // things that land a moment later (a pillar of light, arrows falling, the blizzard setting in)
  function bfLater(delay, fn) {
    (bf.later ??= []).push({ t: bf.t + delay, fn });
  }
  function bfRunLater() {
    if (!bf.later?.length) return;
    const due = bf.later.filter((e) => bf.t >= e.t);
    if (!due.length) return;
    bf.later = bf.later.filter((e) => bf.t < e.t);
    for (const e of due) e.fn();
  }
  // the spot where a circle of radius r catches the most monsters, among those the hero can reach
  function bfCluster(h, r, reach = 260) {
    const live = bf.mons.filter((m) => m.hp > 0 && Math.hypot(m.x - h.x, m.y - h.y) < reach);
    let best = null, bn = 0;
    for (const m of live) {
      const n = live.filter((o) => Math.hypot(o.x - m.x, o.y - m.y) < r).length;
      if (n > bn) {
        bn = n;
        best = m;
      }
    }
    return best;
  }
  function bfInR(x, y, r) {
    return bf.mons.filter((m) => m.hp > 0 && Math.hypot(m.x - x, m.y - y) < r);
  }
  function bfFreeze(m, dur) {
    const d = m.boss ? dur * 0.5 : dur;
    m.stunT = Math.max(m.stunT ?? 0, d);
    m.iceT = Math.max(m.iceT ?? 0, d);
  }
  var bfSealId = 0;
  function bfCast(h, tg, gate) {
    // the main game's multipliers are tuned for its own pace; the Battlefield uses a share of them
    const sk = h.def.skill, col = bfHeroCol(h), base = h.dmg * BF_SKILL_K, mult = sk.mult ?? 2.5;
    h.mana = 0;
    h.fullAt = void 0;
    h.cast = 0.5;
    h.castAt = bf.t;
    bf.fx.push({ k: "text", x: h.x, y: h.y - 58, text: sk.name, col, t: 0, life: 1.1, size: 13 });
    play(SKILL_SFX[sk.kind] ?? "spark");
    bfBurstParts(h.x, h.y - 10, 14, [col, "#ffffff"], { kind: "star", speed: 100, life: 0.5, r: 2.2 });
    if (gate) {
      // against the gate itself every special is one big blow
      bfHitGate(base * mult);
      bfSkillParts(h, tg, 60);
      return;
    }
    switch (sk.kind) {
      case "judgment": {
        // a pillar of light falls on the toughest foe in sight
        const t = bf.mons.filter((m) => m.hp > 0 && Math.hypot(m.x - h.x, m.y - h.y) < 280).reduce((a, m) => !a || m.hp > a.hp ? m : a, null) ?? tg;
        bf.fx.push({ k: "pillar", x: t.x, y: t.y, col, t: 0, life: 0.8 });
        bfLater(0.22, () => {
          if (t.hp <= 0) return;
          bfHitMon(t, base * mult, col);
          t.stunT = Math.max(t.stunT ?? 0, t.boss ? 0.3 : 0.7);
          bfBurstParts(t.x, t.y - 10, 26, [col, "#ffffff", "#fff2b0"], { kind: "spark", speed: 260, life: 0.5 });
          bf.fx.push({ k: "ring", x: t.x, y: t.y + 6, r: 60, col, t: 0, life: 0.5 });
          for (const o of bfInR(t.x, t.y, 50)) if (o !== t) bfHitMon(o, base * 1.5, col);
          bfShake(0.15);
        });
        break;
      }
      case "eclipse": {
        // the duelist steps beside the target and cuts six times
        const t = tg, side = h.x < t.x ? -1 : 1;
        bfBurstParts(h.x, h.y - 10, 16, ["#2a1030", "#b04aff"], { kind: "smoke", speed: 50, life: 0.5, r: 6 });
        h.x = Math.max(16, Math.min(BF_W - 16, t.x + side * 24));
        h.y = t.y + 4;
        h.face = -side;
        for (let i = 0; i < 6; i++) bfLater(0.05 + i * 0.08, () => {
          if (t.hp <= 0) return;
          bfHitMon(t, base * mult / 6, i === 5 ? col : "#e0b0ff");
          bf.fx.push({ k: "slash", x: t.x + (Math.random() - 0.5) * 10, y: t.y - 10 + (Math.random() - 0.5) * 14, a: i * 1.1 + Math.random(), col: i % 2 ? col : "#b04aff", t: 0, life: 0.22, big: true });
          bfBurstParts(t.x, t.y - 10, 5, [col, "#ffffff"], { kind: "spark", speed: 160, life: 0.25 });
        });
        break;
      }
      case "rain": {
        // a volley falls over the biggest group
        const c0 = bfCluster(h, sk.r ?? 60) ?? tg, r = sk.r ?? 60;
        for (let i = 0; i < 16; i++) {
          const a = Math.random() * Math.PI * 2, d = Math.sqrt(Math.random()) * r;
          bf.fx.push({ k: "drop", x: c0.x + Math.cos(a) * d, y: c0.y + Math.sin(a) * d * 0.7, col, t: -i * 0.03, life: 0.32 });
        }
        bf.fx.push({ k: "ring", x: c0.x, y: c0.y, r: r * 1.2, col, t: 0, life: 0.8 });
        bfLater(0.4, () => {
          for (const m of bfInR(c0.x, c0.y, r)) bfHitMon(m, base * mult, col);
          bfBurstParts(c0.x, c0.y, 18, ["#c8a878", "#8a6a48"], { kind: "chip", speed: 90, up: -60, g: 300, life: 0.5, r: 1.8, jit: r });
        });
        break;
      }
      case "blizzard": {
        // a storm of ice over the biggest group: damage, then everyone inside freezes
        const c0 = bfCluster(h, sk.r ?? 95) ?? tg, r = sk.r ?? 95;
        bf.fx.push({ k: "frost", x: c0.x, y: c0.y, r, col, t: 0, life: 1.1 });
        for (let i = 0; i < 40; i++) {
          const a = Math.random() * Math.PI * 2, d = Math.random() * r;
          bfPart({ x: c0.x + Math.cos(a) * d, y: c0.y + Math.sin(a) * d * 0.7 - 30, vx: 40 * Math.cos(a + 1.6), vy: 30 + Math.random() * 30, drag: 0.6, life: 0.8 + Math.random() * 0.4, r: 1.6 + Math.random() * 2, col: i % 3 ? "#e8f8ff" : col, kind: i % 2 ? "star" : "dot" });
        }
        bfLater(0.3, () => {
          for (const m of bfInR(c0.x, c0.y, r)) {
            bfHitMon(m, base * mult, col);
            bfFreeze(m, sk.stun ?? 1.2);
          }
        });
        break;
      }
      case "seals": {
        // paper seals fly to three foes and tie them together: what one takes, the others share
        const group = ++bfSealId, n = sk.n ?? 3;
        const list = bf.mons.filter((m) => m.hp > 0).sort((a, b2) => Math.hypot(a.x - tg.x, a.y - tg.y) - Math.hypot(b2.x - tg.x, b2.y - tg.y)).slice(0, n);
        list.forEach((m, i) => {
          bf.fx.push({ k: "seal", x1: h.x, y1: h.y - 20, x2: m.x, y2: m.y - 14, col, t: -i * 0.06, life: 0.3 });
          bfLater(0.3 + i * 0.06, () => {
            if (m.hp <= 0) return;
            m.sealT = sk.dur ?? 4;
            m.seal = group;
            bfHitMon(m, base * mult, col);
            bfBurstParts(m.x, m.y - 14, 8, [col, "#ffffff"], { kind: "star", speed: 90, life: 0.45 });
          });
        });
        break;
      }
      default: {
        bfHitMon(tg, base * mult, col);
        for (const m of bfInR(tg.x, tg.y, sk.r ?? 60)) if (m !== tg) bfHitMon(m, base * mult * 0.5, col);
        bfSkillParts(h, tg, sk.r ?? 60);
      }
    }
  }
  // the charm seals' threads between the monsters they tie together
  function bfDrawSeals(c, t2) {
    const groups = {};
    for (const m of bf.mons) if (m.hp > 0 && m.sealT > 0) (groups[m.seal] ??= []).push(m);
    for (const g of Object.values(groups)) {
      if (g.length < 2) continue;
      c.save();
      c.strokeStyle = "rgba(255,154,224,.8)";
      c.lineWidth = 2;
      c.setLineDash([6, 4]);
      c.lineDashOffset = -t2 * 30;
      c.beginPath();
      g.forEach((m, i) => {
        const p = BF25.on ? bfProj(m.x, m.y - 14) : { X: m.x, Y: m.y - 14 };
        i ? c.lineTo(p.X, p.Y) : c.moveTo(p.X, p.Y);
      });
      c.stroke();
      c.restore();
    }
  }
  // a frozen monster sits in a block of ice
  function bfDrawIce(c, m, k) {
    const w = m.size * k * 1.1, hh = m.size * k * 1.5;
    c.save();
    if (m.boss) {
      // a boss is too big for a block: frost creeps over the ground and spikes of ice grip its feet
      c.globalAlpha = Math.min(1, m.iceT * 3) * 0.7;
      c.fillStyle = "rgba(190,234,255,.6)";
      c.beginPath();
      c.ellipse(m.x, m.y + 4, w * 0.9, w * 0.28, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#e8f8ff";
      c.strokeStyle = "#7ac8ee";
      c.lineWidth = 1.2;
      for (let i = 0; i < 7; i++) {
        const x = m.x + (i - 3) * w * 0.22, h2 = 10 + (i * 7 % 5) * 4;
        c.beginPath();
        c.moveTo(x - 5, m.y + 6);
        c.lineTo(x, m.y + 6 - h2);
        c.lineTo(x + 5, m.y + 6);
        c.closePath();
        c.fill();
        c.stroke();
      }
      c.restore();
      return;
    }
    c.globalAlpha = Math.min(1, m.iceT * 3) * 0.55;
    c.fillStyle = "#bfeaff";
    c.strokeStyle = "#ffffff";
    c.lineWidth = 1.5;
    rr(c, m.x - w, m.y - hh - 4, w * 2, hh + 10, 6);
    c.fill();
    c.stroke();
    c.globalAlpha *= 0.8;
    c.beginPath();
    c.moveTo(m.x - w * 0.6, m.y - hh + 4);
    c.lineTo(m.x - w * 0.2, m.y - hh * 0.4);
    c.moveTo(m.x + w * 0.3, m.y - hh + 2);
    c.lineTo(m.x + w * 0.6, m.y - hh * 0.6);
    c.stroke();
    c.restore();
  }
  var bfSharing = false, BF_SKILL_K = 0.3;
  function bfWave(wave) {
    const b = bf.board, gi = bf.gi, q = [];
    const lo = Math.min(8, (wave - 1) * 2), hi = Math.min(9, lo + 3), n = 6 + wave * 2 + Math.floor(gi / 2);
    for (let i = 0; i < n; i++) q.push(`${b}_${lo + Math.floor(Math.random() * (hi - lo + 1))}`);
    // wave 3 is led by the map's second boss, wave 4 ends with the gate's guardian
    // bosses grow slower than the gate's monsters, so the last gates stay beatable with upgraded heroes
    const bk = 1 - gi * 0.035;
    if (wave === 3) q.splice(Math.floor(n / 2), 0, { type: bfSecondOf(b), k: 0.45 * bk });
    if (wave === BF_WAVES) q.push({ type: `${b}_boss`, k: 0.75 * bk });
    return q;
  }
  // the next wave is rolled once, so what the gate shows is what it sends
  function bfNextWave() {
    bf.nextQ = bfWave(bf.wave);
    const cnt = {};
    for (const e of bf.nextQ) {
      const id = typeof e === "string" ? e : e.type;
      cnt[MONSTERS[id].name] = (cnt[MONSTERS[id].name] ?? 0) + 1;
    }
    bf.waveText = Object.entries(cnt).map(([n, k]) => `${k} ${n}`).join(" \xB7 ");
  }
  function bfNew(gi) {
    const b = BF_GATES[gi], G = Math.pow(1.2, gi);
    return {
      gi, board: b, G, phase: "prep", wave: 1, gold: 140 + gi * 70, cost: 20, slots: Array.from({ length: 12 }, () => []), units: [], mons: [], fx: [],
      zones: [], q: [], spawnT: 0, gateHp: Math.round(1500 * G), gateMax: Math.round(1500 * G), gateOpen: false, gateSpawn: 3, camp: 100, campMax: 100,
      t: 0, nid: 0, fallen: 0, sel: -1, shots: [], speed: 1, over: false, won: false, pool: teamOf(profile), waveText: "", boss: null
    };
  }
  function bfSlotXY(i) {
    return { x: BF_SLOT_X[i % 4], y: BF_SLOT_Y[Math.floor(i / 4)] };
  }
  function bfSlotAt(x, y) {
    for (let i = 0; i < 12; i++) {
      const p = bfSlotXY(i);
      if (Math.abs(x - p.x) < 46 && Math.abs(y - p.y) < 38) return i;
    }
    return -1;
  }
  function bfToast(text, col = "#fff") {
    bf.fx.push({ k: "text", x: BF_W / 2, y: 330, text, col, t: 0, life: 1.6, size: 16 });
  }
  function bfSummon() {
    if (bf.phase !== "prep") return;
    if (bf.gold < bf.cost) {
      bfToast("Not enough gold", "#ff9a9a");
      play("fail");
      return;
    }
    const hero = HERO_BY_ID[pick(BF_ROSTER)], cl = bfClass(hero.id);
    // tanks go to the front row, melee heroes to the middle, the rest to the back
    const rows = cl === "tank" ? [0, 1, 2] : cl === "melee" ? [1, 0, 2] : [2, 1, 0];
    const order = rows.flatMap((row) => [0, 1, 2, 3].map((k) => row * 4 + k));
    let i = order.find((j) => bf.slots[j].length && bf.slots[j].length < MAX_STACK && bf.slots[j][0].id === hero.id && bf.slots[j][0].st === 1);
    if (i === void 0) i = order.find((j) => !bf.slots[j].length);
    if (i === void 0) {
      bfToast("Formation is full: merge heroes", "#ff9a9a");
      play("fail");
      return;
    }
    bf.gold -= bf.cost;
    bf.cost += 2;
    bf.slots[i].push(bfUnit(hero.id));
    const p = bfSlotXY(i);
    bf.fx.push({ k: "burst", x: p.x, y: p.y, r: 34, col: BF_STAR_COL[1], t: 0, life: 0.5 });
    play("summon");
  }
  function bfCanMerge(i) {
    const sl = bf.slots[i];
    return i >= 0 && sl?.length === MAX_STACK && sl.every((u) => u.st === sl[0].st) && sl[0].st < BF_MAX_STAR;
  }
  function bfMerge() {
    const i = bf.sel;
    if (bf.phase !== "prep" || !bfCanMerge(i)) return;
    const u0 = bf.slots[i][0], st = u0.st + 1, hero = HERO_BY_ID[u0.id];
    bf.slots[i] = [bfUnit(hero.id, st)];
    const p = bfSlotXY(i);
    bf.fx.push({ k: "burst", x: p.x, y: p.y, r: 46, col: BF_STAR_COL[st], t: 0, life: 0.7 });
    bfToast(`${hero.name} ${"\u2605".repeat(st)}`, BF_STAR_COL[st]);
    play("merge");
  }
  function bfHealCost() {
    return 10 + bf.wave * 6 + bf.gi * 4;
  }
  function bfHurt() {
    return bf.slots.some((sl) => sl.some((u) => u.hp < u.max));
  }
  function bfHeal() {
    if (bf.phase !== "prep" || !bfHurt()) return;
    const c = bfHealCost();
    if (bf.gold < c) {
      bfToast("Not enough gold", "#ff9a9a");
      play("fail");
      return;
    }
    bf.gold -= c;
    bf.slots.forEach((sl, i) => sl.forEach((u) => {
      if (u.hp < u.max) {
        const p = bfSlotXY(i);
        bf.fx.push({ k: "text", x: p.x, y: p.y - 30, text: `+${Math.round(u.max - u.hp)}`, col: "#7dffa0", t: 0, life: 0.9, size: 13 });
      }
      u.hp = u.max;
    }));
    play("buff");
  }
  // FIGHT: every hero in the formation becomes a fighter at its spot, and the gate opens
  function bfFight() {
    if (bf.phase !== "prep") return;
    if (!bf.slots.some((sl) => sl.length)) {
      bfToast("Summon some heroes first", "#ff9a9a");
      play("fail");
      return;
    }
    bf.phase = "fight";
    bf.sel = -1;
    bf.units = [];
    bf.slots.forEach((sl, i) => sl.forEach((u, k) => {
      const p = bfSlotXY(i), def = HERO_BY_ID[u.id], lv = profile.heroLv[u.id] || 0, n = sl.length;
      bf.units.push({
        u, slot: i, id: u.id, def, cl: bfClass(u.id), x: p.x + (n > 1 ? (k - (n - 1) / 2) * 24 : 0), y: p.y + (k % 2) * 6,
        dmg: BF_BASE_DPS[bfClass(u.id)] / def.rate * BF_STAR_DMG[u.st ?? 1] * (1 + lv * HERO_LEVEL_BONUS), rate: def.rate * (1 + lv * HERO_LEVEL_SPEED),
        range: bfClass(u.id) === "ranged" ? 70 + (def.range - 150) * 0.9 : 30, cd: Math.random() * 0.6, mana: u.mana ?? Math.random() * 2,
        anim: 0, cast: 0, stunT: 0, burnT: 0, blindT: 0, goal: null, holdT: 0, flash: 0, face: 1, fv: 1
      });
    }));
    if (bf.wave <= BF_WAVES) {
      bf.q = bf.nextQ;
      bf.spawnT = 0.4;
    }
    play("wave");
  }
  function bfAlive() {
    return bf.units.filter((h) => h.u.hp > 0);
  }
  function bfNearest(list, x, y, f = null) {
    let best = null, bd = 1e9;
    for (const o of list) {
      if (f && !f(o)) continue;
      const d = (o.x - x) ** 2 + (o.y - y) ** 2;
      if (d < bd) {
        bd = d;
        best = o;
      }
    }
    return best;
  }
  function bfHitMon(m, d, col = "#fff") {
    if (m.hp <= 0) return;
    if (m.phaseT > 0) {
      bf.fx.push({ k: "text", x: m.x, y: m.y - 30, text: "immune", col: "#c9b8ff", t: 0, life: 0.5, size: 11 });
      return;
    }
    if (m.stoneT > 0) d *= 0.5;
    if (m.guardT > 0) d *= 0.5;
    if (m.shell > 0) {
      const a = Math.min(m.shell, d);
      m.shell -= a;
      d -= a;
    }
    // charm seals: the other sealed monsters take half of it too
    if (m.sealT > 0 && !bfSharing) {
      bfSharing = true;
      for (const o of bf.mons) if (o !== m && o.hp > 0 && o.sealT > 0 && o.seal === m.seal) bfHitMon(o, d * 0.5, "#ff9ae0");
      bfSharing = false;
    }
    m.hp -= d;
    m.flash = 0.12;
    // a skeleton falls apart the first time, then pulls itself back together
    if (m.hp <= 0 && m.pat === "revive" && !m.revived) {
      m.revived = true;
      m.hp = m.max * 0.4;
      m.downT = 1.6;
      m.phaseT = 1.6;
      bfPatSay(m, BF_PAT.revive.name);
      return;
    }
    if (m.boss && col === "#ffd24a") m.hurtAt = bf.t;
    if (d >= 1 && bf.fx.length < 160) bf.fx.push({ k: "text", x: m.x + (Math.random() - 0.5) * 16, y: m.y - m.size - 14, text: fmt(d), col, t: 0, life: 0.6, size: m.boss ? 14 : 11 });
    if (m.hp <= 0) {
      bf.gold += m.gold;
      // a slime splits into two small ones
      if (m.pat === "split" && !m.mini) {
        for (const s of [-1, 1]) {
          const o = bfMonster(m.type, bf.wave, 0.22);
          Object.assign(o, { x: m.x + s * 14, y: m.y + 4, mini: true, pat: null, gold: 0, dmg: m.dmg * 0.5, size: m.size * 0.7, cd: 0.8 });
          bf.mons.push(o);
        }
        bfPatSay(m, BF_PAT.split.name);
      }
      bf.fx.push({ k: "burst", x: m.x, y: m.y, r: m.size + 12, col: "#ffd27a", t: 0, life: 0.45 });
      if (m.boss) {
        // a boss with a Battlefield sheet plays its defeat where it stood
        if (BF_BOSS_SHEETS[m.type]) {
          m.deadAt = bf.t;
          (bf.dying ??= []).push(m);
          bfBossDeathParts(m);
        }
        play("bosskill");
        bfToast(`${MONSTERS[m.type].name} falls!`, "#ffd24a");
      } else if (Math.random() < 0.3) play("coin");
    }
  }
  function bfHitGate(d) {
    bf.gateHp -= d;
    if (bf.fx.length < 160) bf.fx.push({ k: "text", x: BF_GATE.x + (Math.random() - 0.5) * 50, y: BF_GATE.y - 20, text: fmt(d), col: "#ffd24a", t: 0, life: 0.6, size: 13 });
    bf.gateShake = 0.15;
  }
  function bfHitHero(h, d) {
    if (h.u.hp <= 0) return;
    h.u.hp -= d;
    h.flash = 0.12;
    if (h.u.hp <= 0) {
      h.u.hp = 0;
      bf.fallen++;
      h.koAt = bf.t;
      // a hero with a Battlefield sheet falls over and lies there; the others leave a grave
      if (!bfSheetReady(h.id)) bf.fx.push({ k: "grave", x: h.x, y: h.y, t: 0, life: 2.2 });
      bf.fx.push({ k: "text", x: h.x, y: h.y - 34, text: `${h.def.name} falls`, col: "#ffb0b0", t: 0, life: 1.2, size: 11 });
      play("fail");
    }
  }
  function fmt(d) {
    return d >= 1e4 ? (d / 1e3).toFixed(0) + "k" : d >= 1e3 ? (d / 1e3).toFixed(1) + "k" : String(Math.round(d));
  }
  // a boss move: cell-targeting bosses mark an area of the field, the rest buff themselves
  function bfBossCast(m) {
    const [kind, name, color, st] = BOSS_MOVES[m.type];
    const heroes = bfAlive();
    bfBossMoveParts(m, kind, color, m.zones);
    m.castT = 0.36;
    m.mvCastAt = bf.t;
    if (!m.zones) {
      if (kind === "stone") m.stoneT = 3;
      if (kind === "shell") m.shell = m.max * 0.05;
      if (kind === "phase") m.phaseT = 1.5;
      if (kind === "heal" || kind === "rewind") {
        m.hp = Math.min(m.max, m.hp + m.max * 0.06);
        for (const o of bf.mons) if (o !== m && Math.hypot(o.x - m.x, o.y - m.y) < 110) o.hp = Math.min(o.max, o.hp + o.max * 0.2);
      }
      if (kind === "summon") for (let i = 0; i < 3; i++) {
        const o = bfMonster(`${bf.board}_${Math.floor(Math.random() * 4)}`, bf.wave, 0.5);
        o.x = m.x + (i - 1) * 30;
        o.y = m.y - 10;
        bf.mons.push(o);
      }
      bf.fx.push({ k: "burst", x: m.x, y: m.y, r: 60, col: color, t: 0, life: 0.7 });
    } else {
      for (const z of m.zones) {
        for (const h of heroes) {
          if (!bfInZone(z, h)) continue;
          bfHitHero(h, h.u.max * 0.16 + m.dmg * 1.2);
          if (st === "drain") h.mana = 0;
          else if (st) h[st + "T"] = BF_STATUS_T[st];
        }
        bf.fx.push({ k: "zonehit", z, col: color, st, t: 0, life: 0.6 });
      }
      m.zones = null;
    }
    bf.fx.push({ k: "text", x: m.x, y: m.y - m.size * 2.4 - 20, text: name, col: color, t: 0, life: 1.2, size: 16 });
    play(kind === "breath" ? "fire" : kind === "storm" ? "thunder" : kind === "drain" ? "dark" : "quake");
  }
  function bfInZone(z, h) {
    if (z.strip) return h.x > z.x0 && h.x < z.x1 && Math.abs(h.y - z.y) < z.h / 2;
    return z.band ? Math.abs(h.y - z.y) < z.h / 2 : Math.hypot(h.x - z.x, h.y - z.y) < z.r;
  }
  function bfBossWarn(m) {
    const [kind, name, color] = BOSS_MOVES[m.type];
    const heroes = bfAlive();
    m.zones = null;
    if (BOSS_ABIL[kind].cells && heroes.length) {
      // aim at the biggest group of heroes
      const c = heroes.reduce((a, h) => heroes.filter((o) => Math.hypot(o.x - h.x, o.y - h.y) < 70).length > heroes.filter((o) => Math.hypot(o.x - a.x, o.y - a.y) < 70).length ? h : a, heroes[0]);
      if (kind === "breath") {
        // the breath comes out of the boss's mouth, sideways like the art: toward the side with more heroes
        const near = heroes.filter((h) => Math.abs(h.y - m.y) < 110);
        const right = near.filter((h) => h.x > m.x).length, left = near.length - right;
        m.dir = right >= left ? 1 : -1;
        const y = m.y + 6;
        m.zones = [{ strip: true, x0: m.dir > 0 ? m.x + 20 : 8, x1: m.dir > 0 ? BF_W - 8 : m.x - 20, y, h: 78 }];
      }
      else if (kind === "storm") m.zones = [...heroes].sort(() => Math.random() - 0.5).slice(0, 3).map((h) => ({ x: h.x, y: h.y, r: 38 }));
      else m.zones = [{ x: c.x, y: c.y, r: kind === "drain" ? 74 : 64 }];
    }
    m.mvWarn = true;
    m.mvT = 1.4;
    bf.fx.push({ k: "text", x: m.x, y: m.y - m.size * 2.4 - 20, text: name, col: color, t: 0, life: 1.6, size: 15 });
  }
  function bfUpdate(dt) {
    if (bf.over) return;
    bf.t += dt;
    bfRunLater();
    for (const f of bf.fx) f.t += dt;
    bf.fx = bf.fx.filter((f) => f.t < f.life);
    bfPartsUpdate(dt);
    bf.flashT = Math.max(0, (bf.flashT ?? 0) - dt);
    bf.gateShake = Math.max(0, (bf.gateShake ?? 0) - dt);
    if (bf.phase !== "fight") return;
    // the gate sends the wave's monsters one by one; once open, it keeps sending stragglers
    if (bf.q.length) {
      bf.spawnT -= dt;
      if (bf.spawnT <= 0) {
        const e = bf.q.shift(), m = typeof e === "string" ? bfMonster(e, bf.wave) : bfMonster(e.type, bf.wave, e.k);
        bf.mons.push(m);
        bf.spawnT = bf.wave === BF_WAVES && !bf.q.length ? 0 : 0.55;
        if (m.boss) {
          bf.boss = m;
          play("boss");
          bfToast(`${MONSTERS[m.type].name} comes out of the gate!`, "#ffb07a");
        }
        bf.fx.push({ k: "burst", x: m.x, y: m.y, r: 26, col: BOARDS[bf.board].portalCol ?? "#ff8a4a", t: 0, life: 0.4 });
      }
    } else if (bf.gateOpen) {
      bf.gateSpawn -= dt;
      if (bf.gateSpawn <= 0) {
        bf.gateSpawn = 4;
        bf.mons.push(bfMonster(`${bf.board}_${Math.floor(Math.random() * 6)}`, BF_WAVES));
      }
    }
    const heroes = bfAlive();
    for (const h of heroes) {
      h.fv += (h.face - h.fv) * Math.min(1, dt * 9);
      h.anim = Math.max(0, h.anim - dt);
      h.cast = Math.max(0, h.cast - dt);
      h.flash = Math.max(0, h.flash - dt);
      for (const k of ["stunT", "burnT", "blindT"]) h[k] = Math.max(0, h[k] - dt);
      if (h.burnT > 0) h.u.hp = Math.max(1, h.u.hp - h.u.max * 0.02 * dt);
      if (h.stunT > 0) continue;
      // the skill charges all fight long, walking included, and carries over to the next wave
      h.mana += dt;
      h.u.mana = h.mana;
      // a hero you dragged walks there first, then holds the spot for a moment
      if (h.goal) {
        const dx = h.goal.x - h.x, dy = h.goal.y - h.y, d = Math.hypot(dx, dy);
        if (d < 4) {
          h.goal = null;
          h.holdT = 1.2;
        } else {
          const v = Math.min(d, 190 * dt);
          h.x += dx / d * v;
          h.y += dy / d * v;
          continue;
        }
      }
      h.holdT = Math.max(0, h.holdT - dt);
      const range = h.blindT > 0 ? h.range * 0.5 : h.range;
      let tg = bfNearest(bf.mons, h.x, h.y, (m) => m.hp > 0);
      let gate = false;
      if (!tg && bf.gateOpen) {
        tg = { x: BF_GATE.x, y: BF_GATE.y + 30, size: 40 };
        gate = true;
      }
      if (!tg) continue;
      const dx = tg.x - h.x, dy = tg.y - h.y, d = Math.hypot(dx, dy), reach = range + (tg.boss ? 48 : tg.size ?? 14);
      // side-view art: face the target, turning only when it is clearly on the other side
      if (Math.abs(dx) > 8) h.face = dx > 0 ? 1 : -1;
      if (d > reach + 4) {
        // ranged heroes step forward only as far as they need to; tanks lead the charge.
        // Melee heroes go to the side of their target, so the two meet face to face
        if (h.holdT <= 0) {
          const v = (h.cl === "ranged" ? 44 : h.cl === "tank" ? 62 : 74) * dt;
          let gx = tg.x, gy = tg.y;
          if (h.cl !== "ranged" && !gate) {
            gx = tg.x + (h.x < tg.x ? -1 : 1) * reach * 0.85;
            gy = tg.y + 4;
          }
          const ex = gx - h.x, ey = gy - h.y, e = Math.hypot(ex, ey) || 1;
          h.x += ex / e * Math.min(e, v);
          h.y += ey / e * Math.min(e, v);
        }
        continue;
      }
      h.cd -= h.burnT > 0 ? dt * 0.5 : dt;
      if (h.cd > 0) continue;
      h.cd = 1 / h.rate;
      h.anim = 0.18;
      h.atkAt = bf.t;
      const col = RARITIES[h.def.rarity].glow;
      // the skill goes off once the hero has glowed charged for a moment
      const sk = h.def.skill, big = h.mana >= sk.every && bf.t - (h.fullAt ?? bf.t) >= 0.5;
      if (big) {
        bfCast(h, tg, gate);
        continue;
      }
      h.mana += 0.15;
      if (gate) bfHitGate(h.dmg);
      else bfHitMon(tg, h.dmg, "#fff");
      if (h.cl === "ranged") bf.fx.push({ k: "line", x1: h.x, y1: h.y - 14, x2: tg.x, y2: tg.y - 8, col, t: 0, life: 0.16 });
      else bf.fx.push({ k: "slash", x: tg.x, y: tg.y - 6, a: Math.atan2(dy, dx), col, t: 0, life: 0.2 });
    }
    // monsters: attack the hero in front of them; flyers dive at the back row; with no hero close, march on the camp
    for (const m of bf.mons) {
      if (m.hp <= 0) continue;
      m.flash = Math.max(0, m.flash - dt);
      m.castT = Math.max(0, m.castT - dt);
      m.stoneT = Math.max(0, m.stoneT - dt);
      m.phaseT = Math.max(0, m.phaseT - dt);
      m.sealT = Math.max(0, (m.sealT ?? 0) - dt);
      m.iceT = Math.max(0, (m.iceT ?? 0) - dt);
      // frozen or struck by light: can't act
      if (m.stunT > 0) {
        m.stunT -= dt;
        continue;
      }
      if (m.boss && m.mv) {
        m.mvT -= dt;
        if (m.mvT <= 0) {
          if (m.mvWarn) {
            m.mvWarn = false;
            m.mvT = 7.5;
            bfBossCast(m);
          } else bfBossWarn(m);
        }
      }
      // patterns: a monster down, rushing, backing off or winding up does only that
      if (m.downT > 0) {
        m.downT -= dt;
        continue;
      }
      m.guardT = Math.max(0, (m.guardT ?? 0) - dt);
      m.frenzyT = Math.max(0, (m.frenzyT ?? 0) - dt);
      if (m.dash) {
        bfDash(m, dt, heroes);
        continue;
      }
      if (m.retreatT > 0) {
        m.retreatT -= dt;
        m.y = Math.max(BF_WALL_Y + 30, m.y - 80 * dt);
        m.x = Math.max(14, Math.min(BF_W - 14, m.x + m.rx * dt));
        continue;
      }
      if (m.patWarn > 0) {
        m.patWarn -= dt;
        if (m.patWarn <= 0) bfPatFire(m, heroes);
        continue;
      }
      if (m.pat && heroes.length) {
        m.patT -= dt;
        if (m.patT <= 0 && bfPatStart(m, heroes)) continue;
      }
      let tg = m.fly ? heroes.reduce((a, h) => !a || h.y > a.y ? h : a, null) : bfNearest(heroes, m.x, m.y);
      if (tg && !m.fly && Math.hypot(tg.x - m.x, tg.y - m.y) > 190 && !m.boss) tg = null;
      const reach = m.range + (m.boss ? 52 : 14);
      const dx = tg ? tg.x - m.x : 0, dy = tg ? tg.y - m.y : BF_CAMP + 10 - m.y, d = Math.hypot(dx, dy);
      // a boss winding up a breath keeps facing where it will breathe
      if (tg && Math.abs(dx) > 8 && !(m.mvWarn && m.zones?.[0]?.strip)) m.dir = dx > 0 ? 1 : -1;
      if (!tg || d > reach + 6) {
        // melee monsters walk to the side of their hero, the way the side-view art fights
        let gx = tg ? tg.x : m.x, gy = tg ? tg.y : BF_CAMP + 10;
        if (tg && !m.fly && m.range < 60) {
          gx = tg.x + (m.x < tg.x ? -1 : 1) * reach * 0.85;
          gy = tg.y - 4;
        }
        const ex = gx - m.x, ey = gy - m.y, e = Math.max(1, Math.hypot(ex, ey));
        const v = Math.min(e, m.speed * dt * (m.mvWarn ? 0.3 : 1));
        m.x += ex / e * v;
        m.y += ey / e * v;
        m.dist += v;
        if (v > 0.05) m.movedAt = bf.t;
        if (m.y >= BF_CAMP - 4) {
          bf.camp -= m.boss ? 40 : 6 + bf.gi;
          m.hp = 0;
          bf.fx.push({ k: "burst", x: m.x, y: BF_CAMP, r: 30, col: "#ff5a5a", t: 0, life: 0.5 });
          play("crystal");
        }
        continue;
      }
      m.cd -= dt;
      if (m.cd > 0) continue;
      m.cd = 1 / (m.rate * (m.frenzyT > 0 ? 2 : 1));
      m.castT = m.boss ? 0.3 : 0;
      m.atkAt = bf.t;
      m.ax = dx / (d || 1);
      m.ay = dy / (d || 1);
      // casters shoot a bolt that flies to its hero; everyone else hits at once
      if (m.range > 60 && !m.boss) {
        bf.shots.push({ kind: "bolt", x: m.x + m.ax * 12, y: m.y - 14, tx: tg.x, ty: tg.y - 10, to: tg, dmg: m.dmg, col: (BF_THEME[bf.board] ?? BF_THEME.ruins).glow });
        continue;
      }
      bfHitHero(tg, m.dmg);
      if (m.boss) {
        for (const h of heroes) if (h !== tg && Math.hypot(h.x - tg.x, h.y - tg.y) < 40) bfHitHero(h, m.dmg * 0.5);
        bfBossHitParts(m, tg);
      }
      if (m.range > 60) bf.fx.push({ k: "line", x1: m.x, y1: m.y - 10, x2: tg.x, y2: tg.y - 10, col: "#ff7a9a", t: 0, life: 0.18 });
      else bf.fx.push({ k: "slash", x: tg.x, y: tg.y - 8, a: Math.atan2(dy, dx), col: "#ff8a7a", t: 0, life: 0.18 });
      // flyers strike and pull back up before the next dive
      if (m.pat === "dive") {
        m.retreatT = 0.55;
        m.rx = (Math.random() - 0.5) * 120;
      }
    }
    bfShots(dt);
    // keep fighters of the same side from piling onto one spot
    const sep = (list, r) => {
      for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
        const a = list[i], b = list[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.1;
        if (d < r) {
          const p = (r - d) / 2 * Math.min(1, dt * 8);
          a.x -= dx / d * p;
          a.y -= dy / d * p;
          b.x += dx / d * p;
          b.y += dy / d * p;
        }
      }
    };
    sep(heroes.filter((h) => !h.goal), 36);
    sep(bf.mons, 26);
    for (const h of heroes) for (const m of bf.mons) {
      const r = (m.boss ? 46 : 22) + 6, dx = h.x - m.x, dy = h.y - m.y, d = Math.hypot(dx, dy) || 0.1;
      if (d < r) {
        const p = (r - d) * Math.min(1, dt * 10);
        const mk = m.boss ? 0 : 0.3;
        h.x += dx / d * p * (1 - mk);
        h.y += dy / d * p * (1 - mk);
        m.x -= dx / d * p * mk;
        m.y -= dy / d * p * mk;
      }
    }
    for (const o of [...heroes, ...bf.mons]) {
      o.x = Math.max(16, Math.min(BF_W - 16, o.x));
      o.y = Math.max(BF_GATE.y + 20, Math.min(BF_CAMP + 10, o.y));
    }
    if (bf.boss && bf.boss.hp <= 0) bf.boss = null;
    bf.mons = bf.mons.filter((m) => m.hp > 0);
    if (bf.gateOpen && bf.gateHp <= 0) return bfEnd(true);
    if (bf.camp <= 0) {
      bf.camp = 0;
      return bfEnd(false);
    }
    if (!bf.q.length && !bf.mons.length && !bf.gateOpen) {
      if (bf.wave < BF_WAVES) bfWaveDone();
      else {
        // the guardian is down: the gate is open to attack
        bf.gateOpen = true;
        bf.wave = BF_WAVES + 1;
        bfToast("The guardian is down: BREAK THE GATE!", "#ffd24a");
        play("wave");
      }
    }
  }
  function bfWaveDone() {
    const bonus = 30 + bf.wave * 10 + bf.gi * 4;
    bf.gold += bonus;
    bf.wave++;
    bf.phase = "prep";
    bf.units = [];
    bf.slots = bf.slots.map((sl) => sl.filter((u) => u.hp > 0));
    bfNextWave();
    bfToast(`Wave cleared! +${bonus} gold`, "#ffd24a");
    play("clear");
  }
  function bfEnd(won) {
    bf.over = true;
    bf.won = won;
    let stars = 0, gems = 0, first = false;
    if (won) {
      stars = 1 + (bf.camp >= 70 ? 1 : 0) + (bf.fallen <= 2 ? 1 : 0);
      profile.bf ??= { stars: {} };
      profile.bf.stars ??= {};
      first = !bfStars(bf.gi);
      gems = Math.round((30 + bf.gi * 14) * stars * (first ? 1 : 0.35) / 5) * 5;
      profile.bf.stars[bf.gi] = Math.max(bfStars(bf.gi), stars);
      profile.gems += gems;
      saveProfile(profile);
    }
    bf.result = { stars, gems, first };
    play(won ? "clear" : "lose");
    setTimeout(bfResult, 900);
  }
  // ---------- drawing ----------
  var bfMapIm = {};
  var bfGateIm = {};
  function bfMap(b) {
    if (!bfMapIm[b]) {
      const im = new Image();
      im.src = asset(`assets/maps/${b}.jpg`);
      bfMapIm[b] = im;
    }
    return bfMapIm[b];
  }
  // the gate is the map's own portal art, cut out of its corner
  function bfGateArt(b) {
    if (bfGateIm[b]) return bfGateIm[b];
    const im = bfMap(b);
    if (!im.complete || !im.naturalWidth) return null;
    const g = document.createElement("canvas"), [px, py] = BOARDS[b].portal ?? [104, 108];
    g.width = 180;
    g.height = 210;
    const x = g.getContext("2d");
    x.drawImage(im, Math.max(0, px - 96), Math.max(0, py - 100), 180, 210, 0, 0, 180, 210);
    x.globalCompositeOperation = "destination-in";
    const r = x.createRadialGradient(92, 112, 55, 92, 112, 104);
    r.addColorStop(0, "#000");
    r.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = r;
    x.fillRect(0, 0, 180, 210);
    bfGateIm[b] = g;
    return g;
  }
  function bfText(c, text, x, y, size, fill, w = 800) {
    c.font = `${w} ${size}px Fredoka, system-ui, sans-serif`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.lineJoin = "round";
    c.lineWidth = Math.max(3, size / 4);
    c.strokeStyle = "rgba(25,12,40,.92)";
    c.strokeText(text, x, y);
    c.fillStyle = fill;
    c.fillText(text, x, y);
  }
  function bfBar(c, x, y, w, h, f, col) {
    c.fillStyle = "rgba(20,10,30,.82)";
    rr(c, x - 1, y - 1, w + 2, h + 2, 3);
    c.fill();
    c.fillStyle = col;
    rr(c, x, y, Math.max(0, w * Math.min(1, f)), h, 2);
    c.fill();
  }
  // ---------- Battlefield arena: a painted field per map, made once and kept as a picture ----------
  // ground: the field's two tones; path: the road from the gate to the camp; wall: the fortress around the gate;
  // camp: your rampart; style: how the ground is drawn; deco: what lies along the sides
  var BF_THEME = {
    ruins: { ground: ["#86b64f", "#74a343"], path: ["#c9c1a4", "#b3aa8c"], wall: ["#9a968a", "#7c786c"], glow: "#5fe8ff", style: "grass", deco: "ruins" },
    flora: { ground: ["#5a9640", "#4a8236"], path: ["#9a7a52", "#86683f"], wall: ["#6e5a44", "#584634"], glow: "#a8ff6a", style: "grass", deco: "flora" },
    aqua: { ground: ["#93d3da", "#7cc0c9"], path: ["#c4ecef", "#a9dde2"], wall: ["#6a9ab0", "#54809a"], glow: "#6ae0ff", style: "tiles", deco: "aqua" },
    sand: { ground: ["#ebcd8f", "#dcb978"], path: ["#f4e2b2", "#e6cf98"], wall: ["#cc9d5e", "#b0834a"], glow: "#ffd24a", style: "sand", deco: "sand" },
    forge: { ground: ["#4f454e", "#433a42"], path: ["#65585f", "#564a51"], wall: ["#3e343a", "#2e262b"], glow: "#ff8a2a", style: "tiles", deco: "forge" },
    crystal: { ground: ["#4e4070", "#42365f"], path: ["#6e5e92", "#5e4f80"], wall: ["#332a52", "#282042"], glow: "#c08aff", style: "tiles", deco: "crystal" },
    clock: { ground: ["#8e7452", "#7c6444"], path: ["#b09064", "#9a7c54"], wall: ["#5e4d3a", "#4a3c2c"], glow: "#ffc84a", style: "plates", deco: "clock" },
    celestial: { ground: ["#e9e7f5", "#d9d6ea"], path: ["#f6ebc4", "#eadbaa"], wall: ["#cfcbe6", "#b6b1d4"], glow: "#ffe08a", style: "tiles", deco: "celestial" },
    shadow: { ground: ["#433f56", "#38344b"], path: ["#524d68", "#47425c"], wall: ["#2c283c", "#221f30"], glow: "#b98aff", style: "tiles", deco: "shadow" },
    astral: { ground: ["#221d46", "#1b173a"], path: ["#342f66", "#2b2756"], wall: ["#17132f", "#110e25"], glow: "#8ab0ff", style: "space", deco: "astral" }
  };
  var BF_WALL_Y = 106, BF_RAMP_Y = 604;
  var bfArenaCache = null;
  function bfRng(seed) {
    let a = seed >>> 0;
    return () => {
      a = a + 0x6d2b79f5 >>> 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  // a colour a little lighter (k > 0) or darker (k < 0)
  function bfShade(hex, k) {
    const n = parseInt(hex.slice(1), 16), f = (v) => Math.round(Math.max(0, Math.min(255, k > 0 ? v + (255 - v) * k : v * (1 + k))));
    return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`;
  }
  // the road's half width at height y: it winds a little on its way down
  function bfPathX(y) {
    return BF_W / 2 + Math.sin(y / 90) * 14;
  }
  function bfPathW(y) {
    return 66 + Math.sin(y / 60 + 1) * 6;
  }
  function bfStone(c, x, y, w, h, top, side, r = 4) {
    c.fillStyle = side;
    rr(c, x, y, w, h, r);
    c.fill();
    c.fillStyle = top;
    rr(c, x, y, w, h - 3, r);
    c.fill();
    c.strokeStyle = "rgba(20,12,24,.55)";
    c.lineWidth = 1.4;
    rr(c, x, y, w, h, r);
    c.stroke();
    c.fillStyle = "rgba(255,255,255,.16)";
    rr(c, x + 2, y + 1.5, w - 4, 2.5, 1.5);
    c.fill();
  }
  function bfArenaGround(c, T, R, X0, Y0, X1, Y1) {
    const [g0, g1] = T.ground;
    const gr = c.createLinearGradient(0, BF_WALL_Y, 0, BF_RAMP_Y);
    gr.addColorStop(0, bfShade(g1, -0.12));
    gr.addColorStop(0.45, g0);
    gr.addColorStop(1, g1);
    c.fillStyle = gr;
    c.fillRect(X0, BF_WALL_Y, X1 - X0, BF_RAMP_Y - BF_WALL_Y + 4);
    if (T.style === "grass") {
      // soft patches of lighter and darker grass, then tufts
      for (let i = 0; i < 90; i++) {
        const x = X0 + R() * (X1 - X0), y = BF_WALL_Y + R() * (BF_RAMP_Y - BF_WALL_Y), r = 14 + R() * 30;
        c.fillStyle = R() < 0.5 ? "rgba(255,255,200,.07)" : "rgba(20,50,10,.08)";
        c.beginPath();
        c.ellipse(x, y, r * 1.5, r, 0, 0, Math.PI * 2);
        c.fill();
      }
      c.lineCap = "round";
      for (let i = 0; i < 260; i++) {
        const x = X0 + R() * (X1 - X0), y = BF_WALL_Y + 10 + R() * (BF_RAMP_Y - BF_WALL_Y - 10), s = 3 + R() * 4;
        c.strokeStyle = R() < 0.5 ? bfShade(g0, 0.22) : bfShade(g1, -0.22);
        c.lineWidth = 1.5;
        c.beginPath();
        c.moveTo(x - s * 0.6, y);
        c.lineTo(x - s * 0.9, y - s);
        c.moveTo(x, y);
        c.lineTo(x, y - s * 1.3);
        c.moveTo(x + s * 0.6, y);
        c.lineTo(x + s * 0.9, y - s);
        c.stroke();
      }
    } else if (T.style === "sand") {
      c.lineCap = "round";
      for (let i = 0; i < 46; i++) {
        const x = X0 + R() * (X1 - X0), y = BF_WALL_Y + 12 + R() * (BF_RAMP_Y - BF_WALL_Y - 12), w = 30 + R() * 50;
        c.strokeStyle = "rgba(150,100,40,.18)";
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(x - w / 2, y);
        c.quadraticCurveTo(x, y - 7, x + w / 2, y);
        c.stroke();
        c.strokeStyle = "rgba(255,250,220,.25)";
        c.beginPath();
        c.moveTo(x - w / 2 + 4, y - 3);
        c.quadraticCurveTo(x, y - 10, x + w / 2 - 4, y - 3);
        c.stroke();
      }
      for (let i = 0; i < 400; i++) {
        c.fillStyle = R() < 0.5 ? "rgba(140,90,30,.2)" : "rgba(255,255,230,.3)";
        c.fillRect(X0 + R() * (X1 - X0), BF_WALL_Y + R() * (BF_RAMP_Y - BF_WALL_Y), 1.6, 1.6);
      }
    } else if (T.style === "space") {
      for (let i = 0; i < 40; i++) {
        const x = X0 + R() * (X1 - X0), y = BF_WALL_Y + R() * (BF_RAMP_Y - BF_WALL_Y), r = 20 + R() * 50;
        const ng = c.createRadialGradient(x, y, 0, x, y, r);
        ng.addColorStop(0, R() < 0.5 ? "rgba(140,90,255,.16)" : "rgba(80,160,255,.13)");
        ng.addColorStop(1, "rgba(0,0,0,0)");
        c.fillStyle = ng;
        c.fillRect(x - r, y - r, r * 2, r * 2);
      }
      for (let i = 0; i < 220; i++) {
        c.fillStyle = `rgba(255,255,255,${0.25 + R() * 0.6})`;
        const s = R() < 0.9 ? 1.2 : 2.4;
        c.fillRect(X0 + R() * (X1 - X0), BF_WALL_Y + R() * (BF_RAMP_Y - BF_WALL_Y), s, s);
      }
      // floating floor tiles, the arena's walkway through the void
      for (let y = BF_WALL_Y + 14; y < BF_RAMP_Y; y += 46) for (let x = 6 + (y / 46 % 2) * 23; x < BF_W; x += 46) {
        c.strokeStyle = "rgba(138,176,255,.13)";
        c.lineWidth = 1.2;
        rr(c, x, y, 40, 40, 6);
        c.stroke();
      }
    } else {
      // flagstones or plates in staggered rows
      const plate = T.style === "plates", rowH = plate ? 44 : 34;
      for (let y = BF_WALL_Y + 2, row = 0; y < BF_RAMP_Y + 4; y += rowH, row++) {
        let x = X0 - (row % 2) * 24;
        while (x < X1) {
          const w = plate ? 60 : 34 + R() * 26, tone = R();
          c.fillStyle = tone < 0.33 ? bfShade(g0, 0.05) : tone < 0.66 ? g0 : bfShade(g1, -0.04);
          rr(c, x + 1.5, y + 1.5, w - 3, rowH - 3, plate ? 3 : 5);
          c.fill();
          c.fillStyle = "rgba(255,255,255,.07)";
          rr(c, x + 3, y + 3, w - 6, 3, 2);
          c.fill();
          if (plate) {
            c.fillStyle = "rgba(40,25,10,.45)";
            for (const [px, py] of [[6, 6], [w - 8, 6], [6, rowH - 8], [w - 8, rowH - 8]]) {
              c.beginPath();
              c.arc(x + px, y + py, 1.8, 0, Math.PI * 2);
              c.fill();
            }
          } else if (R() < 0.18) {
            c.strokeStyle = "rgba(0,0,0,.16)";
            c.lineWidth = 1;
            c.beginPath();
            c.moveTo(x + w * 0.3, y + 5);
            c.lineTo(x + w * 0.45, y + rowH * 0.5);
            c.lineTo(x + w * 0.38, y + rowH - 6);
            c.stroke();
          }
          x += w;
        }
      }
      c.fillStyle = "rgba(0,0,0,.06)";
      c.fillRect(X0, BF_WALL_Y, X1 - X0, BF_RAMP_Y - BF_WALL_Y);
    }
  }
  function bfArenaPath(c, T, R) {
    // the road from the gate down to the camp
    c.save();
    c.beginPath();
    for (let y = BF_WALL_Y - 4; y <= BF_RAMP_Y + 4; y += 8) c.lineTo(bfPathX(y) - bfPathW(y), y);
    for (let y = BF_RAMP_Y + 4; y >= BF_WALL_Y - 4; y -= 8) c.lineTo(bfPathX(y) + bfPathW(y), y);
    c.closePath();
    c.fillStyle = "rgba(0,0,0,.12)";
    c.save();
    c.translate(0, 3);
    c.fill();
    c.restore();
    c.fillStyle = T.path[1];
    c.fill();
    c.clip();
    for (let y = BF_WALL_Y - 4, row = 0; y < BF_RAMP_Y + 8; y += 26, row++) {
      const cx = bfPathX(y + 13), hw = bfPathW(y + 13) + 8;
      let x = cx - hw - (row % 2) * 14;
      while (x < cx + hw) {
        const w = 24 + R() * 16;
        c.fillStyle = R() < 0.5 ? T.path[0] : bfShade(T.path[0], -0.05);
        rr(c, x + 1.5, y + 1.5, w - 3, 23, 6);
        c.fill();
        c.fillStyle = "rgba(255,255,255,.14)";
        rr(c, x + 3.5, y + 3, w - 7, 3, 2);
        c.fill();
        x += w;
      }
    }
    c.restore();
    // a worn edge along both sides
    c.strokeStyle = "rgba(40,25,20,.22)";
    c.lineWidth = 2.5;
    for (const s of [-1, 1]) {
      c.beginPath();
      for (let y = BF_WALL_Y; y <= BF_RAMP_Y; y += 8) c.lineTo(bfPathX(y) + s * bfPathW(y), y);
      c.stroke();
    }
  }
  // one piece of side decoration, standing on (x, y)
  function bfDeco(c, kind, x, y, s, R, T) {
    const out = "rgba(25,15,30,.7)";
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.lineWidth = 1.6;
    c.strokeStyle = out;
    const shadow = (w) => {
      c.fillStyle = "rgba(0,0,0,.18)";
      c.beginPath();
      c.ellipse(0, 1, w, w * 0.32, 0, 0, Math.PI * 2);
      c.fill();
    };
    const rock = (col) => {
      shadow(15);
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(-14, 0);
      c.lineTo(-11, -10);
      c.lineTo(-2, -15);
      c.lineTo(9, -12);
      c.lineTo(14, -2);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = "rgba(255,255,255,.2)";
      c.beginPath();
      c.moveTo(-10, -9);
      c.lineTo(-2, -13);
      c.lineTo(4, -11);
      c.lineTo(-4, -8);
      c.fill();
    };
    const bush = (a, b2) => {
      shadow(16);
      for (const [bx, by, r] of [[-8, -7, 8], [7, -7, 8], [0, -12, 9]]) {
        c.fillStyle = a;
        c.beginPath();
        c.arc(bx, by, r, 0, Math.PI * 2);
        c.fill();
        c.stroke();
      }
      c.fillStyle = b2;
      for (const [bx, by] of [[-6, -12], [4, -15], [8, -9]]) {
        c.beginPath();
        c.arc(bx, by, 2.2, 0, Math.PI * 2);
        c.fill();
      }
    };
    switch (kind) {
      case "rock": rock(bfShade(T.wall[0], -0.05)); break;
      case "bush": bush("#4f8f38", "#ffd8e8"); break;
      case "flower":
        for (let i = 0; i < 4; i++) {
          const fx = (i - 1.5) * 6, fy = -3 - (i % 2) * 4;
          c.strokeStyle = "#3e7a2e";
          c.beginPath();
          c.moveTo(fx, 0);
          c.lineTo(fx, fy);
          c.stroke();
          c.fillStyle = ["#ffe26a", "#ff9ac0", "#ffffff", "#c8a8ff"][i];
          c.beginPath();
          c.arc(fx, fy, 2.6, 0, Math.PI * 2);
          c.fill();
        }
        break;
      case "pillar":
        shadow(14);
        c.fillStyle = bfShade(T.wall[0], 0.08);
        c.fillRect(-9, -34, 18, 34);
        c.strokeRect(-9, -34, 18, 34);
        c.fillStyle = bfShade(T.wall[0], 0.2);
        c.fillRect(-12, -40, 24, 7);
        c.strokeRect(-12, -40, 24, 7);
        c.fillStyle = "rgba(0,0,0,.14)";
        c.fillRect(3, -34, 6, 34);
        c.fillStyle = "#6aa84a";
        c.beginPath();
        c.ellipse(-4, -40, 9, 3.5, 0, 0, Math.PI * 2);
        c.fill();
        break;
      case "mushroom":
        shadow(12);
        c.fillStyle = "#f4ead0";
        c.fillRect(-3.5, -12, 7, 12);
        c.strokeRect(-3.5, -12, 7, 12);
        c.fillStyle = R() < 0.5 ? "#d84a6a" : "#9a5ad8";
        c.beginPath();
        c.ellipse(0, -13, 12, 8, 0, Math.PI, 0);
        c.closePath();
        c.fill();
        c.stroke();
        c.fillStyle = "#fff";
        for (const [mx, my] of [[-5, -16], [3, -18], [6, -14]]) {
          c.beginPath();
          c.arc(mx, my, 1.8, 0, Math.PI * 2);
          c.fill();
        }
        break;
      case "fern":
        c.strokeStyle = "#2f6a28";
        c.lineWidth = 2.2;
        for (const a of [-0.9, -0.4, 0.1, 0.6, 1.0]) {
          c.beginPath();
          c.moveTo(0, 0);
          c.quadraticCurveTo(Math.sin(a) * 10, -12, Math.sin(a) * 18, -14 + Math.abs(a) * 6);
          c.stroke();
        }
        break;
      case "lily":
        c.fillStyle = "rgba(60,140,170,.35)";
        c.beginPath();
        c.ellipse(0, -2, 22, 9, 0, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = "#5fae4a";
        c.beginPath();
        c.moveTo(0, -3);
        c.arc(0, -3, 9, 0.4, Math.PI * 2 - 0.2);
        c.closePath();
        c.fill();
        c.stroke();
        c.fillStyle = "#ffb0d0";
        c.beginPath();
        c.arc(4, -6, 3, 0, Math.PI * 2);
        c.fill();
        break;
      case "puddle":
        c.fillStyle = "rgba(70,160,200,.35)";
        c.beginPath();
        c.ellipse(0, 0, 24, 9, 0, 0, Math.PI * 2);
        c.fill();
        c.strokeStyle = "rgba(255,255,255,.5)";
        c.beginPath();
        c.ellipse(-4, -2, 10, 3, 0, Math.PI * 1.1, Math.PI * 1.7);
        c.stroke();
        break;
      case "pot":
        shadow(11);
        c.fillStyle = "#c8743a";
        c.beginPath();
        c.moveTo(-5, -22);
        c.lineTo(5, -22);
        c.quadraticCurveTo(14, -12, 8, 0);
        c.lineTo(-8, 0);
        c.quadraticCurveTo(-14, -12, -5, -22);
        c.fill();
        c.stroke();
        c.fillStyle = "#2a4a8a";
        c.fillRect(-10, -12, 20, 3);
        break;
      case "cactus":
        shadow(10);
        c.fillStyle = "#5aa84a";
        rr(c, -5, -28, 10, 28, 5);
        c.fill();
        c.stroke();
        rr(c, 4, -20, 9, 6, 3);
        c.fill();
        rr(c, 9, -26, 5, 11, 2.5);
        c.fill();
        c.stroke();
        break;
      case "lava":
        c.fillStyle = "rgba(255,120,30,.5)";
        c.strokeStyle = "#ffb040";
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(-20, 0);
        c.lineTo(-8, -3);
        c.lineTo(-2, 2);
        c.lineTo(8, -2);
        c.lineTo(20, 1);
        c.stroke();
        c.lineWidth = 5;
        c.strokeStyle = "rgba(255,120,30,.25)";
        c.stroke();
        break;
      case "ember":
        rock("#3a3036");
        c.fillStyle = "#ff8a2a";
        c.beginPath();
        c.moveTo(-6, -9);
        c.lineTo(0, -4);
        c.lineTo(6, -10);
        c.lineWidth = 2;
        c.strokeStyle = "#ff9a3a";
        c.stroke();
        break;
      case "crystal":
        shadow(12);
        for (const [cx2, h, w, a] of [[-6, 26, 7, -0.25], [4, 34, 8, 0.1], [11, 18, 6, 0.4]]) {
          c.save();
          c.translate(cx2, 0);
          c.rotate(a);
          c.fillStyle = R() < 0.5 ? "#b88aff" : "#7ad8ff";
          c.beginPath();
          c.moveTo(-w / 2, 0);
          c.lineTo(-w / 2, -h * 0.75);
          c.lineTo(0, -h);
          c.lineTo(w / 2, -h * 0.75);
          c.lineTo(w / 2, 0);
          c.closePath();
          c.fill();
          c.stroke();
          c.fillStyle = "rgba(255,255,255,.35)";
          c.fillRect(-w / 2 + 1.5, -h * 0.72, 2, h * 0.6);
          c.restore();
        }
        break;
      case "gear": {
        c.fillStyle = "rgba(0,0,0,.16)";
        c.beginPath();
        c.arc(1, 1, 15, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = "#c89a4a";
        c.beginPath();
        for (let i = 0; i < 16; i++) {
          const a = i / 16 * Math.PI * 2, r = i % 2 ? 11 : 14;
          c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        c.closePath();
        c.fill();
        c.stroke();
        c.fillStyle = "#6a4a2a";
        c.beginPath();
        c.arc(0, 0, 4, 0, Math.PI * 2);
        c.fill();
        break;
      }
      case "pipe":
        shadow(14);
        c.fillStyle = "#a87a44";
        c.fillRect(-14, -8, 28, 8);
        c.strokeRect(-14, -8, 28, 8);
        c.fillStyle = "#c89a5a";
        c.fillRect(-4, -26, 8, 20);
        c.strokeRect(-4, -26, 8, 20);
        c.fillRect(-6, -28, 12, 4);
        break;
      case "cloud":
        c.fillStyle = "rgba(255,255,255,.75)";
        for (const [cx2, cy, r] of [[-10, -4, 9], [0, -8, 11], [11, -4, 8]]) {
          c.beginPath();
          c.arc(cx2, cy, r, 0, Math.PI * 2);
          c.fill();
        }
        break;
      case "goldpillar":
        shadow(13);
        c.fillStyle = "#f4f2fc";
        c.fillRect(-8, -36, 16, 36);
        c.strokeRect(-8, -36, 16, 36);
        c.fillStyle = "#f0c85a";
        c.fillRect(-11, -42, 22, 6);
        c.strokeRect(-11, -42, 22, 6);
        c.fillRect(-11, -3, 22, 4);
        c.fillStyle = "rgba(120,110,170,.15)";
        c.fillRect(2, -36, 6, 36);
        break;
      case "grave":
        shadow(11);
        c.fillStyle = "#6e6a84";
        c.beginPath();
        c.moveTo(-9, 0);
        c.lineTo(-9, -16);
        c.arc(0, -16, 9, Math.PI, 0);
        c.lineTo(9, 0);
        c.closePath();
        c.fill();
        c.stroke();
        c.strokeStyle = "rgba(20,10,30,.5)";
        c.beginPath();
        c.moveTo(0, -20);
        c.lineTo(0, -10);
        c.moveTo(-4, -16);
        c.lineTo(4, -16);
        c.stroke();
        break;
      case "candle":
        c.fillStyle = "#e8e0c8";
        for (const [cx2, h] of [[-5, 10], [2, 14], [8, 8]]) {
          c.fillRect(cx2 - 2, -h, 4, h);
          c.fillStyle = "rgba(185,138,255,.5)";
          c.beginPath();
          c.arc(cx2, -h - 3, 4, 0, Math.PI * 2);
          c.fill();
          c.fillStyle = "#e8e0c8";
        }
        break;
      case "rune":
        c.strokeStyle = "rgba(138,176,255,.45)";
        c.lineWidth = 1.5;
        c.beginPath();
        c.ellipse(0, 0, 20, 8, 0, 0, Math.PI * 2);
        c.stroke();
        c.beginPath();
        c.ellipse(0, 0, 13, 5, 0, 0, Math.PI * 2);
        c.stroke();
        break;
      case "shard":
        c.fillStyle = "#4a3a8a";
        c.beginPath();
        c.moveTo(-8, 0);
        c.lineTo(-3, -18);
        c.lineTo(5, -12);
        c.lineTo(8, 0);
        c.closePath();
        c.fill();
        c.stroke();
        c.fillStyle = "#ffe08a";
        c.beginPath();
        c.arc(-1, -8, 1.6, 0, Math.PI * 2);
        c.fill();
        break;
    }
    c.restore();
  }
  var BF_DECO = {
    ruins: ["rock", "bush", "flower", "pillar", "flower"], flora: ["mushroom", "fern", "bush", "mushroom", "flower"],
    aqua: ["lily", "puddle", "rock", "lily"], sand: ["pot", "cactus", "rock", "pot"], forge: ["ember", "rock", "ember", "lava"],
    crystal: ["crystal", "rock", "crystal"], clock: ["gear", "pipe", "gear"], celestial: ["cloud", "goldpillar", "cloud"],
    shadow: ["grave", "candle", "rock", "grave"], astral: ["shard", "rune", "shard"]
  };
  function bfArenaDeco(c, T, R, X0, Y0, X1, Y1, out = null) {
    const kinds = BF_DECO[T.deco], items = [];
    // along both sides of the field, clear of the road and the fighting space in the middle
    for (let y = BF_WALL_Y + 30; y < BF_RAMP_Y - 8; y += 34 + R() * 26) {
      for (const side of [-1, 1]) {
        if (R() < 0.3) continue;
        const x = side < 0 ? X0 + 8 + R() * (30 - X0 * 0.6) : X1 - 8 - R() * (30 + (X1 - BF_W) * 0.6);
        items.push([kinds[Math.floor(R() * kinds.length)], x, y, 0.8 + R() * 0.45]);
      }
    }
    // a few flat ones out in the field
    for (let i = 0; i < 7; i++) {
      const flat = { grass: "flower", sand: "rock", tiles: null, plates: "gear", space: "rune" }[T.style] ?? (T.deco === "aqua" ? "puddle" : T.deco === "forge" && i < 3 ? "lava" : null);
      if (!flat) break;
      const y = BF_WALL_Y + 60 + R() * (BF_RAMP_Y - BF_WALL_Y - 100), x = 60 + R() * (BF_W - 120);
      if (Math.abs(x - bfPathX(y)) < bfPathW(y) + 10) continue;
      items.push([flat, x, y, 0.7 + R() * 0.3]);
    }
    items.sort((a, b2) => a[2] - b2[2]);
    if (out) return void out.push(...items);
    for (const [k, x, y, s] of items) bfDeco(c, k, x, y, s, R, T);
  }
  // the fortress wall across the top, with the arch the gate opens in
  function bfArenaWall(c, T, R, X0, Y0, X1) {
    const [w0, w1] = T.wall, top = Math.min(Y0, -10);
    c.fillStyle = bfShade(w1, -0.35);
    c.fillRect(X0, top, X1 - X0, BF_WALL_Y - top);
    // block courses, lighter toward the ground
    for (let y = BF_WALL_Y - 24, row = 0; y > top - 24; y -= 22, row++) {
      let x = X0 - (row % 2) * 20;
      const dark = Math.min(0.16, row * 0.04);
      while (x < X1) {
        const w = 34 + R() * 18;
        bfStone(c, x + 1, y + 1, w - 2, 20, bfShade(R() < 0.5 ? w0 : bfShade(w0, -0.04), -dark), bfShade(w1, -dark - 0.1), 3);
        x += w;
      }
    }
    // a heavier base course and its shadow on the ground
    for (let x = X0 - 10; x < X1; x += 44) bfStone(c, x + 1, BF_WALL_Y - 2, 42, 14, bfShade(w0, 0.06), w1, 3);
    const sh = c.createLinearGradient(0, BF_WALL_Y + 12, 0, BF_WALL_Y + 40);
    sh.addColorStop(0, "rgba(0,0,0,.28)");
    sh.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = sh;
    c.fillRect(X0, BF_WALL_Y + 12, X1 - X0, 28);
    // the arch: two towers and a ring of wedge stones around a dark opening
    const gx = BF_GATE.x, gy = BF_GATE.y + 4;
    for (const s of [-1, 1]) {
      const tx = gx + s * 74;
      for (let y = BF_WALL_Y - 4; y > -40; y -= 20) bfStone(c, tx - 17, y - 18, 34, 20, bfShade(w0, 0.12), w1, 3);
      bfStone(c, tx - 22, -46, 44, 14, bfShade(w0, 0.18), w1, 3);
    }
    c.save();
    c.beginPath();
    c.moveTo(gx - 50, BF_WALL_Y + 8);
    c.lineTo(gx - 50, gy);
    c.arc(gx, gy, 50, Math.PI, 0);
    c.lineTo(gx + 50, BF_WALL_Y + 8);
    c.closePath();
    const op = c.createLinearGradient(0, gy - 50, 0, BF_WALL_Y);
    op.addColorStop(0, "#07040d");
    op.addColorStop(1, "#1a1024");
    c.fillStyle = op;
    c.fill();
    c.restore();
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI + i / 10 * Math.PI, a2 = a + Math.PI / 10 * 0.92;
      c.beginPath();
      c.arc(gx, gy, 66, a - 0.02, a2 - 0.02);
      c.arc(gx, gy, 50, a2 - 0.02, a - 0.02, true);
      c.closePath();
      c.fillStyle = i === 5 ? bfShade(w0, 0.32) : bfShade(w0, 0.16);
      c.fill();
      c.strokeStyle = "rgba(20,12,24,.6)";
      c.lineWidth = 1.4;
      c.stroke();
    }
    for (const s of [-1, 1]) {
      for (let y = gy; y < BF_WALL_Y + 6; y += 17) bfStone(c, gx + s * 58 - 8, y, 16, 17, bfShade(w0, 0.14), w1, 2);
    }
    // keystone gem in the map's colour
    c.fillStyle = T.glow;
    c.beginPath();
    c.moveTo(gx, gy - 64);
    c.lineTo(gx + 6, gy - 57);
    c.lineTo(gx, gy - 50);
    c.lineTo(gx - 6, gy - 57);
    c.closePath();
    c.fill();
    c.strokeStyle = "rgba(20,12,24,.7)";
    c.stroke();
    // banners on the wall
    for (const bx of [gx - 134, gx + 134]) {
      c.fillStyle = "rgba(0,0,0,.25)";
      c.fillRect(bx - 15, 20, 32, 56);
      c.fillStyle = "#7a2a3a";
      c.beginPath();
      c.moveTo(bx - 16, 16);
      c.lineTo(bx + 16, 16);
      c.lineTo(bx + 16, 70);
      c.lineTo(bx, 80);
      c.lineTo(bx - 16, 70);
      c.closePath();
      c.fill();
      c.strokeStyle = "rgba(20,8,14,.7)";
      c.lineWidth = 1.6;
      c.stroke();
      c.fillStyle = T.glow;
      c.beginPath();
      c.arc(bx, 42, 7, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#c8a050";
      c.fillRect(bx - 19, 13, 38, 5);
    }
    // braziers either side of the arch (their fire is drawn live)
    for (const s of [-1, 1]) {
      const bx = gx + s * 102, by = BF_WALL_Y + 2;
      c.fillStyle = "rgba(0,0,0,.25)";
      c.beginPath();
      c.ellipse(bx, by + 4, 14, 4, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#3a2e34";
      c.fillRect(bx - 3, by - 20, 6, 22);
      c.fillStyle = "#5a4a50";
      c.beginPath();
      c.moveTo(bx - 13, by - 26);
      c.lineTo(bx + 13, by - 26);
      c.lineTo(bx + 8, by - 16);
      c.lineTo(bx - 8, by - 16);
      c.closePath();
      c.fill();
      c.strokeStyle = "rgba(20,12,24,.7)";
      c.stroke();
    }
  }
  // your camp: a rampart along the bottom, tents behind it
  function bfArenaCamp(c, T, R, X0, X1, Y1) {
    const y = BF_RAMP_Y, bottom = Math.max(Y1, BF_H + 10);
    c.fillStyle = "#3c4a2e";
    c.fillRect(X0, y + 30, X1 - X0, bottom - y);
    const cg = c.createLinearGradient(0, y + 30, 0, bottom);
    cg.addColorStop(0, "#5a6e40");
    cg.addColorStop(1, "#34422a");
    c.fillStyle = cg;
    c.fillRect(X0, y + 30, X1 - X0, bottom - y);
    // tents, only where the screen is taller than the field
    for (let x = X0 + 30; x < X1; x += 84) {
      const ty = y + 78 + (x * 7 % 13);
      if (ty > bottom) break;
      c.fillStyle = "rgba(0,0,0,.2)";
      c.beginPath();
      c.ellipse(x, ty + 2, 28, 6, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = x / 84 % 2 < 1 ? "#4a78d8" : "#e8e4d8";
      c.beginPath();
      c.moveTo(x - 26, ty);
      c.lineTo(x, ty - 30);
      c.lineTo(x + 26, ty);
      c.closePath();
      c.fill();
      c.strokeStyle = "rgba(20,20,40,.6)";
      c.lineWidth = 1.5;
      c.stroke();
      c.fillStyle = "#1e2a48";
      c.beginPath();
      c.moveTo(x - 6, ty);
      c.lineTo(x, ty - 14);
      c.lineTo(x + 6, ty);
      c.fill();
    }
    // the rampart: a stone wall with merlons
    c.fillStyle = "rgba(0,0,0,.22)";
    c.fillRect(X0, y - 10, X1 - X0, 8);
    for (let x = X0 - 8, i = 0; x < X1; x += 40, i++) bfStone(c, x + 1, y + 2, 38, 30, "#7a88b8", "#56628e", 3);
    for (let x = X0 + 4; x < X1; x += 30) bfStone(c, x, y - 9, 20, 13, "#8e9cca", "#5a6692", 2.5);
    // a gatehouse plate in the middle, for the camp's name and health
    bfStone(c, BF_W / 2 - 74, y + 4, 148, 26, "#4a5a94", "#34427a", 6);
    for (const bx of [24, BF_W - 24]) {
      c.fillStyle = "#c8a050";
      c.fillRect(bx - 1.5, y - 40, 3, 44);
      c.fillStyle = "#3a6ad8";
      c.beginPath();
      c.moveTo(bx + 1.5, y - 40);
      c.lineTo(bx + 24, y - 34);
      c.lineTo(bx + 1.5, y - 26);
      c.closePath();
      c.fill();
      c.strokeStyle = "rgba(10,20,50,.6)";
      c.lineWidth = 1.2;
      c.stroke();
    }
  }
  // the arena picture for the canvas as it is now (made again when the board or the size changes)
  function bfArena() {
    const v = bfView, key = `${bf.board}|${bfCv.width}|${bfCv.height}`;
    if (bfArenaCache?.key === key) return bfArenaCache.cv;
    const cv = document.createElement("canvas");
    cv.width = bfCv.width;
    cv.height = bfCv.height;
    const c = cv.getContext("2d"), T = BF_THEME[bf.board] ?? BF_THEME.ruins, R = bfRng(BF_GATES.indexOf(bf.board) * 7919 + 17);
    c.setTransform(v.dpr * v.k, 0, 0, v.dpr * v.k, v.dpr * v.ox, v.dpr * v.oy);
    const X0 = -v.ox / v.k - 2, Y0 = -v.oy / v.k - 2, X1 = BF_W + v.ox / v.k + 2, Y1 = BF_H + v.oy / v.k + 2;
    bfArenaGround(c, T, R, X0, Y0, X1, Y1);
    bfArenaPath(c, T, R);
    bfArenaDeco(c, T, R, X0, Y0, X1, Y1);
    bfArenaWall(c, T, R, X0, Y0, X1);
    bfArenaCamp(c, T, R, X0, X1, Y1);
    // a soft vignette keeps the eye on the middle
    const vg = c.createRadialGradient(BF_W / 2, BF_H * 0.52, BF_H * 0.3, BF_W / 2, BF_H * 0.52, BF_H * 0.78);
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(8,4,18,.32)");
    c.fillStyle = vg;
    c.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
    bfArenaCache = { key, cv };
    return cv;
  }
  // the live parts: the portal swirl, the braziers' fire and a few drifting motes
  function bfArenaLive(c, t2) {
    const T = BF_THEME[bf.board] ?? BF_THEME.ruins, gx = BF_GATE.x + (bf.gateShake > 0 ? Math.sin(t2 * 60) * 3 : 0), gy = BF_GATE.y + 4;
    c.save();
    c.beginPath();
    c.moveTo(gx - 49, BF_WALL_Y + 6);
    c.lineTo(gx - 49, gy);
    c.arc(gx, gy, 49, Math.PI, 0);
    c.lineTo(gx + 49, BF_WALL_Y + 6);
    c.closePath();
    c.clip();
    const pg = c.createRadialGradient(gx, gy + 14, 4, gx, gy + 14, 62);
    pg.addColorStop(0, "#ffffff");
    pg.addColorStop(0.18, T.glow);
    pg.addColorStop(1, "rgba(10,5,20,.2)");
    c.fillStyle = pg;
    c.fillRect(gx - 50, gy - 52, 100, 110);
    c.lineCap = "round";
    for (let i = 0; i < 4; i++) {
      c.strokeStyle = i % 2 ? "rgba(255,255,255,.45)" : "rgba(10,5,25,.35)";
      c.lineWidth = 4;
      c.beginPath();
      const a0 = t2 * 1.6 + i * Math.PI / 2;
      for (let k = 0; k <= 20; k++) {
        const a = a0 + k * 0.28, r = 4 + k * 2.2;
        c.lineTo(gx + Math.cos(a) * r, gy + 14 + Math.sin(a) * r * 0.9);
      }
      c.stroke();
    }
    c.restore();
    for (const s of [-1, 1]) {
      const bx = gx + s * 102, by = BF_WALL_Y - 24, f = 1 + Math.sin(t2 * 11 + s) * 0.12;
      const fg = c.createRadialGradient(bx, by, 2, bx, by, 30);
      fg.addColorStop(0, T.glow + "aa");
      fg.addColorStop(1, T.glow + "00");
      c.fillStyle = fg;
      c.fillRect(bx - 30, by - 30, 60, 60);
      c.fillStyle = "#ffb03a";
      c.beginPath();
      c.moveTo(bx - 9, by + 2);
      c.quadraticCurveTo(bx - 8, by - 14 * f, bx, by - 20 * f);
      c.quadraticCurveTo(bx + 8, by - 14 * f, bx + 9, by + 2);
      c.closePath();
      c.fill();
      c.fillStyle = "#fff2b0";
      c.beginPath();
      c.moveTo(bx - 4, by + 2);
      c.quadraticCurveTo(bx, by - 11 * f, bx + 4, by + 2);
      c.fill();
    }
    // motes: embers, petals, bubbles or stars, by map
    const col = { forge: "#ffa040", flora: "#c8ff8a", aqua: "rgba(255,255,255,.8)", celestial: "#fff4c0", shadow: "#c8a8ff", astral: "#ffffff", crystal: "#d8b8ff", sand: "#fff0c0", clock: "#ffd88a", ruins: "#e8ffb8" }[bf.board] ?? "#fff";
    c.fillStyle = col;
    for (let i = 0; i < 14; i++) {
      const p = (t2 * 0.05 + i * 0.0713) % 1, x = (i * 97.3 % BF_W) + Math.sin(t2 + i) * 10, y = BF_RAMP_Y - p * (BF_RAMP_Y - BF_WALL_Y);
      c.globalAlpha = Math.sin(p * Math.PI) * 0.55;
      c.beginPath();
      c.arc(x, y, 1.6 + (i % 3) * 0.5, 0, Math.PI * 2);
      c.fill();
    }
    c.globalAlpha = 1;
  }
  // ---------- Battlefield 2.5D: the same flat field, seen by a camera tilted back over the camp ----------
  // The game keeps working on flat ground positions; only drawing goes through bfProj, and taps come back
  // through bfUnproj. a: how strongly the far end shrinks; yF: where the foot of the wall sits on screen.
  var BF25 = { on: (() => {
    try {
      return localStorage.getItem("hpd-bf25") !== "0";
    } catch {
      return true;
    }
  })(), a: 0.5, yF: 222 };
  var bf25Cache = null;
  function bf25C() {
    return (BF_H - BF25.yF) * (1 + BF25.a) / (BF_H - BF_WALL_Y);
  }
  // ground (x, y) -> screen (X, Y), the upright scale k there and the ground's squash g
  function bfProj(x, y) {
    const C = bf25C(), L = BF_H - BF_WALL_Y, s = 1 / (1 + BF25.a * (BF_H - y) / L);
    return { X: BF_W / 2 + (x - BF_W / 2) * C * s, Y: BF_H - C * (BF_H - y) * s, k: C * s, g: C * s * s };
  }
  function bfUnproj(X, Y) {
    const C = bf25C(), L = BF_H - BF_WALL_Y, D = BF_H - Y, d = D / (C - BF25.a * D / L), y = BF_H - d;
    const s = 1 / (1 + BF25.a * d / L);
    return { x: BF_W / 2 + (X - BF_W / 2) / (C * s), y };
  }
  // drawing helpers: an upright thing standing at (x, y), something lying on the ground at (x, y), the wall
  function bfBB(c, x, y) {
    if (!BF25.on) return;
    const p = bfProj(x, y);
    c.transform(p.k, 0, 0, p.k, p.X - x * p.k, p.Y - y * p.k);
  }
  function bfGnd(c, x, y) {
    if (!BF25.on) return;
    const p = bfProj(x, y);
    c.transform(p.k, 0, 0, p.g, p.X - x * p.k, p.Y - y * p.g);
  }
  function bfWallT(c) {
    if (!BF25.on) return;
    const kF = bf25C() / (1 + BF25.a);
    c.transform(kF, 0, 0, kF, BF_W / 2 - BF_W / 2 * kF, BF25.yF - BF_WALL_Y * kF);
  }
  // where a ground point (x, y) falls in the local drawing space of something upright standing at (ax, ay)
  function bfLocal(ax, ay, x, y) {
    if (!BF25.on) return { x, y };
    const a = bfProj(ax, ay), p = bfProj(x, y);
    return { x: ax + (p.X - a.X) / a.k, y: ay + (p.Y - a.Y) / a.k };
  }
  // upright decorations stand up; flat ones lie on the ground
  var BF25_FLAT = new Set(["flower", "puddle", "lava", "rune", "lily", "gear"]);
  // the tilted arena, painted once per map and screen size
  function bfArena25() {
    const v = bfView, key = `${bf.board}|${bfCv.width}|${bfCv.height}|${BF25.a}|${BF25.yF}`;
    if (bf25Cache?.key === key) return bf25Cache.cv;
    const T = BF_THEME[bf.board] ?? BF_THEME.ruins, C = bf25C(), kF = C / (1 + BF25.a), dk = v.dpr * v.k;
    // the flat field the ground is cut from: wider than the screen, since the far end shows more of it
    const vx0 = -v.ox / v.k, vx1 = BF_W + v.ox / v.k, vyTop = -v.oy / v.k, vyBot = BF_H + v.oy / v.k;
    const X0 = BF_W / 2 + (vx0 - BF_W / 2) / kF - 6, X1 = BF_W - X0;
    const Y0 = -16, Y1 = bfUnproj(BF_W / 2, vyBot).y + 6;
    const q = dk * C, src = document.createElement("canvas");
    src.width = Math.ceil((X1 - X0) * q);
    src.height = Math.ceil((Y1 - Y0) * q);
    const s2 = src.getContext("2d");
    s2.setTransform(q, 0, 0, q, -X0 * q, -Y0 * q);
    const R = bfRng(BF_GATES.indexOf(bf.board) * 7919 + 17);
    bfArenaGround(s2, T, R, X0, Y0, X1, Y1);
    bfArenaPath(s2, T, R);
    const deco = [];
    bfArenaDeco(s2, T, R, vx0 - 2, vyTop - 2, vx1 + 2, vyBot + 2, deco);
    bfArenaWall(s2, T, R, X0, Y0, X1);
    bfArenaCamp(s2, T, R, X0, X1, Y1);
    const cv = document.createElement("canvas");
    cv.width = bfCv.width;
    cv.height = bfCv.height;
    const c = cv.getContext("2d");
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = "high";
    // far behind the wall: the sky and the land beyond the gate
    c.setTransform(dk, 0, 0, dk, v.dpr * v.ox, v.dpr * v.oy);
    bf25Backdrop(c, T, vx0, vx1, vyTop, BF25.yF - (BF_WALL_Y + 12) * kF);
    c.setTransform(1, 0, 0, 1, 0, 0);
    // the wall stands up at the back
    const wh = (BF_WALL_Y + 1 - Y0) * q;
    const wTop = BF25.yF - (BF_WALL_Y + 1 - Y0) * kF;
    c.drawImage(src, 0, 0, src.width, wh, v.dpr * (v.ox + (BF_W / 2 + (X0 - BF_W / 2) * kF) * v.k), v.dpr * (v.oy + wTop * v.k), (X1 - X0) * kF * dk, (BF_WALL_Y + 1 - Y0) * kF * dk);
    // the ground, one screen row at a time, from the foot of the wall down to the bottom of the screen
    const r0 = Math.floor(v.dpr * (v.oy + BF25.yF * v.k));
    for (let r = r0; r < cv.height; r++) {
      const Y = ((r + 0.5) / v.dpr - v.oy) / v.k, g = bfUnproj(BF_W / 2, Y), p = bfProj(BF_W / 2, g.y);
      const rows = Math.max(1, q / (dk * p.g)), sy = (g.y - Y0) * q - rows / 2;
      if (sy < 0 || sy + rows > src.height) continue;
      const dx = v.dpr * (v.ox + (BF_W / 2 + (X0 - BF_W / 2) * p.k) * v.k);
      c.drawImage(src, 0, sy, src.width, rows, dx, r, (X1 - X0) * p.k * dk, 1.02);
    }
    // a soft haze toward the far end, and the decorations standing on the ground
    c.setTransform(dk, 0, 0, dk, v.dpr * v.ox, v.dpr * v.oy);
    const hz = c.createLinearGradient(0, BF25.yF, 0, BF25.yF + 120);
    hz.addColorStop(0, "rgba(20,10,40,.28)");
    hz.addColorStop(1, "rgba(20,10,40,0)");
    c.fillStyle = hz;
    c.fillRect(vx0, BF25.yF, vx1 - vx0, 120);
    deco.sort((a2, b2) => a2[2] - b2[2]);
    const R2 = bfRng(BF_GATES.indexOf(bf.board) * 131 + 5);
    for (const [kd, x, y, sc] of deco) {
      c.save();
      if (BF25_FLAT.has(kd)) bfGnd(c, x, y);
      else bfBB(c, x, y);
      bfDeco(c, kd, x, y, sc, R2, T);
      c.restore();
    }
    const vg = c.createRadialGradient(BF_W / 2, BF_H * 0.55, BF_H * 0.3, BF_W / 2, BF_H * 0.55, BF_H * 0.8);
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(8,4,18,.34)");
    c.fillStyle = vg;
    c.fillRect(vx0, vyTop, vx1 - vx0, vyBot - vyTop);
    bf25Cache = { key, cv };
    return cv;
  }
  // the sky, far mountains and the towers of the dungeon beyond the wall, in the map's colours
  function bf25Backdrop(c, T, x0, x1, y0, yH) {
    const R = bfRng(BF_GATES.indexOf(bf.board) * 977 + 3), dark = T.style === "space" || bf.board === "shadow" || bf.board === "forge";
    const sky = c.createLinearGradient(0, y0, 0, yH + 20);
    sky.addColorStop(0, bfShade(T.wall[1], dark ? -0.82 : -0.62));
    sky.addColorStop(1, bfShade(T.glow, dark ? -0.55 : -0.25));
    c.fillStyle = sky;
    c.fillRect(x0, y0, x1 - x0, yH + 30 - y0);
    // stars on dark maps, soft clouds on the others
    for (let i = 0; i < 40; i++) {
      const x = x0 + R() * (x1 - x0), y = y0 + R() * (yH - y0) * 0.8;
      if (dark) {
        c.fillStyle = `rgba(255,255,240,${0.25 + R() * 0.55})`;
        c.fillRect(x, y, 1.4, 1.4);
      } else if (i < 7) {
        c.fillStyle = "rgba(255,255,255,.16)";
        for (let k = 0; k < 4; k++) {
          c.beginPath();
          c.ellipse(x + k * 12, y + Math.sin(k) * 3, 16, 7, 0, 0, Math.PI * 2);
          c.fill();
        }
      }
    }
    // two rows of hills, then the dungeon's towers with lit windows
    for (const [k, h, col] of [[0, 70, bfShade(T.glow, dark ? -0.72 : -0.5)], [1, 44, bfShade(T.wall[1], dark ? -0.66 : -0.48)]]) {
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(x0 - 20, yH + 20);
      let px = x0 - 20, py = yH - h * 0.5;
      c.lineTo(px, py);
      for (let x = x0 + 40; x <= x1 + 80; x += 60 + R() * 40) {
        const ny = yH - h * (0.35 + R() * 0.65) + k * 10;
        c.quadraticCurveTo((px + x) / 2, Math.min(py, ny) - h * 0.35, x, ny);
        px = x;
        py = ny;
      }
      c.lineTo(x1 + 80, yH + 20);
      c.closePath();
      c.fill();
    }
    const tw = bfShade(T.wall[1], dark ? -0.55 : -0.32);
    for (let i = 0; i < 7; i++) {
      const x = x0 + 20 + i / 6 * (x1 - x0 - 40) + (R() - 0.5) * 20, w = 14 + R() * 12, h = 30 + R() * 46;
      c.fillStyle = tw;
      c.fillRect(x - w / 2, yH - h, w, h + 20);
      c.beginPath();
      c.moveTo(x - w / 2 - 3, yH - h);
      c.lineTo(x, yH - h - 14 - R() * 10);
      c.lineTo(x + w / 2 + 3, yH - h);
      c.closePath();
      c.fill();
      c.fillStyle = T.glow;
      c.globalAlpha = 0.75;
      for (let j = 0; j < 2; j++) c.fillRect(x - 2, yH - h + 8 + j * 14, 4, 6);
      c.globalAlpha = 1;
    }
  }
  // effects: upright ones stand at their point, rings and splashes lie on the ground, lines go end to end
  function bf25Fx(c, f) {
    if (f.k === "line" || f.k === "seal") {
      const a = bfProj(f.x1, f.y1), b2 = bfProj(f.x2, f.y2);
      return Object.assign({}, f, { x1: a.X, y1: a.Y, x2: b2.X, y2: b2.Y });
    }
    if (f.k === "bolt") {
      const [x, y] = f.pts[f.pts.length - 1];
      bfBB(c, x, y);
      return f;
    }
    if (f.k === "zonehit") {
      const z = f.z, zx = z.strip ? (z.x0 + z.x1) / 2 : z.band ? BF_W / 2 : z.x;
      bfGnd(c, zx, z.y);
      return f;
    }
    if (f.k === "ring" || f.k === "splat" || f.k === "frost") bfGnd(c, f.x, f.y);
    else if (f.x !== void 0) bfBB(c, f.x, f.y);
    return f;
  }
  // particles and shots move in ground space; draw them where the camera sees them
  function bf25Parts(list) {
    return list.map((p) => {
      const q = bfProj(p.x, p.y), o = Object.assign({}, p, { x: q.X, y: q.Y, r: p.r * q.k, vx: p.vx * q.k, vy: p.vy * q.k });
      if (p.tx !== void 0) {
        const t = bfProj(p.tx, p.ty);
        o.tx = t.X;
        o.ty = t.Y;
      }
      return o;
    });
  }
  function bf25Shots(list) {
    return list.map((s) => {
      const a = bfProj(s.x, s.y), b2 = bfProj(s.tx, s.ty);
      return Object.assign({}, s, { x: a.X, y: a.Y, tx: b2.X, ty: b2.Y });
    });
  }
  function bf25Toggle() {
    BF25.on = !BF25.on;
    try {
      localStorage.setItem("hpd-bf25", BF25.on ? "1" : "0");
    } catch {
    }
    bfHud();
  }
  function bfRender(t2) {
    const c = bfCtx, b = bf.board, B = BOARDS[b], v = bfView;
    // the painted arena fills the whole canvas; the live parts go on top
    const sh = bf.shake > 0 ? Math.min(1, bf.shake * 4) * 4 : 0, shx = sh ? (Math.random() - 0.5) * sh : 0, shy = sh ? (Math.random() - 0.5) * sh : 0;
    c.setTransform(1, 0, 0, 1, 0, 0);
    if (sh) {
      // a jolt: the whole field moves a few pixels, drawn a little larger so no edge shows
      const A = BF25.on ? bfArena25() : bfArena(), e = 6 * v.dpr;
      c.drawImage(A, shx * v.dpr * v.k - e, shy * v.dpr * v.k - e, A.width + e * 2, A.height + e * 2);
    } else c.drawImage(BF25.on ? bfArena25() : bfArena(), 0, 0);
    c.setTransform(v.dpr * v.k, 0, 0, v.dpr * v.k, v.dpr * (v.ox + shx * v.k), v.dpr * (v.oy + shy * v.k));
    c.save();
    bfWallT(c);
    bfArenaLive(c, t2);
    // the dungeon gate
    {
      const gx = BF_GATE.x + (bf.gateShake > 0 ? Math.sin(t2 * 60) * 3 : 0), gy = BF_GATE.y;
      c.save();
      const f = Math.max(0, bf.gateHp / bf.gateMax);
      if (f < 0.66) {
        c.strokeStyle = "rgba(20,8,10,.85)";
        c.lineWidth = 2.5;
        c.lineCap = "round";
        for (const [a, bb, d] of [[-18, -30, 1], [14, -10, -1], [-4, 18, 1]].slice(0, f < 0.33 ? 3 : 1)) {
          c.beginPath();
          c.moveTo(gx + a, gy + bb);
          c.lineTo(gx + a + 10 * d, gy + bb + 12);
          c.lineTo(gx + a + 4 * d, gy + bb + 24);
          c.stroke();
        }
      }
      c.restore();
      bfText(c, bf.gateOpen ? `DUNGEON GATE \xB7 ${Math.ceil(f * 100)}%` : "DUNGEON GATE", BF_GATE.x, BF_WALL_Y + 18, 11, bf.gateOpen ? "#ffd24a" : "#ffe6d0");
      bfBar(c, BF_GATE.x - 50, BF_WALL_Y + 27, 100, 6, f, bf.gateOpen ? "#ffb02e" : "#ff5a5a");
    }
    c.restore();
    // the camp's name and health on the rampart's plate
    c.save();
    bfBB(c, BF_W / 2, BF_RAMP_Y + 12);
    bfText(c, "YOUR CAMP", BF_W / 2, BF_RAMP_Y + 12, 10, "#e4ecff");
    bfBar(c, BF_W / 2 - 60, BF_RAMP_Y + 20, 120, 6, bf.camp / bf.campMax, "#5fb0ff");
    c.restore();
    if (bf.phase === "prep") {
      // what the next wave brings, on a card under the gate
      if (bf.wave <= BF_WAVES) {
        c.save();
        c.font = "700 12px Fredoka, system-ui, sans-serif";
        const lines = [];
        let line = "";
        for (const w of bf.waveText.split(" ")) {
          if (c.measureText(line + " " + w).width > 300 && line) {
            lines.push(line);
            line = w;
          } else line = line ? line + " " + w : w;
        }
        if (line) lines.push(line);
        const ch = 40 + lines.length * 16, cy = BF25.on ? BF25.yF + 6 : 152;
        c.fillStyle = "rgba(0,0,0,.25)";
        rr(c, 42, cy + 3, BF_W - 84, ch, 14);
        c.fill();
        c.fillStyle = "rgba(22,12,40,.82)";
        rr(c, 42, cy, BF_W - 84, ch, 14);
        c.fill();
        c.strokeStyle = "#ffc83a";
        c.lineWidth = 2;
        c.stroke();
        c.restore();
        bfText(c, bf.wave === BF_WAVES ? `WAVE ${bf.wave} OF ${BF_WAVES} \xB7 THE GUARDIAN` : `WAVE ${bf.wave} OF ${BF_WAVES}`, BF_W / 2, cy + 17, 13, "#ffd24a");
        lines.forEach((l, k) => bfText(c, l, BF_W / 2, cy + 36 + k * 16, 12, "#f0e6ff", 700));
      }
      // the formation: soft tiles on the ground, the front row tinted blue
      for (let i = 0; i < 12; i++) {
        const p = bfSlotXY(i), sel = i === bf.sel, front = i < 4;
        c.save();
        bfGnd(c, p.x, p.y - 10);
        rr(c, p.x - 42, p.y - 44, 84, 68, 12);
        c.fillStyle = sel ? "rgba(255,220,120,.26)" : front ? "rgba(120,190,255,.14)" : "rgba(255,255,255,.1)";
        c.fill();
        c.lineWidth = sel ? 3 : 1.5;
        c.strokeStyle = sel ? "#ffd24a" : front ? "rgba(160,215,255,.55)" : "rgba(255,255,255,.32)";
        c.stroke();
        c.restore();
      }
      for (const [row, label, col] of [[0, "FRONT", "#2a6ad8"], [2, "BACK", "#8a5a1a"]]) {
        const y = BF_SLOT_Y[row] - 44;
        c.save();
        bfBB(c, 35, y);
        c.fillStyle = col;
        rr(c, 10, y - 8, 50, 15, 7.5);
        c.fill();
        bfText(c, label, 35, y, 9, "#ffffff");
        c.restore();
      }
      const drawn = [];
      bf.slots.forEach((sl, i) => {
        const p = bfSlotXY(i), drag = bf.drag?.slot === i;
        sl.forEach((u, k) => {
          const x = (drag ? bf.drag.x : p.x) + (sl.length > 1 ? (k - (sl.length - 1) / 2) * 26 : 0), y = (drag ? bf.drag.y : p.y) + (k % 2) * 5;
          drawn.push({ u, x, y, i, k });
        });
      });
      drawn.sort((a, b2) => a.y - b2.y);
      for (const d of drawn) {
        c.save();
        bfBB(c, d.x, d.y);
        if (bfSheetReady(d.u.id)) bfDrawSheetHero(c, { id: d.u.id, u: d.u, x: d.x, y: d.y, fv: 1, slot: d.i + d.k }, t2);
        else drawHero(c, d.u.id, d.x, d.y, BF_HERO_K, t2 + d.i * 0.7 + d.k, 0, true);
        bfBar(c, d.x - 14, d.y + 17, 28, 4, d.u.hp / d.u.max, d.u.hp < d.u.max * 0.4 ? "#ffb02e" : "#5fe07a");
        c.restore();
      }
      if (bf.sel >= 0 && bf.slots[bf.sel].length) {
        const u = bf.slots[bf.sel][0], def = HERO_BY_ID[u.id], p = bfSlotXY(bf.sel);
        c.save();
        bfBB(c, BF_W / 2, p.y - 60);
        bfText(c, `${def.name} ${"\u2605".repeat(u.st)} \xB7 ${{ tank: "Tank", melee: "Melee", ranged: "Ranged" }[bfClass(u.id)]} \xB7 ${bf.slots[bf.sel].length}/${MAX_STACK}`, BF_W / 2, p.y - 60, 12, BF_STAR_COL[u.st]);
        c.restore();
      }
    }
    // boss warning zones
    for (const m of bf.mons) {
      if (!m.mvWarn || !m.zones) continue;
      const [, , color, st] = BOSS_MOVES[m.type], q = 1 - Math.max(0, m.mvT) / 1.4;
      for (const z of m.zones) {
        c.save();
        bfGnd(c, z.strip ? (z.x0 + z.x1) / 2 : z.band ? BF_W / 2 : z.x, z.y);
        c.globalAlpha = 0.25 + q * 0.25;
        c.fillStyle = color;
        c.beginPath();
        if (z.strip) c.rect(z.x0, z.y - z.h / 2, z.x1 - z.x0, z.h);
        else if (z.band) c.rect(8, z.y - z.h / 2, BF_W - 16, z.h);
        else c.arc(z.x, z.y, z.r, 0, Math.PI * 2);
        c.fill();
        c.globalAlpha = 1;
        c.setLineDash([7, 5]);
        c.lineDashOffset = -t2 * 30;
        c.lineWidth = 2.5;
        c.strokeStyle = color;
        c.stroke();
        c.setLineDash([]);
        const zx = z.strip ? (z.x0 + z.x1) / 2 : z.band ? BF_W / 2 : z.x, zy = z.y;
        c.beginPath();
        c.arc(zx, zy, (z.band || z.strip ? 40 : z.r) * (1 - q * 0.6) + 8, 0, Math.PI * 2);
        c.lineWidth = 2 + q * 2;
        c.stroke();
        c.restore();
        c.save();
        bfBB(c, zx, zy);
        statusIcon(c, st ?? "stun", zx, zy - 6, 1, t2, color);
        bfText(c, (BOSS_STATUS[st]?.label ?? "HIT"), zx, zy + 16, 10, "#fff");
        c.restore();
      }
    }
    bfDrawPatWarn(c, t2);
    // fighters, drawn back to front
    const list = [];
    if (bf.phase === "fight") for (const h of bf.units) {
      if (h.u.hp > 0) {
        // walk distance, for the walk frames
        const d = Math.hypot(h.x - (h.lx ?? h.x), h.y - (h.ly ?? h.y));
        if (d > 0.05) {
          h.walk = (h.walk ?? 0) + d;
          h.movedAt = bf.t;
        }
        h.lx = h.x;
        h.ly = h.y;
        list.push({ y: h.y, h });
      } else if (bfSheetReady(h.id) && bf.t - h.koAt < BF_KO_LIE + 0.6) list.push({ y: h.y - 30, h });
    }
    for (const m of bf.mons) list.push({ y: m.y, m });
    if (bf.dying) {
      bf.dying = bf.dying.filter((m) => bf.t - m.deadAt < 1.2);
      for (const m of bf.dying) list.push({ y: m.y, m });
    }
    list.sort((a, b2) => a.y - b2.y);
    const drawItem = (o) => {
      if (o.h) {
        const h = o.h;
        if (h.goal) {
          c.save();
          c.setLineDash([5, 5]);
          c.strokeStyle = "rgba(255,255,255,.7)";
          c.lineWidth = 2;
          c.beginPath();
          c.moveTo(h.x, h.y);
          const gl = bfLocal(h.x, h.y, h.goal.x, h.goal.y);
          c.lineTo(gl.x, gl.y);
          c.stroke();
          c.restore();
        }
        bfDrawCharged(c, h, t2);
        if (bfSheetReady(h.id)) {
          c.save();
          if (h.u.hp <= 0) c.globalAlpha = Math.max(0, Math.min(1, (BF_KO_LIE + 0.6 - (bf.t - h.koAt)) / 0.6));
          bfDrawSheetHero(c, h, t2);
          c.restore();
          if (h.u.hp <= 0) return;
          bfBar(c, h.x - 15, h.y + 17, 30, 4, h.u.hp / h.u.max, h.u.hp < h.u.max * 0.4 ? "#ffb02e" : "#5fe07a");
        bfBar(c, h.x - 15, h.y + 22, 30, 3, Math.min(1, h.mana / h.def.skill.every), h.mana >= h.def.skill.every ? bfHeroCol(h) : "#6ab8ff");
          const st = h.stunT > 0 ? "stun" : h.burnT > 0 ? "burn" : h.blindT > 0 ? "blind" : null;
          if (st) statusIcon(c, st, h.x, h.y - 54, 0.7, t2, st === "burn" ? "#ff8a3a" : st === "blind" ? "#e8d8b0" : "#ffe86a");
          return;
        }
        c.save();
        if (h.flash > 0) c.globalAlpha = 0.55;
        // turn over a moment, like the bosses do, instead of flipping in one frame
        const fv = Math.abs(h.fv) < 0.15 ? Math.sign(h.fv || 1) * 0.15 : h.fv;
        c.translate(h.x, h.y);
        c.scale(fv, 1);
        c.translate(-h.x, -h.y);
        drawHero(c, h.id, h.x, h.y, BF_HERO_K, t2 + h.slot * 0.7, h.anim, true, h.cast);
        c.restore();
        bfBar(c, h.x - 15, h.y + 17, 30, 4, h.u.hp / h.u.max, h.u.hp < h.u.max * 0.4 ? "#ffb02e" : "#5fe07a");
        bfBar(c, h.x - 15, h.y + 22, 30, 3, Math.min(1, h.mana / h.def.skill.every), h.mana >= h.def.skill.every ? bfHeroCol(h) : "#6ab8ff");
        const st = h.stunT > 0 ? "stun" : h.burnT > 0 ? "burn" : h.blindT > 0 ? "blind" : null;
        if (st) statusIcon(c, st, h.x, h.y - 54, 0.7, t2, st === "burn" ? "#ff8a3a" : st === "blind" ? "#e8d8b0" : "#ffe86a");
      } else {
        const m = o.m, k = m.boss ? 2.7 : m.mini ? 0.95 : 1.35;
        bfDrawPatAura(c, m, k, t2);
        c.save();
        // an attack lunges toward the target and back
        const la = bf.t - (m.atkAt ?? -9);
        if (!m.boss && la < 0.24) c.translate((m.ax ?? 0) * Math.sin(la / 0.24 * Math.PI) * 8, (m.ay ?? 0) * Math.sin(la / 0.24 * Math.PI) * 8);
        // winding up: a shake
        if (m.patWarn > 0) c.translate(Math.sin(t2 * 50) * 1.2, 0);
        c.translate(m.x, m.y);
        c.scale(k, k);
        c.translate(-m.x, -m.y);
        if (m.phaseT > 0) c.globalAlpha = 0.35;
        if (m.deadAt !== void 0) c.globalAlpha = Math.max(0, Math.min(1, (1.2 - (bf.t - m.deadAt)) / 0.3));
        curMon = m;
        drawMonster(c, m.type, m.x, m.y, m.dir, t2 + m.id, !m.boss && m.flash > 0.07, m.iceT > 0, m.stunT > 0 && !(m.iceT > 0));
        curMon = null;
        c.restore();
        if (m.deadAt !== void 0) return;
        if (m.iceT > 0) bfDrawIce(c, m, k);
        if (m.stoneT > 0 || m.shell > 0) {
          c.save();
          c.globalAlpha = 0.5;
          c.strokeStyle = m.stoneT > 0 ? "#c8a57a" : "#8ad8ff";
          c.lineWidth = 3;
          c.beginPath();
          c.arc(m.x, m.y - m.size * k * 0.6, m.size * k * 1.1, 0, Math.PI * 2);
          c.stroke();
          c.restore();
        }
        if (!m.boss) bfBar(c, m.x - 14, m.y - m.size * k - 12, 28, 4, m.hp / m.max, "#ff5a5a");
      }
    };
    for (const o of list) {
      const u0 = o.h ?? o.m;
      c.save();
      bfBB(c, u0.x, u0.y);
      drawItem(o);
      c.restore();
    }
    bfDrawSeals(c, t2);
    bfDrawParts(c);
    bfDrawShots(c, t2);
    // effects
    for (let f of bf.fx) {
      const q = f.t / f.life;
      c.save();
      if (BF25.on) f = bf25Fx(c, f);
      c.globalAlpha = 1 - q;
      if (f.k === "text") bfText(c, f.text, f.x, f.y - q * 22, f.size, f.col);
      else if (f.k === "line") {
        c.strokeStyle = f.col;
        c.lineWidth = 3;
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(f.x1 + (f.x2 - f.x1) * q * 0.5, f.y1 + (f.y2 - f.y1) * q * 0.5);
        c.lineTo(f.x2, f.y2);
        c.stroke();
      } else if (f.k === "slash") {
        c.translate(f.x, f.y);
        c.rotate(f.a);
        c.strokeStyle = f.col;
        c.lineWidth = f.big ? 6 : 4;
        c.lineCap = "round";
        c.beginPath();
        c.arc(-6, 0, f.big ? 26 : 18, -1 + q, 1 + q);
        c.stroke();
      } else if (f.k === "pillar") {
        // judgment: a beam of light from the sky
        c.globalCompositeOperation = "lighter";
        const w = 22 * (1 - q * 0.6), top = f.y - 320, g = c.createLinearGradient(f.x - w, 0, f.x + w, 0);
        g.addColorStop(0, f.col + "00");
        g.addColorStop(0.5, "#ffffff");
        g.addColorStop(1, f.col + "00");
        c.globalAlpha = q < 0.2 ? q / 0.2 : (1 - q) / 0.8;
        c.fillStyle = g;
        c.fillRect(f.x - w, top, w * 2, f.y - top);
        c.globalAlpha *= 0.55;
        c.fillStyle = f.col;
        c.beginPath();
        c.ellipse(f.x, f.y + 4, w * 2.4, w * 0.75, 0, 0, Math.PI * 2);
        c.fill();
      } else if (f.k === "drop") {
        // one arrow of the volley, falling
        if (q >= 0) {
          const y = f.y - 150 * (1 - q);
          c.globalAlpha = 1;
          c.strokeStyle = f.col;
          c.lineWidth = 2.5;
          c.lineCap = "round";
          c.beginPath();
          c.moveTo(f.x + 7 * (1 - q), y - 20);
          c.lineTo(f.x, y);
          c.stroke();
          c.fillStyle = "#ffffff";
          c.beginPath();
          c.arc(f.x, y, 2, 0, Math.PI * 2);
          c.fill();
        }
      } else if (f.k === "seal") {
        // a paper charm flying to its target
        if (q >= 0) {
          c.globalAlpha = 1;
          c.translate(f.x1 + (f.x2 - f.x1) * q, f.y1 + (f.y2 - f.y1) * q - Math.sin(q * Math.PI) * 30);
          c.rotate(q * 6);
          c.fillStyle = "#fff4e0";
          c.fillRect(-4.5, -8, 9, 16);
          c.fillStyle = "#e0304a";
          c.fillRect(-2, -5, 4, 10);
        }
      } else if (f.k === "frost") {
        // the blizzard's frozen ground
        c.globalAlpha = (1 - q) * 0.5;
        c.fillStyle = "#cfefff";
        c.beginPath();
        c.ellipse(f.x, f.y, f.r, f.r * 0.6, 0, 0, Math.PI * 2);
        c.fill();
        c.globalAlpha = 1 - q;
        c.strokeStyle = "#ffffff";
        c.lineWidth = 2;
        c.setLineDash([5, 4]);
        c.stroke();
        c.setLineDash([]);
      } else if (f.k === "bolt") {
        c.globalCompositeOperation = "lighter";
        for (const [w, a, col] of [[9, 0.25, f.col], [4, 0.8, f.col], [1.6, 1, "#ffffff"]]) {
          c.globalAlpha = a * (1 - q);
          c.strokeStyle = col;
          c.lineWidth = w;
          c.lineJoin = "round";
          c.beginPath();
          f.pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
          c.stroke();
        }
      } else if (f.k === "ring") {
        c.strokeStyle = f.col;
        c.lineWidth = 5 * (1 - q) + 1;
        c.beginPath();
        c.ellipse(f.x, f.y, f.r * (0.5 + q * 0.6), f.r * 0.6 * (0.5 + q * 0.6), 0, 0, Math.PI * 2);
        c.stroke();
        c.globalAlpha = (1 - q) * 0.2;
        c.fillStyle = f.col;
        c.fill();
      } else if (f.k === "splat") {
        c.fillStyle = f.col;
        c.globalAlpha = (1 - q) * 0.6;
        for (let i = 0; i < 7; i++) {
          const a = i / 7 * Math.PI * 2 + f.x, r = f.r * (0.3 + q * 0.7);
          c.beginPath();
          c.ellipse(f.x + Math.cos(a) * r * 0.8, f.y + Math.sin(a) * r * 0.35, 5 * (1 - q * 0.5), 3.2 * (1 - q * 0.5), 0, 0, Math.PI * 2);
          c.fill();
        }
        c.beginPath();
        c.ellipse(f.x, f.y, f.r * 0.55, f.r * 0.22, 0, 0, Math.PI * 2);
        c.fill();
      } else if (f.k === "burst") {
        c.strokeStyle = f.col;
        c.lineWidth = 4 * (1 - q) + 1;
        c.beginPath();
        c.arc(f.x, f.y, f.r * (0.4 + q * 0.7), 0, Math.PI * 2);
        c.stroke();
        c.globalAlpha = (1 - q) * 0.25;
        c.fillStyle = f.col;
        c.fill();
      } else if (f.k === "zonehit") {
        c.fillStyle = f.col;
        c.globalAlpha = (1 - q) * 0.55;
        c.beginPath();
        if (f.z.strip) c.rect(f.z.x0, f.z.y - f.z.h / 2, f.z.x1 - f.z.x0, f.z.h);
        else if (f.z.band) c.rect(0, f.z.y - f.z.h / 2, BF_W, f.z.h);
        else c.arc(f.z.x, f.z.y, f.z.r * (1 + q * 0.2), 0, Math.PI * 2);
        c.fill();
      } else if (f.k === "grave") {
        c.globalAlpha = Math.min(1, (1 - q) * 3);
        c.fillStyle = "#7a7a90";
        rr(c, f.x - 10, f.y - 22, 20, 26, 9);
        c.fill();
        c.lineWidth = 2.5;
        c.strokeStyle = "#2a2440";
        c.stroke();
      }
      c.restore();
    }
    // a lightning flash lights the whole field for a moment
    if (bf.flashT > 0) {
      c.save();
      c.globalAlpha = bf.flashT / 0.12 * 0.35;
      c.fillStyle = "#fffbe8";
      c.fillRect(-200, -200, BF_W + 400, BF_H + 400);
      c.restore();
    }
    // the guardian's health along the top
    if (bf.boss) {
      const m = bf.boss;
      c.fillStyle = "rgba(20,10,30,.85)";
      rr(c, 16, 6, BF_W - 32, 30, 10);
      c.fill();
      bfText(c, `${MONSTERS[m.type].name}${m.type.endsWith("_boss") ? " \xB7 guardian of the gate" : ""}`, BF_W / 2, 15, 11, "#ffd0a0");
      bfBar(c, 30, 24, BF_W - 60, 6, m.hp / m.max, "#ff5a2a");
    }
  }
  function wrapText(c, text, x, y, maxW, lh, size, col) {
    c.font = `700 ${size}px Fredoka, system-ui, sans-serif`;
    const words = text.split(" "), lines = [];
    let line = "";
    for (const w of words) {
      const tt = line ? line + " " + w : w;
      if (c.measureText(tt).width > maxW && line) {
        lines.push(line);
        line = w;
      } else line = tt;
    }
    if (line) lines.push(line);
    lines.forEach((l, i) => bfText(c, l, x, y + i * lh, size, col, 700));
  }
  // ---------- screens and controls ----------
  function bfListHtml() {
    const cards = BF_GATES.map((b, gi) => {
      const open = bfOpen(gi), st = bfStars(gi), boss = MONSTERS[`${b}_boss`].name;
      return `<div class="bfgate ${open ? "" : "locked"}" style="--bg:url(${asset(`assets/maps/${b}.jpg`)})">
        <div class="bfg1"><small>Gate ${gi + 1}</small><h3>${BOARDS[b].name}</h3><span class="small">Guardian: <b>${boss}</b> \xB7 ${MONSTERS[bfSecondOf(b)].name} leads wave 3</span></div>
        <div class="bfg2"><span class="bfst">${[0, 1, 2].map((k) => `<i class="${k < st ? "on" : ""}">\u2605</i>`).join("")}</span>
        ${open ? `<button class="goldbtn" data-act="bfgo" data-gi="${gi}">${st ? "Again" : "Attack"}</button>` : `<span class="small">Break gate ${gi} first</span>`}</div></div>`;
    }).join("");
    return `<div class="pad bfintro"><b>Break the dungeon gates.</b> Monsters pour out of each map's gate and fight back: every hero has health and can fall. Set your formation, clear 4 waves, beat the gate's guardian, then break the gate. Don't let monsters reach your camp.</div><div class="bflist">${cards}</div>`;
  }
  function bfStart(gi) {
    if (!bfOpen(gi)) return;
    bf = bfNew(gi);
    bfNextWave();
    mode = "bf";
    let el = $("bfv");
    if (!el) {
      el = document.createElement("div");
      el.id = "bfv";
      document.body.appendChild(el);
    }
    el.hidden = false;
    el.innerHTML = `<div class="bftop"><button class="back" data-bf="quit" aria-label="Leave the battle">\u2039</button><span class="cpill" id="bfwave"></span><span class="cpill" id="bfgold"></span><span class="cpill" id="bfarmy"></span><span class="cpill" id="bfcamp"></span><button class="cpill v25" data-bf="v25" id="bfv25" aria-label="Switch the camera view"></button></div>
      <div class="bfwrap"><canvas id="bfc"></canvas></div>
      <div class="bfbar"><button class="bfb sum" data-bf="summon"><b>Summon</b><small id="bfcost"></small></button><button class="bfb mrg" data-bf="merge"><b>Merge</b><small id="bfmrg"></small></button><button class="bfb heal" data-bf="heal"><b>Heal</b><small id="bfheal"></small></button><button class="bfb go" data-bf="fight"><b id="bfgo">Fight!</b><small id="bfgos"></small></button></div>
      <p class="bfhint" id="bfhint"></p><div class="bfres" id="bfres" hidden></div>`;
    bfCv = $("bfc");
    bfCtx = bfCv.getContext("2d");
    bfResize();
    const ch = Math.floor(gi / 2);
    playMusic(MAPS[ch]?.id ?? "menu");
    bfHud();
  }
  function bfResize() {
    if (!bfCv) return;
    const wrap = bfCv.parentElement, r = wrap.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    bfCv.width = Math.round(r.width * dpr);
    bfCv.height = Math.round(r.height * dpr);
    bfCv.style.width = r.width + "px";
    bfCv.style.height = r.height + "px";
    const k = Math.min(r.width / BF_W, r.height / BF_H);
    bfView = { k, ox: (r.width - BF_W * k) / 2, oy: (r.height - BF_H * k) / 2, dpr };
  }
  function bfHud() {
    if (!bf) return;
    const army = bf.phase === "fight" ? bfAlive().length : bf.slots.reduce((a, sl) => a + sl.length, 0);
    $("bfwave").textContent = bf.wave > BF_WAVES ? "GATE" : `WAVE ${bf.wave}/${BF_WAVES}`;
    $("bfgold").innerHTML = `<i class="coin"></i>${bf.gold}`;
    $("bfarmy").textContent = `\u2694 ${army}`;
    $("bfcamp").textContent = `\u{1F6E1} ${Math.ceil(bf.camp)}%`;
    $("bfv25").textContent = BF25.on ? "2.5D" : "2D";
    const prep = bf.phase === "prep";
    const set = (id, txt) => $(id).textContent = txt;
    set("bfcost", `${bf.cost} gold`);
    set("bfmrg", bfCanMerge(bf.sel) ? "ready" : "select 3");
    set("bfheal", bfHurt() ? `${bfHealCost()} gold` : "all healthy");
    set("bfgo", prep ? "Fight!" : `${bf.speed}\xD7 speed`);
    set("bfgos", prep ? (bf.wave > BF_WAVES ? "the gate" : `wave ${bf.wave}`) : "tap to change");
    const q = (s2) => document.querySelector(`#bfv [data-bf="${s2}"]`);
    q("summon").disabled = !prep || bf.gold < bf.cost;
    q("merge").disabled = !prep || !bfCanMerge(bf.sel);
    q("heal").disabled = !prep || !bfHurt() || bf.gold < bfHealCost();
    q("merge").classList.toggle("ready", prep && bf.slots.some((sl, i) => bfCanMerge(i)));
    set("bfhint", prep ? "Tanks in front, ranged heroes at the back. Merge 3 of the same hero for a star." : bf.gateOpen ? "Break the gate! It keeps sending monsters until it falls." : "Drag a hero to move it out of a boss's marked zone.");
  }
  function bfResult() {
    const r = bf.result, el = $("bfres"), next = bf.gi + 1 < BF_GATES.length && bfOpen(bf.gi + 1);
    const survivors = bf.units.filter((h) => h.u.hp > 0);
    el.hidden = false;
    el.innerHTML = `<div class="bfcard ${bf.won ? "win" : "lose"}"><h2>${bf.won ? "Gate destroyed!" : "Your camp fell"}</h2>
      <p>${bfGateName(bf.gi)} \xB7 ${bf.won ? `won in ${Math.floor(bf.t / 60)}:${String(Math.floor(bf.t % 60)).padStart(2, "0")}` : `reached ${bf.wave > BF_WAVES ? "the gate" : `wave ${bf.wave}`}`}</p>
      ${bf.won ? `<div class="bfst bfbig">${[0, 1, 2].map((k) => `<i class="${k < r.stars ? "on" : ""}">\u2605</i>`).join("")}</div><p class="small">\u2605 win \xB7 \u2605 camp above 70% \xB7 \u2605 no more than 2 heroes fallen</p>` : ""}
      <p class="small">${survivors.length} heroes survived \xB7 ${bf.fallen} fell</p>
      ${r.gems ? `<p class="bfgems">${GEM}<b>+${r.gems}</b> gems${r.first ? " \xB7 first win" : ""}</p>` : ""}
      <div class="bfrow">${bf.won && next ? `<button class="goldbtn" data-bf="next">Next gate</button>` : `<button class="goldbtn" data-bf="again">Try again</button>`}<button class="bfb" data-bf="quit"><b>Gates</b></button></div></div>`;
  }
  function bfQuit() {
    bf = null;
    const el = $("bfv");
    if (el) {
      el.hidden = true;
      el.innerHTML = "";
    }
    bfCv = null;
    showScreen("bf");
  }
  function bfLogical(e) {
    const r = bfCv.getBoundingClientRect(), X = (e.clientX - r.left - bfView.ox) / bfView.k, Y = (e.clientY - r.top - bfView.oy) / bfView.k;
    return BF25.on ? bfUnproj(X, Y) : { x: X, y: Y };
  }
  document.addEventListener("pointerdown", (e) => {
    if (!bf || e.target !== bfCv || bf.over) return;
    const p = bfLogical(e);
    if (bf.phase === "prep") {
      const i = bfSlotAt(p.x, p.y);
      if (i >= 0 && bf.slots[i].length) bf.drag = { slot: i, x: p.x, y: p.y, sx: p.x, sy: p.y, moved: false };
      else bf.sel = -1;
    } else {
      const h = bfNearest(bfAlive(), p.x, p.y);
      if (h && Math.hypot(h.x - p.x, h.y - p.y) < 34) bf.drag = { hero: h, x: p.x, y: p.y };
    }
    bfCv.setPointerCapture?.(e.pointerId);
    bfHud();
  });
  document.addEventListener("pointermove", (e) => {
    if (!bf?.drag || !bfCv) return;
    const p = bfLogical(e), d = bf.drag;
    d.x = p.x;
    d.y = p.y;
    if (d.hero) d.hero.goal = { x: Math.max(16, Math.min(BF_W - 16, p.x)), y: Math.max(100, Math.min(BF_CAMP - 8, p.y)) };
    else if (Math.hypot(p.x - d.sx, p.y - d.sy) > 8) d.moved = true;
  });
  document.addEventListener("pointerup", (e) => {
    if (!bf?.drag) return;
    const d = bf.drag;
    bf.drag = null;
    if (d.hero || !bfCv) return;
    const p = bfLogical(e);
    if (!d.moved) {
      bf.sel = bf.sel === d.slot ? -1 : d.slot;
      bfHud();
      return;
    }
    const to = bfSlotAt(p.x, p.y);
    if (to < 0 || to === d.slot) return;
    const A = bf.slots[d.slot], B = bf.slots[to];
    if (A.length && B.length && A[0].id === B[0].id && A[0].st === B[0].st && B.length < MAX_STACK) {
      while (A.length && B.length < MAX_STACK) B.push(A.pop());
      play("stack");
    } else {
      bf.slots[d.slot] = B;
      bf.slots[to] = A;
    }
    bf.sel = to;
    bfHud();
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("#bfv [data-bf]");
    if (!b || !bf) return;
    const a = b.dataset.bf;
    if (a === "v25") return bf25Toggle();
    if (a === "quit") {
      if (!bf.over && bf.wave > 1 && !confirm("Leave this battle? Your progress in it is lost.")) return;
      return bfQuit();
    }
    if (a === "summon") bfSummon();
    if (a === "merge") bfMerge();
    if (a === "heal") bfHeal();
    if (a === "fight") {
      if (bf.phase === "prep") bfFight();
      else bf.speed = bf.speed === 1 ? 2 : 1;
    }
    if (a === "again") bfStart(bf.gi);
    if (a === "next") bfStart(bf.gi + 1);
    bfHud();
  });
  addEventListener("resize", () => bf && bfResize());
  function bfFrame(dt) {
    if (!bf || !bfCv) return;
    const n = bf.speed;
    for (let k = 0; k < n; k++) bfUpdate(dt);
    bfRender(performance.now() / 1e3);
    bfHudT -= dt;
    if (bfHudT <= 0) {
      bfHudT = 0.15;
      bfHud();
    }
  }
  var last2 = performance.now();
  var wasOver = false;
  // Draw at most 60 fps (30 on Low effects), even on 90/120 Hz screens, and only ~10 fps while
  // paused or behind a menu: the picture barely changes then, and full-rate drawing heats phones up.
  var lastDraw = 0;
  function frame(now) {
    const idle = mode !== "run" && mode !== "bf" || mode === "run" && (paused || !modal.hidden);
    const gap = idle ? 100 : settings.fx === "low" ? 1e3 / 30 : 1e3 / 60;
    // skip only frames that come far too early (120 Hz screens); normal timing jitter on 60 Hz must not drop frames
    if (now - lastDraw < gap * 0.6) {
      requestAnimationFrame(frame);
      return;
    }
    lastDraw = now;
    const dt = Math.min(0.05, (now - last2) / 1e3);
    last2 = now;
    if (mode !== "run") $("pausedbadge").hidden = true;
    if (mode === "bf") bfFrame(dt);
    if (mode === "run") {
      if (s.vfx.length) {
        juice.consume(s, s.vfx);
        s.vfx = [];
      }
      juice.update(paused || !modal.hidden ? 0 : dt, s);
      $("pausedbadge").hidden = !(paused && modal.hidden);
      const ts = juice.timeScale();
      if (s.banner && juice.holdsBanner()) s.banner.t = 0;
      if (!paused && modal.hidden) {
        const n = Math.ceil(speed);
        for (let k = 0; k < n; k++) update(s, dt * ts * speed / n);
      }
      s.events = [];
      if (s.sounds.length) {
        for (const n of s.sounds) if (n) play(n.startsWith("skill:") ? SKILL_SFX[n.slice(6)] ?? "spark" : n);
        s.sounds = [];
      }
      if (tut) tutorialTick();
      view.t += dt;
      render(ctx3, s, view, dpr);
      hudT -= dt;
      if (hudT <= 0) {
        hudT = 0.1;
        hud();
      }
      if (s.over && !wasOver) endRun();
      wasOver = s.over;
    }
    requestAnimationFrame(frame);
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b && !b.disabled && !["summon", "tapstart"].includes(b.id) && !["merge", "sell", "lucky", "upg", "lvl"].includes(b.dataset.act ?? "")) play("click");
    if (b?.dataset.act === "lvl") play("upgrade");
  }, true);
  var TUT_STEPS = [
    "Welcome, summoner! Tap <b>Summon</b> to call your first hero.",
    "Nice! Tap <b>Summon</b> once more.",
    "Two Ash Squires! <b>Drag</b> one onto the other to stack them on one tile.",
    "A tile holds up to 3 of the same hero. <b>Summon</b> a third one.",
    "Three of a kind! <b>Double-tap the glowing heroes</b> to merge them (or tap them and press <b>Merge</b>).",
    "You merged them into a <b>Rare</b> hero! Each hero's blue bar fills as it attacks, then it casts a skill. Monsters are coming: don't let 100 reach the road."
  ];
  var tut = null;
  var tutBox = $("tut");
  function startTutorial() {
    tut = { step: 0 };
    s.tutorial = true;
    s.gold = Math.max(s.gold, 200);
    showTutStep();
  }
  function showTutStep() {
    if (!tut) return;
    tutBox.hidden = false;
    $("tuttext").innerHTML = TUT_STEPS[tut.step];
    $("tutstep").textContent = `${tut.step + 1}/${TUT_STEPS.length}`;
    $("tutgo").hidden = tut.step !== 5;
    if (tut.step === 5) {
      view.selected = -1;
      hidePanel();
    }
    $("summon").classList.toggle("tut-glow", [0, 1, 3].includes(tut.step));
    $("summon").disabled = ![0, 1, 3].includes(tut.step);
    view.tut = tut.step === 2 ? { cells: [9, 10], drag: [10, 9] } : tut.step === 4 ? { cells: [stackCell()] } : null;
  }
  function stackCell() {
    return s.cells.findIndex((c) => c.units.length === 3 && c.units[0].hero === "squire");
  }
  function tutorialSummon() {
    if (!tut) return;
    if (tut.step === 0) {
      scriptedSummon(s, "squire", 9);
      tut.step = 1;
    } else if (tut.step === 1) {
      scriptedSummon(s, "squire", 10);
      tut.step = 2;
    } else if (tut.step === 3) {
      scriptedSummon(s, "squire", -1);
      tut.step = 4;
    }
    showTutStep();
  }
  function tutorialTick() {
    if (!tut) return;
    if (tut.step === 2 && s.cells.some((c) => c.units.length >= 2 && c.units[0].hero === "squire")) {
      tut.step = 3;
      showTutStep();
    }
    if (tut.step === 4) {
      if (s.merges > 0) {
        tut.step = 5;
        showTutStep();
      } else {
        const i = stackCell();
        view.tut = i >= 0 ? { cells: [i] } : null;
        panel.querySelector(".b-merge")?.classList.toggle("tut-glow", view.selected === i);
      }
    }
  }
  function finishTutorial() {
    if (!tut) return;
    tut = null;
    s.tutorial = false;
    s.waveT = Math.min(s.waveT, 4);
    profile.tutorialDone = true;
    saveProfile(profile);
    endTutorialUi();
  }
  function endTutorialUi() {
    tutBox.hidden = true;
    view.tut = null;
    $("summon").classList.remove("tut-glow");
    if (!tut) $("summon").disabled = false;
  }
  $("tutgo").addEventListener("click", finishTutorial);
  $("tutskip").addEventListener("click", finishTutorial);
  window.__game = () => s;
  window.__profile = () => profile;
  window.__juice = juice;
  window.__start = (id) => startRun(id);
  window.__G = game_exports;
  window.__speed = () => speed;
  var hot = window.claude?.hot;
  hot?.snapshot?.(() => ({ s, mode, screenName }));
  async function start(data) {
    initBackdrop();
    placePanel();
    applySettings();
    await boot();
    if (data?.s?.version === STATE_VERSION && data.mode === "run" && !data.s.over) {
      s = data.s;
      s.tutorial = false;
      mode = "run";
      screen.hidden = true;
      paused = false;
      queueFit();
      pauseModal();
    } else {
      showScreen(data?.screenName && data.mode === "menu" ? data.screenName : "home");
    }
    requestAnimationFrame((t2) => {
      last2 = t2;
      frame(t2);
    });
  }
  hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
})();
