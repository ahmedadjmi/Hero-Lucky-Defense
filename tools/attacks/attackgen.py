"""Attack sprite sheets for Hero Pact Defense: 1024x1024, 4x4 cells of 256 px.
Frames 1-8: the projectile in flight, pointing right, centred, looping.
Frames 9-16: the impact, centred on the hit point, fading out by frame 16."""
import math, random, sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from vfxgen import Frame, P, S, K, sheet, ease, sparks
from PIL import Image, ImageDraw, ImageFilter
import numpy as np

OUT = (38, 24, 30)   # the heroes' dark outline colour
def hexc(h): h = h.lstrip("#"); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
def mix(a, b, t): return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))
def mask(fn):
    m = Image.new("L", (S, S)); fn(ImageDraw.Draw(m)); return m
def solid(fr, fn, color, glow=None, outline=3.0, shade=None):
    """a painted object: dark outline, flat colour, one lighter highlight, optional glow"""
    m = mask(fn)
    if glow: fr.add(m, glow, 0.6, blur=8)
    fr.add(m.filter(ImageFilter.MaxFilter(int(outline * K) * 2 + 1)), OUT, 1)
    fr.add(m, color, 1)
    if shade:
        hl = Image.fromarray(np.asarray(m.filter(ImageFilter.MinFilter(int(4 * K) * 2 + 1)))).transform((S, S), Image.AFFINE, (1, 0, 2 * K, 0, 1, 3 * K))
        fr.add(Image.fromarray(np.minimum(np.asarray(hl), np.asarray(m))), shade, 0.55)
def rot(pts, a, cx=128, cy=128):
    c, s = math.cos(a), math.sin(a)
    return [(cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c) for x, y in pts]

# ------------------------------------------------------------------ flying shapes (frames 1-8)
def fly_orb(fr, f, col, style):
    c = hexc(col); pul = 1 + 0.08 * math.sin(f / 8 * math.tau); r = 20 * pul
    for j in range(4):                                     # trail
        x = 128 - 16 - j * 15; rr = r * (0.75 - j * 0.15)
        fr.glow(lambda d, k, x=x, rr=rr: d.ellipse([*P(x - rr * k, 128 - rr * k), *P(x + rr * k, 128 + rr * k)], fill=255), c, power=0.5 - j * 0.1, wide=6, mid=3)
    if style == "star":
        def st(d, k):
            pts = [(128 + math.cos(-1.57 + f * 0.2 + i * math.pi / 5) * (r * 1.5 if i % 2 == 0 else r * 0.65) * (0.5 + k * 0.6), 128 + math.sin(-1.57 + f * 0.2 + i * math.pi / 5) * (r * 1.5 if i % 2 == 0 else r * 0.65) * (0.5 + k * 0.6)) for i in range(10)]
            d.polygon([P(*p) for p in pts], fill=255)
        fr.glow(st, c, power=1.1)
    else:
        fr.glow(lambda d, k: d.ellipse([*P(128 - r * (0.4 + 0.6 * k), 128 - r * (0.4 + 0.6 * k)), *P(128 + r * (0.4 + 0.6 * k), 128 + r * (0.4 + 0.6 * k))], fill=255), c, power=1.0)
    if style == "void":
        fr.add(mask(lambda d: d.ellipse([*P(128 - r * 0.62, 128 - r * 0.62), *P(128 + r * 0.62, 128 + r * 0.62)], fill=255)), (22, 8, 40), 0.95, blur=1.5)
    if style == "skull":
        sk = (30, 60, 30)
        fr.add(mask(lambda d: (d.ellipse([*P(119, 122), *P(126, 129)], fill=255), d.ellipse([*P(130, 122), *P(137, 129)], fill=255), d.polygon([P(127, 131), P(129, 131), P(128, 134)], fill=255))), sk, 0.9, blur=0.6)
    if style in ("holy", "rune"):
        def rays(d, k):
            for i in range(4):
                a = i * math.pi / 2 + f * 0.1; L = r * (1.9 if style == "holy" else 1.5)
                d.line([P(128, 128), P(128 + math.cos(a) * L, 128 + math.sin(a) * L)], fill=255, width=int(2.4 * (0.4 + k) * K))
        fr.glow(rays, c, power=0.9, wide=4, mid=1.5)
    if style == "rune":
        fr.glow(lambda d, k: d.ellipse([*P(128 - r * 1.35, 128 - r * 1.35), *P(128 + r * 1.35, 128 + r * 1.35)], outline=255, width=int(2.2 * (0.4 + k) * K)), c, power=0.8, wide=4, mid=1.5)
    if style == "punch":
        def lines(d, k):
            for j, dy in enumerate((-14, 0, 14)):
                d.line([P(128 - r - 10, 128 + dy), P(128 - r - 46 + j * 6, 128 + dy)], fill=255, width=int(3 * (0.4 + k) * K))
        fr.glow(lines, c, power=0.8, wide=4, mid=1.5)
    sparks(fr, random.Random(f), 110, 128, 4, 0, 26, c, size=1.8, power=0.7)

def fly_fire(fr, f, col):
    c = hexc(col); hot = mix(c, (255, 240, 170), 0.65); deep = mix(c, (200, 30, 20), 0.4); rnd = random.Random(f)
    def tongues(d, k, sc):
        # flame tongues streaming back from the ball, flickering each frame
        for j, dy in enumerate((-12, 0, 12, -6, 6)):
            L = (54 + rnd.uniform(-10, 14) - abs(dy) * 1.5) * sc
            y = 128 + dy * sc + rnd.uniform(-3, 3)
            w = (11 - abs(dy) * 0.35) * sc * (0.45 + 0.55 * k)
            d.polygon([P(150, y - w), P(150 - L, y + rnd.uniform(-4, 4)), P(150, y + w)], fill=255)
    def ball(d, k, r):
        d.ellipse([*P(150 - r * (0.5 + 0.5 * k), 128 - r * (0.5 + 0.5 * k)), *P(150 + r * (0.5 + 0.5 * k), 128 + r * (0.5 + 0.5 * k))], fill=255)
    fr.glow(lambda d, k: (tongues(d, k, 1.0), ball(d, k, 24)), deep, power=0.75, wide=10, mid=4)
    fr.glow(lambda d, k: (tongues(d, k, 0.75), ball(d, k, 19)), c, hot, power=1.0, wide=5, mid=2)
    fr.glow(lambda d, k: ball(d, k, 12), hot, power=1.1, wide=3, mid=1)
    sparks(fr, random.Random(f + 9), 96, 128, 6, 0, 30, hot, size=1.8, power=0.8)

def fly_crescent(fr, f, col):
    c = hexc(col); pul = 1 + 0.05 * math.sin(f / 8 * math.tau)
    def arc(d, k, x0=128, R=58, span=70):
        R *= pul; pts_o, pts_i = [], []
        for t in np.linspace(-span, span, 24):
            a = math.radians(t); w = 13 * math.cos(a / span * 90 * math.pi / 180 * 0.9) * (0.35 + 0.65 * k)
            pts_o.append((x0 - R * 0.55 + R * math.cos(a), 128 + R * math.sin(a)))
            pts_i.append((x0 - R * 0.55 + (R - w) * math.cos(a), 128 + (R - w) * math.sin(a) * 0.97))
        d.polygon([P(*p) for p in pts_o + pts_i[::-1]], fill=255)
    for j in range(3):
        fr.glow(lambda d, k, j=j: arc(d, k * 0.7, 128 - 22 * (j + 1), 58 - 6 * (j + 1), 60), c, power=0.35 - 0.1 * j, wide=6, mid=3)
    fr.glow(arc, c, power=1.15, wide=8, mid=3)

def fly_claw(fr, f, col):
    c = hexc(col)
    def claws(d, k, back=0):
        for dy in (-26, 0, 26):
            pts = [(70 - back + i * 14, 128 + dy + math.sin(i / 8 * math.pi) * -10 + i * 1.5) for i in range(9)]
            w = int(6 * (0.35 + 0.65 * k) * K)
            d.line([P(*p) for p in pts], fill=255, width=w, joint="curve")
    fr.glow(lambda d, k: claws(d, k * 0.6, 20), c, power=0.35, wide=8, mid=4)
    fr.glow(claws, c, power=1.15, wide=7, mid=2.5)

def fly_fang(fr, f, col):
    c = hexc(col); g = 4 * math.sin(f / 8 * math.tau)
    def fangs(d, k):
        for sgn in (-1, 1):
            pts = [(80, 128 + sgn * (40 + g)), (150, 128 + sgn * (34 + g)), (190, 128 + sgn * (12 + g * 0.5)), (160, 128 + sgn * (22 + g)), (96, 128 + sgn * (28 + g))]
            d.polygon([P(*p) for p in pts], fill=255)
            for x in (110, 135, 160):
                d.polygon([P(x - 6, 128 + sgn * (30 + g)), P(x + 6, 128 + sgn * (30 + g)), P(x, 128 + sgn * (14 + g))], fill=255)
    fr.glow(fangs, c, power=1.1, wide=7, mid=2.5)

def bolt_line(rnd, x0, x1, y, rough=0.32):
    pts = [(x0, y), (x1, y)]
    for _ in range(5):
        n = [pts[0]]
        for (ax, ay), (bx, by) in zip(pts, pts[1:]):
            n += [((ax + bx) / 2, (ay + by) / 2 + rnd.uniform(-1, 1) * abs(bx - ax) * rough), (bx, by)]
        pts = n
    return pts
def fly_bolt(fr, f, col):
    c = hexc(col); rnd = random.Random(f * 7 + 1); pts = bolt_line(rnd, 40, 220, 128)
    fr.glow(lambda d, k: d.line([P(*p) for p in pts], fill=255, width=int(4.5 * (0.35 + k) * K), joint="curve"), c, power=1.2, wide=9, mid=3)
    fr.glow(lambda d, k: d.ellipse([*P(208 - 12 * k, 116 - 12 * k + 12 - 12), *P(208 + 12 * k + 12, 140 + 12 * k - 12)], fill=255), c, power=0.9, wide=6, mid=2)

def fly_arrow(fr, f, col):
    c = hexc(col); wood = (150, 105, 60); wob = math.sin(f / 8 * math.tau) * 1.5
    fr.glow(lambda d, k: d.line([P(36, 128 + wob), P(150, 128)], fill=255, width=int(5 * (0.3 + k) * K)), c, power=0.6, wide=6, mid=2)
    solid(fr, lambda d: d.line([P(70, 128), P(196, 128)], fill=255, width=int(4.5 * K)), wood, glow=c, outline=2.2)
    solid(fr, lambda d: d.polygon([P(186, 116), P(222, 128), P(186, 140), P(194, 128)], fill=255), mix(c, (255, 255, 255), 0.3), glow=c, outline=2.2)
    solid(fr, lambda d: (d.polygon([P(70, 128), P(88, 128), P(76, 112), P(58, 112)], fill=255), d.polygon([P(70, 128), P(88, 128), P(76, 144), P(58, 144)], fill=255)), c, outline=2.2)

def fly_shard(fr, f, col):
    c = hexc(col); pale = mix(c, (255, 255, 255), 0.6)
    fr.glow(lambda d, k: d.line([P(40, 128), P(140, 128)], fill=255, width=int(8 * (0.3 + k) * K)), c, power=0.45, wide=8, mid=3)
    body = [(96, 128), (150, 110), (214, 128), (150, 146)]
    solid(fr, lambda d: d.polygon([P(*p) for p in body], fill=255), c, glow=c, outline=2.4)
    fr.add(mask(lambda d: d.polygon([P(100, 127), P(150, 112), P(212, 127)], fill=255)), pale, 0.9)
    sparks(fr, random.Random(f), 90, 128, 5, 0, 28, pale, size=1.6)

def fly_rock(fr, f, col):
    c = hexc(col); a = f / 8 * math.tau / 2
    pts = rot([(128 + math.cos(t) * (34 if i % 2 else 28), 128 + math.sin(t) * (30 if i % 3 else 25)) for i, t in enumerate(np.linspace(0, math.tau, 9)[:-1])], a)
    fr.glow(lambda d, k: d.line([P(30, 128), P(110, 128)], fill=255, width=int(10 * (0.3 + k) * K)), (200, 180, 140), power=0.35, wide=8, mid=4)
    solid(fr, lambda d: d.polygon([P(*p) for p in pts], fill=255), c, outline=3, shade=mix(c, (255, 255, 255), 0.35))
    fr.add(mask(lambda d: d.polygon([P(*p) for p in rot([(118, 118), (130, 122), (124, 132)], a)], fill=255)), mix(c, (0, 0, 0), 0.35), 0.8)

def fly_banana(fr, f, col):
    a = f / 8 * math.tau
    outer = [(128 + math.cos(t) * 38, 128 + math.sin(t) * 38) for t in np.linspace(0.3, 2.85, 14)]
    inner = [(128 + 8 + math.cos(t) * 28, 128 - 6 + math.sin(t) * 28) for t in np.linspace(2.75, 0.4, 14)]
    pts = rot(outer + inner, a)
    solid(fr, lambda d: d.polygon([P(*p) for p in pts], fill=255), hexc(col), glow=hexc(col), outline=3, shade=(255, 245, 170))
    for tip in (rot([outer[0]], a)[0], rot([outer[-1]], a)[0]):
        fr.add(mask(lambda d, tip=tip: d.ellipse([*P(tip[0] - 5, tip[1] - 5), *P(tip[0] + 5, tip[1] + 5)], fill=255)), (110, 70, 30), 1)

def fly_shuriken(fr, f, col):
    a = f / 8 * math.tau / 4 * 2
    pts = rot([(128 + math.cos(t) * (40 if i % 2 == 0 else 11), 128 + math.sin(t) * (40 if i % 2 == 0 else 11)) for i, t in enumerate(np.linspace(0, math.tau, 9)[:-1])], a)
    fr.glow(lambda d, k: d.ellipse([*P(128 - 44 * k, 128 - 44 * k), *P(128 + 44 * k, 128 + 44 * k)], outline=255, width=int(3 * K)), (220, 230, 245), power=0.35, wide=5, mid=2)
    solid(fr, lambda d: d.polygon([P(*p) for p in pts], fill=255), (200, 210, 225), glow=(230, 240, 255), outline=2.6, shade=(250, 252, 255))
    fr.add(mask(lambda d: d.ellipse([*P(122, 122), *P(134, 134)], fill=255)), OUT, 1)

def fly_flask(fr, f, col):
    a = f / 8 * math.tau / 2; c = hexc(col)
    def bottle(d):
        d.ellipse([*P(104, 116), *P(146, 158)], fill=255); d.rectangle([*P(118, 96), *P(132, 120)], fill=255)
    m = mask(bottle).rotate(-math.degrees(a), center=(128 * K, 128 * K))
    fr.add(m, (230, 120, 160), 0.5, blur=8)
    fr.add(m.filter(ImageFilter.MaxFilter(int(3 * K) * 2 + 1)), OUT, 1); fr.add(m, (225, 240, 245), 1)
    liq = mask(lambda d: d.chord([*P(107, 119), *P(143, 155)], 0, 180, fill=255)).rotate(-math.degrees(a), center=(128 * K, 128 * K))
    fr.add(liq, c, 1)
    cork = mask(lambda d: d.rectangle([*P(119, 90), *P(131, 98)], fill=255)).rotate(-math.degrees(a), center=(128 * K, 128 * K))
    fr.add(cork, (150, 95, 55), 1)

def fly_talisman(fr, f, col):
    a = math.sin(f / 8 * math.tau) * 0.25
    m = mask(lambda d: d.rectangle([*P(108, 96), *P(148, 160)], fill=255)).rotate(-math.degrees(a) - 90, center=(128 * K, 128 * K))
    fr.add(m, (255, 120, 80), 0.5, blur=8)
    fr.add(m.filter(ImageFilter.MaxFilter(int(2.4 * K) * 2 + 1)), OUT, 1); fr.add(m, (250, 238, 210), 1)
    # a red seal circle and one brush stroke, readable at small size
    mk = mask(lambda d: (d.ellipse([*P(119, 106), *P(137, 124)], outline=255, width=int(3 * K)), d.line([P(128, 128), P(128, 152)], fill=255, width=int(3.5 * K)))).rotate(-math.degrees(a) - 90, center=(128 * K, 128 * K))
    fr.add(mk, (210, 40, 40), 1)

def fly_venom(fr, f, col):
    c = hexc(col); w = 1 + 0.08 * math.sin(f / 8 * math.tau)
    def glob(d, k):
        d.polygon([P(150, 128 - 18 * w * (0.5 + 0.5 * k)), P(60, 128), P(150, 128 + 18 * w * (0.5 + 0.5 * k))], fill=255)
        d.ellipse([*P(150 - 22 * w * (0.5 + 0.5 * k), 128 - 22 * w * (0.5 + 0.5 * k)), *P(150 + 22 * w * (0.5 + 0.5 * k), 128 + 22 * w * (0.5 + 0.5 * k))], fill=255)
    fr.glow(glob, c, power=1.0, wide=7, mid=3)
    for j in range(3):
        x = 100 - j * 22; y = 128 + (10 if j % 2 else -12)
        fr.glow(lambda d, k, x=x, y=y: d.ellipse([*P(x - 5 * k, y - 5 * k), *P(x + 5 * k, y + 5 * k)], fill=255), c, power=0.8, wide=3, mid=1)

def fly_chain(fr, f, col):
    c = hexc(col)
    def links(d, k):
        for j in range(6):
            x = 70 + j * 24 + (f % 2) * 4
            if j % 2: d.ellipse([*P(x - 13, 128 - 4), *P(x + 13, 128 + 4)], outline=255, width=int(3 * (0.4 + k) * K))
            else: d.ellipse([*P(x - 13, 128 - 9), *P(x + 13, 128 + 9)], outline=255, width=int(3 * (0.4 + k) * K))
    fr.glow(links, c, power=1.1, wide=6, mid=2)
    fr.glow(lambda d, k: d.ellipse([*P(210 - 12 * k, 128 - 12 * k), *P(210 + 12 * k, 128 + 12 * k)], fill=255), c, power=1.0, wide=6, mid=2)

def fly_plasma(fr, f, col):
    c = hexc(col); L = 1 + 0.06 * math.sin(f / 8 * math.tau)
    fr.glow(lambda d, k: d.rounded_rectangle([*P(70 - 20 * L, 128 - 13 * (0.4 + 0.6 * k)), *P(205, 128 + 13 * (0.4 + 0.6 * k))], radius=13 * K, fill=255), c, power=1.15, wide=9, mid=3)
    sparks(fr, random.Random(f), 90, 128, 5, 0, 30, c, size=1.6)

def fly_rocket(fr, f, col):
    c = hexc(col); rnd = random.Random(f)
    for j in range(5):
        x = 92 - j * 16; r = 9 + j * 3
        fr.add(mask(lambda d, x=x, r=r: d.ellipse([*P(x - r, 128 - r + rnd.uniform(-3, 3)), *P(x + r, 128 + r)], fill=255)), (170, 165, 160), 0.35 - j * 0.05, blur=5)
    fr.glow(lambda d, k: d.polygon([P(118, 120), P(74 - rnd.uniform(0, 14), 128), P(118, 136)], fill=255), c, power=1.1, wide=6, mid=2)
    solid(fr, lambda d: d.polygon([P(112, 118), P(176, 118), P(202, 128), P(176, 138), P(112, 138)], fill=255), (170, 178, 190), outline=2.4, shade=(225, 230, 238))
    fr.add(mask(lambda d: d.polygon([P(112, 118), P(124, 106), P(130, 118)], fill=255)), (200, 60, 50), 1)
    fr.add(mask(lambda d: d.polygon([P(112, 138), P(124, 150), P(130, 138)], fill=255)), (200, 60, 50), 1)

# ------------------------------------------------------------------ impacts (frames 9-16)
def hit_burst(fr, k, col, big=1.0):
    c = hexc(col); r = (20 + 80 * ease(k)) * big
    if k < 0.75:
        fr.glow(lambda d, kk: d.ellipse([*P(128 - r, 128 - r), *P(128 + r, 128 + r)], outline=255, width=int(max(1, 7 * (1 - k) * (0.4 + kk)) * K)), c, power=1.1 * (1 - k), wide=6, mid=2)
    cr = 34 * big * (1 - k) ** 1.5
    if cr > 1: fr.glow(lambda d, kk: d.ellipse([*P(128 - cr * kk, 128 - cr * kk), *P(128 + cr * kk, 128 + cr * kk)], fill=255), c, power=1.2 * (1 - k * 0.7))
    sparks(fr, random.Random(int(k * 99)), 128, 128, 10, r * 0.4, r * 1.05, c, size=2.4 * (1 - 0.5 * k), power=1 - 0.8 * k)
def hit_explosion(fr, k, col, big=1.0):
    c = hexc(col); hot = mix(c, (255, 240, 170), 0.65); deep = mix(c, (200, 30, 20), 0.4); rnd = random.Random(7)
    r = (24 + 66 * ease(k)) * big
    # a little grey smoke late in the blast
    for j in range(7):
        a = j * math.tau / 7 + rnd.uniform(-0.3, 0.3); x, y = 128 + math.cos(a) * r * 0.7, 128 + math.sin(a) * r * 0.6 - 12 * k; rr = r * 0.3
        fr.add(mask(lambda d, x=x, y=y, rr=rr: d.ellipse([*P(x - rr, y - rr), *P(x + rr, y + rr)], fill=255)), (120, 110, 110), 0.3 * max(0, k - 0.3), blur=7)
    if k < 0.85:
        def flames(d, kk):
            for j in range(10):
                a = j * math.tau / 10 + rnd.uniform(-0.15, 0.15); L = r * rnd.uniform(0.8, 1.05) * (0.55 + 0.45 * kk); w = 0.32
                d.polygon([P(128 + math.cos(a - w) * L * 0.35, 128 + math.sin(a - w) * L * 0.35), P(128 + math.cos(a) * L, 128 + math.sin(a) * L), P(128 + math.cos(a + w) * L * 0.35, 128 + math.sin(a + w) * L * 0.35)], fill=255)
            cr = r * 0.45 * (0.5 + 0.5 * kk); d.ellipse([*P(128 - cr, 128 - cr), *P(128 + cr, 128 + cr)], fill=255)
        fr.glow(flames, deep, power=0.9 * (1 - k), wide=8, mid=3)
        fr.glow(lambda d, kk: flames(d, kk * 0.7), c, hot, power=1.1 * (1 - k))
    sparks(fr, random.Random(int(k * 50)), 128, 128, 14, r * 0.5, r * 1.1, hot, size=2.4 * (1 - 0.5 * k), power=1 - 0.8 * k)
def hit_slash(fr, k, col, big=1.0, n=2):
    c = hexc(col); L = (40 + 60 * ease(min(1, k * 2))) * big; w = 7 * (1 - k)
    def xs(d, kk):
        for j in range(n):
            a = math.radians(-35 + j * (70 if n == 2 else 25)) if n != 1 else math.radians(-30)
            dx, dy = math.cos(a) * L, math.sin(a) * L
            d.line([P(128 - dx, 128 - dy), P(128 + dx, 128 + dy)], fill=255, width=int(max(1, w * (0.4 + kk)) * K))
    if k < 0.85: fr.glow(xs, c, power=1.25 * (1 - k * 0.6), wide=6, mid=2)
    sparks(fr, random.Random(int(k * 77)), 128, 128, 10, 10, L, c, size=2 * (1 - 0.5 * k), power=1 - 0.8 * k)
def hit_fang(fr, k, col, big=1.0):
    c = hexc(col); g = 40 * (1 - ease(min(1, k * 2.5))) + 4
    def fangs(d, kk):
        for sgn in (-1, 1):
            for x in (100, 128, 156):
                d.polygon([P(x - 10, 128 + sgn * (g + 16)), P(x + 10, 128 + sgn * (g + 16)), P(x, 128 + sgn * g)], fill=255)
            d.line([P(84, 128 + sgn * (g + 16)), P(172, 128 + sgn * (g + 16))], fill=255, width=int(5 * (0.4 + kk) * K))
    if k < 0.8: fr.glow(fangs, c, power=1.2 * (1 - k * 0.6), wide=6, mid=2)
    hit_burst(fr, k, col, 0.6 * big)
def hit_shatter(fr, k, col, big=1.0):
    c = hexc(col); pale = mix(c, (255, 255, 255), 0.6); r = (20 + 70 * ease(k)) * big
    for j in range(8):
        a = j * math.tau / 8 + 0.3; x, y = 128 + math.cos(a) * r, 128 + math.sin(a) * r; s = 12 * (1 - k * 0.6)
        pts = rot([(x - s, y), (x, y - s * 0.4), (x + s, y), (x, y + s * 0.4)], a, x, y)
        if k < 0.9: solid(fr, lambda d, pts=pts: d.polygon([P(*p) for p in pts], fill=255), pale, glow=c, outline=1.6)
    hit_burst(fr, k, col, 0.8 * big)
def hit_dust(fr, k, col, big=1.0):
    c = hexc(col); rnd = random.Random(4); r = (18 + 60 * ease(k)) * big
    for j in range(9):
        a = j * math.tau / 9 + rnd.uniform(-0.2, 0.2); x, y = 128 + math.cos(a) * r, 128 + math.sin(a) * r * 0.7; rr = (14 + rnd.uniform(0, 8)) * (1 - k * 0.4) * big
        fr.add(mask(lambda d, x=x, y=y, rr=rr: d.ellipse([*P(x - rr, y - rr), *P(x + rr, y + rr)], fill=255)), (215, 200, 170), 0.7 * (1 - k), blur=5)
    for j in range(6):
        a = j * math.tau / 6; x, y = 128 + math.cos(a) * r * 1.1, 128 + math.sin(a) * r * 0.8 - 20 * math.sin(k * math.pi); s = 7 * (1 - k * 0.5)
        if k < 0.9: solid(fr, lambda d, x=x, y=y, s=s: d.polygon([P(x - s, y), P(x, y - s), P(x + s, y + s * 0.4)], fill=255), c, outline=1.8)
def hit_splash(fr, k, col, big=1.0, col2=None):
    c = hexc(col); c2 = hexc(col2) if col2 else c; r = (16 + 70 * ease(k)) * big
    if k < 0.5: fr.glow(lambda d, kk: d.ellipse([*P(128 - 30 * big * kk, 128 - 24 * big * kk), *P(128 + 30 * big * kk, 128 + 24 * big * kk)], fill=255), c, power=1.1 * (1 - k * 2) + 0.2)
    for j in range(10):
        a = j * math.tau / 10; x, y = 128 + math.cos(a) * r, 128 + math.sin(a) * r * 0.75 - 18 * math.sin(k * math.pi); s = 6 * (1 - k * 0.6) * big
        fr.glow(lambda d, kk, x=x, y=y, s=s: d.ellipse([*P(x - s * kk, y - s * kk), *P(x + s * kk, y + s * kk)], fill=255), c if j % 2 else c2, power=1 - k * 0.8, wide=3, mid=1)
def hit_zap(fr, k, col, big=1.0):
    c = hexc(col); rnd = random.Random(int(k * 33) + 3); L = (40 + 50 * ease(k)) * big
    if k < 0.75:
        for j in range(6):
            a = j * math.tau / 6 + rnd.uniform(-0.3, 0.3)
            pts = bolt_line(rnd, 0, L, 0, 0.4); pts = [(128 + x * math.cos(a) - y * math.sin(a), 128 + x * math.sin(a) + y * math.cos(a)) for x, y in pts]
            fr.glow(lambda d, kk, pts=pts: d.line([P(*p) for p in pts], fill=255, width=int(3 * (0.4 + kk) * K), joint="curve"), c, power=1.15 * (1 - k), wide=6, mid=2)
    hit_burst(fr, k, col, 0.7 * big)

FLY = dict(orb=fly_orb, fire=fly_fire, crescent=fly_crescent, claw=fly_claw, fang=fly_fang, bolt=fly_bolt, arrow=fly_arrow, shard=fly_shard, rock=fly_rock,
           banana=fly_banana, shuriken=fly_shuriken, flask=fly_flask, talisman=fly_talisman, venom=fly_venom, chain=fly_chain, plasma=fly_plasma, rocket=fly_rocket)
HIT = dict(burst=hit_burst, explosion=hit_explosion, slash=hit_slash, fang=hit_fang, shatter=hit_shatter, dust=hit_dust, splash=hit_splash, zap=hit_zap)

def make(spec):
    frames = []
    for f in range(8):
        fr = Frame(); fn = FLY[spec["fly"]]
        args = {"orb": (spec["col"], spec.get("style", "plain"))}.get(spec["fly"], (spec["col"],))
        fn(fr, f, *args); frames.append(fr)
    for j in range(8):
        fr = Frame(); k = j / 7
        kw = {k2: spec[k2] for k2 in ("n", "col2") if k2 in spec}
        HIT[spec["hit"]](fr, k, spec.get("hcol", spec["col"]), spec.get("big", 1.0), **kw); frames.append(fr)
    return sheet(frames)

if __name__ == "__main__":
    specs = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
    only = sys.argv[3:]
    for id_, sp in specs.items():
        if only and id_ not in only: continue
        make(sp).save(f"{out}/{id_}.png"); print("made", id_)
