"""Turn a finished boss sheet into assets/bosses/<id>.webp and print its fit numbers.

Usage: python3 -I tools/bosses/import_sheet.py <sheet.png> <boss id> [--black]

--black: the sheet was painted on solid black instead of a transparent background; the black is keyed out.
Each 256 px cell gets its outer edge faded, so effects that touch a cell border don't end in a hard line.
The printed [bottom, height, width] go into BOSS_FIT in game.js (fractions of a cell, from the walk frames).
"""
import sys
import numpy as np
from PIL import Image

src, bid = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGBA").resize((1024, 1024), Image.LANCZOS)
a = np.array(im).astype(np.float32)
if "--black" in sys.argv:
    mx = a[..., :3].max(-1)
    a[..., 3] = np.clip((mx - 14) / 46, 0, 1) * 255
# fade the last 6 px of every cell
ramp = np.clip(np.minimum(np.arange(256), np.arange(256)[::-1]) / 6, 0, 1)
edge = np.tile(np.minimum.outer(ramp, ramp), (4, 4))
a[..., 3] *= edge
al = a[..., 3] > 40
bot, top, wid = [], [], []
for f in range(8):
    r, c = divmod(f, 4)
    ys, xs = np.nonzero(al[r * 256:(r + 1) * 256, c * 256:(c + 1) * 256])
    bot.append(ys.max())
    top.append(ys.min())
    wid.append(xs.max() - xs.min())
b, t, w = np.median(bot), np.median(top), np.median(wid)
Image.fromarray(a.astype(np.uint8)).save(f"assets/bosses/{bid}.webp", quality=90, method=6)
print(f'{bid}: [{b / 256:.3f}, {(b - t) / 256:.3f}, {w / 256:.3f}]')
