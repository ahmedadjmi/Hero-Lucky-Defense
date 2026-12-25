"""Draw effect sprite sheets (1024x1024, 4x4 frames of 256px) for Hero Pact Defense.
Energy effects are built from layered glows: soft outer glow, saturated color, white-hot core."""
import math, random, sys, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

S = 512            # each frame is drawn at 2x and shrunk for clean edges
K = S / 256        # cell pixels -> drawing pixels

class Frame:
    def __init__(self):
        self.rgb = np.zeros((S, S, 3)); self.a = np.zeros((S, S))
    def add(self, mask, color, strength=1.0, blur=0):
        if blur: mask = mask.filter(ImageFilter.GaussianBlur(blur * K))
        m = np.asarray(mask, dtype=float) / 255 * strength
        m = np.clip(m, 0, 1)
        c = np.array(color[:3], dtype=float) / 255
        # "over" compositing in premultiplied color: layers cover what is below
        # instead of adding up to white
        self.rgb = self.rgb * (1 - m[..., None]) + c * m[..., None]
        self.a = 1 - (1 - self.a) * (1 - m)
    def glow(self, draw_fn, color, core=(255, 255, 255), power=1.0, wide=14, mid=4):
        """one shape drawn three times: wide soft glow, colored body, white core"""
        mk = Image.new("L", (S, S)); draw_fn(ImageDraw.Draw(mk), 1.0)
        self.add(mk, color, 0.55 * power, blur=wide)
        self.add(mk, color, 0.9 * power, blur=mid)
        ck = Image.new("L", (S, S)); draw_fn(ImageDraw.Draw(ck), 0.45)
        self.add(ck, core, 0.9 * power, blur=1.2)
    def image(self):
        a = np.clip(self.a, 0, 1)
        rgb = np.clip(self.rgb / np.maximum(a, 1e-4)[..., None], 0, 1)
        # keep colors where alpha is tiny from turning into noise
        out = np.dstack([rgb * 255, a * 255]).astype(np.uint8)
        im = Image.fromarray(out, "RGBA").resize((256, 256), Image.LANCZOS)
        # clear the 4 px margin so nothing touches the cell edge
        px = np.array(im); px[:4] = 0; px[-4:] = 0; px[:, :4] = 0; px[:, -4:] = 0
        return Image.fromarray(px, "RGBA")

def P(x, y): return (x * K, y * K)
def sheet(frames):
    out = Image.new("RGBA", (1024, 1024))
    for i, f in enumerate(frames): out.paste(f.image(), ((i % 4) * 256, (i // 4) * 256))
    return out
def ease(t): return 1 - (1 - t) ** 3
def sparks(fr, rnd, cx, cy, n, r0, r1, color, size=2.2, power=1.0):
    def d(dr, k):
        for _ in range(n):
            a = rnd.uniform(0, math.tau); r = rnd.uniform(r0, r1); s = size * rnd.uniform(0.6, 1.2) * (0.6 + k)
            x, y = cx + math.cos(a) * r, cy + math.sin(a) * r
            dr.ellipse([*P(x - s, y - s), *P(x + s, y + s)], fill=255)
    st = rnd.getstate()
    fr.glow(lambda dr, k: (rnd.setstate(st), d(dr, k)), color, power=power, wide=5, mid=1.5)

# ---------------------------------------------------------------- Sovereign of Eternity: seal
def eternity():
    gold, cream = (255, 200, 70), (255, 248, 225)
    R = 104; frames = []
    def seal(dr, k, rot, sweep, scale):
        w = 3.2 * (0.6 + k) * K
        def arc(r, width):
            bb = [*P(128 - r, 128 - r), *P(128 + r, 128 + r)]
            dr.arc(bb, -90, -90 + 360 * sweep, fill=255, width=int(max(1, width)))
        arc(R * scale, w); arc(R * 0.80 * scale, w * 0.7); arc(R * 0.22 * scale, w * 0.8)
        # rune marks between the two rings
        for j in range(16):
            a = rot + j * math.tau / 16
            if (j / 16) > sweep: continue
            rr = R * 0.90 * scale; x, y = 128 + math.cos(a) * rr, 128 + math.sin(a) * rr
            s = (4.5 if j % 2 else 3) * scale
            dr.polygon([P(x + math.cos(a) * s * 1.6, y + math.sin(a) * s * 1.6), P(x + math.cos(a + 1.57) * s, y + math.sin(a + 1.57) * s),
                        P(x - math.cos(a) * s * 1.6, y - math.sin(a) * s * 1.6), P(x - math.cos(a + 1.57) * s, y - math.sin(a + 1.57) * s)], fill=255)
        # eight-point star
        if sweep > 0.5:
            pts = []
            for j in range(16):
                a = -rot * 0.5 + j * math.tau / 16; rr = (R * 0.74 if j % 2 == 0 else R * 0.34) * scale * min(1, (sweep - 0.5) * 2)
                pts.append(P(128 + math.cos(a) * rr, 128 + math.sin(a) * rr))
            dr.line(pts + [pts[0]], fill=255, width=int(max(1, w * 0.6)), joint="curve")
    for f in range(16):
        fr = Frame(); rnd = random.Random(f)
        if f < 4:
            sw = ease((f + 1) / 4); fr.glow(lambda d, k: seal(d, k, 0, sw, 0.92 + 0.08 * sw), gold, cream)
            sparks(fr, rnd, 128 + math.cos(-1.57 + sw * math.tau) * R, 128 + math.sin(-1.57 + sw * math.tau) * R, 6, 0, 12, gold)
        elif f < 12:
            k = f - 4; rot = k * (math.tau / 8) / 8; pulse = 0.85 + 0.25 * math.sin(k / 8 * math.tau)
            fr.glow(lambda d, kk: seal(d, kk, rot, 1, 1), gold, cream, power=pulse)
            sparks(fr, random.Random(k), 128, 128, 10, R * 0.3, R * 1.02, gold, power=0.8)
        else:
            k = (f - 12) / 3; fl = 1.5 if f == 12 else 1
            fr.glow(lambda d, kk: seal(d, kk, 0, 1, 1 + 0.08 * k), gold, cream, power=fl * (1 - k) ** 1.3)
            sparks(fr, rnd, 128, 128, 26, R * (0.6 + 0.3 * k), R * (1.0 + 0.15 * k), gold, size=2.4 * (1 - 0.5 * k), power=1 - 0.7 * k)
        frames.append(fr)
    return sheet(frames)

# ---------------------------------------------------------------- Tempest Dragon: lightning bolt
def bolt_points(rnd, x0, y0, x1, y1, rough, depth=6):
    pts = [(x0, y0), (x1, y1)]
    for _ in range(depth):
        nxt = [pts[0]]
        for (ax, ay), (bx, by) in zip(pts, pts[1:]):
            l = math.hypot(bx - ax, by - ay)
            mx, my = (ax + bx) / 2 + rnd.uniform(-1, 1) * l * rough, (ay + by) / 2
            nxt += [(mx, my), (bx, by)]
        pts = nxt
    return pts
def dragon():
    blue, vio = (80, 200, 255), (150, 140, 255); frames = []
    def strike(fr, seed, reach, power, width=3.2):
        rnd = random.Random(seed); main = bolt_points(rnd, 128 + rnd.uniform(-20, 20), 8, 128, 232, 0.28)
        n = max(2, int(len(main) * reach)); seg = main[:n]
        br = []
        for _ in range(3):
            i = rnd.randrange(len(seg) // 4, max(len(seg) // 4 + 1, len(seg) - 3))
            x, y = seg[i]; br.append(bolt_points(rnd, x, y, x + rnd.uniform(-60, 60), y + rnd.uniform(30, 70), 0.3, 4))
        def d(dr, k):
            dr.line([P(*p) for p in seg], fill=255, width=int(width * (0.5 + k) * K), joint="curve")
            if reach >= 1:
                for b in br: dr.line([P(*p) for p in b], fill=255, width=int(width * 0.5 * (0.5 + k) * K), joint="curve")
        fr.glow(d, blue, power=power, wide=10, mid=3)
        fr.glow(d, vio, power=power * 0.3, wide=22, mid=10)
    def ground(fr, power, r=26):
        def d(dr, k): dr.ellipse([*P(128 - r * (0.5 + k), 232 - r * 0.35 * (0.5 + k)), *P(128 + r * (0.5 + k), 232 + r * 0.3 * (0.5 + k))], fill=255)
        fr.glow(d, blue, power=power, wide=10, mid=4)
    for f in range(16):
        fr = Frame()
        if f < 4:
            strike(fr, 1, [0.35, 0.7, 1, 1][f], [0.6, 0.7, 1.4, 1.2][f], [1.4, 1.8, 4, 3.6][f])
            if f >= 2: ground(fr, 1.3)
        elif f < 12:
            k = f - 4; strike(fr, 10 + k % 4, 1, 1.0 + 0.3 * (k % 2), 3.4); ground(fr, 1.0 + 0.2 * (k % 2))
            sparks(fr, random.Random(k), 128, 226, 7, 6, 34, blue, power=0.9)
        else:
            k = (f - 12) / 3
            if f == 12: strike(fr, 13, 1, 0.6, 2)
            ground(fr, 0.9 * (1 - k)); sparks(fr, random.Random(f), 128, 222 - 10 * k, 12, 10, 30 + 20 * k, blue, size=2 * (1 - 0.5 * k), power=1 - 0.8 * k)
        frames.append(fr)
    return sheet(frames)

# ---------------------------------------------------------------- Moon Reaper: harvest moon
def reaper():
    lav, pale, pink = (150, 110, 255), (225, 230, 255), (255, 150, 215); frames = []
    R = 92
    def crescent(dr, k, sweep, scale=1.0):
        r = R * scale; w = (0.2 + k * 0.8)
        big = Image.new("L", (S, S)); ImageDraw.Draw(big).ellipse([*P(128 - r, 128 - r), *P(128 + r, 128 + r)], fill=255)
        cut = Image.new("L", (S, S)); off = r * 0.42 * (2 - w)
        ImageDraw.Draw(cut).ellipse([*P(128 - r + off, 128 - r - off * 0.35), *P(128 + r + off, 128 + r - off * 0.35)], fill=255)
        m = Image.fromarray(np.clip(np.asarray(big, int) - np.asarray(cut, int), 0, 255).astype(np.uint8))
        if sweep < 1:
            sw = Image.new("L", (S, S)); ImageDraw.Draw(sw).pieslice([0, 0, S, S], 90, 90 + 360 * sweep, fill=255)
            m = Image.fromarray(np.minimum(np.asarray(m), np.asarray(sw)))
        dr._image.paste(m, (0, 0), m)
    def wisps(fr, phase, power, rise=0):
        def d(dr, k):
            for j in range(5):
                a = phase + j * math.tau / 5; r = R * 1.08
                x, y = 128 + math.cos(a) * r, 128 + math.sin(a) * r * 0.9 - rise
                s = 4.5 * (0.5 + k)
                dr.ellipse([*P(x - s, y - s), *P(x + s, y + s)], fill=255)
                dr.line([P(x, y), P(x - math.sin(a) * 9, y + math.cos(a) * 9 + 4)], fill=255, width=int(3 * (0.5 + k) * K))
        fr.glow(d, pale, power=power, wide=6, mid=2)
    def slash(fr, power, length=1.0):
        def d(dr, k):
            bb = [*P(128 - R * 1.25, 128 - R * 0.75), *P(128 + R * 1.25, 128 + R * 0.95)]
            dr.arc(bb, 200, 200 + 140 * length, fill=255, width=int(5 * (0.4 + k) * K))
        fr.glow(d, pink, power=power, wide=8, mid=3)
    for f in range(16):
        fr = Frame()
        if f < 4:
            sw = ease((f + 1) / 4); fr.glow(lambda d, k: crescent(d, k, sw), lav, pale, power=0.8)
            if f >= 2: slash(fr, 0.9, (f - 1) / 2)
        elif f < 12:
            k = f - 4; pu = 0.9 + 0.2 * math.sin(k / 8 * math.tau)
            fr.glow(lambda d, kk: crescent(d, kk, 1), lav, pale, power=0.8 * pu); slash(fr, 0.8 * pu)
            wisps(fr, k / 8 * math.tau / 5, 0.9)
        else:
            k = (f - 12) / 3
            fr.glow(lambda d, kk: crescent(d, kk, 1, 1 + 0.06 * k), lav, pale, power=(1 - k) ** 1.4)
            wisps(fr, 0, 1 - k, rise=30 * k); sparks(fr, random.Random(f), 128, 128 - 20 * k, 18, R * 0.6, R * 1.1, lav, power=1 - 0.8 * k)
        frames.append(fr)
    return sheet(frames)

# ---------------------------------------------------------------- Bone Captain: rift (line)
def captain():
    teal, dark = (90, 240, 220), (20, 120, 110); frames = []
    rnd0 = random.Random(5)
    xs = np.linspace(10, 246, 40); jag = [rnd0.uniform(-1, 1) for _ in xs]
    def rift(dr, k, length=1.0, open_=1.0, close=0.0):
        top, bot = [], []
        for x, j in zip(xs, jag):
            t = (x - 10) / 236
            if t > length: break
            w = 26 * open_ * math.sin(math.pi * t) ** 0.85
            if close > 0: w *= max(0, 1 - close / max(0.01, 1 - abs(t - 0.5) * 2) * 0.9) if abs(t - 0.5) * 2 > 1 - close else 1
            y = 128 + j * 6 * math.sin(math.pi * t)
            ww = max(0.8, w * (0.35 + 0.65 * k))
            top.append(P(x, y - ww)); bot.append(P(x, y + ww * 0.8))
        if len(top) > 1: dr.polygon(top + bot[::-1], fill=255)
    def wisps(fr, phase, power):
        def d(dr, k):
            for j in range(9):
                t = (j + 0.5) / 9; x = 10 + 236 * t; up = ((phase + j * 0.37) % 1)
                y = 128 - 14 - up * 42 * math.sin(math.pi * t); s = 3.2 * (1 - up) * (0.5 + k)
                if s > 0.3: dr.ellipse([*P(x - s, y - s), *P(x + s, y + s)], fill=255)
        fr.glow(d, teal, power=power, wide=5, mid=1.5)
    for f in range(16):
        fr = Frame()
        if f < 4:
            if f < 2: fr.glow(lambda d, k: rift(d, k, length=(f + 1) / 2, open_=0.15), teal, power=1.2)
            else: fr.glow(lambda d, k: rift(d, k, open_=[0.55, 1][f - 2]), teal, power=1.3)
            fr.glow(lambda d, k: rift(d, k * 0.6, open_=[0.3, 0.3, 1.4, 1.3][f]), dark, power=0.35, wide=20, mid=10)
        elif f < 12:
            k = f - 4; pu = 0.9 + 0.25 * math.sin(k / 8 * math.tau)
            fr.glow(lambda d, kk: rift(d, kk), teal, power=pu); wisps(fr, k / 8, 0.9)
            fr.glow(lambda d, kk: rift(d, kk * 0.6, open_=1.3), dark, power=0.3, wide=20, mid=10)
        else:
            k = (f - 11) / 4
            fr.glow(lambda d, kk: rift(d, kk, open_=1 - k * 0.85), teal, power=1 - 0.6 * k)
            sparks(fr, random.Random(f), 128, 118 - 20 * k, 22, 0, 100, teal, size=2 * (1 - 0.4 * k), power=1 - 0.7 * k)
        frames.append(fr)
    return sheet(frames)

# ---------------------------------------------------------------- Grave Sovereign: shade ring
def sovereign():
    vio, smoke, lil = (150, 100, 255), (70, 30, 130), (225, 200, 255); frames = []
    rnd0 = random.Random(3); blobs = [(rnd0.uniform(0, math.tau), rnd0.uniform(-9, 9), rnd0.uniform(9, 16)) for _ in range(80)]
    def ring(dr, k, r, rot, thin=1.0):
        w = max(1, int(14 * thin * (0.3 + 0.7 * k) * K))
        dr.ellipse([*P(128 - r, 128 - r), *P(128 + r, 128 + r)], outline=255, width=w)
        for a, dr_, s in blobs:
            a2 = a + rot; rr = r + dr_ * thin; s2 = s * (0.45 + 0.55 * k) * thin
            x, y = 128 + math.cos(a2) * rr, 128 + math.sin(a2) * rr
            dr.ellipse([*P(x - s2, y - s2), *P(x + s2, y + s2)], fill=255)
    for f in range(16):
        fr = Frame()
        if f < 4:
            r = 20 + 80 * ease((f + 1) / 4)
            fr.glow(lambda d, k: ring(d, k, r, 0, 0.6 + 0.1 * f), smoke, power=0.8, wide=16, mid=8)
            fr.glow(lambda d, k: ring(d, k * 0.5, r, 0, 0.35), vio, lil, power=0.8, wide=8, mid=4)
        elif f < 12:
            k = f - 4; rot = k / 8 * (math.tau / 36) * 4
            fr.glow(lambda d, kk: ring(d, kk, 100, rot), smoke, power=0.8, wide=16, mid=8)
            fr.glow(lambda d, kk: ring(d, kk * 0.5, 100, rot, 0.4), vio, lil, power=0.75 + 0.15 * math.sin(k / 8 * math.tau), wide=8, mid=4)
        else:
            k = (f - 11) / 4
            fr.glow(lambda d, kk: ring(d, kk, 100 + 14 * k, 0.1, 1 - 0.5 * k), smoke, power=1 - 0.75 * k, wide=14, mid=6)
            fr.glow(lambda d, kk: ring(d, kk * 0.5, 100 + 14 * k, 0.1, 0.35), vio, lil, power=(1 - k) * 0.9, wide=6, mid=2)
        frames.append(fr)
    return sheet(frames)

# ---------------------------------------------------------------- Dawn Phoenix: flame burst
def phoenix():
    red, orange, yel = (255, 70, 30), (255, 140, 40), (255, 235, 150); frames = []
    def flames(dr, k, n, r0, length, phase, seed):
        rnd = random.Random(seed)
        for j in range(n):
            a = j * math.tau / n + rnd.uniform(-0.12, 0.12); L = length * (0.75 + 0.35 * math.sin(phase + j * 1.7)) * rnd.uniform(0.85, 1.1)
            w = 0.21 * (0.5 + k)
            base = (128 + math.cos(a) * r0, 128 + math.sin(a) * r0)
            tip = (128 + math.cos(a) * (r0 + L), 128 + math.sin(a) * (r0 + L))
            l = (128 + math.cos(a - w) * (r0 + L * 0.3), 128 + math.sin(a - w) * (r0 + L * 0.3))
            rr = (128 + math.cos(a + w) * (r0 + L * 0.3), 128 + math.sin(a + w) * (r0 + L * 0.3))
            dr.polygon([P(*base), P(*l), P(*tip), P(*rr)], fill=255)
    def core(dr, k, r):
        dr.ellipse([*P(128 - r * (0.5 + k), 128 - r * (0.5 + k)), *P(128 + r * (0.5 + k), 128 + r * (0.5 + k))], fill=255)
    for f in range(16):
        fr = Frame()
        if f < 4:
            g = ease((f + 1) / 4)
            fr.glow(lambda d, k: flames(d, k, 14, 14, 85 * g, f, 1), red, power=0.8, wide=12, mid=5)
            fr.glow(lambda d, k: flames(d, k * 0.7, 14, 14, 60 * g, f, 1), orange, yel, power=1.1, wide=6, mid=2)
            fr.glow(lambda d, k: core(d, k, 26 * g), orange, yel, power=1.3)
        elif f < 12:
            k = f - 4; ph = k / 8 * math.tau
            fr.glow(lambda d, kk: flames(d, kk, 14, 16, 92, ph, 1), red, power=0.8, wide=12, mid=5)
            fr.glow(lambda d, kk: flames(d, kk * 0.7, 14, 16, 66, ph + 1, 2), orange, yel, power=1.1, wide=6, mid=2)
            fr.glow(lambda d, kk: core(d, kk, 28), orange, yel, power=1.2)
            sparks(fr, random.Random(k), 128, 128, 12, 70, 112, yel, power=0.8)
        else:
            k = (f - 11) / 4
            fr.glow(lambda d, kk: flames(d, kk, 14, 20 + 20 * k, 70 * (1 - k), 0, 1), red, power=0.8 * (1 - k), wide=12, mid=5)
            fr.glow(lambda d, kk: core(d, kk, 26 * (1 - k)), orange, yel, power=1 - k)
            sparks(fr, random.Random(f), 128, 128 - 26 * k, 26, 40 + 30 * k, 110, orange, size=2.4 * (1 - 0.4 * k), power=1 - 0.6 * k)
        frames.append(fr)
    return sheet(frames)

if __name__ == "__main__":
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    for name in sys.argv[2:]:
        globals()[name]().save(f"{out}/{name}.png"); print("made", name)
