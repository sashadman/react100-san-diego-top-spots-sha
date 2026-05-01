from pathlib import Path
from PIL import Image

SOURCE_DIR = Path("src/assets/images/originals")
OUTPUT_DIR = Path("src/assets/images/slideshow")

TARGET_WIDTH = 1600
TARGET_HEIGHT = 900
TARGET_RATIO = TARGET_WIDTH / TARGET_HEIGHT

OUTPUT_DIR.mkdir(parents=True, exist_ok=True)


def crop_top_biased(image):
    width, height = image.size
    current_ratio = width / height

    if current_ratio > TARGET_RATIO:
        new_width = int(height * TARGET_RATIO)
        left = (width - new_width) // 2
        right = left + new_width
        top = 0
        bottom = height
    else:
        new_height = int(width / TARGET_RATIO)
        left = 0
        right = width
        top = 0
        bottom = new_height

    cropped = image.crop((left, top, right, bottom))
    return cropped.resize((TARGET_WIDTH, TARGET_HEIGHT), Image.LANCZOS)


for image_path in sorted(SOURCE_DIR.glob("*.jpg")):
    with Image.open(image_path) as image:
        image = image.convert("RGB")
        final_image = crop_top_biased(image)

        output_path = OUTPUT_DIR / image_path.name
        final_image.save(output_path, quality=90)

        print(f"Created {output_path}")