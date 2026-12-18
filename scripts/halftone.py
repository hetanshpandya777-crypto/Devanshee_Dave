"""Builds the newspaper halftone of the About portrait: public/img/portrait-halftone.{webp,png}
Run: python scripts/halftone.py  (source: the 4:5 crop used by scripts/portrait.py)"""
from PIL import Image, ImageDraw, ImageEnhance, ImageOps, ImageFilter
src = Image.open("source/photos/devanshee-original.jpg").convert("RGB").crop((268, 112, 652, 592))
g = ImageOps.grayscale(src)
g = ImageOps.autocontrast(g, cutoff=1)
g = g.point(lambda p: int(255 * (p / 255) ** 0.62))   # lift shadows so the face and jacket read
g = g.filter(ImageFilter.UnsharpMask(radius=2, percent=120, threshold=2))
S = 2                    # output scale (768 x 960)
cell = 3                 # source pixels per dot cell -> 6px dots at 2x
W, H = g.size[0] * S, g.size[1] * S
out = Image.new("L", (W * 2, H * 2), 242)   # draw at 2x and downsample for smooth dots
d = ImageDraw.Draw(out)
small = g.resize((g.size[0] // cell, g.size[1] // cell), Image.LANCZOS)
step = cell * S * 2
for y in range(small.size[1]):
    for x in range(small.size[0]):
        v = small.getpixel((x, y)) / 255.0
        r = (1 - v) ** 1.05 * step * 0.58
        cx = x * step + step / 2 + (step / 2 if y % 2 else 0)
        cy = y * step + step / 2
        if r > 0.4:
            d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=22)
out = out.resize((W, H), Image.LANCZOS)
# Two-colour newsprint: ink #161616 on paper #F2EFE9, saved as a 4-colour palette PNG (anti-aliased edges).
bw = out.point(lambda p: 0 if p < 96 else (1 if p < 160 else (2 if p < 215 else 3)))
pal = Image.new("P", (W, H)); pal.putdata(list(bw.getdata()))
ink, paper = (22, 22, 22), (242, 239, 233)
mix = lambda t: tuple(round(ink[i] + (paper[i] - ink[i]) * t) for i in range(3))
pal.putpalette([*mix(0), *mix(0.4), *mix(0.75), *mix(1)] + [0] * (256 - 4) * 3)
pal.save("public/img/portrait-halftone.png", optimize=True)
# Colour original at the same size, for the hover/tap lens
ImageEnhance.Brightness(src).enhance(1.08).resize((W, H), Image.LANCZOS).save("public/img/portrait-colour.webp", quality=80, method=6)
print("ok", W, H)
