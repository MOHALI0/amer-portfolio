"""Prepare and optimize all architectural renders and drawings for web and PDF."""

import io
import json
import os
import re
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
import pypdf.filters
import pypdf.generic._image_xobject as ix

pypdf.filters.ZLIB_MAX_OUTPUT_LENGTH = 0
ix.ZLIB_MAX_OUTPUT_LENGTH = 0
ix.get_configuration = lambda: type("Cfg", (), {"image_maximum_buffer_size": 10**10})()

from pypdf import PdfReader

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCHOOL_DIR = os.path.join(ROOT, "first_project_school")
CONF_DIR = os.path.join(ROOT, "second_project_conference_center")
OUT_SCHOOL = os.path.join(ROOT, "public", "images", "school")
OUT_CONF = os.path.join(ROOT, "public", "images", "conference")

os.makedirs(OUT_SCHOOL, exist_ok=True)
os.makedirs(OUT_CONF, exist_ok=True)

manifest = {"school": {}, "conference": {}}


def save_image(im: Image.Image, out_path: str, max_w: int = 2400, quality: int = 92, bg=(245, 245, 245)):
    """Resize down if wider than max_w preserving aspect ratio, convert RGBA->RGB when saving JPG."""
    w, h = im.size
    if w > max_w:
        ratio = max_w / float(w)
        im = im.resize((max_w, int(round(h * ratio))), Image.Resampling.LANCZOS)
    ext = os.path.splitext(out_path)[1].lower()
    if ext in (".jpg", ".jpeg"):
        if im.mode in ("RGBA", "LA"):
            canvas = Image.new("RGB", im.size, bg)
            canvas.paste(im, mask=im.split()[-1])
            im = canvas
        elif im.mode != "RGB":
            im = im.convert("RGB")
        im.save(out_path, quality=quality, optimize=True)
    else:
        im.save(out_path, optimize=True)
    return im.size


def auto_trim_white(im: Image.Image, pad: int = 24, thresh: int = 246) -> Image.Image:
    """Trim uniform near-white margins cleanly while keeping padding."""
    rgb = im.convert("RGB")
    # Convert to grayscale and find non-white pixels
    gray = rgb.convert("L")
    mask = gray.point(lambda p: 255 if p < thresh else 0)
    bbox = mask.getbbox()
    if not bbox:
        return im
    x0, y0, x1, y1 = bbox
    x0 = max(0, x0 - pad)
    y0 = max(0, y0 - pad)
    x1 = min(im.width, x1 + pad)
    y1 = min(im.height, y1 + pad)
    return im.crop((x0, y0, x1, y1))


print("1. Copying School 3D renders...")
for i in range(1, 13):
    src = os.path.join(SCHOOL_DIR, f"photo_{i}_2026-12-02_23-42-04.jpg")
    dst_name = f"render-{i:02d}.jpg"
    with Image.open(src) as im:
        sz = save_image(im, os.path.join(OUT_SCHOOL, dst_name), max_w=1920, quality=92)
        manifest["school"][dst_name] = {"width": sz[0], "height": sz[1], "source": os.path.basename(src)}

print("2. Extracting School architectural drawings from البوستر.pdf...")
r1 = PdfReader(os.path.join(SCHOOL_DIR, "البوستر.pdf"))
poster_bytes = r1.pages[0].images[0].data
with Image.open(io.BytesIO(poster_bytes)) as poster_raw:
    poster = poster_raw.convert("RGB")
    # Clean copy for ground floor without top-left site context overlap
    gf_crop = poster.crop((80, 5915, 8555, 9365))
    # Erase the site-context inset region (x < 2540, y < 1015 in gf_crop coords) with pure white
    from PIL import ImageDraw
    ImageDraw.Draw(gf_crop).rectangle([0, 0, 2540, 1020], fill=(255, 255, 255))
    gf_crop = auto_trim_white(gf_crop, pad=28, thresh=248)
    sz = save_image(gf_crop, os.path.join(OUT_SCHOOL, "drawing-ground-floor.jpg"), max_w=2600, quality=93)
    manifest["school"]["drawing-ground-floor.jpg"] = {"width": sz[0], "height": sz[1], "source": "البوستر.pdf"}
    print(f"  saved drawing-ground-floor.jpg: {sz}")

    # Clean elevation-north crop without stray upper section tail
    el_n = poster.crop((140, 9710, 8500, 10112))
    ImageDraw.Draw(el_n).rectangle([4750, 0, 5050, 50], fill=(255, 255, 255))
    el_n = auto_trim_white(el_n, pad=24, thresh=248)
    sz = save_image(el_n, os.path.join(OUT_SCHOOL, "drawing-elevation-north.jpg"), max_w=2600, quality=93)
    manifest["school"]["drawing-elevation-north.jpg"] = {"width": sz[0], "height": sz[1], "source": "البوستر.pdf"}
    print(f"  saved drawing-elevation-north.jpg: {sz}")

    # Exact crops verified from school_grid_check.jpg (8640 x 14400)
    school_crops = {
        "drawing-site-context.jpg": ((45, 5860, 2565, 6870), False),
        "drawing-site-plan.jpg": ((2730, 2345, 8565, 5055), False),
        "drawing-section-aa.jpg": ((490, 10430, 8170, 10893), True),
        "drawing-elevation-side.jpg": ((960, 11215, 4530, 11673), True),
        "drawing-section-bb.jpg": ((4910, 11215, 8170, 11673), True),
    }
    for fname, (box, trim) in school_crops.items():
        crop = poster.crop(box)
        if trim:
            crop = auto_trim_white(crop, pad=28, thresh=248)
        sz = save_image(crop, os.path.join(OUT_SCHOOL, fname), max_w=2600, quality=93)
        manifest["school"][fname] = {"width": sz[0], "height": sz[1], "source": "البوستر.pdf"}
        print(f"  saved {fname}: {sz}")

print("3. Optimizing Conference Center 4K renders...")
for i in range(2, 10):
    src = os.path.join(CONF_DIR, f"Image{i}.png")
    dst_name = f"render-{i:02d}.jpg"
    with Image.open(src) as im:
        sz = save_image(im, os.path.join(OUT_CONF, dst_name), max_w=2400, quality=91)
        manifest["conference"][dst_name] = {"width": sz[0], "height": sz[1], "source": os.path.basename(src)}
        print(f"  saved {dst_name}: {sz}")

print("4. Extracting Conference Center CAD drawings & diagrams from 15.pdf...")
r2 = PdfReader(os.path.join(CONF_DIR, "15.pdf"))
conf_imgs = {}
for img in r2.pages[0].images:
    conf_imgs[img.name] = Image.open(io.BytesIO(img.data))

# Map exact clean drawings from 15.pdf:
# x44/x56 = Section A-A; x89 = Section B-B; x59 = Massing Steps; x65 = Site Context;
# x68 = Sun Path; x95 = Ground Floor 1:200; x104 = Site Plan 1:400;
# x116 = Elevation North (transparent); x119 = Elevation East (transparent); x143 = Axonometric
# Note: image names in pypdf are like 'x56.png'
with conf_imgs["x59.png"] as im:
    # Crop bottom whitespace below text
    crop = auto_trim_white(im.crop((0, 0, im.width, 670)), pad=24, thresh=248)
    sz = save_image(crop, os.path.join(OUT_CONF, "diagram-massing.png"), max_w=2200)
    manifest["conference"]["diagram-massing.png"] = {"width": sz[0], "height": sz[1], "source": "15.pdf"}

with conf_imgs["x65.png"] as im:
    # Clean crop of Site Context map + coordinates + globe (excluding garbled 'Context Response' AI text below y=618)
    crop = im.crop((10, 65, im.width - 10, 616))
    sz = save_image(crop, os.path.join(OUT_CONF, "diagram-site-context.png"), max_w=1200)
    manifest["conference"]["diagram-site-context.png"] = {"width": sz[0], "height": sz[1], "source": "15.pdf"}

with conf_imgs["x68.png"] as im:
    crop = auto_trim_white(im, pad=18, thresh=248)
    sz = save_image(crop, os.path.join(OUT_CONF, "diagram-sun-path.png"), max_w=800)
    manifest["conference"]["diagram-sun-path.png"] = {"width": sz[0], "height": sz[1], "source": "15.pdf"}

with conf_imgs["x95.png"] as im:
    crop = auto_trim_white(im, pad=24, thresh=248)
    sz = save_image(crop, os.path.join(OUT_CONF, "drawing-ground-floor.png"), max_w=2400)
    manifest["conference"]["drawing-ground-floor.png"] = {"width": sz[0], "height": sz[1], "source": "15.pdf"}

with conf_imgs["x104.png"] as im:
    sz = save_image(im, os.path.join(OUT_CONF, "drawing-site-plan.png"), max_w=2000)
    manifest["conference"]["drawing-site-plan.png"] = {"width": sz[0], "height": sz[1], "source": "15.pdf"}

with conf_imgs["x56.png"] as im:
    sz = save_image(im, os.path.join(OUT_CONF, "drawing-section-aa.png"), max_w=2200)
    manifest["conference"]["drawing-section-aa.png"] = {"width": sz[0], "height": sz[1], "source": "15.pdf"}

with conf_imgs["x89.png"] as im:
    sz = save_image(im, os.path.join(OUT_CONF, "drawing-section-bb.png"), max_w=2400)
    manifest["conference"]["drawing-section-bb.png"] = {"width": sz[0], "height": sz[1], "source": "15.pdf"}

with conf_imgs["x116.png"] as im:
    # Flatten transparent elevation onto gallery white/alabaster or preserve clean alpha PNG
    sz = save_image(im, os.path.join(OUT_CONF, "drawing-elevation-north.png"), max_w=2400)
    manifest["conference"]["drawing-elevation-north.png"] = {"width": sz[0], "height": sz[1], "source": "15.pdf"}

with conf_imgs["x119.png"] as im:
    sz = save_image(im, os.path.join(OUT_CONF, "drawing-elevation-east.png"), max_w=2200)
    manifest["conference"]["drawing-elevation-east.png"] = {"width": sz[0], "height": sz[1], "source": "15.pdf"}

with conf_imgs["x143.png"] as im:
    crop = auto_trim_white(im, pad=20, thresh=248)
    sz = save_image(crop, os.path.join(OUT_CONF, "diagram-axonometric.png"), max_w=1800)
    manifest["conference"]["diagram-axonometric.png"] = {"width": sz[0], "height": sz[1], "source": "15.pdf"}

with open(os.path.join(ROOT, "public", "images", "manifest.json"), "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2)

print("Asset preparation complete!")
