# Hero Pact Defense: boss sprite sheet guide

Each map boss can get a painted sprite sheet, so it matches the painted heroes. A boss without a sheet keeps
its drawn look, so you can add sheets one at a time.

## Adding a sheet

1. Run `python3 -I tools/bosses/import_sheet.py <sheet.png> <boss id>` (add `--black` if it was painted on black).
   It writes `assets/bosses/<boss id>.webp`, lines up the frames and prints a line for `BOSS_FIT` in `game.js`.
2. Add the id to `BOSS_SHEET_IDS` and its printed line to `BOSS_FIT` in `game.js`.
3. Bump `VERSION` in `sw.js` so phones download the new file.

| Map | Boss id | Boss | Move (cast pose) |
|---|---|---|---|
| Lucky Courtyard | `ruins_boss` | Ruin Colossus | Stone Skin |
| Whispering Grove | `flora_boss` | Spore Queen | Spore Brood |
| Sunken Bathhouse | `aqua_boss` | Tide Leviathan | Tidal Crash |
| Sunlit Bazaar | `sand_boss` | Sun Pharaoh | Sun Blessing |
| Smelting Pit | `forge_boss` | Cinder Tyrant | Flame Breath |
| Prism Grotto | `crystal_boss` | Crystal Archon | Crystal Shell |
| Brass Foundry | `clock_boss` | Chrono Tinker | Rewind |
| Cloud Sanctum | `celestial_boss` | Sky Sovereign | Thunder Call |
| Lantern Crypt | `shadow_boss` | Night Lich | Soul Drain |
| Starlight Altar | `astral_boss` | Void Overlord | Void Phase |

The second bosses (`ruins_caster`, `flora_giant`, `aqua_caster`, `sand_giant`, `forge_giant`, `crystal_giant`,
`clock_giant`, `celestial_giant`, `shadow_giant`, `astral_giant`) use the same format, if you make them later.

## 1. The format (the same for every boss)

| Rule | Value |
|---|---|
| Image | **1024 × 1024 px**, **fully transparent** background |
| Grid | **4 × 4**, every cell **256 × 256 px**, frames in reading order (left to right, top to bottom) |
| Facing | **Side view facing right** (a slight three-quarter turn is fine). The game flips it to walk left |
| Feet | Feet (or the bottom of the body for floating bosses) on the line **y = 232** of each cell, centered at x = 128 |
| Size | The body is about **200 px tall** and the **same size in every frame**. Keep 4 px empty at every cell edge |

### The 16 frames

| Frames | Row | What happens |
|---|---|---|
| 1–8 | rows 1–2 | **Walk cycle.** 8 evenly spaced steps, each a clearly different pose (no near copies). The body stays at the same height and position. Frame 8 must flow back into frame 1 |
| 9–10 | row 3 | **Wind-up** of the move: the boss gathers power (played during the warning) |
| 11–12 | row 3 | **Release** of the move, then a short recover pose |
| 13–16 | row 4 | **Defeat:** it staggers, falls apart or fades. Frame 16 is almost empty |

### Style

- Match the hero sprites: painted chibi fantasy game art, big head, bright saturated colors.
- The **same thick dark outline and cel shading as the heroes**.
- Bosses are big and heavy: wider than the heroes, with a crown, horns or a large headpiece so they read as a boss.
- Light from the move (glow, sparks) stays close to the body. The game draws the move's own effects.
- No background, ground, floor shadow, text, numbers, grid lines or watermark.

## 2. Master prompt

Replace `[BOSS]`, `[WIND-UP]`, `[RELEASE]` and `[DEFEAT]` with the lines from section 3.

```
Game character sprite sheet for a mobile tower-defense game with painted chibi fantasy art.
One 1024x1024 image, fully transparent background, split into a 4 by 4 grid of equal 256x256 cells,
no lines between cells. The same character in every cell, the same size and position, side view
facing right, feet on the same baseline near the bottom of each cell, about 200 px tall, nothing
crossing into another cell. Thick dark outline and cel shading, bright saturated colors.
Character: [BOSS].
Frames in reading order:
1-8: a looping walk cycle of 8 evenly spaced steps, each frame a clearly different pose,
the body at the same height and position in every frame, frame 8 flows back into frame 1.
9-10: [WIND-UP].
11-12: [RELEASE], then a short recover pose.
13-16: [DEFEAT], frame 16 almost empty.
No background, no ground, no shadow, no text, no numbers, no grid lines, no watermark.
```

## 3. The 10 bosses

**Ruin Colossus** (`ruins_boss`)
- Boss: a huge, round-shouldered stone golem made of grey carved blocks, patches of green moss and tiny flowers on its shoulders, glowing cyan rune lines and cyan eyes, a broken stone crown on its head.
- Wind-up: it crosses its arms and the cyan runes glow brighter as stone plates rise around it.
- Release: it slams its fists together and grey stone plates lock over its body.
- Defeat: it cracks, the rune light goes out and it crumbles into moss-covered rubble.

**Spore Queen** (`flora_boss`)
- Boss: a fairy queen with a big purple-and-white mushroom cap as a crown, leaf-green dress, small glowing pink wings, a wand of twisted vine, floating slightly above the ground with spores drifting around her.
- Wind-up: she raises her wand and the mushroom crown swells, puffing glowing green spores.
- Release: she throws her arms wide and a cloud of spores bursts out behind her.
- Defeat: she wilts, her wings fold and she dissolves into a puff of spores and petals.

**Tide Leviathan** (`aqua_boss`)
- Boss: a chunky blue shark-serpent standing on a coiled tail, pale belly, a big toothy grin, fins like a crown, small water droplets around it, glowing cyan eyes.
- Wind-up: it rears back on its tail, a wave of water gathering around its fins.
- Release: it crashes down forward with a splash of water.
- Defeat: it spins, flops over and melts into a splash of water.

**Sun Pharaoh** (`sand_boss`)
- Boss: a stout desert king in a striped gold-and-blue headdress, dark face with glowing gold eyes, gold collar and robes, a staff topped with a golden sun disc.
- Wind-up: he lifts the sun staff high and it starts to shine.
- Release: he plants the staff and a ring of warm gold light washes over him.
- Defeat: his robes fall empty and he fades into drifting golden sand.

**Cinder Tyrant** (`forge_boss`)
- Boss: a dark iron-skinned fire fiend with bat wings, a spiked black crown, cracks of glowing orange magma across its chest, a wide fiery grin and burning eyes.
- Wind-up: it inhales deeply, its chest cracks glowing bright orange and smoke curling from its mouth.
- Release: it leans forward and breathes a short burst of flame.
- Defeat: the magma cracks go dark and it collapses into smoking embers and ash.

**Crystal Archon** (`crystal_boss`)
- Boss: a tall mage in deep-blue robes with a face hidden in shadow and two bright eyes, a crown of jagged ice-blue crystals, a staff topped with a floating crystal, small crystal shards orbiting it.
- Wind-up: it raises the staff and the orbiting shards spin faster.
- Release: the shards lock together into a hexagon crystal shell around it.
- Defeat: the crystals shatter outward and the empty robe sinks to the ground.

**Chrono Tinker** (`clock_boss`)
- Boss: a short green goblin inventor with a tall brass top hat full of gears, round goggles, a long nose and pointed ears, a leather apron with tools, a big brass pocket-watch backpack ticking on its back.
- Wind-up: it pulls out the giant pocket watch and its hands start spinning backwards.
- Release: it clicks the watch shut with a flash of golden clock light.
- Defeat: springs and gears pop out of the backpack and it tumbles over in a puff of steam.

**Sky Sovereign** (`celestial_boss`)
- Boss: a regal old king in flowing white-and-gold robes, a tall golden crown, a white beard, a staff with a gold orb, small clouds swirling around his feet.
- Wind-up: he points the staff upward and storm clouds gather above his head.
- Release: he swings the staff down and the orb crackles with yellow lightning.
- Defeat: he floats upward and vanishes into soft clouds and light.

**Night Lich** (`shadow_boss`)
- Boss: a hooded lich in a ragged dark-purple robe, a pale skull face with glowing violet eyes, bony hands, a curved staff topped with a violet flame, wisps of shadow trailing from the hem.
- Wind-up: it raises both bony hands and violet soul wisps swirl toward it.
- Release: it pulls the wisps into its chest, its eyes flaring bright.
- Defeat: the robe collapses and the skull falls, the violet flame going out.

**Void Overlord** (`astral_boss`)
- Boss: a large floating purple octopus king with a starry night-sky pattern inside its body, a small dark crown, many curling tentacles, glowing violet eyes, tiny stars orbiting it.
- Wind-up: it pulls its tentacles in and its body starts to blur and ripple.
- Release: it turns half transparent, a swirl of stars wrapping around it.
- Defeat: it shrinks into a tiny black hole and pops into scattering stars.
