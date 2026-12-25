# Attack sprite sheets

One sheet per hero in `assets/attacks/<hero id>.webp`. It replaces the drawn projectile and hit effects for that hero's normal attack. Skills are not changed.

## Format

- 1024 × 1024 pixels, transparent background, 4 × 4 grid of 256 px cells, read left to right then top to bottom.
- **Frames 1–8: the projectile in flight.** Centered in the cell, pointing right. It loops at 20 fps and the game turns it toward the target.
- **Frames 9–16: the impact.** Centered on the hit point. It plays once over 0.34 s and is fully gone by frame 16.
- The size in the game comes from `ATTACK_SIZE` (the projectile, in board pixels) and from the hero's splash radius (the impact).
- Style: the same dark outline as the heroes, flat colors, one highlight, soft glow. Nothing should touch the cell edges.

To replace a sheet with hand-drawn art, keep the same layout and file name.

## Each hero

| Hero | Rarity | Damage effect | Flight (frames 1–8) | Impact (frames 9–16) |
|---|---|---|---|---|
| Ash Squire (`squire`) | Common | Single target | a glowing crescent slash wave flying forward, with fading after-images behind it, color #f2f6ff | a crossing pair of cuts that grow then fade, with sparks |
| Spark Pupil (`spark`) | Common | Splash 40 | a glowing orb with a soft trail shaped like a spinning star, color #ffd84a | a bright core and an expanding ring that thins and fades, with sparks, sized to the splash |
| Bone Acolyte (`acolyte`) | Common | Slow 20% | a glowing orb with a soft trail with a small skull face, color #8dff8a | a bright core and an expanding ring that thins and fades, with sparks |
| Graveyard Kid (`gravekid`) | Rare | Slow 25% | three curved claw streaks raking forward, color #8dff6a | a crossing pair of cuts that grow then fade, with sparks |
| Wisp Archer (`archer`) | Rare | Single target | a painted wooden arrow with a glowing head and fletching, and a light streak behind it, color #a8ff6a | a bright core and an expanding ring that thins and fades, with sparks |
| Rune Warden (`warden`) | Rare | 15% stun | a glowing orb with a soft trail inside a rune ring with a cross of rays, color #6fd8ff | a bright core and an expanding ring that thins and fades, with sparks |
| Grave Binder (`binder`) | Rare | Curse 34/s | a run of glowing chain links with a bright tip, color #b77bff | a bright core and an expanding ring that thins and fades, with sparks |
| Iron Fang (`ironwolf`) | Rare | Single target | a pair of glowing fangs snapping shut while flying, color #7fe8ff | fangs biting shut on the target, then a small burst |
| Moss Golem (`golem`) | Common | Splash 35 | a tumbling outlined boulder with a dust trail, color #9a9078 | a dust cloud with flying rock chips, sized to the splash |
| Bone Weaver (`weaver`) | Epic | Curse 30/s | a stretched glob of venom with drips behind it, color #7dff8a | a splash of droplets flying outward |
| Eclipse Duelist (`duelist`) | Epic | 30% crit ×2.5 | a glowing crescent slash wave flying forward, with fading after-images behind it, color #ff4f6a | a crossing pair of cuts that grow then fade, with sparks |
| Frost Archmage (`frost`) | Epic | Splash 70 · Slow 35% | a sharp ice crystal with a pale highlight and frosty sparkles, color #8fe6ff | ice splinters flying outward with a frost ring, sized to the splash |
| Pact Summoner (`summoner`) | Epic | Hits +2 foes | a fireball with flickering flame tongues streaming back, color #ff9a3c | a flame burst with spikes, sparks and a little grey smoke |
| Ember Wyvern (`wyvern`) | Epic | Splash 50 · Curse 20/s | a fireball with flickering flame tongues streaming back, color #ff7a2a | a flame burst with spikes, sparks and a little grey smoke, sized to the splash |
| Oathbound Armor (`paladin`) | Epic | Single target | a glowing crescent slash wave flying forward, with fading after-images behind it, color #ffe07a | a crossing pair of cuts that grow then fade, with sparks |
| Bone Captain (`captain`) | Legendary | Splash 50 | a glowing crescent slash wave flying forward, with fading after-images behind it, color #5af0dc | a crossing pair of cuts that grow then fade, with sparks, sized to the splash |
| Grave Sovereign (`sovereign`) | Legendary | Curse 90/s · Hits +4 foes | a glowing orb with a soft trail with a dark void core, color #b46bff | a bright core and an expanding ring that thins and fades, with sparks |
| Starfall Sage (`sage`) | Legendary | Splash 110 · 25% stun | a glowing orb with a soft trail shaped like a spinning star, color #ffe680 | a bright core and an expanding ring that thins and fades, with sparks, sized to the splash |
| Moon Reaper (`reaper`) | Legendary | Splash 55 · Reaps below 12% | a glowing crescent slash wave flying forward, with fading after-images behind it, color #cbb6ff | a crossing pair of cuts that grow then fade, with sparks, sized to the splash |
| Dawn Phoenix (`phoenix`) | Legendary | Splash 60 · Curse 60/s | a fireball with flickering flame tongues streaming back, color #ff8a2a | a flame burst with spikes, sparks and a little grey smoke, sized to the splash |
| Tempest Dragon (`dragon`) | Legendary | Hits +2 foes | a jagged lightning bolt with a bright head, re-drawn each frame so it crackles, color #5ac0ff | lightning forks crackling out from the hit point |
| Ossuary Archon (`archon`) | Mythic | Curse 117/s · Hits +4 foes | a glowing orb with a soft trail with a dark void core, color #a45cff | a bright core and an expanding ring that thins and fades, with sparks |
| Sky Leviathan (`leviathan`) | Mythic | Splash 58 | a jagged lightning bolt with a bright head, re-drawn each frame so it crackles, color #6fd8ff | lightning forks crackling out from the hit point, sized to the splash |
| Monkey King (`monkeyking`) | Mythic | Splash 50 | a glowing crescent slash wave flying forward, with fading after-images behind it, color #ffcf4a | a crossing pair of cuts that grow then fade, with sparks, sized to the splash |
| Umbral Hunter (`shadowhunter`) | Rare | Slow 15% | a glowing crescent slash wave flying forward, with fading after-images behind it, color #9b6bff | a crossing pair of cuts that grow then fade, with sparks |
| Blood Alchemist (`alchemist`) | Rare | Curse 14/s | a spinning glass flask with red potion and a cork, color #ff4060 | a splash of droplets flying outward |
| Spirit Fox Shaman (`foxshaman`) | Epic | Hits +1 foes | a fluttering paper talisman with a red seal, color #ff6a4a | a bright core and an expanding ring that thins and fades, with sparks |
| Iron Bastion (`bastion`) | Epic | Splash 45 · 15% stun | a glowing orb with a soft trail inside a rune ring with a cross of rays, color #8fb4ff | a bright core and an expanding ring that thins and fades, with sparks, sized to the splash |
| Rune Forgemaster (`forgemaster`) | Rare | Splash 50 | a fireball with flickering flame tongues streaming back, color #ff8a2a | a flame burst with spikes, sparks and a little grey smoke, sized to the splash |
| Abyssal Sovereign (`abyssal`) | Legendary | Curse 111/s · Hits +3 foes | a glowing orb with a soft trail with a dark void core, color #9a4cff | a bright core and an expanding ring that thins and fades, with sparks |
| Dragonic Tyrant (`tyrant`) | Legendary | Splash 65 · Curse 38/s | a glowing crescent slash wave flying forward, with fading after-images behind it, color #ff6b2b | a flame burst with spikes, sparks and a little grey smoke, sized to the splash |
| Heaven's Fist (`heavenfist`) | Legendary | Single target | a glowing orb with a soft trail with speed lines like a flying punch, color #ffd84a | a bright core and an expanding ring that thins and fades, with sparks |
| Shadow Legion (`legion`) | Legendary | Splash 55 | a glowing crescent slash wave flying forward, with fading after-images behind it, color #5af0dc | a crossing pair of cuts that grow then fade, with sparks, sized to the splash |
| Calamity Beast (`calamity`) | Mythic | Splash 70 · Curse 300/s | three curved claw streaks raking forward, color #ff4a3a | a flame burst with spikes, sparks and a little grey smoke, sized to the splash |
| Astral Sword God (`swordgod`) | Mythic | 25% crit ×2 | a glowing crescent slash wave flying forward, with fading after-images behind it, color #9fc0ff | a crossing pair of cuts that grow then fade, with sparks |
| Sovereign of Eternity (`eternity`) | Mythic | Splash 60 | a glowing orb with a soft trail with long holy rays, color #ffe07a | a bright core and an expanding ring that thins and fades, with sparks, sized to the splash |
| Banana Bandit (`monkey`) | Rare | Hits +1 foes | a spinning outlined banana, color #ffd83a | a bright core and an expanding ring that thins and fades, with sparks |
| Cyber Vanguard (`cyber`) | Epic | Single target | a rounded plasma beam with sparks, color #5ff2ff | a bright core and an expanding ring that thins and fades, with sparks |
| Mech Rider (`mechrider`) | Legendary | Splash 45 | a small finned rocket with flame and grey smoke, color #ff9a3a | a flame burst with spikes, sparks and a little grey smoke, sized to the splash |
| Shuriken Shinobi (`ninja`) | Legendary | Hits +2 foes | a spinning four-point steel star with a motion ring, color #e6eef8 | a crossing pair of cuts that grow then fade, with sparks |
