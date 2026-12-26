"""Turn the hand-made skill effects into game sheets (1024x1024, 4x4 cells of 256 px).

Two kinds of input:
  full     a finished 16-frame sheet (1024x1024, transparent)
  overview a row of 5 frames in an overview picture (dark background, labels, grid lines):
           the background is taken out, and the 5 frames become 16 with blended in-betweens

Every sheet is then lined up the same way: the spot the skill hits is put at a fixed place in
the cell and the effect is scaled to fill it, and the cell edges are faded so nothing is cut off.
Writes <out>/<id>.png and <out>/fit.json ({id: [spot y, half width, half height]} in cell px).
usage: python3 -I import_sheets.py plan.json out_dir"""
import json, sys, os
import numpy as np
from PIL import Image, ImageFilter

N = 256

def premul(im):
    a = np.asarray(im.convert("RGBA")).astype(np.float64) / 255
    return np.dstack([a[..., :3] * a[..., 3:4], a[..., 3]])
def unpremul(p):
    a = np.clip(p[..., 3], 0, 1)
    rgb = np.where(a[..., None] > 1e-4, p[..., :3] / np.maximum(a, 1e-4)[..., None], 0)
    return Image.fromarray((np.dstack([np.clip(rgb, 0, 1), a]) * 255 + 0.5).astype(np.uint8), "RGBA")
def resize_p(p, w, h):
    """resize premultiplied pixels (no dark fringes at soft edges)"""
    chans = [np.asarray(Image.fromarray(p[..., c].astype(np.float32), "F").resize((w, h), Image.LANCZOS)) for c in range(4)]
    return np.clip(np.dstack(chans), 0, 1)

# ---------------------------------------------------------------- overview pictures
def color_to_alpha(rgb, bg):
    """take a flat background colour out of a picture: what is left is the effect over transparency"""
    c = rgb.astype(np.float64); b = np.asarray(bg, dtype=np.float64)
    up = np.where(c > b, (c - b) / np.maximum(255 - b, 1), 0)
    dn = np.where(c < b, (b - c) / np.maximum(b, 1), 0)
    a = np.max(np.maximum(up, dn), axis=2)
    # the background has a few levels of noise: anything that faint is background
    k = np.clip((a - 0.1) / 0.1, 0, 1); a = a * k * k * (3 - 2 * k)
    fg = np.where(a[..., None] > 0, b + (c - b) / np.maximum(a, 1e-4)[..., None], 0)
    a2 = 1 - (1 - a) ** 1.5          # a little more body for dark ink and soft glow
    fg = np.clip(fg, 0, 255) / 255
    return np.dstack([fg * a2[..., None], a2])
SR = None
def load_sr(path):
    global SR
    import cv2
    SR = cv2.dnn_superres.DnnSuperResImpl_create(); SR.readModel(path); SR.setModel("edsr", 4)
def overview_frames(path, row, side):
    im = np.asarray(Image.open(path).convert("RGB"))
    H, W = im.shape[:2]; cw, rh = W / 10, H / 6
    y0, y1 = int(row * rh) + 4, int((row + 1) * rh) - 3
    cells = []
    # the hero's name sits in the top left of the row: find its bright, grey pixels and clear them
    x0r = int(side * 5 * cw)
    strip = im[y0:y0 + 34, x0r:x0r + int(2 * cw)].astype(int)
    txt = (strip.min(2) > 150) & ((strip.max(2) - strip.min(2)) < 40)
    for k in range(5):
        x0 = int((side * 5 + k) * cw) + 4; x1 = x0 + int(cw) - 7
        cell = im[y0:y1, x0:x1].copy()
        if SR is not None:
            # enlarge 4x with a super-resolution model before taking the background out (sharper than a resize)
            cell = SR.upsample(np.ascontiguousarray(cell[..., ::-1]))[..., ::-1].copy()
        border = np.concatenate([cell[:3].reshape(-1, 3), cell[-3:].reshape(-1, 3), cell[:, :3].reshape(-1, 3), cell[:, -3:].reshape(-1, 3)])
        bg = np.median(border, 0)
        p = color_to_alpha(cell, bg)
        # clear the label
        lx0 = x0 - x0r
        if lx0 < txt.shape[1]:
            m = txt[:, lx0:lx0 + (x1 - x0)]
            if m.any():
                # grow the label mask a little so its soft edge goes too (at the 4x size when enlarged)
                mm = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(7))) > 0
                if SR is not None:
                    mm = np.kron(mm, np.ones((4, 4), bool))
                    mm = np.asarray(Image.fromarray((mm * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9))) > 0
                hh_, ww_ = min(mm.shape[0], p.shape[0]), min(mm.shape[1], p.shape[1])
                p[:hh_, :ww_][mm[:hh_, :ww_]] = 0
        cells.append(p)
    return cells
def five_to_sixteen(o):
    """appear o0->o2, peak o2->o3 (played back and forth by the game), fade o3->o4"""
    mix = lambda a, b, t: a * (1 - t) + b * t
    out = [o[0], mix(o[0], o[1], 0.5), o[1], mix(o[1], o[2], 0.5)]
    out += [mix(o[2], o[3], k / 7) for k in range(8)]
    out += [mix(o[3], o[4], 1 / 3), mix(o[3], o[4], 2 / 3), o[4], o[4] * 0.45]
    return out

# ---------------------------------------------------------------- full sheets
def full_frames(path):
    p = premul(Image.open(path).resize((1024, 1024), Image.LANCZOS) if Image.open(path).size != (1024, 1024) else Image.open(path))
    return [p[(f // 4) * N:(f // 4 + 1) * N, (f % 4) * N:(f % 4 + 1) * N] for f in range(16)]

# ---------------------------------------------------------------- lining up
def bbox(frames, thr=0.06):
    a = np.max(np.stack([f[..., 3] for f in frames]), 0)
    ys, xs = np.where(a > thr)
    return xs.min(), xs.max(), ys.min(), ys.max()
def place(frames, kind, upscaled):
    l, r, t, b = bbox(frames[4:12])
    w, h = r - l + 1, b - t + 1
    if kind == "line":
        s = min(240 / w, 236 / h); sx, sy = (l + r) / 2, (t + b) / 2; X, Y = 128, 128
    elif kind == "ground":
        sx, sy = (l + r) / 2, b - 0.14 * h
        s = min(116 / max(sx - l, r - sx, 1), 238 / h)
        X = 128; Y = 128 + s * (sy - (t + b) / 2)
    else:
        sx, sy = (l + r) / 2, (t + b) / 2
        s = 116 / max(sx - l, r - sx, sy - t, b - sy, 1); X, Y = 128, 128
    out = []
    for f in frames:
        hh, ww = f.shape[:2]
        big = resize_p(f, max(1, round(ww * s)), max(1, round(hh * s)))
        cell = np.zeros((N, N, 4))
        ox, oy = round(X - sx * s), round(Y - sy * s)
        ys0, xs0 = max(0, -oy), max(0, -ox)
        ys1, xs1 = min(big.shape[0], N - oy), min(big.shape[1], N - ox)
        if ys1 > ys0 and xs1 > xs0:
            cell[oy + ys0:oy + ys1, ox + xs0:ox + xs1] = big[ys0:ys1, xs0:xs1]
        out.append(cell)
    if upscaled:
        # a gentle sharpen after enlarging small frames
        sharp = []
        for c in out:
            im = unpremul(c).filter(ImageFilter.UnsharpMask(radius=1.6, percent=60, threshold=2))
            sharp.append(premul(im))
        out = sharp
    if upscaled:
        # an overview frame is cut off where its small cell ended: fade the effect out toward that cut
        # (the top of things that come from the sky, the far end of line effects)
        l2, r2, t2, b2 = bbox(out, 0.04)
        ys = np.arange(N)[:, None]; xs = np.arange(N)[None, :]
        if kind == "ground": fade = np.clip((ys - t2) / 34, 0, 1) * np.ones((1, N))
        elif kind == "line": fade = np.clip((r2 - xs) / 30, 0, 1) * np.ones((N, 1))
        else: fade = np.ones((N, N))
        out = [c * fade[..., None] for c in out]
    # fade the outer 14 px of every cell so an effect that leaves the cell never shows a hard cut
    ramp = np.clip((np.minimum(np.arange(N), N - 1 - np.arange(N)) - 4) / 10, 0, 1)
    edge = np.minimum.outer(ramp, ramp)
    out = [c * edge[..., None] for c in out]
    return out, (round(Y), round(w * s / 2), round(h * s / 2))

if __name__ == "__main__":
    plan = json.load(open(sys.argv[1])); outd = sys.argv[2]; os.makedirs(outd, exist_ok=True)
    if os.environ.get("SR_MODEL"): load_sr(os.environ["SR_MODEL"])
    only = sys.argv[3:]
    fitp = os.path.join(outd, "fit.json"); fit = json.load(open(fitp)) if os.path.exists(fitp) else {}
    for hid, src in plan.items():
        if only and hid not in only: continue
        if src["src"] == "full": frames, up = full_frames(src["path"]), False
        else: frames, up = five_to_sixteen(overview_frames(src["path"], src["row"], src["side"])), True
        cells, f = place(frames, src["kind"], up)
        sheet = Image.new("RGBA", (1024, 1024))
        for i, c in enumerate(cells): sheet.paste(unpremul(c), ((i % 4) * N, (i // 4) * N))
        sheet.save(os.path.join(outd, hid + ".png")); fit[hid] = list(f)
        print(hid, src["src"], src["kind"], "spot y", f[0], "half w/h", f[1], f[2], flush=True)
    json.dump(fit, open(fitp, "w"), indent=0)
