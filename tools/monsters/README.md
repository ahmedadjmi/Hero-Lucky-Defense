# Hero Pact Defense: monster sprite sheet guide (Battlefield)

In Battlefield, monsters walk down from the gate, attack your heroes and can be killed up close, so each
normal monster can get a painted sheet with a walk, an attack, a hurt pose and a defeat. A monster without
a sheet keeps its drawn look, so you can add sheets one at a time (one map at a time works well).

The reference sheets (`<map>_monsters.png`) show how every monster looks in the game now, with its id and
its Battlefield role. Give the reference picture to the image tool together with the prompt, so the new
design keeps the monster's idea and colors.

## 1. The format (the same for every monster)

| Rule | Value |
|---|---|
| Image | **1024 × 1024 px**, **fully transparent** background |
| Grid | **4 × 4**, every cell **256 × 256 px**, frames in reading order (left to right, top to bottom) |
| Facing | **Side view facing right** (a slight three-quarter turn is fine). The game flips it to face left |
| Feet | Feet (or the bottom of the body for floating monsters) on the line **y = 232** of each cell, centered at x = 128 |
| Size | The body is about **170 px tall** and the **same size in every frame**. Keep 4 px empty at every cell edge |

`monster_sheet_template.png` shows the grid, the feet line and what goes in each cell.

### The 16 frames

| Frames | Row | What happens |
|---|---|---|
| 1–8 | rows 1–2 | **Walk cycle.** 8 evenly spaced steps, each a clearly different pose (no near copies). The body stays at the same height and position. Frame 8 flows back into frame 1. Flyers flap in place instead of stepping |
| 9–10 | row 3 | **Attack wind-up:** the monster pulls back to strike |
| 11 | row 3 | **Attack strike:** the hit itself, reaching forward (to the right) |
| 12 | row 3 | **Recover** back toward the walk pose |
| 13 | row 4 | **Hurt:** a short flinch when a hero hits it |
| 14–16 | row 4 | **Defeat:** it falls, pops or fades. Frame 16 is almost empty |

### The attack by role

The role column in the lists below says how the monster fights in Battlefield:

- **melee**: walks up beside a hero and hits it: a bite, claw, tackle, headbutt or weapon swing forward.
- **ranged**: stays back and shoots: it raises its hands, staff or mouth and fires a small bolt forward
  (only the flash at its hands or mouth: the game draws the bolt).
- **flyer**: flies over your front line to your back row: it hovers and flaps while "walking", and its
  attack is a dive forward with claws or beak.

### Style

- Match the hero sprites: painted chibi fantasy game art, big head, bright saturated colors.
- The **same thick dark outline and cel shading as the heroes**.
- Normal monsters are **smaller and cuter than bosses**: no crowns, no big headpieces.
- Keep the monster's colors from the reference sheet, so each map still has its own look.
- No background, ground, floor shadow, text, numbers, grid lines or watermark.

## 2. Master prompt

Replace `[MONSTER]` and `[ATTACK]` with the lines from section 3, and attach the reference picture.

```
Game character sprite sheet for a mobile tower-defense game with painted chibi fantasy art.
One 1024x1024 image, fully transparent background, split into a 4 by 4 grid of equal 256x256 cells,
no lines between cells. The same small monster in every cell, the same size and position, side view
facing right, feet on the same baseline near the bottom of each cell, about 170 px tall, nothing
crossing into another cell. Thick dark outline and cel shading, bright saturated colors, cute but
a little menacing. Keep the design idea and colors of the attached reference.
Monster: [MONSTER].
Frames in reading order:
1-8: a looping walk cycle of 8 evenly spaced steps, each frame a clearly different pose,
the body at the same height and position in every frame, frame 8 flows back into frame 1.
9-10: attack wind-up: it pulls back to strike.
11: [ATTACK], reaching forward to the right.
12: it recovers back toward the walk pose.
13: a short flinch, as if hit.
14-16: it is defeated and falls or fades away, frame 16 almost empty.
No background, no ground, no shadow, no text, no numbers, no grid lines, no watermark.
```

Attack lines by role (use for `[ATTACK]`):
- melee: `it strikes forward with a [bite / claw swipe / tackle / weapon swing]`
- ranged: `it thrusts its hands or staff forward and a small glowing spark flashes at the tip`
- flyer: `it dives forward with claws out` (and for frames 1-8: `a hovering flap cycle in place`)

## 3. The 100 monsters

### Lucky Courtyard (`ruins_0` … `ruins_9`)
| Id | Name | Role | Monster |
|---|---|---|---|
| ruins_0 | Moss Slime | melee | a round green slime blob with a mossy top and big eyes; attack: it lunges and slaps forward |
| ruins_1 | Ruin Wisp | flyer | a floating cyan teardrop spirit flame with big eyes |
| ruins_2 | Gargoyle Hatchling | melee | a small grey stone gargoyle with bat wings and red eyes; attack: claw swipe |
| ruins_3 | Vine Goblin | melee | a small green goblin with long ears and a vine scarf; attack: club swing |
| ruins_4 | Moss Bear | melee | a chubby brown bear cub with moss on its head; attack: paw swipe |
| ruins_5 | Rubble Lizard | melee | a green lizard with stone plates on its back; attack: bite |
| ruins_6 | Rune Golem | melee | a blocky grey stone golem with a glowing cyan rune on its chest; attack: heavy punch |
| ruins_7 | Ancient Watcher | melee | a floating stone eye with a cyan iris and a stone rim; attack: headbutt |
| ruins_8 | Old Bones | melee | a small cheerful skeleton; attack: bone swing |
| ruins_9 | Moss Golem | melee | a round green mossy golem with stone arms and a glowing visor; attack: slam |

### Whispering Grove (`flora_0` … `flora_9`)
| Id | Name | Role | Monster |
|---|---|---|---|
| flora_0 | Sprout Pixie | flyer | a tiny pixie with leaf wings and a sprout on its head |
| flora_1 | Spore Sprite | flyer | a small mushroom sprite with a green spotted cap, hovering |
| flora_2 | Bramble Hedgehog | melee | a round hedgehog with a back of thorny brambles; attack: spiky roll |
| flora_3 | Thorn Imp | melee | a small red imp with thorn horns and a leaf tail; attack: claw swipe |
| flora_4 | Bark Centaur | melee | a small wooden deer-centaur with antler branches; attack: antler charge |
| flora_5 | Mossback Boar | melee | a brown boar with moss on its back and tusks; attack: tusk charge |
| flora_6 | Leaf Drake | melee | a green baby dragon with leaf wings; attack: bite |
| flora_7 | Toadstool Shaman | ranged | a red spotted mushroom with a face and a glowing green staff |
| flora_8 | Root Ent | melee | a short tree stump creature with a leafy crown and glowing eyes; attack: branch slam |
| flora_9 | Thornback Boar | melee | a dark brown boar with thorns along its back; attack: tusk charge |

### Sunken Bathhouse (`aqua_0` … `aqua_9`)
| Id | Name | Role | Monster |
|---|---|---|---|
| aqua_0 | Bubble Jelly | melee | a pale blue jellyfish with purple tentacles; attack: tentacle sting |
| aqua_1 | Tide Wraith | ranged | a blue hooded water ghost with glowing eyes |
| aqua_2 | Coral Crab | melee | a red-orange crab with big claws; attack: pincer snap |
| aqua_3 | Seahorse Imp | melee | a small blue seahorse imp with a fin crest; attack: tail whip |
| aqua_4 | Triton Guard | melee | a small fish-folk guard with a helmet, shield and trident; attack: trident thrust |
| aqua_5 | Walrus Cub | melee | a brown walrus cub with small tusks; attack: belly bump |
| aqua_6 | Newt Darter | melee | a teal newt with a fin crest; attack: bite |
| aqua_7 | Shell Turtle | melee | a green turtle with a hexagon shell; attack: shell bash |
| aqua_8 | Deep Kraken | melee | a small blue octopus with curling tentacles; attack: tentacle slap |
| aqua_9 | Coral Turtle | melee | a turtle with a red coral shell; attack: shell bash |

### Sunlit Bazaar (`sand_0` … `sand_9`)
| Id | Name | Role | Monster |
|---|---|---|---|
| sand_0 | Dune Beetle | melee | a round brown beetle with a curled gold antenna; attack: horn ram |
| sand_1 | Sand Spirit | flyer | a hooded spirit made of golden sand, floating |
| sand_2 | Dust Bat | flyer | a tan desert bat with big ears |
| sand_3 | Scarab Imp | melee | a teal scarab-shelled imp with horns; attack: claw swipe |
| sand_4 | Anubian Warrior | melee | a jackal-headed warrior with a gold collar, shield and spear; attack: spear thrust |
| sand_5 | Sand Wyrm | melee | a coiled sandy serpent with a forked tongue; attack: lunging bite |
| sand_6 | Desert Fennec | melee | a cream fennec fox with huge ears; attack: pounce |
| sand_7 | Sphinx Cub | melee | a golden lion cub in a blue-and-gold pharaoh headdress; attack: paw swipe |
| sand_8 | Mummy Priest | ranged | a small bandaged mummy with glowing eyes |
| sand_9 | Gold Scarab | melee | a gold scarab beetle with a blue jewel and antenna; attack: horn ram |

### Smelting Pit (`forge_0` … `forge_9`)
| Id | Name | Role | Monster |
|---|---|---|---|
| forge_0 | Magma Slag | melee | a dark brown lava slime with glowing orange spots; attack: it lunges and splashes forward |
| forge_1 | Smoke Wraith | ranged | a grey hooded smoke ghost with glowing orange eyes |
| forge_2 | Ember Bat | flyer | a red-orange bat with dark wings and fangs |
| forge_3 | Fire Salamander | melee | an orange salamander with a flaming tail; attack: bite |
| forge_4 | Iron Knight | melee | a small knight in steel armor with a red plume, red shield and sword; attack: sword swing |
| forge_5 | Ash Hound | melee | a dark grey wolf pup with glowing orange eyes; attack: bite |
| forge_6 | Pyros Basilisk | melee | a red lizard with a flaming tail and a crest; attack: bite |
| forge_7 | Furnace Golem | melee | a bronze golem with a glowing furnace grate on its belly; attack: heavy punch |
| forge_8 | Forge Fiend | melee | a dark red winged fiend with glowing yellow eyes and horns; attack: claw swipe |
| forge_9 | Anvil Golem | melee | a grey iron golem with a glowing orange core; attack: slam |

### Prism Grotto (`crystal_0` … `crystal_9`)
| Id | Name | Role | Monster |
|---|---|---|---|
| crystal_0 | Gem Slime | melee | a purple slime with a crystal on top; attack: lunge |
| crystal_1 | Prism Wisp | flyer | a floating light-blue crystal teardrop spirit |
| crystal_2 | Shard Bat | flyer | a purple bat with crystal-edged wings |
| crystal_3 | Geode Imp | melee | a purple imp with crystal horns; attack: claw swipe |
| crystal_4 | Crystal Knight | melee | a small knight in blue crystal armor with a shield; attack: sword swing |
| crystal_5 | Quartz Bear | melee | a white-and-black bear cub with crystal ears; attack: paw swipe |
| crystal_6 | Glint Lizard | melee | a lilac lizard with crystal spines; attack: bite |
| crystal_7 | Amethyst Golem | melee | a purple crystal golem with a glowing core; attack: heavy punch |
| crystal_8 | Shard Golem | melee | a pale blue crystal golem with spiky shoulders; attack: slam |
| crystal_9 | Sapphire Golem | melee | a deep blue crystal golem with a crystal crest; attack: slam |

### Brass Foundry (`clock_0` … `clock_9`)
| Id | Name | Role | Monster |
|---|---|---|---|
| clock_0 | Oil Slime | melee | a black oily slime with yellow eyes; attack: lunge |
| clock_1 | Steam Ghost | flyer | a white steam ghost with glowing blue eyes |
| clock_2 | Cog Bat | flyer | a grey metal bat with a cog on its head |
| clock_3 | Springwork Goblin | melee | a green goblin with brass goggles and a spring; attack: wrench swing |
| clock_4 | Brass Guard | melee | a small brass knight with a red plume, shield and axe; attack: axe swing |
| clock_5 | Iron Bear | melee | a brown bear cub with an iron muzzle plate; attack: paw swipe |
| clock_6 | Wind-up Lizard | melee | a green wind-up toy lizard with a key on its back; attack: bite |
| clock_7 | Boiler Golem | melee | a brass golem with a pressure gauge on its belly and a steam pipe; attack: heavy punch |
| clock_8 | Chrono Sentinel | melee | a dark metal guard with a visor, shield and spear; attack: spear thrust |
| clock_9 | Copper Golem | melee | a copper golem with a glowing blue core; attack: slam |

### Cloud Sanctum (`celestial_0` … `celestial_9`)
| Id | Name | Role | Monster |
|---|---|---|---|
| celestial_0 | Cloud Spirit | melee | a fluffy white cloud with a face; attack: it puffs up and bumps forward |
| celestial_1 | Halo Wisp | flyer | a golden teardrop spirit with a halo |
| celestial_2 | Seraph Bird | flyer | a white bird with a golden crest |
| celestial_3 | Cherub Imp | flyer | a small winged cherub with a halo |
| celestial_4 | Gilded Guard | melee | a small golden knight with a red plume and red shield; attack: sword swing |
| celestial_5 | Jade Lion | melee | a lion cub with a curly jade-green mane; attack: pounce |
| celestial_6 | Sun Qilin | melee | a golden qilin cub with antlers and a flame mane; attack: horn charge |
| celestial_7 | Jade Dragonling | melee | a green serpent dragonling with antennae; attack: bite |
| celestial_8 | Celestial Monk | melee | a small bald monk in orange robes with a glowing halo; attack: palm strike |
| celestial_9 | Gold Lion | melee | a lion cub with a curly golden mane; attack: pounce |

### Lantern Crypt (`shadow_0` … `shadow_9`)
| Id | Name | Role | Monster |
|---|---|---|---|
| shadow_0 | Shade Slime | melee | a dark purple slime with pink eyes; attack: lunge |
| shadow_1 | Night Wraith | ranged | a dark purple hooded ghost with glowing pink eyes |
| shadow_2 | Gloom Bat | flyer | a dark purple bat with big ears |
| shadow_3 | Hex Imp | melee | a purple imp with horns and a curled tail; attack: claw swipe |
| shadow_4 | Dark Knight | melee | a small black knight with red eyes, shield and sword; attack: sword swing |
| shadow_5 | Shadow Hound | melee | a black wolf pup with red eyes and fangs; attack: bite |
| shadow_6 | Gloom Lizard | melee | a purple lizard with a crest; attack: bite |
| shadow_7 | Gargoyle Fiend | melee | a dark grey gargoyle with bat wings and pink eyes; attack: claw swipe |
| shadow_8 | Grave Bones | melee | a small skeleton with purple eyes; attack: bone swing |
| shadow_9 | Stone Gargoyle | flyer | a grey stone gargoyle with wide wings |

### Starlight Altar (`astral_0` … `astral_9`)
| Id | Name | Role | Monster |
|---|---|---|---|
| astral_0 | Nebula Blob | melee | a purple slime with stars inside; attack: lunge |
| astral_1 | Comet Wisp | flyer | a blue comet ball with a trailing tail |
| astral_2 | Star Bat | flyer | a dark blue bat with a star on its head |
| astral_3 | Meteor Imp | melee | a red imp with a glowing meteor crest; attack: claw swipe |
| astral_4 | Astral Knight | melee | a small purple knight with a star shield; attack: sword swing |
| astral_5 | Cosmic Beast | melee | a dark blue cat-beast with stars on its fur; attack: pounce |
| astral_6 | Comet Lizard | melee | a blue lizard with a comet tail; attack: bite |
| astral_7 | Moon Toad | melee | a blue toad with a crescent moon on its head; attack: tongue lash |
| astral_8 | Galaxy Eye | flyer | a swirling pink-and-purple galaxy vortex with an eye |
| astral_9 | Sun Toad | melee | a golden toad with a sun crest; attack: tongue lash |

## 4. Sending the sheets

Send the finished sheets with the monster id (for example `forge_4`). They are imported the same way as the
boss sheets: the frames are lined up on the feet line, the walk timing is measured and the art is saved to
`assets/monsters/sheets/<id>.webp`.
