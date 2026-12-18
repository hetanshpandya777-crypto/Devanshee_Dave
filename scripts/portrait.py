"""Crops and encodes the About portrait from source/photos/devanshee-original.jpg.
Run: python scripts/portrait.py   (outputs public/img/portrait-{w}.{avif,webp,jpg})"""
from PIL import Image, ImageEnhance, ImageOps
src = Image.open("source/photos/devanshee-original.jpg").convert("RGB")
src = ImageOps.exif_transpose(src)
# 4:5 crop: top of head to waist; keeps face, jacket and the embroidered rose; drops floor and shoes.
box = (268, 112, 652, 592)            # 384 x 480
img = src.crop(box)
# Gentle lift: the original is underexposed. Natural colour, no filter look.
img = ImageEnhance.Brightness(img).enhance(1.08)
img = ImageEnhance.Contrast(img).enhance(1.04)
for w in (384, 320):
    h = round(w * 5 / 4)
    out = img if w == img.width else img.resize((w, h), Image.LANCZOS)
    out.save(f"public/img/portrait-{w}.avif", quality=62)
    out.save(f"public/img/portrait-{w}.webp", quality=80, method=6)
    out.save(f"public/img/portrait-{w}.jpg", quality=82, optimize=True, progressive=True)
print("ok", img.size)
