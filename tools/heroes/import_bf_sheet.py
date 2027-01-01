"""Turn a finished Battlefield hero sheet into assets/heroes/bf/<id>.webp and print its timing.

Usage: python3 -I tools/heroes/import_bf_sheet.py <sheet.png> <hero id>
A sheet painted on white: first run `python3 -I tools/heroes/cut_white.py <sheet.jpg> <sheet.png>`
(needs scipy) to key the white out.

What it does:
- scales the sheet so the hero is as tall as on its main-game sheet (assets/heroes/<id>.webp);
- puts every frame's feet on the line y = 240 and centers the walk frames at x = 128, so the hero
  doesn't wobble in place; the attack, skill, hurt and knocked-out frames move with the walk's median
  shift, so a lunge still reaches forward;
- prints when each walk frame starts (0 to 1): a big pose change gets more time, a near copy less.
"""
import sys
import numpy as np
from PIL import Image

src, hid = sys.argv[1], sys.argv[2]
new = np.array(Image.open(src).convert("RGBA").resize((1024, 1024), Image.LANCZOS)).astype(np.float32)
old = np.array(Image.open(f"assets/heroes/{hid}.webp").convert("RGBA")).astype(np.float32)


def cell(a, f):
    r, c = divmod(f, 4)
    return a[r * 256:(r + 1) * 256, c * 256:(c + 1) * 256]


def box(a, f):
    ys, xs = np.nonzero(cell(a, f)[..., 3] > 60)
    return xs.mean(), ys.min(), ys.max()


height = lambda a, fs: np.median([box(a, f)[2] - box(a, f)[1] for f in fs])
k = height(old, range(4)) / height(new, range(8))
stats = [box(new, f) for f in range(16)]
cx = np.median([s[0] for s in stats[:8]])
feet = np.median([s[2] for s in stats[:8]])
out = np.zeros_like(new)
for f in range(16):
    im = Image.fromarray(cell(new, f).astype(np.uint8), "RGBA")
    w = round(256 * k)
    im = im.resize((w, w), Image.LANCZOS)
    x0 = stats[f][0] if f < 8 else cx
    # the frame's own feet for the walk, the walk's feet line for the rest (a fall lies on the ground)
    y0 = stats[f][2] if f < 8 else feet
    dx, dy = round(128 - x0 * k), round(240 - y0 * k)
    canvas = Image.new("RGBA", (256, 256))
    canvas.paste(im, (dx, dy), im)
    r, c = divmod(f, 4)
    out[r * 256:(r + 1) * 256, c * 256:(c + 1) * 256] = np.array(canvas)
ramp = np.clip(np.minimum(np.arange(256), np.arange(256)[::-1]) / 5, 0, 1)
out[..., 3] *= np.tile(np.minimum.outer(ramp, ramp), (4, 4))
steps = []
for f in range(8):
    p, q = cell(out, f)[..., 3] > 60, cell(out, (f + 1) % 8)[..., 3] > 60
    steps.append(max(0.06, (p ^ q).sum() / max(1, p.sum())))
starts = np.concatenate([[0], np.cumsum(steps)[:-1]]) / sum(steps)
Image.fromarray(out.astype(np.uint8)).save(f"assets/heroes/bf/{hid}.webp", quality=90, method=6)
print(f'    {hid}: [{", ".join(f"{x:.3f}" for x in starts)}],  // scale {k:.2f}')
