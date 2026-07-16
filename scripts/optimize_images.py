"""Compress and resize site images for faster page loads."""
from __future__ import annotations

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
IMAGES = ROOT / "assets" / "images"

JPEG_QUALITY = 82
HERO_MAX_WIDTH = 1600
CARD_MAX_WIDTH = 900
PORTRAIT_MAX_WIDTH = 900
SERVICE_HERO_MAX_WIDTH = 1400
SMALL_MAX_WIDTH = 700
FAVICON_SIZE = 64

JPEG_TARGETS = {
    "hero-lavender.png": HERO_MAX_WIDTH,
    "lavender 5.png": CARD_MAX_WIDTH,
    "karin.png": PORTRAIT_MAX_WIDTH,
    "lavender-bud.png": SMALL_MAX_WIDTH,
    "EMDR.png": SERVICE_HERO_MAX_WIDTH,
    "hypnotherapy.png": SERVICE_HERO_MAX_WIDTH,
    "individual.png": SERVICE_HERO_MAX_WIDTH,
    "ketamine.png": SERVICE_HERO_MAX_WIDTH,
    "play_therapy.png": SERVICE_HERO_MAX_WIDTH,
    "trauma.png": SERVICE_HERO_MAX_WIDTH,
    "educational.png": SERVICE_HERO_MAX_WIDTH,
    "services_small.png": CARD_MAX_WIDTH,
    "sand.png": CARD_MAX_WIDTH,
    "sand1.png": CARD_MAX_WIDTH,
}

RESIZE_IN_PLACE = {
    "lavender 1.jpg": CARD_MAX_WIDTH,
    "lavender 2.jpg": CARD_MAX_WIDTH,
    "lavender 3.jpg": CARD_MAX_WIDTH,
    "lavender 4.jpg": CARD_MAX_WIDTH,
    "lavender 6.jpg": CARD_MAX_WIDTH,
    "lavender 7.jpg": CARD_MAX_WIDTH,
    "lavender 8.jpeg": CARD_MAX_WIDTH,
    "head.png": 1400,
    "logo.png": 320,
    "healthy-mind.png": SMALL_MAX_WIDTH,
    "minds.png": SMALL_MAX_WIDTH,
    "services1.png": SMALL_MAX_WIDTH,
    "sandplay_therapy.jpeg": SERVICE_HERO_MAX_WIDTH,
}


def resize_if_needed(image: Image.Image, max_width: int) -> Image.Image:
    if image.width <= max_width:
        return image
    ratio = max_width / image.width
    size = (max_width, max(1, round(image.height * ratio)))
    return image.resize(size, Image.Resampling.LANCZOS)


def save_jpeg(image: Image.Image, path: Path) -> None:
    rgb = image.convert("RGB")
    rgb.save(path, format="JPEG", quality=JPEG_QUALITY, optimize=True, progressive=True)


def save_optimized_png(image: Image.Image, path: Path) -> None:
    image.save(path, format="PNG", optimize=True)


def optimize_jpeg_in_place(path: Path, max_width: int) -> None:
    with Image.open(path) as image:
        resized = resize_if_needed(image, max_width)
        if path.suffix.lower() in {".jpg", ".jpeg"}:
            save_jpeg(resized, path)
        else:
            save_optimized_png(resized, path)


def convert_png_to_jpeg(path: Path, max_width: int) -> Path:
    jpeg_path = path.with_suffix(".jpg")
    with Image.open(path) as image:
        resized = resize_if_needed(image, max_width)
        save_jpeg(resized, jpeg_path)
    path.unlink()
    return jpeg_path


def optimize_favicon() -> None:
    source = IMAGES / "logo.png"
    target = IMAGES / "l1.png"
    if not source.exists():
        return
    with Image.open(source) as image:
        image = image.convert("RGBA")
        image.thumbnail((FAVICON_SIZE, FAVICON_SIZE), Image.Resampling.LANCZOS)
        save_optimized_png(image, target)


def main() -> None:
    converted: list[tuple[str, str]] = []

    for name, max_width in JPEG_TARGETS.items():
        path = IMAGES / name
        if not path.exists():
            continue
        jpeg_path = convert_png_to_jpeg(path, max_width)
        converted.append((name, jpeg_path.name))
        print(f"converted {name} -> {jpeg_path.name}")

    for name, max_width in RESIZE_IN_PLACE.items():
        path = IMAGES / name
        if not path.exists():
            continue
        optimize_jpeg_in_place(path, max_width)
        print(f"optimized {name}")

    optimize_favicon()
    print("optimized favicon l1.png")


if __name__ == "__main__":
    main()
