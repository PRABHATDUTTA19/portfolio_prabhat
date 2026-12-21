"""Bake a Prabhat-branded CRT desktop still (replaces Kayzee bake)."""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path

W, H = 1024, 768
im = Image.new("RGB", (W, H), (90, 160, 232))
d = ImageDraw.Draw(im)
for y in range(520):
    t = y / 520
    r = int(90 + (197 - 90) * t)
    g = int(160 + (223 - 160) * t)
    b = int(232 + (245 - 232) * t)
    d.line([(0, y), (W, y)], fill=(r, g, b))
d.polygon([(0, 520), (420, 430), (W, 500), (W, H), (0, H)], fill=(63, 154, 46))
d.polygon([(0, 580), (500, 500), (W, 560), (W, H), (0, H)], fill=(88, 176, 58))
d.rectangle([0, 728, W, H], fill=(37, 95, 220))
d.rounded_rectangle([0, 730, 92, 766], radius=14, fill=(60, 160, 60))
try:
    font = ImageFont.truetype("arial.ttf", 18)
    fontb = ImageFont.truetype("arialbd.ttf", 13)
    fonts = ImageFont.truetype("arial.ttf", 12)
except OSError:
    font = fontb = fonts = ImageFont.load_default()
d.text((28, 742), "start", fill="white", font=font)
wx, wy, ww, wh = 272, 180, 480, 260
d.rounded_rectangle([wx, wy, wx + ww, wy + wh], radius=8, fill=(11, 81, 217))
d.rectangle([wx + 4, wy + 30, wx + ww - 4, wy + wh - 4], fill=(236, 233, 216))
d.text((wx + 12, wy + 8), "Welcome to Prabhat XP", fill="white", font=fontb)
d.text((wx + 70, wy + 60), "Hi, I'm Prabhat — software development, AI automation", fill="black", font=fonts)
d.text((wx + 70, wy + 80), "and data engineering. Want to see my resume?", fill="black", font=fonts)
d.text((wx + 70, wy + 120), 'Prabhat Dutta ("Prabhat")', fill="black", font=fontb)
d.text((wx + 70, wy + 140), "Software Developer · AI & Automation · Data Engineering", fill="black", font=fonts)
out = Path(__file__).resolve().parents[1] / "site" / "room" / "desktop.jpg"
im.save(out, quality=90, optimize=True)
print("wrote", out)
