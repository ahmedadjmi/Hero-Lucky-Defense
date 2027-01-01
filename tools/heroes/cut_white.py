# key out a white background from a sprite sheet; light glows touching the background are un-blended from white
import sys, numpy as np
from PIL import Image
from scipy import ndimage as nd
src, dst = sys.argv[1], sys.argv[2]
a = np.array(Image.open(src).convert("RGB")).astype(np.float32)
mn = a.min(-1)
border = np.zeros(mn.shape, bool); border[[0, -1], :] = True; border[:, [0, -1]] = True
for k in range(1, 4):  # cell borders too, so each cell's background is found
    border[k * 256, :] = True; border[:, k * 256] = True
def reach(m, seed):
    lab, _ = nd.label(m)
    ids = np.unique(lab[seed & m]); ids = ids[ids > 0]
    return np.isin(lab, ids)
bg = reach(mn > 232, border)
# background showing through gaps (between legs, under an arm): flat pure-white pockets, not shaded white
lab, n = nd.label(mn >= 249)
if n:
    area = nd.sum(np.ones_like(mn), lab, index=np.arange(1, n + 1))
    holes = np.isin(lab, np.nonzero(area >= 120)[0] + 1) & ~bg
    bg |= nd.binary_dilation(holes, iterations=1) & (mn > 232)
soft = reach(mn > 150, bg) & ~bg
# everything inside the dark outline is the sprite itself (white hair, pale armor): never un-blended
dark = nd.binary_dilation(mn < 150, iterations=2)
core = nd.binary_erosion(nd.binary_fill_holes(dark), iterations=2)
soft = soft & ~core
al = np.ones(mn.shape, np.float32)
al[bg] = 0
s = soft
al_s = np.clip((255 - mn[s]) / 255 * 1.6, 0, 1)
al[s] = al_s
# un-blend white
col = a.copy()
k = np.maximum(al, 1e-3)[..., None]
col = np.clip((a - (1 - k) * 255) / k, 0, 255)
# edge: ease 1px ring around the background
ring = nd.binary_dilation(bg, iterations=1) & ~bg & ~soft
al[ring] = np.minimum(al[ring], np.clip((255 - mn[ring]) / 120, 0.35, 1))
out = np.dstack([col, al[..., None] * 255]).astype(np.uint8)
Image.fromarray(out, "RGBA").save(dst)
