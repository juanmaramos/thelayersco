"""Layers one-ink prints. Draws our own paper-work scenes and renders them as 1-bit ordered-dither PNGs.

Usage: python3 make_prints.py OUT_DIR
Needs: pillow, numpy. Deterministic (fixed seeds). No external source images.
Output PNGs are at "cell" resolution; display them at exactly 2x with image-rendering: pixelated.
"""
import sys, math, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SS = 3  # supersampling factor

BAYER8 = np.array([
    [0, 32, 8, 40, 2, 34, 10, 42], [48, 16, 56, 24, 50, 18, 58, 26],
    [12, 44, 4, 36, 14, 46, 6, 38], [60, 28, 52, 20, 62, 30, 54, 22],
    [3, 35, 11, 43, 1, 33, 9, 41], [51, 19, 59, 27, 49, 17, 57, 25],
    [15, 47, 7, 39, 13, 45, 5, 37], [63, 31, 55, 23, 61, 29, 53, 21]], dtype=np.float32)


def smooth(a, b, x):
    t = min(1.0, max(0.0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


class Camera:
    def __init__(self, eye, target, focal, w, h, cx=0.5, cy=0.5):
        self.eye = np.array(eye, float)
        f = np.array(target, float) - self.eye
        f /= np.linalg.norm(f)
        r = np.cross(f, [0, 0, 1.0]); r /= np.linalg.norm(r)
        u = np.cross(r, f)
        self.f, self.r, self.u = f, r, u
        self.focal, self.w, self.h, self.cx, self.cy = focal, w, h, cx, cy

    def project(self, p):
        d = np.array(p, float) - self.eye
        z = max(0.05, float(d @ self.f))
        x = float(d @ self.r) / z * self.focal
        y = float(d @ self.u) / z * self.focal
        return (self.w * self.cx + x * self.w, self.h * self.cy - y * self.w)


def sheet_pts(cam, c, ang, sw, sl, z, rect=(0, 0, 1, 1)):
    """Project a rectangle given in sheet-local uv (0..1) to screen."""
    ca, sa = math.cos(ang), math.sin(ang)
    out = []
    u0, v0, u1, v1 = rect
    for u, v in ((u0, v0), (u1, v0), (u1, v1), (u0, v1)):
        lx, ly = (u - 0.5) * sw, (v - 0.5) * sl
        out.append(cam.project((c[0] + lx * ca - ly * sa, c[1] + lx * sa + ly * ca, z)))
    return out


def draw_sheet(img, cam, c, ang, tone, layout, rnd, sw=1.0, sl=1.414, z=0.0, shadow=0.5, off=(0.10, -0.12)):
    w, h = img.size
    # soft contact shadow
    sh = Image.new("L", (w, h), 0)
    ImageDraw.Draw(sh).polygon(sheet_pts(cam, (c[0] + off[0], c[1] + off[1]), ang, sw, sl, z), fill=int(255 * shadow))
    sh = sh.filter(ImageFilter.GaussianBlur(7 * SS / 3))
    img.paste(Image.new("L", (w, h), 0), (0, 0), sh)
    d = ImageDraw.Draw(img)
    d.polygon(sheet_pts(cam, c, ang, sw, sl, z), fill=int(255 * tone))
    ink = lambda k: int(255 * tone * k)
    R = lambda r, k: d.polygon(sheet_pts(cam, c, ang, sw, sl, z, r), fill=ink(k))
    if layout == "form":  # the standard, redesigned sheet: title, rows, check column
        R((0.10, 0.07, 0.52, 0.105), 0.18)
        for i in range(6):
            v = 0.20 + i * 0.085
            R((0.10, v, 0.74, v + 0.016), 0.55)
            R((0.82, v - 0.012, 0.90, v + 0.030), 0.22)
        R((0.10, 0.76, 0.90, 0.765), 0.45)
        R((0.10, 0.82, 0.42, 0.90), 0.18)
    elif layout == "text":
        R((0.10, 0.07, 0.10 + rnd.uniform(0.3, 0.6), 0.10), 0.3)
        v = 0.18
        while v < 0.9:
            R((0.10, v, rnd.uniform(0.55, 0.92), v + 0.014), 0.6)
            v += rnd.choice((0.05, 0.05, 0.05, 0.11))
    elif layout == "table":
        R((0.10, 0.07, 0.45, 0.10), 0.3)
        for i in range(9):
            v = 0.18 + i * 0.075
            R((0.10, v, 0.90, v + 0.008), 0.6)
        for u in (0.10, 0.34, 0.58, 0.895):
            R((u, 0.18, u + 0.008, 0.788), 0.6)
        R((0.36, 0.34, 0.56, 0.40), 0.35); R((0.60, 0.565, 0.88, 0.625), 0.35)


def dither(gray, gamma=1.0, seed=3):
    g = np.clip(gray, 0, 1) ** gamma
    h, w = g.shape
    # a little grain in the faintest tones, so the print thins out instead of stopping on a hard line
    g = g + (np.random.default_rng(seed).random((h, w), dtype=np.float32) - 0.5) * 0.03 * ((g > 0.006) & (g < 0.10))
    thr = (np.tile(BAYER8, (h // 8 + 1, w // 8 + 1))[:h, :w] + 0.5) / 64.0
    return g > thr


def save_bits(bits, path, rgb=(255, 255, 255)):
    h, w = bits.shape
    out = np.zeros((h, w, 4), np.uint8)
    out[..., 0], out[..., 1], out[..., 2] = rgb
    out[..., 3] = np.where(bits, 255, 0)
    Image.fromarray(out).save(path, optimize=True)


def outline(img, pts, tone):
    ImageDraw.Draw(img).line(pts + [pts[0]], fill=int(255 * tone), width=SS)


# Mid widths (992-1183px): the hero is too narrow for the wide print beside the text, so the run comes down more
# steeply and the print is a window onto the wide scene at the same scale. The sheets stay hero-sized.
MID_W, MID_H = 320, 310          # cells; shown at 640 x 620 CSS px
MID_ORIGIN = (105, 70)           # window origin inside the 480 x 380 wide scene, in cells
MID_FAR_X = -1.2                 # far end of the path moves right, which makes the run steeper


def casework(W=480, H=380, seed=7, narrow=False, mid=False):
    """Hero. Loose case papers (far, top left) come into one registered run and end in one clear sheet (near, bottom right)."""
    rnd = random.Random(seed)
    w, h = W * SS, H * SS
    img = Image.new("L", (w, h), 22)  # faint table tone
    cam = Camera(eye=(2.2, -7.4, 9.6), target=(0.2, 1.3, 0), focal=1.02, w=w, h=h, cx=0.5, cy=0.61 if narrow else 0.5)
    if mid:  # project as for the 480 x 380 scene, then shift so the window lands on this canvas
        ox, oy = MID_ORIGIN
        cam = Camera(eye=(2.2, -7.4, 9.6), target=(0.2, 1.3, 0), focal=1.02, w=480 * SS, h=380 * SS, cx=0.5 - ox / 480, cy=0.5 - oy / 380)
    P0, P1 = np.array([MID_FAR_X if mid else -5.2, 8.4]), np.array([3.3, -2.3])
    path = P1 - P0
    base = math.atan2(path[1], path[0]) - math.pi / 2   # header edge faces the far end
    SW, SL = 2.2, 3.1
    loose, run = 13, 7
    back = -path / np.linalg.norm(path) * 0.30   # the run casts its shadow back onto the sheet below
    # loose papers: scattered round the far end of the path
    for i in range(loose):
        t = 0.02 + 0.40 * i / (loose - 1)
        c = P0 + path * t + np.array([rnd.uniform(-2.6, 2.6), rnd.uniform(-1.7, 1.7)])
        ang = base + rnd.uniform(-1.3, 1.3)
        draw_sheet(img, cam, c, ang, 0.58 + 0.40 * rnd.random(), rnd.choice(("text", "text", "table", "blank")), rnd,
                   sw=SW * rnd.uniform(0.8, 1.0), sl=SL * rnd.uniform(0.8, 1.0), shadow=0.55)
    # the run: same sheet, same spacing, same angle
    for i in range(run):
        t = 0.47 + 0.53 * i / (run - 1)
        c = P0 + path * t
        last = i == run - 1
        draw_sheet(img, cam, c, base, 1.0 if last else (0.84, 0.95)[i % 2], "form", rnd, sw=SW, sl=SL, shadow=0.85, off=(back[0], back[1]))
        outline(img, sheet_pts(cam, c, base, SW, SL, 0.0), 0.45)
    g = np.asarray(img.resize((W, H), Image.LANCZOS), np.float32) / 255.0
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    x, y = xx / W, yy / H
    light = np.clip(0.42 + 0.50 * x + 0.34 * y, 0, 1.08)          # brightest at the clear sheet
    left = np.clip((x - 0.21) / 0.34, 0, 1) ** 1.6                  # dissolves into solid ink on the text side
    left = left * np.clip(y / 0.08, 0, 1)                           # soft top edge, so the print can sit below the top of a taller hero
    if mid:
        light = np.clip(0.42 + 0.50 * (xx + ox) / 480 + 0.34 * (yy + oy) / 380, 0, 1.08)   # same light as the wide scene
        left = np.clip((x - (0.20 + 0.25 * y)) / 0.12, 0, 1) ** 1.6                          # the text side follows the run down and to the right
        left = left * np.clip(y / 0.07, 0, 1)                                                # soft top edge
    if narrow:  # small screens: the print is a band above the text, so it dissolves downward instead
        left = np.clip(1 - np.clip((y - 0.52) / 0.42, 0, 1) ** 1.1, 0, 1)
    return dither(g * light * left, gamma=1.05)


def handover(W=240, H=280, seed=5):
    """What you get. One squared stack with index tabs: the pack your team takes over."""
    rnd = random.Random(seed)
    w, h = W * SS, H * SS
    img = Image.new("L", (w, h), 22)
    cam = Camera(eye=(3.2, -5.2, 5.4), target=(0.15, 0.0, 0.35), focal=2.3, w=w, h=h, cx=0.5, cy=0.5)
    N = 30
    for i in range(N):
        z = i * 0.03
        last = i == N - 1
        if i % 7 == 3 and not last:  # index tab on the long edge
            k = (i // 7) % 4
            ImageDraw.Draw(img).polygon(sheet_pts(cam, (0, 0), 0.0, 1.414, 2.0, z, (1.0, 0.12 + 0.2 * k, 1.09, 0.28 + 0.2 * k)), fill=238)
        draw_sheet(img, cam, (0.0, 0.0), 0.0, 1.0 if last else (0.62 if i % 2 else 0.90),
                   "form" if last else "blank", rnd, sw=1.414, sl=2.0, z=z, shadow=0.0 if i else 0.8)
    outline(img, sheet_pts(cam, (0, 0), 0.0, 1.414, 2.0, (N - 1) * 0.03), 0.5)
    g = np.asarray(img.resize((W, H), Image.LANCZOS), np.float32) / 255.0
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    light = np.clip(0.55 + 0.45 * (xx / W) + 0.12 * (1 - yy / H), 0, 1.05)
    return dither(g * light, gamma=1.0)


if __name__ == "__main__":
    out = sys.argv[1]
    cw = casework()
    save_bits(cw, f"{out}/casework-on-cobalt.png", (255, 255, 255))      # light dots; ground is the cobalt panel
    save_bits(casework(W=210, H=135, narrow=True), f"{out}/casework-on-cobalt-narrow.png", (255, 255, 255))
    save_bits(casework(W=MID_W, H=MID_H, mid=True), f"{out}/casework-on-cobalt-mid.png", (255, 255, 255))
    ho = handover()
    save_bits(ho, f"{out}/handover-on-cobalt.png", (255, 255, 255))
    # previews (not shipped)
    for name, bits, fg, bg in (("casework", cw, (214, 220, 250), (27, 46, 176)), ("handover", ho, (214, 220, 250), (27, 46, 176))):
        hh, ww = bits.shape
        rgb = np.where(bits[..., None], np.array(fg, np.uint8), np.array(bg, np.uint8)).astype(np.uint8)
        Image.fromarray(rgb).resize((ww * 2, hh * 2), Image.NEAREST).save(f"{out}/preview-{name}.png")
    print("ok", cw.shape, ho.shape)
