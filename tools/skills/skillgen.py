"""Skill effect sheets for Hero Pact Defense, in the format of VFX_GUIDE.md:
1024x1024, 4x4 cells of 256 px. Frames 1-4 appear, 5-12 peak (12 flows back into 5), 13-16 fade.
Anchor is the cell centre unless noted: falling things come down from the top of the cell onto the
centre, so the centre is the point the skill hits on the road. A radius of 100 px in the cell is the
skill's area radius in the game."""
import math, random, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from vfxgen import Frame, P, S, K, sheet, ease, sparks, bolt_points
from attackgen import solid, mask, hexc, mix, rot, OUT
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

TAU = math.tau
WHITE = (255, 255, 255)

def stage(f):
    """(phase, k): appear k 0.25..1, peak k 0..7/8 (loop phase), fade k 0.25..1"""
    if f < 4: return "in", (f + 1) / 4
    if f < 12: return "peak", (f - 4) / 8
    return "out", (f - 11) / 4
def amount(f):
    ph, k = stage(f)
    return k if ph == "in" else 1.0 if ph == "peak" else (1 - k) ** 1.2

# ---------------------------------------------------------------- drawing helpers
def ring(fr, r, col, w=4.0, power=1.0, ry=0.8, cx=128, cy=128, wide=8, mid=2.5):
    if r <= 1 or power <= 0.01: return
    fr.glow(lambda d, k: d.ellipse([*P(cx - r, cy - r * ry), *P(cx + r, cy + r * ry)], outline=255, width=max(1, int(w * (0.35 + 0.65 * k) * K))), col, power=power, wide=wide, mid=mid)
def disc(fr, r, col, power=1.0, ry=0.8, cx=128, cy=128, core=WHITE, wide=10, mid=4):
    if r <= 1 or power <= 0.01: return
    fr.glow(lambda d, k: d.ellipse([*P(cx - r * (0.4 + 0.6 * k), cy - r * ry * (0.4 + 0.6 * k)), *P(cx + r * (0.4 + 0.6 * k), cy + r * ry * (0.4 + 0.6 * k))], fill=255), col, core, power=power, wide=wide, mid=mid)
def soft(fr, fn, col, a, blur=6):
    if a > 0.01: fr.add(mask(fn), col, a, blur=blur)
def smoke(fr, rnd, n, cx, cy, r0, r1, size, col, a, rise=0):
    for _ in range(n):
        ang = rnd.uniform(0, TAU); r = rnd.uniform(r0, r1); s = size * rnd.uniform(0.7, 1.2)
        x, y = cx + math.cos(ang) * r, cy + math.sin(ang) * r * 0.8 - rise * rnd.uniform(0.5, 1)
        soft(fr, lambda d, x=x, y=y, s=s: d.ellipse([*P(x - s, y - s), *P(x + s, y + s)], fill=255), col, a, blur=5)
def lines(fr, segs, col, w=3.0, power=1.0, wide=6, mid=2):
    if power <= 0.01: return
    fr.glow(lambda d, k: [d.line([P(*a), P(*b)], fill=255, width=max(1, int(w * (0.35 + 0.65 * k) * K))) for a, b in segs], col, power=power, wide=wide, mid=mid)
def polyline(fr, pts, col, w=3.0, power=1.0, wide=6, mid=2):
    if power <= 0.01 or len(pts) < 2: return
    fr.glow(lambda d, k: d.line([P(*p) for p in pts], fill=255, width=max(1, int(w * (0.35 + 0.65 * k) * K)), joint="curve"), col, power=power, wide=wide, mid=mid)
def shape(fr, pts, col, glow=None, outline=2.6, shade=None, alpha=1.0):
    """a solid painted object (dark outline, flat colour, highlight)"""
    if alpha <= 0.02: return
    if alpha >= 0.98:
        solid(fr, lambda d: d.polygon([P(*p) for p in pts], fill=255), col, glow=glow, outline=outline, shade=shade)
    else:
        m = mask(lambda d: d.polygon([P(*p) for p in pts], fill=255))
        if glow: fr.add(m, glow, 0.6 * alpha, blur=8)
        fr.add(m.filter(ImageFilter.MaxFilter(int(outline * K) * 2 + 1)), OUT, alpha)
        fr.add(m, col, alpha)
def shapes(fr, polys, col, glow=None, outline=2.6, shade=None, alpha=1.0):
    def fn(d):
        for pts in polys: d.polygon([P(*p) for p in pts], fill=255)
    if alpha <= 0.02: return
    m = mask(fn)
    if glow: fr.add(m, glow, 0.6 * alpha, blur=8)
    fr.add(m.filter(ImageFilter.MaxFilter(int(outline * K) * 2 + 1)), OUT, alpha)
    fr.add(m, col, alpha)
    if shade:
        hl = m.filter(ImageFilter.MinFilter(int(3 * K) * 2 + 1)).transform((S, S), Image.AFFINE, (1, 0, 2 * K, 0, 1, 3 * K))
        fr.add(Image.fromarray(np.minimum(np.asarray(hl), np.asarray(m))), shade, 0.5 * alpha)
def tf(pts, dx=0, dy=0, sc=1.0, ang=0.0, ox=0, oy=0):
    """scale and turn points around (ox, oy), then move them"""
    c, s = math.cos(ang), math.sin(ang)
    return [(ox + ((x - ox) * c - (y - oy) * s) * sc + dx, oy + ((x - ox) * s + (y - oy) * c) * sc + dy) for x, y in pts]
def circle_pts(cx, cy, r, n=24, ry=1.0, a0=0):
    return [(cx + math.cos(a0 + TAU * i / n) * r, cy + math.sin(a0 + TAU * i / n) * r * ry) for i in range(n)]
def flame_tongues(fr, rnd, cx, cy, n, r0, L, col, hot, power=1.0, ry=0.8, a0=0, w=0.22):
    def d(dr, k):
        for j in range(n):
            a = a0 + TAU * j / n + rnd.uniform(-0.08, 0.08); l = L * rnd.uniform(0.75, 1.1) * (0.5 + 0.5 * k)
            bx, by = cx + math.cos(a) * r0, cy + math.sin(a) * r0 * ry
            tx, ty = cx + math.cos(a) * (r0 + l), cy + math.sin(a) * (r0 + l) * ry - l * 0.35
            dr.polygon([P(cx + math.cos(a - w) * r0, cy + math.sin(a - w) * r0 * ry), P(tx, ty), P(cx + math.cos(a + w) * r0, cy + math.sin(a + w) * r0 * ry)], fill=255)
    st = rnd.getstate()
    fr.glow(lambda dr, k: (rnd.setstate(st), d(dr, k)), col, hot, power=power, wide=8, mid=3)
def fall_y(k, y0=-30, y1=128):
    return y0 + (y1 - y0) * k ** 1.7
def trail(fr, x, y0, y1, col, w=8, power=0.6):
    if y1 - y0 > 4: fr.glow(lambda d, k: d.polygon([P(x - w * (0.3 + 0.7 * k), y1), P(x, max(4, y0)), P(x + w * (0.3 + 0.7 * k), y1)], fill=255), col, power=power, wide=8, mid=3)
def frames(fn):
    out = []
    for f in range(16):
        fr = Frame(); fn(fr, f); out.append(fr)
    return sheet(out)

# ---------------------------------------------------------------- objects
def skull_pts(cx, cy, s):
    head = circle_pts(cx, cy - 2 * s, 10 * s, 20)
    jaw = [(cx - 6 * s, cy + 4 * s), (cx + 6 * s, cy + 4 * s), (cx + 5 * s, cy + 11 * s), (cx - 5 * s, cy + 11 * s)]
    return [head, jaw]
def draw_skull(fr, cx, cy, s, glowc, alpha=1.0):
    shapes(fr, skull_pts(cx, cy, s), (236, 232, 214), glow=glowc, outline=2.2, shade=WHITE, alpha=alpha)
    eyes = [circle_pts(cx - 4.5 * s, cy - 2 * s, 3 * s, 10), circle_pts(cx + 4.5 * s, cy - 2 * s, 3 * s, 10)]
    fr.add(mask(lambda d: [d.polygon([P(*p) for p in e], fill=255) for e in eyes]), glowc, alpha)
def hand_pts(cx, by, s, curl=0.0, rise=1.0):
    """an open hand reaching up from the ground at (cx, by); curl 0..1 closes the fingers"""
    h = 26 * s * rise
    palm = [(cx - 11 * s, by), (cx + 11 * s, by), (cx + 12 * s, by - h * 0.55), (cx - 12 * s, by - h * 0.55)]
    out = [palm]
    for j, (fx, fl) in enumerate(((-9, 0.8), (-3, 1.0), (3, 0.95), (9, 0.75))):
        x0, y0 = cx + fx * s, by - h * 0.5
        L = 18 * s * fl * rise; a = -math.pi / 2 + (fx / 9) * 0.25 + curl * (0.9 if fx > 0 else -0.9) * 0.6
        x1, y1 = x0 + math.cos(a) * L, y0 + math.sin(a) * L
        w = 2.6 * s
        out.append([(x0 - w, y0), (x0 + w, y0), (x1 + w * 0.8, y1), (x1 - w * 0.8, y1)])
    thumb = [(cx - 11 * s, by - h * 0.25), (cx - 12 * s, by - h * 0.45), (cx - 24 * s * rise, by - h * 0.7 - curl * 4), (cx - 21 * s * rise, by - h * 0.5)]
    out.append(thumb)
    return out
def sword_pts(cx, tip_y, L, w):
    """a sword pointing down, its tip at (cx, tip_y)"""
    blade = [(cx, tip_y), (cx + w, tip_y - w * 2.2), (cx + w, tip_y - L), (cx - w, tip_y - L), (cx - w, tip_y - w * 2.2)]
    guard = [(cx - w * 3.2, tip_y - L), (cx + w * 3.2, tip_y - L), (cx + w * 3.2, tip_y - L - w * 1.3), (cx - w * 3.2, tip_y - L - w * 1.3)]
    grip = [(cx - w * 0.7, tip_y - L - w * 1.3), (cx + w * 0.7, tip_y - L - w * 1.3), (cx + w * 0.7, tip_y - L - w * 4.5), (cx - w * 0.7, tip_y - L - w * 4.5)]
    pommel = circle_pts(cx, tip_y - L - w * 5.2, w * 1.1, 12)
    return blade, guard, grip, pommel
def draw_sword(fr, cx, tip_y, L, w, glowc, alpha=1.0):
    blade, guard, grip, pommel = sword_pts(cx, tip_y, L, w)
    shape(fr, blade, (205, 218, 240), glow=glowc, outline=2.4, shade=WHITE, alpha=alpha)
    fr.add(mask(lambda d: d.line([P(cx, tip_y - w * 2), P(cx, tip_y - L + 2)], fill=255, width=int(1.6 * K))), WHITE, 0.8 * alpha)
    shapes(fr, [guard, pommel], (240, 196, 80), outline=2.2, shade=(255, 236, 160), alpha=alpha)
    shape(fr, grip, (110, 70, 50), outline=2.0, alpha=alpha)
def fist_pts(cx, by, s):
    """a fist punching down, knuckles at the bottom (by)"""
    body = [(cx - 26 * s, by - 12 * s), (cx + 26 * s, by - 12 * s), (cx + 28 * s, by - 40 * s), (cx - 28 * s, by - 40 * s)]
    knuckles = [circle_pts(cx + dx * s, by - 10 * s, 7.5 * s, 14) for dx in (-19, -6.5, 6.5, 19)]
    cuff = [(cx - 22 * s, by - 40 * s), (cx + 22 * s, by - 40 * s), (cx + 20 * s, by - 62 * s), (cx - 20 * s, by - 62 * s)]
    thumb = [(cx - 28 * s, by - 34 * s), (cx - 36 * s, by - 22 * s), (cx - 24 * s, by - 18 * s)]
    return [body, thumb] + knuckles, cuff
def shield_pts(cx, by, s):
    return [(cx - 30 * s, by - 70 * s), (cx + 30 * s, by - 70 * s), (cx + 30 * s, by - 30 * s), (cx, by), (cx - 30 * s, by - 30 * s)]
def staff_pts(cx, by, H, w):
    pole = [(cx - w, by), (cx + w, by), (cx + w, by - H), (cx - w, by - H)]
    cap_b = [(cx - w * 1.5, by), (cx + w * 1.5, by), (cx + w * 1.5, by - w * 2.4), (cx - w * 1.5, by - w * 2.4)]
    cap_t = [(cx - w * 1.5, by - H + w * 2.4), (cx + w * 1.5, by - H + w * 2.4), (cx + w * 1.5, by - H), (cx - w * 1.5, by - H)]
    return pole, cap_b, cap_t
def shuriken_pts(cx, cy, R, ang):
    return [(cx + math.cos(ang + i * math.pi / 4) * (R if i % 2 == 0 else R * 0.3), cy + math.sin(ang + i * math.pi / 4) * (R if i % 2 == 0 else R * 0.3)) for i in range(8)]
def ghost_pts(cx, cy, s, wob=0):
    pts = []
    for i in range(13):
        a = math.pi + i * math.pi / 12
        pts.append((cx + math.cos(a) * 16 * s, cy - 6 * s + math.sin(a) * 18 * s))
    for i in range(7):
        x = cx + 16 * s - i * 32 * s / 6
        pts.append((x, cy + 16 * s + (5 * s if i % 2 else 0) + wob * math.sin(i)))
    return pts

# ---------------------------------------------------------------- Common
def squire():
    steel, orange = (232, 240, 255), (255, 154, 58)
    def blades(fr, R, rot0, w, power):
        def d(dr, k):
            for j in range(3):
                a0 = rot0 + j * TAU / 3
                outer = [(128 + math.cos(a0 + t) * R, 128 + math.sin(a0 + t) * R * 0.8) for t in np.linspace(0, 1.5, 14)]
                inner = [(128 + math.cos(a0 + t) * (R - w * math.sin(t / 1.5 * math.pi) * (0.4 + 0.6 * k)), 128 + math.sin(a0 + t) * (R - w * math.sin(t / 1.5 * math.pi) * (0.4 + 0.6 * k)) * 0.8) for t in np.linspace(1.5, 0, 14)]
                dr.polygon([P(*p) for p in outer + inner], fill=255)
        fr.glow(d, orange, steel, power=power, wide=8, mid=3)
    def fn(fr, f):
        ph, k = stage(f)
        if ph == "in":
            blades(fr, 40 + 50 * k, k * 2, 16, 0.6 + 0.5 * k); disc(fr, 20 * k, orange, 0.6)
        elif ph == "peak":
            rr = k * TAU / 3
            for j in (2, 1):
                blades(fr, 88 - j * 10, rr - j * 0.35, 10, 0.25 / j)
            blades(fr, 90, rr, 18, 1.15); ring(fr, 70, orange, 2, 0.35)
            sparks(fr, random.Random(f), 128, 128, 10, 60, 100, orange, power=0.8)
        else:
            blades(fr, 90 + 20 * k, k * 1.5, 12 * (1 - k), 1.1 * (1 - k))
            sparks(fr, random.Random(f), 128, 128, 12, 80, 110 + 10 * k, orange, size=2 * (1 - k * 0.5), power=1 - k)
    return frames(fn)

def spark():
    gold = (255, 216, 74)
    def star(cx, cy, R, a):
        return [(cx + math.cos(a + i * math.pi / 5) * (R if i % 2 == 0 else R * 0.45), cy + math.sin(a + i * math.pi / 5) * (R if i % 2 == 0 else R * 0.45)) for i in range(10)]
    def fn(fr, f):
        ph, k = stage(f)
        if ph == "in":
            ring(fr, 30 + 60 * k, gold, 5 * (1.2 - k), 1.1)
            fr.glow(lambda d, kk: d.polygon([P(*p) for p in star(128, 128, 34 * k * (0.4 + 0.6 * kk), 0)], fill=255), gold, power=1.2)
        elif ph == "peak":
            rr = k * TAU / 5
            for j in range(5):
                a = rr + j * TAU / 5; x, y = 128 + math.cos(a) * 82, 128 + math.sin(a) * 66
                fr.glow(lambda d, kk, x=x, y=y, a=a: d.polygon([P(*p) for p in star(x, y, 16 * (0.4 + 0.6 * kk), a * 2)], fill=255), gold, power=1.1, wide=6, mid=2)
            ring(fr, 82, gold, 2, 0.4, ry=0.8)
        else:
            for j in range(5):
                a = j * TAU / 5; R = 82 + 30 * k; x, y = 128 + math.cos(a) * R, 128 + math.sin(a) * R * 0.8
                fr.glow(lambda d, kk, x=x, y=y: d.polygon([P(*p) for p in star(x, y, 14 * (1 - k) * (0.4 + 0.6 * kk), 0)], fill=255), gold, power=1 - k * 0.8, wide=6, mid=2)
            sparks(fr, random.Random(f), 128, 128, 10, 70, 110, gold, power=1 - k)
    return frames(fn)

def acolyte():
    green, dark = (157, 255, 122), (40, 90, 40)
    drops = [(-40, 0.0), (36, 0.18), (0, 0.32)]
    def fn(fr, f):
        ph, k = stage(f)
        if ph == "in":
            for dx, d0 in drops:
                q = max(0, min(1, (k - d0) / (1 - d0 * 0.6)))
                y = fall_y(q, -20, 128 + (10 if dx == 0 else -6)); trail(fr, 128 + dx, y - 70, y, green, 7, 0.5)
                draw_skull(fr, 128 + dx, y, 1.3, green)
        elif ph == "peak":
            pul = 1 + 0.1 * math.sin(k * TAU)
            disc(fr, 78 * pul, green, 0.35, core=green); ring(fr, 92, green, 3.5, 0.8)
            smoke(fr, random.Random(f % 4), 10, 128, 128, 10, 80, 14, dark, 0.35, rise=12 * k)
            for (dx, _), j in zip(drops, range(3)):
                draw_skull(fr, 128 + dx, 128 + (10 if dx == 0 else -6), 1.3, green)
            sparks(fr, random.Random(f), 128, 118, 8, 20, 80, green, power=0.8)
        else:
            ring(fr, 92 + 14 * k, green, 3 * (1 - k), 0.8 * (1 - k))
            for dx, _ in drops: draw_skull(fr, 128 + dx, 128 + (10 if dx == 0 else -6) - 8 * k, 1.3, green, alpha=1 - k)
            smoke(fr, random.Random(3), 10, 128, 128, 10, 90, 16, dark, 0.35 * (1 - k), rise=20 * k)
    return frames(fn)

def golem():
    earth, moss, dust = (185, 175, 140), (143, 208, 74), (215, 200, 170)
    rnd0 = random.Random(2)
    cracks = []
    for j in range(7):
        a = j * TAU / 7 + rnd0.uniform(-0.2, 0.2); pts = [(128, 128)]
        for s in range(1, 6):
            pts.append((128 + math.cos(a + rnd0.uniform(-0.25, 0.25)) * s * 19, 128 + math.sin(a + rnd0.uniform(-0.25, 0.25)) * s * 15))
        cracks.append(pts)
    rocks = [(rnd0.uniform(0, TAU), rnd0.uniform(30, 85), rnd0.uniform(6, 11)) for _ in range(8)]
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        L = int(2 + 4 * min(1, k * 1.3)) if ph == "in" else 6
        for pts in cracks: polyline(fr, pts[:L], moss, 4, 1.1 * amt, wide=6, mid=2)
        if ph != "out" or k < 0.5:
            ring(fr, 30 + 70 * (k if ph == "in" else 1), dust, 6, 0.6 * amt, wide=10, mid=5)
        smoke(fr, random.Random(f % 5), 12, 128, 128, 50, 100, 16, dust, 0.45 * amt)
        for a, r, s in rocks:
            hop = math.sin((k if ph == "peak" else 0) * TAU + a) * 8 if ph == "peak" else (1 - k) * 30 if ph == "in" else 0
            x, y = 128 + math.cos(a) * r, 128 + math.sin(a) * r * 0.8 - abs(hop)
            shape(fr, tf([(-s, 0), (-s * 0.4, -s), (s * 0.7, -s * 0.8), (s, 0.2 * s), (0, s * 0.8)], x, y), earth, outline=2, shade=(230, 225, 200), alpha=amt)
    return frames(fn)

# ---------------------------------------------------------------- Rare
def gravekid():
    green, skin, dirt = (157, 255, 122), (150, 180, 120), (110, 80, 55)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        mound = [(128 - 48, 150), (128 - 30, 136), (128, 132), (128 + 30, 136), (128 + 48, 150), (128, 158)]
        disc(fr, 54, green, 0.35 * amt, ry=0.35, cy=148, core=green)
        rise = 0.3 + 0.7 * k if ph == "in" else 1 if ph == "peak" else 1 - k
        curl = 0.5 + 0.5 * math.sin(k * TAU) if ph == "peak" else 0
        if rise > 0.1: shapes(fr, hand_pts(128, 144, 1.9, curl, rise), skin, glow=green, outline=2.6, shade=(200, 225, 170), alpha=min(1, amt * 1.5))
        shape(fr, mound, dirt, outline=2.4, shade=(150, 115, 80), alpha=min(1, amt * 1.5))
        smoke(fr, random.Random(f % 4), 6, 128, 144, 30, 60, 10, (170, 140, 110), 0.4 * amt, rise=8)
        sparks(fr, random.Random(f), 128, 120, 6, 10, 60, green, power=0.7 * amt)
    return frames(fn)

def archer():
    green, wood = (183, 255, 122), (150, 105, 60)
    rnd0 = random.Random(9)
    spots = [(rnd0.uniform(-70, 70), rnd0.uniform(-45, 45), rnd0.uniform(0, 0.4)) for _ in range(8)]
    ang = math.radians(62)   # arrows come down from the upper left
    def arrow(fr, x, y, L, alpha, stuck):
        dx, dy = math.cos(ang), math.sin(ang)
        tail = (x - dx * L, y - dy * L); nx, ny = -dy, dx
        shaft = [(tail[0] + nx * 1.6, tail[1] + ny * 1.6), (x + nx * 1.6, y + ny * 1.6), (x - nx * 1.6, y - ny * 1.6), (tail[0] - nx * 1.6, tail[1] - ny * 1.6)]
        shape(fr, shaft, wood, outline=1.6, alpha=alpha)
        fl = [(tail[0], tail[1]), (tail[0] + dx * 8 + nx * 6, tail[1] + dy * 8 + ny * 6), (tail[0] + dx * 12, tail[1] + dy * 12), (tail[0] + dx * 8 - nx * 6, tail[1] + dy * 8 - ny * 6)]
        shape(fr, fl, green, outline=1.6, alpha=alpha)
        if not stuck:
            head = [(x + dx * 8, y + dy * 8), (x + nx * 5, y + ny * 5), (x - nx * 5, y - ny * 5)]
            shape(fr, head, (230, 255, 220), glow=green, outline=1.6, alpha=alpha)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        for sx, sy, d0 in spots:
            gx, gy = 128 + sx, 128 + sy
            if ph == "in":
                q = max(0, min(1, (k - d0) / (1 - d0)))
                if q <= 0: continue
                back = (1 - q) * 160
                x, y = gx - math.cos(ang) * back, gy - math.sin(ang) * back
                lines(fr, [((x - math.cos(ang) * 50, y - math.sin(ang) * 50), (x, y))], green, 2, 0.5)
                arrow(fr, x, y, 30, 1, False)
                if q >= 1: disc(fr, 12, green, 0.9, cx=gx, cy=gy)
            else:
                arrow(fr, gx - math.cos(ang) * 8, gy - math.sin(ang) * 8, 24, min(1, amt * 1.4), True)
        if ph == "peak":
            ring(fr, 96, green, 3, 0.6 + 0.2 * math.sin(k * TAU)); disc(fr, 90, green, 0.18, core=green)
            sparks(fr, random.Random(f), 128, 128, 8, 20, 90, green, power=0.6)
        if ph == "out":
            ring(fr, 96 + 10 * k, green, 3 * (1 - k), 0.6 * (1 - k))
            sparks(fr, random.Random(f), 128, 128, 10, 20, 100, green, power=1 - k)
    return frames(fn)

def runes_ring(fr, R, col, rot0, power, n=12, ry=0.8, cx=128, cy=128, sweep=1.0):
    segs = []
    for i in range(int(n * sweep)):
        a = rot0 + i * TAU / n
        x, y = cx + math.cos(a) * R, cy + math.sin(a) * R * ry
        tx, ty = -math.sin(a) * 6, math.cos(a) * 6 * ry
        segs += [((x - tx, y - ty), (x + tx, y + ty)), ((x, y - 5), (x, y + 5))]
    lines(fr, segs, col, 2.4, power, wide=4, mid=1.5)
def warden():
    blue = (111, 210, 255)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        sweep = k if ph == "in" else 1
        fr.glow(lambda d, kk: d.arc([*P(128 - 96, 128 - 77), *P(128 + 96, 128 + 77)], 0, 360 * sweep, fill=255, width=max(1, int(4 * (0.4 + 0.6 * kk) * K))), blue, power=1.1 * amt, wide=8, mid=2.5)
        ring(fr, 74, blue, 2, 0.7 * amt * sweep)
        runes_ring(fr, 86, blue, (k if ph == "peak" else 0) * TAU / 12, 0.9 * amt * sweep)
        if ph != "in" or k > 0.5:
            hgt = (k - 0.5) * 2 if ph == "in" else 1 if ph == "peak" else 1 - k
            bars = []
            for j in range(7):
                a = math.pi * (0.1 + 0.8 * j / 6); x = 128 + math.cos(a) * 78; y = 128 + math.sin(a) * 30 + 10
                bars.append(((x, y), (x, y - 100 * hgt)))
            lines(fr, bars, blue, 4, 1.0 * amt, wide=8, mid=2)
            disc(fr, 60, blue, 0.25 * amt, core=blue)
        sparks(fr, random.Random(f), 128, 110, 8, 20, 90, blue, power=0.7 * amt)
    return frames(fn)

def binder():
    vio = (192, 139, 255)
    def links(fr, R, rot0, power, spread=0):
        def d(dr, kk):
            for i in range(10):
                a = rot0 + i * TAU / 10; x, y = 128 + math.cos(a) * (R + spread), 128 + math.sin(a) * (R + spread) * 0.8
                w, h = (14, 7) if i % 2 else (7, 12)
                pts = tf([(-w, -h), (w, -h), (w, h), (-w, h)], x, y, 1, a + math.pi / 2, 0, 0)
                dr.ellipse([*P(x - w, y - h), *P(x + w, y + h)], outline=255, width=max(1, int(3 * (0.4 + 0.6 * kk) * K)))
        fr.glow(d, vio, power=power, wide=6, mid=2)
    def lock(fr, alpha):
        body = [(108, 122), (148, 122), (148, 156), (108, 156)]
        shape(fr, body, (175, 120, 255), glow=vio, outline=2.6, shade=(220, 190, 255), alpha=alpha)
        fr.glow(lambda d, kk: d.arc([*P(114, 96), *P(142, 134)], 180, 360, fill=255, width=int(5 * (0.4 + 0.6 * kk) * K)), vio, power=1.0 * alpha, wide=4, mid=1.5)
        fr.add(mask(lambda d: (d.ellipse([*P(124, 132), *P(132, 140)], fill=255), d.rectangle([*P(126.5, 138), *P(129.5, 148)], fill=255))), OUT, alpha)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        if ph == "in": links(fr, 60 + 40 * (1 - k), k * 2, 1.0 * k); lock(fr, k)
        elif ph == "peak": links(fr, 64, k * TAU / 5, 1.1); lock(fr, 1); disc(fr, 40, vio, 0.3, core=vio)
        else: links(fr, 64, 0, 1 - k, spread=40 * k); lock(fr, 1 - k); sparks(fr, random.Random(f), 128, 128, 10, 40, 100, vio, power=1 - k)
    return frames(fn)

def ironwolf():
    ice = (127, 232, 255)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        for j in range(3):
            q = ((k if ph == "peak" else 0) + j / 3) % 1 if ph == "peak" else (k * (1 - j / 3)) if ph == "in" else (2 / 3 + j / 9 + k / 3) % 1
            R = 40 + 70 * q
            # sound waves: arcs on both sides, thick near the hero, thinning out
            for side in (0, math.pi):
                fr.glow(lambda d, kk, R=R, side=side: d.arc([*P(128 - R, 128 - R * 0.8), *P(128 + R, 128 + R * 0.8)], math.degrees(side) - 50, math.degrees(side) + 50, fill=255, width=max(1, int(5 * (1 - q) * (0.4 + 0.6 * kk) * K) + 1)), ice, power=(1 - q) * 1.2 * amt, wide=6, mid=2)
            ring(fr, R, ice, 1.5, 0.3 * (1 - q) * amt)
        sparks(fr, random.Random(f), 128, 128, 8, 50, 110, ice, power=0.6 * amt)
    return frames(fn)

def shadowhunter():
    vio, dark = (155, 107, 255), (40, 20, 70)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        disc(fr, 46, vio, 0.4 * amt, ry=0.35, cy=150, core=vio)
        soft(fr, lambda d: d.ellipse([*P(90, 140), *P(166, 160)], fill=255), dark, 0.7 * amt, blur=3)
        rise = k if ph == "in" else 1
        bob = math.sin(k * TAU) * 5 if ph == "peak" else 0
        cy = 150 - 52 * rise + bob - (20 * k if ph == "out" else 0)
        g = ghost_pts(128, cy, 1.6, wob=math.sin(f) * 2)
        fr.add(mask(lambda d: d.polygon([P(*p) for p in g], fill=255)), vio, 0.5 * amt, blur=8)
        fr.add(mask(lambda d: d.polygon([P(*p) for p in g], fill=255)), (60, 30, 110), 0.9 * amt, blur=1)
        fr.add(mask(lambda d: d.polygon([P(*p) for p in tf(g, 0, 0, 0.8, 0, 128, cy)], fill=255)), (120, 80, 220), 0.5 * amt, blur=3)
        for ex in (-7, 7): disc(fr, 3.5, (220, 200, 255), amt, ry=1.3, cx=128 + ex, cy=cy - 8, wide=4, mid=1.5)
        sparks(fr, random.Random(f), 128, cy, 6, 10, 40, vio, power=0.7 * amt)
    return frames(fn)

def alchemist():
    red, green, glass = (255, 93, 115), (125, 255, 154), (225, 240, 245)
    def fn(fr, f):
        ph, k = stage(f)
        if ph == "in" and k < 1:
            y = fall_y(k / 0.75 if k < 0.75 else 1, -10, 128); trail(fr, 128, y - 60, y - 14, red, 6, 0.4)
            a = k * 5
            bottle = tf(circle_pts(128, y, 16, 16) , 0, 0)
            shape(fr, bottle, glass, glow=red, outline=2.4)
            shape(fr, tf([(122, y - 28), (134, y - 28), (134, y - 12), (122, y - 12)], 0, 0), glass, outline=2.2)
            fr.add(mask(lambda d: d.chord([*P(114, y - 12), *P(142, y + 14)], 0, 180, fill=255)), red, 1)
            return
        amt = amount(f); pul = 1 + 0.08 * math.sin((k if ph == "peak" else 0) * TAU)
        rnd = random.Random(f % 8 if ph == "peak" else 7)
        R = 90 * (0.6 + 0.4 * (1 if ph != "in" else k)) * pul
        for j in range(11):
            a = j * TAU / 11 + rnd.uniform(-0.2, 0.2); r = R * rnd.uniform(0.3, 0.8); s = R * rnd.uniform(0.25, 0.4)
            x, y = 128 + math.cos(a) * r, 128 + math.sin(a) * r * 0.7 - (20 * k if ph == "out" else 0)
            soft(fr, lambda d, x=x, y=y, s=s: d.ellipse([*P(x - s, y - s * 0.8), *P(x + s, y + s * 0.8)], fill=255), green if j % 3 else (90, 200, 110), 0.5 * amt, blur=6)
        disc(fr, R * 0.5, green, 0.6 * amt)
        for j in range(7):
            q = ((k if ph == "peak" else 0.5) + j / 7) % 1
            x = 128 + math.cos(j * 2.3) * R * 0.6; y = 140 - q * 70
            ring(fr, 4 + 3 * (1 - q), red if j % 2 else green, 1.6, (1 - q) * amt, ry=1, cx=x, cy=y, wide=3, mid=1)
        if ph == "in": sparks(fr, random.Random(1), 128, 128, 12, 10, 60, glass, power=1.0)
    return frames(fn)

# ---------------------------------------------------------------- Epic
def weaver():
    silk, venom = (235, 245, 235), (125, 255, 154)
    spokes = [i * TAU / 8 + 0.2 for i in range(8)]
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        grow = k if ph == "in" else 1
        R = 100
        segs = [((128, 128), (128 + math.cos(a) * R * grow, 128 + math.sin(a) * R * 0.8 * grow)) for a in spokes]
        if ph == "out":
            segs = [((128 + math.cos(a) * R * k * 0.6, 128 + math.sin(a) * R * 0.8 * k * 0.6), (128 + math.cos(a) * R, 128 + math.sin(a) * R * 0.8)) for a in spokes]
        lines(fr, segs, silk, 2.4, 0.9 * amt, wide=4, mid=1.5)
        rings = []
        for j in range(1, 5):
            r = R * j / 5
            if r > R * grow: break
            pts = [(128 + math.cos(a) * r * (0.92 if i % 2 else 1), 128 + math.sin(a) * r * 0.8 * (0.92 if i % 2 else 1)) for i, a in enumerate(spokes + spokes[:1])]
            rings.append(pts)
        for pts in rings: polyline(fr, pts, silk, 1.8, 0.8 * amt, wide=4, mid=1.5)
        if ph != "in":
            disc(fr, 70, venom, 0.2 * amt, core=venom)
            for i, a in enumerate(spokes):
                q = ((k if ph == "peak" else 0.5) + i / 8) % 1
                x, y = 128 + math.cos(a) * 60, 128 + math.sin(a) * 48 + q * 18
                disc(fr, 4.5 * (1 - q * 0.5), venom, amt * (1 - q * 0.7), ry=1.3, cx=x, cy=y, wide=4, mid=1.5)
    return frames(fn)

def duelist():
    red, dark = (255, 93, 115), (40, 10, 25)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        r = 44 * (k if ph == "in" else 1) * (1 - 0.5 * k if ph == "out" else 1)
        ring(fr, r + 4, red, 6, 1.1 * amt, ry=1, wide=12, mid=4)
        soft(fr, lambda d: d.ellipse([*P(128 - r, 128 - r), *P(128 + r, 128 + r)], fill=255), dark, 0.95 * amt, blur=1.5)
        if ph != "in":
            rr = k * math.pi / 3 if ph == "peak" else 0
            L = 100 if ph == "peak" else 100 * (1 - k)
            segs = []
            for j in range(6):
                a = rr + j * math.pi / 6 * 2 + 0.3
                segs.append(((128 - math.cos(a) * L, 128 - math.sin(a) * L * 0.8), (128 + math.cos(a) * L * 0.3, 128 + math.sin(a) * L * 0.24)))
            lines(fr, segs, red, 4, 1.15 * amt, wide=6, mid=2)
            sparks(fr, random.Random(f), 128, 128, 10, 30, 100, red, power=0.8 * amt)
    return frames(fn)

def frost():
    ice, pale = (159, 240, 255), (230, 250, 255)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        rr = (k * math.pi / 2) if ph == "peak" else k * 0.8
        grow = k if ph == "in" else 1
        def arms(d, kk):
            for j in range(4):
                a0 = rr + j * math.pi / 2
                pts = [(128 + math.cos(a0 + t * 2.4) * (12 + t * 88 * grow), 128 + math.sin(a0 + t * 2.4) * (12 + t * 88 * grow) * 0.8) for t in np.linspace(0, 1, 18)]
                d.line([P(*p) for p in pts], fill=255, width=max(1, int(7 * (0.4 + 0.6 * kk) * K)), joint="curve")
        fr.glow(arms, ice, pale, power=0.9 * amt, wide=10, mid=4)
        disc(fr, 70 * grow, ice, 0.25 * amt, core=pale)
        for j in range(8):
            a = -rr * 0.5 + j * TAU / 8; R = 86 * grow + (30 * k if ph == "out" else 0)
            x, y = 128 + math.cos(a) * R, 128 + math.sin(a) * R * 0.8; s = 10
            shape(fr, tf([(0, -s * 1.5), (s * 0.6, 0), (0, s * 1.5), (-s * 0.6, 0)], x, y, 1, a), pale, glow=ice, outline=1.8, alpha=amt)
        sparks(fr, random.Random(f), 128, 128, 14, 20, 100, pale, size=1.8, power=0.8 * amt)
    return frames(fn)

def summoner():
    fire, hot = (255, 154, 60), (255, 236, 170)
    def wisp(fr, x, y, s, a, power):
        pts = [(x + math.cos(a) * 10 * s, y + math.sin(a) * 10 * s)] + [(x - math.cos(a + t) * 12 * s, y - math.sin(a + t) * 12 * s) for t in np.linspace(-1.6, 1.6, 9)] + [(x - math.cos(a) * 34 * s, y - math.sin(a) * 34 * s - 6 * s)]
        fr.glow(lambda d, kk: d.polygon([P(*p) for p in pts], fill=255), fire, hot, power=power, wide=7, mid=2.5)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        rr = k * TAU / 3 if ph == "peak" else 0
        R = 82 * (k if ph == "in" else 1) + (30 * k if ph == "out" else 0)
        for j in range(3):
            a = rr + j * TAU / 3; x, y = 128 + math.cos(a) * R, 128 + math.sin(a) * R * 0.8
            wisp(fr, x, y, 1.1, a + math.pi / 2, 1.1 * amt)
        ring(fr, R, fire, 2, 0.35 * amt)
        sparks(fr, random.Random(f), 128, 128, 8, 60, 110, hot, power=0.7 * amt)
    return frames(fn)

def wyvern():
    fire, hot, deep = (255, 138, 42), (255, 236, 170), (210, 60, 30)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        grow = k if ph == "in" else 1
        rnd = random.Random(f % 8)
        flame_tongues(fr, rnd, 128, 128, 14, 30 * grow, 60 * grow, deep, fire, power=0.9 * amt)
        flame_tongues(fr, random.Random(f % 8 + 20), 128, 128, 10, 20 * grow, 44 * grow, fire, hot, power=1.0 * amt)
        for j in range(6):
            a = (k if ph == "peak" else 0) * TAU / 6 + j * TAU / 6; x, y = 128 + math.cos(a) * 62 * grow, 128 + math.sin(a) * 50 * grow
            disc(fr, 18 * grow, fire, 0.8 * amt, cx=x, cy=y, core=hot, wide=8, mid=3)
        disc(fr, 36 * grow, fire, 1.0 * amt, core=hot)
        if ph == "out": smoke(fr, random.Random(4), 10, 128, 110, 20, 80, 18, (90, 80, 80), 0.4 * (1 - k), rise=30 * k)
        sparks(fr, random.Random(f), 128, 110, 12, 20, 100, hot, power=0.8 * amt)
    return frames(fn)

def paladin():
    gold, pale = (255, 224, 122), (255, 250, 225)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        if ph == "in":
            bot = 4 + 124 * k; w = 6 + 10 * k
        else:
            bot = 128; w = 22 + 3 * math.sin(k * TAU) if ph == "peak" else 22 * (1 - k)
        fr.glow(lambda d, kk: d.polygon([P(128 - w * 0.6 * (0.4 + 0.6 * kk), 4), P(128 + w * 0.6 * (0.4 + 0.6 * kk), 4), P(128 + w * (0.4 + 0.6 * kk), bot), P(128 - w * (0.4 + 0.6 * kk), bot)], fill=255), gold, pale, power=1.1 * amt, wide=12, mid=4)
        if ph != "in" or k >= 1:
            ring(fr, 50 + (40 * k if ph == "out" else 6 * math.sin(k * TAU)), gold, 4, 1.0 * amt)
            L = 46
            lines(fr, [((128 - L, 128), (128 + L, 128)), ((128, 128 - L * 1.2), (128, 128 + L * 0.5))], pale, 5, 1.1 * amt, wide=8, mid=3)
            disc(fr, 30, gold, 1.0 * amt, core=pale)
            sparks(fr, random.Random(f), 128, 110, 12, 10, 90, gold, power=0.8 * amt)
    return frames(fn)

def foxshaman():
    red, paper = (255, 106, 74), (250, 238, 210)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        a = (1 - k) * 4 if ph == "in" else math.sin(k * TAU) * 0.08 if ph == "peak" else 0
        sc = 0.4 + 0.6 * k if ph == "in" else 1
        body = tf([(110, 92), (146, 92), (146, 150), (110, 150)], 0, 0, sc, a, 128, 121)
        ring(fr, 52 * sc, red, 3, 0.9 * amt, ry=1)
        runes_ring(fr, 60 * sc, red, (k if ph == "peak" else 0) * TAU / 8, 0.7 * amt, n=8, ry=1)
        shape(fr, body, paper, glow=red, outline=2.2, alpha=min(1, amt * 1.3) if ph != "out" else 1 - k)
        seal = tf(circle_pts(128, 112, 9, 16), 0, 0, sc, a, 128, 121)
        fr.add(mask(lambda d: d.polygon([P(*p) for p in seal], fill=255)), (210, 40, 40), amt)
        stroke = tf([(126, 126), (130, 126), (130, 144), (126, 144)], 0, 0, sc, a, 128, 121)
        fr.add(mask(lambda d: d.polygon([P(*p) for p in stroke], fill=255)), (210, 40, 40), amt)
        if ph == "out":
            flame_tongues(fr, random.Random(f), 128, 150 - 50 * k, 6, 8, 20, red, (255, 220, 150), power=1 - k)
        sparks(fr, random.Random(f), 128, 121, 8, 30, 70, red, power=0.6 * amt)
    return frames(fn)

def bastion():
    blue, steel = (155, 184, 255), (190, 200, 220)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        by = fall_y(k, 60, 140) if ph == "in" else 140
        if ph == "in": trail(fr, 128, by - 130, by - 60, blue, 20, 0.4)
        sh = shield_pts(128, by, 1.2)
        shape(fr, sh, (120, 140, 190), glow=blue, outline=3, shade=(200, 215, 245), alpha=1 if ph != "out" else 1 - k)
        inner = shield_pts(128, by - 8, 0.85)
        fr.add(mask(lambda d: d.polygon([P(*p) for p in inner], outline=255, width=int(3 * K))), (240, 200, 90), 1 if ph != "out" else 1 - k)
        if ph != "in" or k >= 1:
            q = k if ph == "peak" else 1
            ring(fr, 40 + 60 * min(1, q * 2), blue, 6 * (1 - min(1, q * 2)) + 2, 1.0 * amt, cy=140, ry=0.55)
            ring(fr, 96, blue, 2, 0.5 * amt, cy=136, ry=0.6)
            segs = [((128, 140), (128 + math.cos(a) * 80, 140 + math.sin(a) * 30)) for a in (0.2, 0.9, 2.2, 2.9, 3.6, 5.8)]
            lines(fr, segs, blue, 2.5, 0.8 * amt)
            sparks(fr, random.Random(f), 128, 134, 10, 30, 100, blue, power=0.7 * amt)
    return frames(fn)

def cyber():
    """Line: the beam runs left to right across the cell, centred on y = 128."""
    cyan, pale = (111, 247, 255), (230, 255, 255)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        if ph == "in":
            disc(fr, 10 + 12 * k, cyan, 1.2, cx=18, wide=10, mid=3)
            ring(fr, 30 * (1 - k) + 10, cyan, 2, 1.0, cx=18, ry=1)
            if k >= 0.75: x1 = 248
            else: x1 = 18 + 60 * k
            fr.glow(lambda d, kk: d.rectangle([*P(14, 128 - 6 * (0.4 + 0.6 * kk)), *P(x1, 128 + 6 * (0.4 + 0.6 * kk))], fill=255), cyan, pale, power=1.0, wide=8, mid=3)
            return
        w = 16 + 2 * math.sin(k * TAU * 2) if ph == "peak" else 16 * (1 - k)
        fr.glow(lambda d, kk: d.rectangle([*P(8, 128 - w * (0.4 + 0.6 * kk)), *P(248, 128 + w * (0.4 + 0.6 * kk))], fill=255), cyan, pale, power=1.15 * amt, wide=10, mid=3)
        for j in range(4):
            x = 20 + (((k if ph == "peak" else 0) + j / 4) % 1) * 220
            ring(fr, w + 8, cyan, 2, 0.7 * amt, ry=1.2, cx=x, wide=4, mid=1.5)
        sparks(fr, random.Random(f), 128, 128, 14, 0, 110, pale, size=1.6, power=0.7 * amt)
    return frames(fn)

# ---------------------------------------------------------------- Legendary
def sage():
    gold, pale, blue = (255, 216, 74), (255, 250, 220), (150, 190, 255)
    def star(cx, cy, R, a):
        return [(cx + math.cos(a - math.pi / 2 + i * math.pi / 5) * (R if i % 2 == 0 else R * 0.45), cy + math.sin(a - math.pi / 2 + i * math.pi / 5) * (R if i % 2 == 0 else R * 0.45)) for i in range(10)]
    def fn(fr, f):
        ph, k = stage(f)
        if ph == "in":
            y = fall_y(k, -30, 128); x = 128 + (1 - k) * 60
            fr.glow(lambda d, kk: d.polygon([P(x - 12 * (0.4 + 0.6 * kk), y), P(x + 70, y - 110), P(x + 12 * (0.4 + 0.6 * kk), y)], fill=255), gold, power=0.6, wide=10, mid=4)
            fr.glow(lambda d, kk: d.polygon([P(*p) for p in star(x, y, 22 * (0.4 + 0.6 * kk), k * 3)], fill=255), gold, pale, power=1.3)
            return
        amt = amount(f); q = k if ph == "peak" else 1
        if ph == "peak" and k < 0.4: disc(fr, 60 * (1 - k), gold, 1.3, core=pale)
        ring(fr, 30 + 70 * min(1, q * 1.5), gold, 5 * (1 - min(1, q * 1.5)) + 1.5, 1.0 * amt)
        ring(fr, 20 + 60 * q, blue, 2, 0.5 * amt)
        for j in range(8):
            a = j * TAU / 8 + 0.2; R = 30 + 70 * q + (20 * k if ph == "out" else 0)
            x, y = 128 + math.cos(a) * R, 128 + math.sin(a) * R * 0.8 - 20 * math.sin(min(1, q * 1.3) * math.pi)
            fr.glow(lambda d, kk, x=x, y=y: d.polygon([P(*p) for p in star(x, y, 8 * (0.4 + 0.6 * kk), a)], fill=255), gold, power=1.0 * amt, wide=5, mid=2)
    return frames(fn)

def abyssal():
    vio, void, fang = (122, 60, 255), (14, 4, 26), (236, 228, 240)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        R = 80 * (k if ph == "in" else 1) * (1 - 0.7 * k if ph == "out" else 1)
        ring(fr, R + 6, vio, 7, 1.1 * amt, wide=12, mid=4)
        soft(fr, lambda d: d.ellipse([*P(128 - R, 128 - R * 0.8), *P(128 + R, 128 + R * 0.8)], fill=255), void, 0.95 * amt, blur=2)
        disc(fr, R * 0.4, vio, 0.3 * amt, core=vio)
        if ph == "peak" or (ph == "in" and k > 0.5):
            bite = 0.5 - 0.5 * math.cos(k * TAU * 2) if ph == "peak" else 0
            L = 30 + 26 * bite
            teeth = []
            for j in range(12):
                a = j * TAU / 12; bx, by = 128 + math.cos(a) * R, 128 + math.sin(a) * R * 0.8
                tx, ty = 128 + math.cos(a) * (R - L), 128 + math.sin(a) * (R - L) * 0.8
                nx, ny = -math.sin(a) * 9, math.cos(a) * 9 * 0.8
                teeth.append([(bx - nx, by - ny), (bx + nx, by + ny), (tx, ty)])
            shapes(fr, teeth, fang, glow=vio, outline=2.0, shade=WHITE)
        if ph == "out": smoke(fr, random.Random(f), 10, 128, 128, 20, 80, 16, (80, 40, 140), 0.5 * (1 - k), rise=20 * k)
        sparks(fr, random.Random(f), 128, 128, 10, 30, 100, vio, power=0.7 * amt)
    return frames(fn)

def tyrant():
    """Line: the cone of fire starts at the left edge (the hero) and widens to the right."""
    fire, hot, deep = (255, 107, 43), (255, 236, 170), (200, 40, 20)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        L = 196 * (k if ph == "in" else 1)
        rnd = random.Random(f % 8)
        def cone(d, kk, sc):
            top, bot = [], []
            for t in np.linspace(0, 1, 16):
                x = 8 + L * t; w = (6 + 64 * t ** 0.9) * sc * (0.5 + 0.5 * kk) + rnd.uniform(-5, 5) * t
                top.append(P(x, 128 - w)); bot.append(P(x, 128 + w))
            d.polygon(top + bot[::-1], fill=255)
            w = 70 * sc * (0.5 + 0.5 * kk); d.ellipse([*P(8 + L - w * 0.5, 128 - w), *P(8 + L + w * 0.5, 128 + w)], fill=255)
        fr.glow(lambda d, kk: cone(d, kk, 1.0), deep, fire, power=0.8 * amt, wide=10, mid=4)
        fr.glow(lambda d, kk: cone(d, kk, 0.6), fire, hot, power=1.0 * amt, wide=6, mid=2)
        for j in range(5):
            t = ((k if ph == "peak" else 0.5) + j / 5) % 1
            x = 8 + L * t; r = 10 + 30 * t
            disc(fr, r, fire, 0.7 * amt, cx=x, cy=128 + math.sin(j * 2.1) * 30 * t, core=hot, wide=8, mid=3)
        if ph == "out": smoke(fr, random.Random(3), 12, 160, 128, 10, 80, 18, (90, 70, 70), 0.4 * (1 - k), rise=20 * k)
        sparks(fr, random.Random(f), 170, 128, 14, 10, 80, hot, power=0.8 * amt)
    return frames(fn)

def heavenfist():
    gold, pale, orange = (255, 216, 74), (255, 250, 220), (255, 160, 60)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        by = fall_y(k, -10, 140) if ph == "in" else 140
        if ph == "in":
            fr.glow(lambda d, kk: d.polygon([P(128 - 26 * (0.4 + 0.6 * kk), by - 60), P(128, max(4, by - 180)), P(128 + 26 * (0.4 + 0.6 * kk), by - 60)], fill=255), gold, power=0.6, wide=10, mid=4)
        polys, cuff = fist_pts(128, by, 1.55)
        al = 1 if ph != "out" else 1 - k
        shapes(fr, [cuff], (230, 130, 60), glow=gold, outline=3, shade=(255, 200, 120), alpha=al)
        shapes(fr, polys, (255, 205, 90), glow=gold, outline=3, shade=(255, 240, 190), alpha=al)
        fr.add(mask(lambda d: [d.line([P(128 + dx * 1.55, by - 4), P(128 + dx * 1.55, by - 30)], fill=255, width=int(2.2 * K)) for dx in (-13, 0, 13)]), OUT, al)
        if ph != "in" or k >= 1:
            q = k if ph == "peak" else 1
            ring(fr, 40 + 64 * min(1, q * 2), gold, 7 * (1 - min(1, q * 2)) + 2, 1.1 * amt, cy=140, ry=0.5)
            segs = [((128, 142), (128 + math.cos(a) * 90, 142 + math.sin(a) * 34)) for a in (0.15, 0.8, 2.3, 3.0, 3.5, 5.9, 4.9)]
            lines(fr, segs, pale, 3, 0.9 * amt)
            sparks(fr, random.Random(f), 128, 130, 12, 30, 100, gold, power=0.8 * amt)
            if ph == "out": disc(fr, 50 * (1 - k), gold, 1 - k, cy=110, core=pale)
    return frames(fn)

def legion():
    teal, dark = (111, 240, 224), (25, 15, 40)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        rise = k if ph == "in" else 1
        body = [(100, 150), (156, 150), (148, 150 - 70 * rise), (128, 150 - 92 * rise), (108, 150 - 70 * rise)]
        head = circle_pts(128, 150 - 92 * rise, 14, 16)
        fr.add(mask(lambda d: (d.polygon([P(*p) for p in body], fill=255), d.polygon([P(*p) for p in head], fill=255))), (90, 60, 160), 0.5 * amt, blur=8)
        fr.add(mask(lambda d: (d.polygon([P(*p) for p in body], fill=255), d.polygon([P(*p) for p in head], fill=255))), dark, 0.92 * amt, blur=1.2)
        for ex in (-5, 5): disc(fr, 2.8, teal, amt, ry=0.7, cx=128 + ex, cy=150 - 92 * rise, wide=3, mid=1)
        if ph == "peak":
            q = min(1, k * 2.2)
            L = 100
            for j, a in enumerate((math.radians(-35), math.radians(35))):
                qq = max(0, min(1, q * 2 - j))
                if qq <= 0: continue
                x0, y0 = 128 - math.cos(a) * L, 110 - math.sin(a) * L * 0.8
                x1, y1 = x0 + (math.cos(a) * 2 * L) * qq, y0 + (math.sin(a) * 2 * L * 0.8) * qq
                lines(fr, [((x0, y0), (x1, y1))], teal, 6 * (1 - 0.6 * k), 1.2 * (1 - 0.5 * k), wide=8, mid=2)
            sparks(fr, random.Random(f), 128, 110, 10, 20, 90, teal, power=0.8)
        if ph == "out": smoke(fr, random.Random(f), 10, 128, 120, 10, 60, 16, dark, 0.6 * (1 - k), rise=20 * k)
    return frames(fn)

def mechrider():
    fire, hot = (255, 154, 58), (255, 236, 170)
    def fn(fr, f):
        ph, k = stage(f)
        if ph == "in":
            y = fall_y(k, -10, 128)
            for j in range(4): soft(fr, lambda d, j=j: d.ellipse([*P(128 - 8 - j * 2, y - 50 - j * 22), *P(128 + 8 + j * 2, y - 30 - j * 22)], fill=255), (170, 165, 160), 0.4 - j * 0.08, blur=4)
            fr.glow(lambda d, kk: d.polygon([P(122, y - 40), P(128, y - 62), P(134, y - 40)], fill=255), fire, hot, power=1.1, wide=5, mid=2)
            shape(fr, [(120, y - 40), (136, y - 40), (136, y - 8), (128, y + 4), (120, y - 8)], (170, 178, 190), outline=2.2, shade=(225, 230, 238))
            return
        amt = amount(f); q = k if ph == "peak" else 1
        r = 30 + 60 * min(1, q * 1.6)
        flame_tongues(fr, random.Random(f), 128, 128, 12, r * 0.3, r * 0.8, (210, 60, 30), fire, power=1.0 * amt)
        disc(fr, r * 0.5 * (1 - 0.5 * q), fire, 1.1 * amt, core=hot)
        smoke(fr, random.Random(2), 10, 128, 120, r * 0.4, r, 18, (110, 100, 100), 0.35 * min(1, q * 2) * amt, rise=20 * q)
        sparks(fr, random.Random(f), 128, 120, 14, 20, r + 10, hot, power=0.8 * amt)
    return frames(fn)

def ninja():
    steel, red = (200, 210, 225), (232, 70, 60)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        sc = 0.4 + 0.6 * k if ph == "in" else 1
        ang = (k * math.pi / 2) if ph == "peak" else k * 1.2
        R = 90 * sc
        for j in range(3): ring(fr, R * (0.95 + j * 0.06), (230, 240, 255), 2, 0.3 * amt, ry=1)
        pts = shuriken_pts(128, 128, R, ang)
        shape(fr, pts, steel, glow=(230, 240, 255), outline=3, shade=(250, 252, 255), alpha=amt if ph == "out" else 1)
        inner = shuriken_pts(128, 128, R * 0.55, ang)
        fr.add(mask(lambda d: d.polygon([P(*p) for p in inner], outline=255, width=int(2 * K))), (130, 140, 160), amt)
        fr.add(mask(lambda d: d.ellipse([*P(128 - 12 * sc, 128 - 12 * sc), *P(128 + 12 * sc, 128 + 12 * sc)], fill=255)), red, amt)
        fr.add(mask(lambda d: d.ellipse([*P(128 - 5 * sc, 128 - 5 * sc), *P(128 + 5 * sc, 128 + 5 * sc)], fill=255)), OUT, amt)
        if ph == "out": disc(fr, 40 * (1 - k), WHITE, 1 - k, cx=128 + R * 0.5, cy=128 - R * 0.5)
    return frames(fn)

# ---------------------------------------------------------------- Mythic
def archon():
    vio, bone = (180, 107, 255), (236, 232, 214)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        sweep = k if ph == "in" else 1
        fr.glow(lambda d, kk: d.arc([*P(128 - 70, 150 - 28), *P(128 + 70, 150 + 28)], 0, 360 * sweep, fill=255, width=max(1, int(4 * (0.4 + 0.6 * kk) * K))), vio, power=1.1 * amt, wide=8, mid=2.5)
        runes_ring(fr, 56, vio, (k if ph == "peak" else 0) * TAU / 10, 0.8 * amt, n=10, ry=0.4, cy=150, sweep=sweep)
        disc(fr, 60, vio, 0.3 * amt, ry=0.4, cy=150, core=vio)
        rise = 0 if ph == "in" and k < 0.75 else 1 if ph == "peak" else 0.6 if ph == "in" else 1 - k
        if rise > 0.05:
            curl = 0.5 + 0.5 * math.sin(k * TAU) if ph == "peak" else 0
            shapes(fr, hand_pts(128, 150, 2.1, curl, rise), bone, glow=vio, outline=2.6, shade=WHITE, alpha=min(1, amt * 1.5))
            flame_tongues(fr, random.Random(f % 8), 128, 140, 8, 20, 30 * rise, vio, (230, 200, 255), power=0.7 * amt)
        sparks(fr, random.Random(f), 128, 120, 8, 20, 70, vio, power=0.7 * amt)
    return frames(fn)

def leviathan():
    blue, ocean, pale = (90, 208, 255), (58, 138, 217), (225, 248, 255)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        reach = k if ph == "in" else 1
        rnd = random.Random(f % 6 + 3)
        main = bolt_points(rnd, 128 + rnd.uniform(-20, 20), 6, 128, 128, 0.28, 5)
        seg = main[:max(2, int(len(main) * reach))]
        if ph != "out" or k < 0.5:
            polyline(fr, seg, blue, 4 if ph != "out" else 2, 1.2 * (amt if ph != "out" else 1 - k), wide=10, mid=3)
        if ph != "in" or k >= 1:
            q = k if ph == "peak" else 1
            ring(fr, 30 + 60 * min(1, q * 2), ocean, 6 * (1 - min(1, q * 2)) + 2, 1.0 * amt)
            for j in range(12):
                a = math.pi + j * math.pi / 11; R = 30 + 40 * min(1, q * 1.5) + (20 * k if ph == "out" else 0)
                x, y = 128 + math.cos(a) * R, 128 + math.sin(a) * R * 0.9 - 10 * math.sin(min(1, q * 1.5) * math.pi)
                disc(fr, 6, pale if j % 2 else blue, amt, ry=1.3, cx=x, cy=y, wide=4, mid=1.5)
            disc(fr, 30, ocean, 0.6 * amt, core=pale)
            sparks(fr, random.Random(f), 128, 128, 10, 20, 90, blue, power=0.8 * amt)
    return frames(fn)

def monkeyking():
    red, gold, pale = (200, 50, 40), (255, 207, 74), (255, 245, 200)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        by = fall_y(k, -10, 140) if ph == "in" else 140
        H, w = 132, 10
        if ph == "in": trail(fr, 128, by - H - 60, by - H, gold, 12, 0.5)
        al = 1 if ph != "out" else 1 - k
        up = 30 * k if ph == "out" else 0
        pole, cb, ct = staff_pts(128, by - up, H, w)
        if al > 0.05:
            fr.glow(lambda d, kk: d.rectangle([*P(128 - w * 2.2 * (0.5 + 0.5 * kk), by - up - H - 6), *P(128 + w * 2.2 * (0.5 + 0.5 * kk), by - up)], fill=255), gold, power=0.45 * al, wide=12, mid=6)
            shape(fr, pole, red, outline=3, shade=(240, 110, 90), alpha=al)
            shapes(fr, [cb, ct], gold, outline=2.6, shade=pale, alpha=al)
        if ph != "in" or k >= 1:
            q = k if ph == "peak" else 1
            ring(fr, 40 + 64 * min(1, q * 2), gold, 7 * (1 - min(1, q * 2)) + 2, 1.1 * amt, cy=140, ry=0.45)
            ring(fr, 96, gold, 2, 0.5 * amt, cy=140, ry=0.45)
            smoke(fr, random.Random(2), 12, 128, 140, 40, 100, 16, (220, 200, 160), 0.45 * amt)
            sparks(fr, random.Random(f), 128, 130, 12, 30, 100, gold, power=0.8 * amt)
    return frames(fn)

def calamity():
    red, lava, hot, dark = (184, 36, 42), (255, 106, 42), (255, 220, 150), (40, 20, 20)
    def claw_line(j, q):
        x0, y0 = 70 + j * 30, 30
        x1, y1 = 40 + j * 30, 210
        pts = []
        for t in np.linspace(0, q, 12):
            pts.append((x0 + (x1 - x0) * t + math.sin(t * math.pi) * 26, y0 + (y1 - y0) * t))
        return pts
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        q = k if ph == "in" else 1
        for j in range(3):
            pts = claw_line(j, q)
            if ph != "in": fr.add(mask(lambda d, pts=pts: d.line([P(*p) for p in pts], fill=255, width=int(14 * K), joint="curve")), dark, 0.6 * amt, blur=3)
            polyline(fr, pts, red, 10, 1.0 * amt, wide=12, mid=4)
            polyline(fr, pts, lava, 5, 1.0 * (amt if ph != "out" else (1 - k) ** 2), wide=4, mid=1.5)
            if ph == "peak": flame_tongues(fr, random.Random(f * 3 + j), pts[6][0], pts[6][1], 5, 4, 26, lava, hot, power=0.7)
        if ph == "in" and k >= 0.5: disc(fr, 50, lava, 0.8, core=hot)
        if ph == "out": smoke(fr, random.Random(f), 12, 128, 128, 20, 90, 16, (70, 50, 50), 0.4 * (1 - k), rise=20 * k)
        sparks(fr, random.Random(f), 128, 128, 14, 20, 100, hot, power=0.8 * amt)
    return frames(fn)

def swordgod():
    blue, pale = (200, 216, 255), (240, 246, 255)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        tip = fall_y(k, 70, 150) if ph == "in" else 150
        if ph == "in": trail(fr, 128, tip - 200, tip - 70, blue, 10, 0.5)
        al = 1 if ph != "out" else 1 - k
        draw_sword(fr, 128, tip, 82, 7, blue, alpha=al)
        if ph != "in" or k >= 1:
            q = k if ph == "peak" else 1
            ring(fr, 20 + 60 * min(1, q * 2), blue, 6 * (1 - min(1, q * 2)) + 2, 1.1 * amt, cy=150, ry=0.45)
            if ph == "peak" and k < 0.3: disc(fr, 40, blue, 1.2 * (1 - k * 3), cy=150, core=pale)
            sparks(fr, random.Random(f), 128, 140, 10, 10, 70, pale, power=0.8 * amt)
            if ph == "out": disc(fr, 30 * (1 - k), blue, 1 - k, cy=100, core=pale)
    return frames(fn)

def monkey():
    yel = (255, 216, 58)
    def peel_polys(cx, cy, droop):
        polys = []
        for j, a in enumerate((-2.4, -1.57, -0.74)):
            pts = []
            for t in np.linspace(0, 1, 8):
                aa = a + (droop * (1 if a > -1.57 else -1 if a < -1.57 else 0)) * t * 1.6
                L = 44 * t
                pts.append((cx + math.cos(aa) * L, cy + math.sin(aa) * L + droop * 30 * t * t))
            w = 7
            left = [(x - w * (1 - i / 9), y) for i, (x, y) in enumerate(pts)]; right = [(x + w * (1 - i / 9), y) for i, (x, y) in enumerate(pts)]
            polys.append(left + right[::-1])
        polys.append(circle_pts(cx, cy + 6, 13, 16, ry=0.8))
        return polys
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        q = k if ph == "in" else 1
        ring(fr, 30 + 50 * q, yel, 5 * (1.2 - q), 1.0 * amt)
        if ph == "in": disc(fr, 40 * (1 - k * 0.5), yel, 1.1)
        droop = 0.3 + 0.7 * q + (0.06 * math.sin(k * TAU) if ph == "peak" else 0)
        shapes(fr, peel_polys(128, 140, droop), yel, glow=yel, outline=2.6, shade=(255, 245, 170), alpha=min(1, amt * 1.4) if ph != "in" else k)
        fr.add(mask(lambda d: d.ellipse([*P(124, 140), *P(132, 148)], fill=255)), (120, 80, 30), amt)
        for j in range(8):
            a = j * TAU / 8; R = 50 + 40 * q
            disc(fr, 4, yel, amt, cx=128 + math.cos(a) * R, cy=128 + math.sin(a) * R * 0.8 - 10 * q, wide=4, mid=1.5)
    return frames(fn)

def forgemaster():
    fire, hot = (255, 122, 42), (255, 236, 170)
    def fn(fr, f):
        ph, k = stage(f); amt = amount(f)
        q = k if ph == "in" else 1
        ring(fr, 50 + 50 * q, fire, 5, 1.0 * amt, wide=10, mid=3)
        ring(fr, 40 + 40 * q, (255, 200, 100), 2, 0.6 * amt)
        flame_tongues(fr, random.Random(f % 8), 128, 128, 18, 90 * q, 22, fire, hot, power=0.8 * amt)
        # a fountain of forge sparks rising around the ring
        rnd = random.Random(5)
        def d(dr, kk):
            for j in range(18):
                a = rnd.uniform(0, TAU); ph0 = rnd.uniform(0, 1)
                t = ((k if ph == "peak" else 0.3) + ph0) % 1
                x = 128 + math.cos(a) * (60 + 40 * t); y = 128 + math.sin(a) * 50 - 80 * t + 60 * t * t
                s = 2.6 * (1 - t) * (0.5 + kk)
                dr.ellipse([*P(x - s, y - s), *P(x + s, y + s)], fill=255)
        fr.glow(d, fire, hot, power=1.0 * amt, wide=4, mid=1.5)
    return frames(fn)

MAKERS = dict(squire=squire, spark=spark, acolyte=acolyte, golem=golem, gravekid=gravekid, archer=archer, warden=warden, binder=binder,
              ironwolf=ironwolf, shadowhunter=shadowhunter, alchemist=alchemist, weaver=weaver, duelist=duelist, frost=frost, summoner=summoner,
              wyvern=wyvern, paladin=paladin, foxshaman=foxshaman, bastion=bastion, cyber=cyber, sage=sage, abyssal=abyssal, tyrant=tyrant,
              heavenfist=heavenfist, legion=legion, mechrider=mechrider, ninja=ninja, archon=archon, leviathan=leviathan, monkeyking=monkeyking,
              calamity=calamity, swordgod=swordgod, monkey=monkey, forgemaster=forgemaster)

if __name__ == "__main__":
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    for name in (sys.argv[2:] or MAKERS):
        MAKERS[name]().save(f"{out}/{name}.png"); print("made", name, flush=True)
