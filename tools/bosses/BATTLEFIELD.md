# Hero Pact Defense: Battlefield boss sheet guide

The current boss sheets (`current/<boss id>.png`) were made for the main game, where a boss only walks the
road and casts its move. In Battlefield a boss walks up to your heroes and hits them, gets hit back, and
casts its move at them, so it needs two more poses: a **basic attack** and a **hurt** pose.

## 1. The format

Everything is the same as the current boss sheets except the frame list:

| Rule | Value |
|---|---|
| Image | **1024 × 1024 px**, **fully transparent** background |
| Grid | **4 × 4**, every cell **256 × 256 px**, frames in reading order |
| Facing | **Side view facing right** (a slight three-quarter turn is fine). The game flips it to face left. **Not facing the camera**: in Battlefield the boss fights heroes beside it |
| Feet | Feet (or the bottom of the body for floating bosses) on the line **y = 232**, centered at x = 128 |
| Size | About **200 px tall**, the **same size in every frame**. Keep 4 px empty at every cell edge |
| Look | The **same design as the current sheet** |

`boss_sheet_template.png` shows the grid, the feet line and what goes in each cell.

| Frames | Row | What happens |
|---|---|---|
| 1–8 | rows 1–2 | **Walk cycle.** 8 evenly spaced steps, each a clearly different pose. Frame 8 flows back into frame 1 (you can reuse the current walk if it faces right) |
| 9 | row 3 | **Attack wind-up:** raises a claw, fist, weapon or tail |
| 10 | row 3 | **Attack strike:** a heavy hit forward, to the right |
| 11 | row 3 | **Move wind-up** (played during the warning) |
| 12 | row 3 | **Move release** |
| 13 | row 4 | **Hurt:** a short stagger when hit hard |
| 14–16 | row 4 | **Defeat:** it staggers, falls apart or fades. Frame 16 is almost empty |

Breath moves (Cinder Tyrant, the Celestial dragon) blow their breath **forward, to the right**, because
in Battlefield the breath comes out of the boss's mouth sideways toward the heroes.

## 2. Master prompt

Attach the boss's current sheet as the reference. Replace `[BOSS]`, `[ATTACK]`, `[WIND-UP]`, `[RELEASE]`
and `[DEFEAT]` with the lines in `README.md` (section 3) and the attack lines below.

```
Game character sprite sheet for a mobile tower-defense game with painted chibi fantasy art.
One 1024x1024 image, fully transparent background, split into a 4 by 4 grid of equal 256x256 cells,
no lines between cells. The same boss in every cell, exactly the design of the attached reference,
the same size and position, side view facing right (not facing the camera), feet on the same
baseline near the bottom of each cell, about 200 px tall, nothing crossing into another cell.
Thick dark outline and cel shading, bright saturated colors.
Boss: [BOSS].
Frames in reading order:
1-8: a looping walk cycle of 8 evenly spaced steps, each frame a clearly different pose,
the body at the same height and position in every frame, frame 8 flows back into frame 1.
9: it winds up a basic attack. 10: [ATTACK], a heavy hit forward to the right.
11: [WIND-UP]. 12: [RELEASE].
13: a short stagger, as if hit hard.
14-16: [DEFEAT], frame 16 almost empty.
No background, no ground, no shadow, no text, no numbers, no grid lines, no watermark.
```

## 3. Basic attacks

| Boss id | Boss | Attack |
|---|---|---|
| ruins_boss | Ruin Colossus | a heavy stone fist punch |
| flora_boss | Spore Queen | a lash of her vine wand |
| aqua_boss | Tide Leviathan | a lunging toothy bite |
| sand_boss | Sun Pharaoh | a swing of the sun staff |
| forge_boss | Cinder Tyrant | a slash of its claws |
| crystal_boss | Crystal Archon | a thrust of the crystal staff |
| clock_boss | Chrono Tinker | a swing of a big brass wrench |
| celestial_boss | Sky Sovereign | a strike with the orb staff |
| shadow_boss | Night Lich | a swipe of its bony hand trailing violet shadow |
| astral_boss | Void Overlord | a whip of a tentacle |
| ruins_caster, aqua_caster | the casters | a thrust of the staff with a flash at the tip |
| *_giant | the giants | a heavy overhead slam |

## 4. Sending the sheets

Send each sheet with the boss id (for example `forge_boss`). It is lined up and saved as a Battlefield
sheet. The main game keeps using the current sheets.
