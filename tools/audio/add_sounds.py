#!/usr/bin/env python3
"""Prepare the sound files in assets/audio/ and list them in game.js.

Drop .wav, .flac, .ogg, .m4a or .mp3 files in assets/audio/ (or in a folder given
as the first argument), named after the sounds in assets/audio/README.md, then run:

    python3 tools/audio/add_sounds.py [source_folder]

Each file is converted to .mp3 (plays on every browser), trimmed of silence at the
start, and brought to an even loudness: effects at -16 LUFS, music at -18 LUFS.
Unknown names are reported and skipped. Needs ffmpeg.
"""
import json, pathlib, re, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "assets" / "audio"
GAME = ROOT / "game.js"
SFX = """click summon rare epic legendary mythic crystal merge stack sell coin fail lucky
upgrade wave boss bosskill unlock clear lose faction rise slash spark dark ice fire
thunder holy quake arrows meteor buff howl web""".split()
MUSIC = ["menu", "meadow", "frost", "ember", "crypt", "void"]
EXTS = {".wav", ".flac", ".ogg", ".m4a", ".mp3", ".aif", ".aiff"}


def sound_name(stem):
    stem = stem.lower().replace(" ", "_")
    base = re.sub(r"-\d+$", "", stem)
    if base in SFX or (base.startswith("music_") and base[6:] in MUSIC):
        return stem
    return None


def convert(src, dst, music):
    lufs = -18 if music else -16
    filters = [] if music else ["silenceremove=start_periods=1:start_threshold=-50dB"]
    filters.append(f"loudnorm=I={lufs}:TP=-1.5:LRA=11")
    cmd = ["ffmpeg", "-loglevel", "error", "-y", "-i", str(src), "-af", ",".join(filters),
           "-ar", "44100", "-ac", "2" if music else "1", "-b:a", "128k" if music else "96k", str(dst)]
    subprocess.run(cmd, check=True)


def main():
    src_dir = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else OUT
    OUT.mkdir(parents=True, exist_ok=True)
    for f in sorted(src_dir.iterdir()):
        if f.suffix.lower() not in EXTS:
            continue
        name = sound_name(f.stem)
        if not name:
            print(f"skipped {f.name}: not a sound name from assets/audio/README.md")
            continue
        dst = OUT / f"{name}.mp3"
        tmp = OUT / f".{name}.tmp.mp3"
        convert(f, tmp, name.startswith("music_"))
        if f.resolve() != dst.resolve() and f.parent.resolve() == OUT.resolve():
            f.unlink()
        tmp.replace(dst)
        print(f"ok {f.name} -> assets/audio/{dst.name}")
    files = sorted(p.name for p in OUT.glob("*.mp3") if sound_name(p.stem))
    js = GAME.read_text()
    js, n = re.subn(r"var AUDIO_FILES = \[[^\]]*\];", "var AUDIO_FILES = " + json.dumps(files) + ";", js)
    if n != 1:
        sys.exit("could not find AUDIO_FILES in game.js")
    GAME.write_text(js)
    print(f"game.js now lists {len(files)} sound files")


if __name__ == "__main__":
    main()
