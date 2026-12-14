"""Generate responsive WebP derivatives from the actual 1440 x 1000 demo captures."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'qa' / 'source-captures'
DEST = ROOT / 'public' / 'images'
DEST.mkdir(parents=True, exist_ok=True)
names = ['saas-hero', 'saas-demo', 'gym-hero', 'gym-programs', 'shoe-hero', 'shoe-colors', 'rail-hero']
for name in names:
    with Image.open(SOURCE / f'{name}.png') as original:
        assert original.size == (1440, 1000), (name, original.size)
        for width in [640, 960, 1440]:
            size = (width, round(width * 1000 / 1440))
            image = original.convert('RGB').resize(size, Image.Resampling.LANCZOS)
            destination = DEST / f'{name}-{width}.webp'
            image.save(destination, 'WEBP', quality=84, method=6)
            print(f'{destination.name}: {destination.stat().st_size:,} bytes')
