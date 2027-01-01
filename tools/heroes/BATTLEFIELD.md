# Hero Pact Defense: Battlefield hero sheet guide

Battlefield starts with 5 heroes, one for each battle role:

| Role | Hero | Id | Skill (the skill pose) |
|---|---|---|---|
| Tank | Oathbound Armor | `paladin` | Judgment: a pillar of light on the toughest foe |
| Melee | Eclipse Duelist | `duelist` | Eclipse: six shadow cuts on one foe |
| Ranged | Wisp Archer | `archer` | Arrow Storm: a volley from the sky |
| Mage | Frost Archmage | `frost` | Blizzard: freezes an area |
| Support | Spirit Fox Shaman | `foxshaman` | Charm Seals: paper seals that bind 3 foes |

In the main game heroes stand still on the board, so their sheets (`current/<id>_body.png`) have idle,
attack and skill frames only. In Battlefield they walk to the monsters, get hit and can be knocked out,
so each hero needs a new **body sheet**. The effect sheets (`<id>_attack_fx.png`, `<id>_skill_fx.png`)
stay as they are: the game draws them over the hero.

## 1. The format

| Rule | Value |
|---|---|
| Image | **1024 × 1024 px**, **fully transparent** background |
| Grid | **4 × 4**, every cell **256 × 256 px**, frames in reading order (left to right, top to bottom) |
| Facing | **Side view facing right** (a slight three-quarter turn is fine). The game flips it to face left |
| Feet | Feet on the line **y = 232** of each cell, centered at x = 128 |
| Size | The body is about **180 px tall** and the **same size in every frame**. Keep 4 px empty at every cell edge |
| Look | The **same design as the current body sheet**: same face, colors, armor and weapon |

`hero_sheet_template.png` shows the grid, the feet line and what goes in each cell.

| Frames | Row | What happens |
|---|---|---|
| 1–8 | rows 1–2 | **Walk (or run) cycle.** 8 evenly spaced steps, each a clearly different pose. The body stays at the same height and position. Frame 8 flows back into frame 1. The weapon is held ready |
| 9 | row 3 | **Attack wind-up:** pulls the weapon back |
| 10 | row 3 | **Attack strike:** the hit, reaching forward to the right (a shot or spell for ranged heroes) |
| 11 | row 3 | **Skill charge:** gathers power for the skill |
| 12 | row 3 | **Skill release:** the big skill pose |
| 13 | row 4 | **Hurt:** a short flinch when a monster hits |
| 14–16 | row 4 | **Knocked out:** staggers, falls, and lies on the ground in frame 16 (heroes are not killed, so no fading) |

Style: the same painted chibi art, thick dark outline and cel shading as now. Light from the weapon or the
skill stays close to the body. No background, ground, floor shadow, text, numbers, grid lines or watermark.

## 2. Master prompt

Attach the hero's current body sheet as the reference and replace `[HERO]`, `[ATTACK]` and `[SKILL]`.

```
Game character sprite sheet for a mobile tower-defense game with painted chibi fantasy art.
One 1024x1024 image, fully transparent background, split into a 4 by 4 grid of equal 256x256 cells,
no lines between cells. The same character in every cell, exactly the design of the attached reference,
the same size and position, side view facing right, feet on the same baseline near the bottom of each
cell, about 180 px tall, nothing crossing into another cell. Thick dark outline and cel shading,
bright saturated colors.
Character: [HERO].
Frames in reading order:
1-8: a looping walk cycle of 8 evenly spaced steps, weapon held ready, each frame a clearly different
pose, the body at the same height and position in every frame, frame 8 flows back into frame 1.
9: attack wind-up. 10: [ATTACK], reaching forward to the right.
11: [SKILL] charge. 12: [SKILL] release, a strong heroic pose.
13: a short flinch, as if hit.
14-16: knocked out: staggers, falls and lies on the ground.
No background, no ground, no shadow, no text, no numbers, no grid lines, no watermark.
```

## 3. The 5 heroes

**Oathbound Armor** (`paladin`, tank)
- Hero: a small knight in shining silver-and-gold armor with a closed golden helmet, a floating golden halo, a blue cape and tabard, and a straight silver sword. Walks heavily, armor first.
- Attack: a strong overhead sword swing.
- Skill: raises the sword to the sky (charge), then points it forward as holy gold light shines around him (release).

**Eclipse Duelist** (`duelist`, melee)
- Hero: a lean hooded ninja duelist in a dark navy hood and mask, red eyes, a long grey scarf, leather armor, a curved red-edged blade in one hand and a long silver blade in the other. Runs low and fast.
- Attack: a quick double slash forward.
- Skill: crouches with both blades crossed and a red glow (charge), then dashes through with a red shadow slash (release).

**Wisp Archer** (`archer`, ranged)
- Hero: a cheerful elf archer girl with a green leaf hood, green hair, a green tunic, a quiver of arrows on her back and a wooden bow with a glowing green string.
- Attack: draws the bow and shoots forward (a green flash at the string).
- Skill: aims the bow high at the sky with green light (charge), then looses a volley upward (release).

**Frost Archmage** (`frost`, mage)
- Hero: a calm ice mage girl with long pale-blue hair, an ice crystal tiara, pale-blue robes with armor plates, and a tall crystal-tipped ice spear-staff.
- Attack: thrusts the staff forward and a small ice shard flashes at the tip.
- Skill: lifts the staff with frost swirling around her (charge), then slams it down as ice light bursts out (release).

**Spirit Fox Shaman** (`foxshaman`, support)
- Hero: a fox-eared shrine maiden girl with long white hair, fox ears and fluffy white-and-red fox tails, a white-and-red shrine robe, holding paper seal charms and a small golden bell wand.
- Attack: flicks a paper seal charm forward.
- Skill: raises the bell wand with glowing red seals around her (charge), then throws the seals out in a fan (release).

## 4. Sending the sheets

Send each sheet with the hero id (for example `paladin`). It is lined up on the feet line and saved as a
Battlefield body sheet. The main game keeps using the current sheets.
