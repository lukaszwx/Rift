"""Gera apenas derivados WebP. Instalação opcional: python -m pip install Pillow.
Os PNGs aprovados permanecem intactos em public/images/scenes/originals.
"""
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1] / 'public/images/scenes'
for source in (root / 'originals').glob('*.png'):
    image = Image.open(source).convert('RGB')
    for width in (768, 1280, 1536):
        height = round(image.height * width / image.width)
        image.resize((width, height), Image.Resampling.LANCZOS).save(
            root / f'{source.stem}-{width}.webp', quality=84, method=6
        )
