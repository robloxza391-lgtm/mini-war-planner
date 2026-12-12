"""Regenerate the project's original building illustrations (Python 3 + Pillow)."""
import json
import random
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
SIZE = 96
SCALE = 3
PALETTES = {
    "Military": ((105, 163, 159), (255, 195, 106)),
    "Factories": ((200, 140, 89), (254, 226, 151)),
    "Houses": ((101, 156, 206), (255, 211, 157)),
    "Winter": ((134, 183, 217), (213, 250, 255)),
    "Statues": ((178, 149, 101), (252, 227, 156)),
    "Special": ((112, 166, 120), (242, 217, 134)),
    "BlackMarket": ((166, 132, 199), (251, 177, 144)),
}
INK = (33, 48, 65)
GLASS = (144, 220, 237)
GREEN = (111, 187, 131)


def shade(color, factor):
    return tuple(min(255, round(channel * factor)) for channel in color)


class Scene:
    def __init__(self):
        self.image = Image.new("RGBA", (SIZE * SCALE, SIZE * SCALE))
        self.draw = ImageDraw.Draw(self.image)

    @staticmethod
    def point(p):
        x, y, z = p
        return (round((48 + (x - y) * 2.45) * SCALE),
                round((65 + (x + y) * 1.24 - z * 2.48) * SCALE))

    def face(self, points, fill, outline=None):
        self.draw.polygon([self.point(p) for p in points], fill=fill, outline=outline)

    def line(self, points, color, width=1.5):
        self.draw.line([self.point(p) for p in points], fill=color, width=round(width * SCALE))

    def dot(self, point, radius, color):
        x, y = self.point(point)
        r = radius * SCALE
        self.draw.ellipse((x - r, y - r, x + r, y + r), fill=color)

    def box(self, x, y, width, depth, height, color, z=0):
        right, front, top = x + width, y + depth, z + height
        self.face([(x, front, z), (right, front, z), (right, front, top), (x, front, top)],
                  shade(color, .68), INK)
        self.face([(right, y, z), (right, front, z), (right, front, top), (right, y, top)],
                  shade(color, .84), INK)
        self.face([(x, y, top), (right, y, top), (right, front, top), (x, front, top)],
                  shade(color, 1.16), INK)

    def building(self, x, y, width, depth, height, color, accent, roof="flat"):
        self.box(x, y, width, depth, height, color)
        right, front = x + width, y + depth
        if roof == "gable":
            ridge = x + width / 2
            self.face([(x, front, height), (right, front, height), (ridge, front, height + 3)],
                      shade(accent, .85), INK)
            self.face([(ridge, y, height + 3), (right, y, height),
                       (right, front, height), (ridge, front, height + 3)], accent, INK)
            self.face([(x, y, height), (ridge, y, height + 3),
                       (ridge, front, height + 3), (x, front, height)], shade(accent, 1.12), INK)
        else:
            self.box(x - .5, y - .5, width + 1, depth + 1, .7, color, height)
        for floor in range(2, height - 1, 3):
            self.line([(x + 1, front, floor), (right - 1, front, floor)], accent, 1.45)
            self.line([(right, y + 1, floor), (right, front - 1, floor)], shade(accent, .82), 1.25)
        self.line([(x + width / 2, front, .2), (x + width / 2, front, 2.6)], INK, 2.6)

    def tree(self, x, y, tall, winter):
        self.line([(x, y, 0), (x, y, tall)], (129, 89, 69), 3)
        color = (156, 204, 206) if winter else GREEN
        if winter or tall > 7:
            for z in [tall - 3, tall - 1, tall + 1]:
                a = 2.7 - (z - tall + 3) * .32
                self.face([(x - a, y, z), (x + a, y, z), (x, y, z + 4)], color, INK)
        else:
            self.dot((x, y, tall), 7, shade(color, .74))
            self.dot((x - .7, y, tall + 1.2), 5, color)

    def pad(self, color, accent):
        self.box(-6.5, -6.5, 13, 13, .8, color)
        for x in (-5.1, 5.1):
            for y in (-5.1, 5.1):
                self.dot((x, y, .9), 1.8, accent)
        for x in (-1.6, 1.6):
            self.line([(x, -2.6, .9), (x, 2.6, .9)], accent, 2.5)
        self.line([(-1.6, 0, .9), (1.6, 0, .9)], accent, 2.5)


def draw_building(entry):
    name = entry["name"].lower()
    category = entry["category"]
    rng = random.Random(f"mwp-original-v1:{entry['name']}")
    color, accent = PALETTES[category]
    if "alien" in name:
        color, accent = (120, 115, 184), (167, 246, 173)
    elif "anomaly" in name or "void" in name:
        color, accent = (142, 113, 185), (224, 172, 251)
    elif "prototype" in name:
        color, accent = (95, 119, 161), (137, 233, 239)
    color = tuple(max(0, min(255, component + rng.randrange(-18, 19))) for component in color)
    winter = category == "Winter" or any(word in name for word in ("snow", "winter", "ice", "christmas"))
    turf = (138, 175, 193) if winter else shade(color, .64)
    s = Scene()
    s.box(-8, -8, 16, 16, 1.5, turf, -1.5)
    s.line([(-7, 7, .2), (-4, 7, .2)], shade(accent, .83))
    s.line([(7, -7, .2), (7, -4, .2)], shade(accent, .83))

    if "statue" in name or "snowman" in name:
        s.box(-4, -4, 8, 8, 2, color)
        s.box(-2.8, -2.8, 5.6, 5.6, 1, color, 2)
        if "tank" in name:
            s.box(-3.5, -2.3, 7, 4.6, 1.5, accent, 3)
            s.box(-1.5, -1.5, 3, 3, 1.7, color, 4.5)
            s.line([(0, 0, 6), (4.8, 0, 6.4)], accent, 3)
        elif "helicopter" in name:
            s.line([(0, 0, 3), (0, 0, 7)], color, 3)
            s.box(-2.5, -1.4, 5, 2.8, 2, accent, 7)
            s.line([(-5, 0, 10), (5, 0, 10)], accent, 2.3)
        else:
            s.line([(-1.4, 0, 3), (-1, 0, 7), (0, 0, 9)], accent, 4)
            s.line([(1.4, 0, 3), (1, 0, 7), (0, 0, 9)], color, 4)
            s.line([(-2.8, .2, 7), (-1.3, 0, 9), (1.4, 0, 9), (2.7, 0, 11)], accent, 3)
            s.dot((0, 0, 11.6), 4, shade(accent, 1.05))
    elif "helipad" in name or "heli pad" in name or "transport pad" in name:
        s.pad(color, accent)
        if "prototype" in name or "advanced" in name:
            s.line([(-5.4, -3.2, 1), (-5.4, 3.2, 1)], accent, 1.8)
            s.line([(5.4, -3.2, 1), (5.4, 3.2, 1)], accent, 1.8)
    elif "farm" in name and "house" not in name:
        if "tree" in name:
            for x, y in [(-3, -3), (3, -3), (-3, 3), (3, 3)]:
                s.tree(x, y, rng.randint(4, 8), False)
        else:
            crop = (238, 158, 95) if "carrot" in name else (239, 209, 113)
            for x in range(-5, 6, 3):
                s.box(x, -6, 1.7, 12, 1.2, (147, 104, 76))
                for y in range(-5, 6, 3):
                    s.dot((x + .8, y, 2), 1.7, crop)
    elif any(word in name for word in ("cave", "gem mine", "drill")):
        s.face([(-6, 5, 0), (-5, -4, 0), (0, -2, 12), (5, 0, 8), (6, 5, 0)], color, INK)
        s.face([(-6, 5, 0), (0, -2, 12), (2, 5, 7), (6, 5, 0)], shade(color, .76), INK)
        s.face([(-3, 5.2, 0), (-2.5, 5.2, 3), (0, 5.2, 5), (2.5, 5.2, 3), (3, 5.2, 0)], INK)
        mineral = (114, 223, 242) if "diamond" in name else (175, 242, 146) if "uranium" in name else accent
        for x, y, z in [(-4, 4, 2), (2.8, 3, 4), (5, 4.5, 2)]:
            s.face([(x - .7, y, z), (x, y, z + 2.3), (x + .8, y, z),
                    (x, y, z - 1)], mineral, INK)
    elif category == "Houses":
        tall = any(word in name for word in ("tower", "skyscraper", "apartment", "hotel", "block"))
        if tall:
            height = rng.randint(11, 16)
            s.building(-4, -4, 8, 8, height, color, GLASS)
            s.box(-2.6, -2.6, 5, 5, 1.6, color, height + .6)
            s.line([(0, 0, height + 2), (0, 0, height + 4)], accent)
        else:
            s.tree(-3, -4, 5, False)
            s.building(-5, -3, rng.randint(8, 11), 9, rng.randint(4, 6), color, accent, "gable")
    elif any(word in name for word in ("communication", "research", "control center", "reflector", "radar")):
        s.building(-5, -5, 10, 10, 4, color, GLASS)
        s.line([(0, 0, 4), (0, 0, 11)], accent, 2.7)
        s.face([(-4, 0, 14), (3.4, 0, 11), (0, 2, 10), (-3, 2, 11)], accent, INK)
        s.line([(-1, 1, 12), (0, 0, 14)], GLASS, 2)
    elif any(word in name for word in ("generator", "reactor", "accelerator", "clon", "teleport", "facility")):
        s.box(-5, -5, 10, 10, 2, color)
        for x, y in [(-4, -4), (4, -4), (-4, 4), (4, 4)]:
            s.line([(x, y, 2), (x * .85, y * .85, rng.randint(7, 10))], color, 4)
        s.dot((0, 0, 7.8), 11, shade(accent, .54))
        s.dot((0, 0, 8.3), 8, accent)
        s.dot((-1, 0, 9.2), 3, (239, 249, 246))
    elif any(word in name for word in ("rocket", "missile", "warhead")) and "hangar" not in name:
        s.box(-5, -5, 10, 10, 2, color)
        s.box(-1.4, -1.4, 2.8, 2.8, 10, accent, 2)
        s.face([(-1.4, 1.4, 12), (1.4, 1.4, 12), (0, 0, 16)], color, INK)
        s.face([(1.4, -1.4, 12), (1.4, 1.4, 12), (0, 0, 16)], shade(color, 1.24), INK)
        s.line([(5, 3, 2), (5, 3, 9)], color, 3)
    elif "tower" in name or "windmill" in name or "oil rig" in name:
        s.box(-4, -4, 8, 8, 1.3, color)
        for x, y in [(-3, -3), (3, -3), (-3, 3), (3, 3)]:
            s.line([(x, y, 1.4), (x * .58, y * .58, 12)], color, 3)
        s.box(-2.5, -2.5, 5, 5, 2.7, color, 11)
        if "windmill" in name:
            for dx, dz in [(-3, 5), (3, -5), (4, 3), (-4, -3)]:
                s.line([(0, 3, 12), (dx, 3, 12 + dz)], accent, 3.2)
        else:
            s.line([(-1.8, 2.5, 12.5), (1.8, 2.5, 12.5)], accent, 2)
    elif any(word in name for word in ("hangar", "air base", "airfield", "starport", "silo")):
        s.building(-6, -5, 12, 10, rng.randint(4, 6), color, accent, "gable")
        s.face([(-4, 5.1, .2), (4, 5.1, .2), (4, 5.1, 3), (-4, 5.1, 3)], INK)
        s.line([(-3, 6, .2), (-3, 7.5, .2)], accent)
        s.line([(3, 6, .2), (3, 7.5, .2)], accent)
    elif name in {"grass", "snow", "ice", "water", "rocks"}:
        if name == "rocks":
            for x, y, h in [(-3, -2, 4), (3, 1, 3), (-2, 4, 2)]:
                s.face([(x-2, y, 0), (x, y, h), (x+3, y, 0)], shade(color, .8+h/12), INK)
        else:
            tile = {"water": (82, 162, 200), "ice": GLASS, "snow": (220, 237, 244), "grass": GREEN}[name]
            s.box(-7, -7, 14, 14, .3, tile)
            for x, y in [(-5, -2), (-1, 4), (3, -4), (4, 2)]:
                s.line([(x, y, .4), (x+2, y, .4)], shade(tile, .72), 1.4)
    elif "road" in name or "intersection" in name or "parking" in name or "roundabout" in name or "sidewalk" in name:
        s.box(-7, -7, 14, 14, .2, (82, 101, 118))
        if "roundabout" in name:
            s.box(-3, -3, 6, 6, .7, GREEN)
        elif "parking" in name:
            for x in [-5, -2, 1, 4]:
                s.line([(x, 1, .4), (x, 6, .4)], accent)
            if "full" in name:
                s.box(-4.5, 2, 2, 3, 1.4, accent)
                s.box(1.5, 2, 2, 3, 1.4, GLASS)
        else:
            for x in [-6, -2, 2]:
                s.line([(x, 0, .4), (x+2, 0, .4)], accent)
            if "intersection" in name or "curve" in name:
                s.line([(0, 0, .4), (0, 6, .4)], accent)
    elif "tree" in name or "flowers" in name:
        if "flowers" in name:
            for x, y in [(-3, 2), (0, -2), (3, 3)]:
                s.line([(x, y, 0), (x, y, 3)], GREEN, 2)
                s.dot((x, y, 3), 4, rng.choice([accent, (244, 139, 165), GLASS]))
        else:
            s.tree(0, 0, 9 if "pine" in name else 6, winter or "pine" in name)
    elif "wall" in name or "gate" in name:
        for x in [-6, 3]:
            s.box(x, -2, 3, 4, 6, color)
        if "gate" in name:
            s.box(-3, -2, 6, 4, 1.6, accent, 4.4)
        else:
            s.box(-3, -2, 6, 4, 4.5, color)
    elif name in {"lamp", "street lamp", "traffic lights", "flag pole", "billboard", "candy cane"}:
        s.box(-2, -2, 4, 4, 1, color)
        s.line([(0, 0, 1), (0, 0, 12)], shade(color, 1.15), 3)
        if "flag" in name or "billboard" in name:
            s.face([(0, 0, 13), (6, 0, 13), (6, 0, 8), (0, 0, 8)], accent, INK)
        elif name == "traffic lights":
            s.box(-1.2, -1, 2.4, 2, 5, INK, 7)
            for z, light in [(11, (255, 114, 106)), (9.5, accent), (8, GREEN)]:
                s.dot((0, 1.2, z), 1.45, light)
        else:
            s.line([(0, 0, 12), (2.8, 0, 12)], accent, 3)
            s.dot((2.8, 0, 11.4), 2.6, accent)
    elif name == "ferris wheel":
        s.line([(-3, 0, 0), (0, 0, 9), (3, 0, 0)], color, 4)
        s.dot((0, 0, 9.5), 14, accent)
        s.dot((0, 0, 9.5), 10, INK)
        s.dot((0, 0, 9.5), 4, color)
        s.line([(-4.5, 0, 9.5), (4.5, 0, 9.5)], accent, 1.7)
        s.line([(0, 0, 4.4), (0, 0, 14.6)], accent, 1.7)
    elif name == "fountain":
        s.box(-5, -5, 10, 10, 1.1, color)
        s.box(-4, -4, 8, 8, .3, GLASS, 1.1)
        s.line([(0, 0, 1.5), (0, 0, 7)], GLASS, 3)
        s.line([(-3, 0, 3), (-2, 0, 5.5), (0, 0, 7), (2, 0, 5.5), (3, 0, 3)], GLASS, 1.4)
    elif "tank" in name or any(word in name for word in ("cannon", "mortar", "artillery")) or name == "car":
        s.box(-5, -3.2, 10, 6.4, 2, INK)
        s.box(-4.4, -2.6, 8.8, 5.2, 2.4, color, 1.7)
        s.box(-2, -1.7, 4, 3.4, 2.2, color if name != "car" else GLASS, 4.1)
        if name != "car":
            s.line([(0, 0, 6), (6, 0, 7)], accent, 3.6)
    else:
        height = rng.randint(4, 9)
        s.building(-5.5, -5, 11, 10, height, color, accent)
        if category == "Factories" or "workshop" in name or "factory" in name:
            s.box(-3.5, -2.5, 2, 2, 4.4, color, height)
            s.box(.5, -2.5, 2, 2, 2.8, shade(color, .85), height)
        else:
            s.box(-2.5, -2.5, 5, 5, 1.6, shade(color, .84), height + .5)
            s.dot((0, 0, height + 2.2), 2.6, accent)

    return s.image.resize((SIZE, SIZE), Image.Resampling.LANCZOS)


def main():
    source = """
const fs = require('node:fs'), vm = require('node:vm');
const records = vm.runInNewContext(fs.readFileSync('catalog.js', 'utf8') + ';catalog');
console.log(JSON.stringify(records.map(({name, category}) => ({name, category}))));
"""
    entries = json.loads(subprocess.check_output(["node", "-e", source], cwd=ROOT, text=True))
    output = ROOT / "artwork"
    output.mkdir(exist_ok=True)
    for index, entry in enumerate(entries):
        draw_building(entry).save(output / f"{index}.webp", quality=86, method=6)
    print(f"Drew {len(entries)} original building illustrations.")


if __name__ == "__main__":
    main()
