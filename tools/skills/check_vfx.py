"""Check a skill effect sheet against the Hero Pact Defense format.
Usage: python3 check_vfx.py sheet.png [more.png ...]   (needs Pillow: pip install pillow)"""
import sys
from PIL import Image

SIZE, CELL, MARGIN = 1024, 256, 4

def check(path):
    im = Image.open(path).convert("RGBA"); problems = []
    if im.size != (SIZE, SIZE):
        return [f"image is {im.size[0]}x{im.size[1]}, expected {SIZE}x{SIZE}"]
    a = im.getchannel("A")
    if max(a.getpixel(p) for p in [(0, 0), (SIZE - 1, 0), (0, SIZE - 1), (SIZE - 1, SIZE - 1)]) > 10:
        problems.append("background is not transparent (corners are not empty)")
    filled = []
    for n in range(16):
        c, r = n % 4, n // 4
        cell = a.crop((c * CELL, r * CELL, c * CELL + CELL, r * CELL + CELL))
        box = cell.point(lambda v: 255 if v > 24 else 0).getbbox()
        filled.append(cell.point(lambda v: 1 if v > 24 else 0).histogram()[1])
        if not box:
            if n < 15: problems.append(f"frame {n + 1}: empty (only frame 16 may be empty)")
            continue
        l, t, rr, b = box
        if l < MARGIN or t < MARGIN or rr > CELL - MARGIN or b > CELL - MARGIN:
            problems.append(f"frame {n + 1}: touches the cell edge (keep {MARGIN} px empty)")
    peak = filled[4:12]
    if peak and min(peak) < 0.5 * max(peak):
        problems.append("peak frames 5-12 change size a lot; they should stay steady so the loop is smooth")
    if filled[15] > 0.4 * max(filled):
        problems.append("frame 16 should be almost empty (the effect fades out)")
    return problems

for p in sys.argv[1:]:
    issues = check(p)
    print(f"{p}: OK" if not issues else f"{p}:\n  - " + "\n  - ".join(issues))
