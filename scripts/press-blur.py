"""Turns the raw page captures (qa/tmp/press-raw/{m,t,d}-{1..6}.png) into the intro's paper strip:
public/press/{m,t,d}/{1..6}.webp. Each is smeared vertically, as if racing through the press; page 1 runs past last
and slowest, so it is the sharpest, the rest get progressively stronger blur."""
from pathlib import Path
from PIL import Image, ImageFilter

RAW = Path('qa/tmp/press-raw')
OUT = Path('public/press')
WIDTH = {'m': 390, 't': 556, 'd': 960}
SMEAR = {1: 3, 2: 7, 3: 12, 4: 16, 5: 20, 6: 20}  # vertical smear, in output pixels

def smear(im: Image.Image, px: int) -> Image.Image:
    # Directional (vertical) motion blur: average copies shifted down the page.
    acc = im.copy()
    n = max(2, px // 2)
    for k in range(1, n):
        shifted = im.transform(im.size, Image.AFFINE, (1, 0, 0, 0, 1, -k * px / n), resample=Image.BILINEAR, fillcolor=im.getpixel((0, 0)))
        acc = Image.blend(acc, shifted, 1 / (k + 1))
    return acc.filter(ImageFilter.GaussianBlur(0.6))

for k, w in WIDTH.items():
    (OUT / k).mkdir(parents=True, exist_ok=True)
    for i in range(1, 7):
        src = Image.open(RAW / f'{k}-{i}.png').convert('RGB')
        h = round(src.height * w / src.width)
        im = smear(src.resize((w, h), Image.LANCZOS), SMEAR[i])
        dst = OUT / k / f'{i}.webp'
        im.save(dst, 'WEBP', quality=58, method=6)
        print(dst, f'{dst.stat().st_size // 1024} KB')
