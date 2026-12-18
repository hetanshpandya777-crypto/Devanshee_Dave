"""Slice a tall full-page screenshot into viewable chunks: python qa/slice.py qa/r2-375-full.png 1500"""
import sys
from PIL import Image
src, step = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 1400
im = Image.open(src); w, h = im.size
for i, y in enumerate(range(0, h, step)):
    im.crop((0, y, w, min(y + step, h))).save(src.replace('-full.png', f'-part{i+1}.png'))
print(w, h, (h + step - 1) // step, 'parts')
