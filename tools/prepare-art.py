"""Generate web-sized scene images and the separate layers of the existing MAR.tech 3D model."""
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from PIL import Image

root = Path(__file__).resolve().parents[1]
design = root.parent
sys.path.insert(0, str(design))
import render_pavilion as pavilion

output = root / 'public' / 'media'
output.mkdir(parents=True, exist_ok=True)
crop = (0, 96, 1320, 964)

def save_scene(source, name, region=crop):
    with Image.open(source) as image:
        image.crop(region).resize((1080, 710), Image.Resampling.LANCZOS).save(
            output / f'{name}.webp', quality=88, method=6
        )

for name in ('outline', 'hero', 'day', 'night', 'away', 'wire'):
    save_scene(design / 'assets' / f'{name}.webp', name)

with Image.open(design / 'assets' / 'interior.webp') as room:
    room.resize((864, 1296), Image.Resampling.LANCZOS).save(output / 'interior.webp', quality=85, method=6)
for name in ('brand-dark', 'brand-light'):
    with Image.open(design / 'assets' / f'{name}.png') as brand:
        brand.thumbnail((390, 90), Image.Resampling.LANCZOS)
        brand.save(output / f'{name}.png', optimize=True)

models = {label: pavilion.Model() for label in ('walls', 'roof', 'wiring')}
build = pavilion.build
roof = pavilion.roof
signals = pavilion.signals

def collect_roof(_model, *geometry):
    roof(models['roof'], *geometry)

def collect_signals(_model, state):
    signals(models['wiring'], state)

pavilion.roof = collect_roof
pavilion.signals = collect_signals
models['walls'] = build('wire')

with TemporaryDirectory(dir=root / 'tools') as scratch:
    pavilion.OUT = Path(scratch)
    for label, model in models.items():
        pavilion.build = lambda _state: model
        pavilion.render('wire')
        save_scene(pavilion.OUT / 'wire.webp', f'engineering-{label}', (0, 12, 1320, 954))

for name in ('day', 'night', 'away', 'engineering-plan', 'engineering-walls', 'engineering-roof', 'smart-living-room'):
    source = 'smart-living-room-1200' if name == 'smart-living-room' else name
    with Image.open(output / f'{source}.webp') as image:
        mobile_size = (640, round(image.height * 640 / image.width))
        image.resize(mobile_size, Image.Resampling.LANCZOS).save(
            output / f'{name}-640.webp', quality=81, method=6
        )

