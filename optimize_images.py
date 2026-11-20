
from pathlib import Path
from PIL import Image, ImageOps

source_folder = Path("chamber/images")
output_folder = source_folder / "optimized"
output_folder.mkdir(exist_ok=True)

target_size = (410, 231)

for image_path in source_folder.iterdir():

    if image_path.is_dir():
        continue

    if image_path.suffix.lower() not in [".webp", ".jpg", ".jpeg", ".png"]:
        continue

    with Image.open(image_path) as img:

        mode = "RGBA" if "A" in img.getbands() else "RGB"
        img = img.convert(mode)

        optimized = ImageOps.fit(
            img,
            target_size,
            method=Image.Resampling.LANCZOS,
            centering=(0.5, 0.5)
        )

        output_path = output_folder / f"{image_path.stem}.webp"

        optimized.save(
            output_path,
            "WEBP",
            quality=80,
            method=6
        )

        print(f"Optimized: {image_path.name}")

print("All images processed!")
