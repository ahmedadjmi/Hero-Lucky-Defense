"""Turn a finished Battlefield boss sheet into assets/bosses/bf/<id>.webp and print its fit numbers.

Usage: python3 -I tools/bosses/import_bf_sheet.py <sheet.png> <boss id>
A sheet painted on white: first run `python3 -I tools/heroes/cut_white.py <sheet.jpg> <sheet.png>`.

Frames (tools/bosses/BATTLEFIELD.md): 1-8 walk, 9-10 attack, 11-12 move, 13 hurt, 14-16 defeat.
The walk frames are centered in their cell with their feet on one line; every other frame moves with
the walk's median shift, so a lunge still reaches forward and a fall stays on the ground.
Prints the line for BF_BOSS_FIT in game.js: [feet line, body height, body width] as fractions of a
cell, then when each walk frame starts (0 to 1).
"""
import sys
import numpy as np
from PIL import Image

src, bid = sys.argv[1], sys.argv[2]
a = np.array(Image.open(src).convert("RGBA").resize((1024, 1024), Image.LANCZOS)).astype(np.float32)


def cell(f):
    r, c = divmod(f, 4)
    return a[r * 256:(r + 1) * 256, c * 256:(c + 1) * 256]


def mask(f):
    return cell(f)[..., 3] > 40


stats = []
for f in range(16):
    ys, xs = np.nonzero(mask(f))
    stats.append((xs.mean(), ys.max()) if len(xs) else (128, 232))
cx = np.median([s[0] for s in stats[:8]])
by = np.median([s[1] for s in stats[:8]])
for f in range(16):
    dx = int(round(128 - (stats[f][0] if f < 8 else cx)))
    dy = int(round(by - (stats[f][1] if f < 8 else by)))
    r, c = divmod(f, 4)
    a[r * 256:(r + 1) * 256, c * 256:(c + 1) * 256] = np.roll(cell(f), (dy, dx), axis=(0, 1))
steps = []
for f in range(8):
    p, q = mask(f), mask((f + 1) % 8)
    steps.append(max(0.06, (p ^ q).sum() / max(1, p.sum())))
starts = np.concatenate([[0], np.cumsum(steps)[:-1]]) / sum(steps)
ramp = np.clip(np.minimum(np.arange(256), np.arange(256)[::-1]) / 6, 0, 1)
a[..., 3] *= np.tile(np.minimum.outer(ramp, ramp), (4, 4))
top, wid = [], []
for f in range(8):
    ys, xs = np.nonzero(mask(f))
    top.append(ys.min())
    wid.append(xs.max() - xs.min())
t, w = np.median(top), np.median(wid)
Image.fromarray(a.astype(np.uint8)).save(f"assets/bosses/bf/{bid}.webp", quality=90, method=6)
print(f'    {bid}: [{by / 256:.3f}, {(by - t) / 256:.3f}, {w / 256:.3f}, [{", ".join(f"{x:.3f}" for x in starts)}]],')
