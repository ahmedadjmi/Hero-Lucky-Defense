# Hero Pact Defense: skill effect sprite guide

## Bringing in new art

Run `python3 -I tools/skills/import_sheets.py plan.json out/` with a plan like
`{"warden": {"src": "full", "path": "16.png", "kind": "ground"}}` for a finished 16-frame sheet, or
`{"squire": {"src": "overview", "path": "33.png", "row": 0, "side": 0, "kind": "center"}}` for a hero's row of
5 frames in an overview picture (2 heroes a row, 6 rows). `kind` is `center`, `ground` or `line`.
The tool takes out the overview background, turns 5 frames into 16, scales the effect to fill the cell,
fades the cell edges and writes `fit.json`. Copy the numbers in `fit.json` into `SKILL_FIT` in `game.js`
and save each sheet as `assets/skills/<id>.webp`. If the sheet's frame 12 runs straight back into frame 5,
add the hero to `SHEET_LOOPS` so its peak loops forward; otherwise it plays back and forth.
Sheets made from an overview are temporary: a full 1024 x 1024 sheet can replace one at any time.

Every hero's skill is drawn from an **effect sheet** in `assets/skills/<hero id>.webp`, so it matches the painted hero sprites. If a sheet is missing, the game falls back to the old drawn effect. Every effect sheet uses the same format, so the game reads them all the same way.

## 1. The format (the same for every effect)

| Rule | Value |
|---|---|
| Image | **1024 × 1024 px** PNG or WebP, **fully transparent** background |
| Grid | **4 × 4**, every cell **256 × 256 px**, frames in reading order (left to right, top to bottom) |
| Margin | Keep **4 px empty** at every cell edge. Nothing crosses into another cell |
| File | `assets/skills/<hero id>.webp` (PNG source is fine, convert to WebP), for example `assets/skills/reaper.webp` |
| One object | The sheet shows **one** object. When the skill hits many monsters, the game places several copies |

### Anchor: which point of the cell sits on the map

Each effect below says which anchor it uses:

| Anchor | Where it is in the cell | Used for |
|---|---|---|
| **Center** | the middle of the cell (128, 128) | rings, seals, bursts, rifts that open around a point |
| **Ground** | bottom middle (128, 236) | things that strike down onto a monster: bolts, pillars, fists, meteors |
| **Line** | drawn left to right across the cell, centered on y = 128 | slashes, cracks, walls, beams. The game rotates and stretches it along the road |

### The 16 frames

| Frames | Phase | What happens |
|---|---|---|
| 1–4 | **Appear** | the object forms fast: it grows, draws itself in or strikes down |
| 5–12 | **Peak** | the object at full strength. Light movement only (pulse, flicker, slow spin). **Frame 12 must flow back into frame 5**, so the game can loop the peak when the skill lasts longer |
| 13–16 | **Fade** | it breaks into sparks, smoke or light and disappears. Frame 16 is almost empty |

The game plays the sheet over the skill's duration (about 0.6–1.4 s), so the drawing must not depend on a speed.

### Style

- Match the hero sprites: painted fantasy game art, bright saturated colors.
- **Energy** (light, fire, lightning, shadow, magic) has **no outline**: a white-hot core, the hero's color around it, and a soft glow that fades to fully transparent.
- **Solid objects** (sword, staff, shuriken, fist, missile, claw) have the **same thick dark outline and cel shading as the heroes**, plus a glow in the hero's color.
- No background, ground, floor shadow, text, numbers, grid lines or watermark.

## 2. Master prompt

```
Game VFX sprite sheet: [EFFECT], for a mobile tower-defense game with painted chibi fantasy art.
One 1024x1024 image, fully transparent background, split into a 4 by 4 grid of equal 256x256
cells, no lines between cells. One object only, the same object in every cell, the same size
and position across the peak frames. Anchor: [ANCHOR RULE]. Keep 4 px empty at every cell edge.

Frames 1-4 (row 1): [APPEAR].
Frames 5-12 (rows 2-3): [PEAK]. Frame 12 flows smoothly back into frame 5.
Frames 13-16 (row 4): [FADE]. Frame 16 is almost empty.

Colors: [COLORS]. Style: [ENERGY: no outline, white-hot core, saturated color, soft glow that
fades to full transparency | SOLID: thick dark brown-black outline and cel shading like the
character sprites, with a soft glow in the theme color].
No background, no ground, no shadow, no text, no numbers, no grid lines, no border, no watermark.
```

Give the tool the hero's own sprite sheet as a color and style reference.

## 3. The 18 effects

### Legendary

**Bone Captain (`captain`): Rift Cleaver.** Line. Energy. Colors: teal `#6ff0e0`, white core, a little dark green.
- Appear: a thin teal hairline crack appears from left to right, then splits open.
- Peak: a jagged glowing rift, wide in the middle and pointed at both ends; teal energy wisps rise from its edges; it pulses brighter and dimmer.
- Fade: the rift closes from both ends into a line of teal sparks that drift up.

**Grave Sovereign (`sovereign`): Shade Tide.** Center. Energy. Colors: violet `#9b6bff`, dark purple smoke, pale lilac core.
- Appear: a small ring of purple shadow bursts out from the center.
- Peak: a wide ring of dark violet smoke rolls outward, with ghostly hands and wisps on its edge; the inside stays clear.
- Fade: the ring thins out and breaks into drifting purple smoke.

**Starfall Sage (`sage`): Starfall.** Ground. Energy with a solid star. Colors: gold `#ffd84a`, white, a little blue.
- Appear: a golden five-pointed star falls from the top of the cell with a long glowing tail.
- Peak: the star hits the ground point: a bright gold flash and a small ring of light (frames 5–7), then sparkles bounce outward.
- Fade: the sparkles twinkle out.

**Moon Reaper (`reaper`): Harvest Moon.** Center. Energy. Colors: lavender `#c9b6ff`, pale white-blue, a little pink.
- Appear: a thin crescent moon draws itself, glowing.
- Peak: a big crescent of moonlight with a scythe-shaped slash trail across the middle; small soul wisps circle it.
- Fade: the crescent dissolves into wisps that float up.

**Dawn Phoenix (`phoenix`): Rebirth Blaze.** Center. Energy. Colors: orange `#ff8a2a`, gold, white-yellow core, a little red.
- Appear: a burst of flame shaped like spread wings opens from the center.
- Peak: a ring of flickering flames and flying feathers of fire around a bright core.
- Fade: the flames shrink into embers that rise and fade.

**Tempest Dragon (`dragon`): Thunderstorm.** Ground. Energy. Colors: electric blue `#5ad0ff`, white core, a little violet.
- Appear: a thin branching lightning bolt strikes from the top of the cell down to the ground point.
- Peak: the bolt is thick and white-hot, with branches; it flickers (each frame a slightly different bolt shape); a bright flash and small sparks at the ground point.
- Fade: the bolt breaks up; sparks and a faint blue glow remain at the ground.

**Abyssal Sovereign (`abyssal`): Rift Maw.** Center. Energy with solid teeth. Colors: deep purple `#7a3cff`, black void, pale fangs.
- Appear: a dark void hole opens on the ground with a purple rim.
- Peak: the hole becomes a round maw with a ring of pale fangs that bites shut and opens again (2 bites over the 8 frames).
- Fade: the maw closes and shrinks into purple smoke.

**Dragonic Tyrant (`tyrant`): Tyrant Roar.** Line. Energy. Colors: orange-red `#ff5a2a`, gold, white core.
- Appear: a cone of fire bursts out from the left edge, narrow at the left, widening to the right.
- Peak: a roaring cone of flame with rolling fire clouds; it flickers.
- Fade: the fire breaks into embers and dark smoke.

**Heaven's Fist (`heavenfist`): Heaven Crushing Fist.** Ground. Solid fist with energy. Colors: gold `#ffd84a`, white, orange.
- Appear: a huge glowing golden fist comes down from the top of the cell.
- Peak: the fist hits the ground point: a shockwave ring and cracks of light (frames 5–8), then the fist holds and glows.
- Fade: the fist breaks into gold light; the shockwave fades.

**Shadow Legion (`legion`): Shadow Strike.** Center. Energy. Colors: teal `#6ff0e0`, black-violet shadow.
- Appear: a dark shadow figure with a teal-glowing blade rises from the ground.
- Peak: the shadow does one fast cross slash (an X of teal light through the middle).
- Fade: the shadow melts into black smoke with teal sparks.

**Mech Rider (`mechrider`): Missile Storm.** Line. Solid missile. Colors: grey steel, orange `#ff9a3a` flame, smoke.
- Appear: one small rocket missile flying left to right, with a flame and a short smoke trail.
- Peak: the missile flies with a flickering flame and a growing smoke trail.
- Fade: an explosion burst at the right side: orange fireball, then smoke.

**Shuriken Shinobi (`ninja`): Giant Shuriken.** Center. Solid. Colors: steel grey, red `#e8463c` ribbon, white glint.
- Appear: a giant four-point shuriken spins in, growing from small.
- Peak: the shuriken spins (each frame turned 22.5°), with motion blur rings and a glint.
- Fade: it fades out with a last flash of the glint.

### Mythic

**Ossuary Archon (`archon`): Army of the Grave.** Ground. Energy with solid bones. Colors: purple `#b46bff`, bone white, dark violet.
- Appear: a glowing purple rune circle opens on the ground.
- Peak: a skeleton hand rises out of the rune circle, grabs, and holds; purple flames lick around it.
- Fade: the hand sinks back and the circle fades.

**Sky Leviathan (`leviathan`): Cataclysm.** Center. Solid jaws with energy. Colors: ocean blue `#3a8ad9`, white fangs, electric blue `#5ad0ff`.
- Appear: a huge shark jaw rises, wide open, with lightning on its edges.
- Peak: the jaw snaps shut (frames 7–8) with a burst of water and lightning, then opens a little.
- Fade: the jaw sinks into a splash of water and sparks.

**Monkey King (`monkeyking`): Sky-Pillar Staff.** Ground. Solid. Colors: red staff, gold caps `#ffcf4a`, gold light.
- Appear: the red and gold staff, as a giant pillar standing upright, slams down from the top of the cell.
- Peak: the pillar stands on the ground point with a golden shockwave and dust ring; it glows and pulses.
- Fade: the pillar shrinks upward into gold light; the dust fades.

**Calamity Beast (`calamity`): Cataclysmic Roar.** Ground. Solid claw with fire. Colors: dark red `#b8242a`, lava orange `#ff6a2a`, black.
- Appear: a giant demon claw with three talons swipes down from the top.
- Peak: three burning claw slashes stay on the ground with lava cracks; fire flickers.
- Fade: the slashes cool into dark cracks and smoke.

**Astral Sword God (`swordgod`): Thousand Blades.** Ground. Solid sword with energy. Colors: steel blue `#c8d8ff`, white, gold hilt.
- Appear: one glowing sword falls point-first from the top of the cell.
- Peak: the sword stabs into the ground point with a blue flash and a ring; it stands and glows.
- Fade: the sword turns into blue light and fades.

**Sovereign of Eternity (`eternity`): Edict of Dawn.** Center. Energy. Colors: gold `#ffcf4a`, white, warm cream.
- Appear: a golden magic seal draws itself: the outer ring sweeps around in a circle.
- Peak: the full seal: outer ring, inner ring, a ring of rune marks and an eight-point star; it turns slowly and pulses.
- Fade: the seal flashes, then breaks into golden light motes.

## 4. Checking a sheet

```
python3 check_vfx.py my_effect.png
```

It checks the size, the transparent background, the 4 px margin in every frame, that the peak frames (5–12) stay steady, and that frame 16 has faded out. It prints `OK` or the problems per frame.

## 5. Sheets in the game

All 40 heroes have a sheet. They are drawn with code (`skillgen.py` for 34 of them, `vfxgen.py` for captain, dragon, eternity, phoenix, reaper and sovereign) and pass the checker. Run `python3 skillgen.py <out folder> [hero ids]` to make them again.

New sheets use the **Center** anchor: things that fall (stars, fists, swords, the staff, the flask) come down from the top of the cell onto the center, and the center is the spot the skill hits. A radius of 100 px in the cell is the skill's area radius. Exceptions: `dragon` uses Ground; `captain`, `tyrant` and `cyber` are Line sheets.

How each sheet is placed is set in `SKILL_SHEET` in `game.js`: on the area the skill hits, on each monster it hits, around the hero (buffs), along a line, or (ninja) riding on the flying blade. `hit` there lines frame 5 up with the moment the damage lands.

To swap in a painted sheet, keep the layout, the anchor and the file name.
