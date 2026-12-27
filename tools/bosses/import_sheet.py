"""Turn a finished boss sheet into assets/bosses/<id>.webp and print its fit numbers.

Usage: python3 -I tools/bosses/import_sheet.py <sheet.png> <boss id> [--black]

--black: the sheet was painted on solid black instead of a transparent background; the black is keyed out.

What it does:
- lines up the 8 walk frames (same feet line, body centered in the cell) so the boss doesn't wobble in
  place, and moves the cast frames the same way;
- fades the last 6 px of every cell, so effects that touch a cell border don't end in a hard line;
- prints the line for BOSS_FIT in game.js: [feet line, body height, body width] as fractions of a cell,
  then when each walk frame starts (0 to 1). A frame that changes a lot from the next one gets more time,
  a near copy gets less, so the walk moves at an even pace.
"""
import sys
import numpy as np
from PIL import Image

src, bid = sys.argv[1], sys.argv[2]
a = np.array(Image.open(src).convert("RGBA").resize((1024, 1024), Image.LANCZOS)).astype(np.float32)
if "--black" in sys.argv:
    a[..., 3] = np.clip((a[..., :3].max(-1) - 14) / 46, 0, 1) * 255


def cell(f):
    r, c = divmod(f, 4)
    return a[r * 256:(r + 1) * 256, c * 256:(c + 1) * 256]


def mask(f):
    return cell(f)[..., 3] > 40


def shift(f, dx, dy):
    r, c = divmod(f, 4)
    a[r * 256:(r + 1) * 256, c * 256:(c + 1) * 256] = np.roll(cell(f), (dy, dx), axis=(0, 1))


stats = []
for f in range(12):
    ys, xs = np.nonzero(mask(f))
    stats.append((xs.mean(), ys.max()))
cx = np.median([s[0] for s in stats[:8]])
by = np.median([s[1] for s in stats[:8]])
# walk frames: body centered in the cell; cast frames: moved with the same median shift
for f in range(12):
    dx = int(round(128 - (stats[f][0] if f < 8 else cx)))
    shift(f, dx, int(round(by - stats[f][1])))

# time for each walk frame: how much the pose changes to the next one
steps = []
for f in range(8):
    p, q = mask(f), mask((f + 1) % 8)
    steps.append(max(0.06, (p ^ q).sum() / max(1, p.sum())))
starts = np.concatenate([[0], np.cumsum(steps)[:-1]]) / sum(steps)

ramp = np.clip(np.minimum(np.arange(256), np.arange(256)[::-1]) / 6, 0, 1)
a[..., 3] *= np.tile(np.minimum.outer(ramp, ramp), (4, 4))
al = a[..., 3] > 40
top, wid = [], []
for f in range(8):
    r, c = divmod(f, 4)
    ys, xs = np.nonzero(al[r * 256:(r + 1) * 256, c * 256:(c + 1) * 256])
    top.append(ys.min())
    wid.append(xs.max() - xs.min())
t, w = np.median(top), np.median(wid)
Image.fromarray(a.astype(np.uint8)).save(f"assets/bosses/{bid}.webp", quality=90, method=6)
print(f'    {bid}: [{by / 256:.3f}, {(by - t) / 256:.3f}, {w / 256:.3f}, [{", ".join(f"{x:.3f}" for x in starts)}]],')
