# Game sounds

Put the game's sound and music files in this folder. Every sound that has no file
here keeps its built-in synth version, so files can be added a few at a time.

## Names

Name each file after the sound it replaces. For several versions of one sound, add
`-1`, `-2`, and so on (`coin-1.wav`, `coin-2.wav`): the game picks one at random.

### Music (loops, 1-2 minutes, the end flowing back into the start)

| File | Plays |
|---|---|
| `music_menu` | home screen and menus |
| `music_meadow` | chapter 1, Courtyard & Grove |
| `music_frost` | chapter 2 |
| `music_ember` | chapter 3 |
| `music_crypt` | chapter 4 |
| `music_void` | chapter 5 |

### Effects (short, 0.1-1.5 s, starting right away)

| File | Plays when |
|---|---|
| `click` | a button is pressed |
| `summon` | a common hero is summoned |
| `rare`, `epic`, `legendary`, `mythic` | a hero of that rarity is summoned or crafted |
| `merge` | two heroes merge |
| `stack` | a hero joins a stack on the board |
| `sell` | a hero is sold |
| `coin` | a monster is killed (and drops gold) |
| `crystal` | a crystal drops, or crystals are fused in the Forge |
| `lucky` | a lucky roll wins a hero |
| `upgrade` | a damage upgrade is bought, or a hero levels up |
| `unlock` | a hero is unlocked, or a Legend Sigil drops |
| `fail` | an action can't be done (not enough gold, missing ingredients) or a lucky roll misses |
| `wave` | a wave starts |
| `boss` | a boss arrives |
| `bosskill` | a boss is killed |
| `clear` | a level is won |
| `lose` | a level is lost |
| `faction` | a faction bonus becomes active |
| `rise` | Necro soul fire |
| `slash`, `spark`, `dark`, `ice`, `fire`, `thunder`, `holy`, `quake`, `arrows`, `meteor`, `buff`, `howl`, `web` | hero skills of that family |

## Format

WAV or FLAC is best (high-quality MP3 is fine too). Effects should be short and start
with no silence, music should loop cleanly. Loudness doesn't need to match: the
helper below evens it out.

## Adding them to the game

    python3 tools/audio/add_sounds.py

converts every file here to a small `.mp3`, evens the loudness, and lists the
files in `game.js` (`AUDIO_FILES`). Optional loudness tweaks per sound go in
`AUDIO_GAIN` in `game.js`, for example `{ coin: 0.7 }`.
