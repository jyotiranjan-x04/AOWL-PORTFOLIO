from PIL import Image
from collections import Counter
import sys

try:
    img = Image.open('public/aowl_logo.png').convert('RGB')
except Exception as e:
    print(f"Error opening image: {e}")
    sys.exit(1)

colors = img.getcolors(maxcolors=img.width * img.height)
colors = sorted(colors, reverse=True)

red_candidates = []
yellow_candidates = []

for count, (r, g, b) in colors:
    if r > 180 and g > 180 and b < 100:
        yellow_candidates.append((count, r, g, b))
    if r > 180 and g < 100 and b < 100:
        red_candidates.append((count, r, g, b))

def to_hex(r, g, b):
    return f"#{r:02x}{g:02x}{b:02x}".upper()

if yellow_candidates:
    _, r, g, b = yellow_candidates[0]
    print(f"Yellow: {to_hex(r, g, b)}")
else:
    print("Yellow: Not found")

if red_candidates:
    _, r, g, b = red_candidates[0]
    print(f"Red: {to_hex(r, g, b)}")
else:
    print("Red: Not found")
