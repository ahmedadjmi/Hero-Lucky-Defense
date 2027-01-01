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

Breath moves (Cinder Tyrant, the golden dragon of Cloud Sanctum) blow their breath **forward, to the right**, because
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

Go by the look of your current sheet (`all_bosses.png`): a few designs changed from the first descriptions
in `README.md`, for example the Cloud Sanctum boss is now a golden dragon.

| Boss id | Looks like | Attack |
|---|---|---|
| ruins_boss | stone golem | a heavy stone fist punch |
| ruins_caster | hooded rune mage | a thrust of the staff with a cyan flash at the tip |
| flora_boss | mushroom fairy queen | a lash of her vine wand |
| flora_giant | tree ent | a heavy branch-arm slam |
| aqua_boss | shark serpent | a lunging toothy bite |
| aqua_caster | sea witch | a thrust of the staff with a water flash at the tip |
| sand_boss | pharaoh | a swing of the sun staff |
| sand_giant | sphinx | a pounce with the front paws |
| forge_boss | winged fire fiend | a slash of its claws |
| forge_giant | iron furnace robot | a heavy overhead fist slam |
| crystal_boss | hooded crystal mage | a thrust of the crystal staff |
| crystal_giant | crystal golem | a heavy crystal fist punch |
| clock_boss | goblin inventor | a swing of a big brass wrench |
| clock_giant | brass robot king | a heavy overhead fist slam |
| celestial_boss | golden dragon | a claw swipe (its move is a breath: breathe forward, to the right) |
| celestial_giant | green-maned qilin lion | a pounce and bite |
| shadow_boss | skull lich | a swipe of its bony hand trailing violet shadow |
| shadow_giant | dark stone golem | a heavy fist punch with violet sparks |
| astral_boss | star octopus | a whip of a tentacle |
| astral_giant | starry armored knight | a heavy fist punch |

## 4. Sending the sheets

Send each sheet with the boss id (for example `forge_boss`). It is lined up and saved as a Battlefield
sheet. The main game keeps using the current sheets.
