"""RAM RUSH: pack the game's art and sound for the web, at the size they are actually seen (plan §7, step 10).

    pip install pillow      (and ffmpeg on the PATH, for the sound)
    python tests/tools/pack-web.py _minigame-plan/assets-master game/assets

The game draws into a 960x540 canvas: any detail finer than the size a picture is drawn at is lost there, yet
it was downloaded. So:
  - the parallax layers and the menu are stored at the height they are drawn (main.js reads their size);
  - the sprite sheets are stored at PACKED x their size (the largest any frame of theirs is drawn), and main.js
    scales them back up as they load, so the frame maps (*.json) and the code stay as they are. PACKED here
    must match config.js PACKED (a test checks it).
  - the sounds are re-encoded mono at 64 kbps (they are short synth sounds: nothing is heard to change).
The masters (the full-size files) are kept outside the repo, in the local _minigame-plan/assets-master.
"""
import pathlib, shutil, subprocess, sys
from PIL import Image

SRC, OUT = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
LAYERS = {'sky': 440, 'far': 190, 'mid': 250, 'rail': 56, 'road': 180, 'menu': 540}   # px drawn tall (main.js LAYERS)
PACKED = {'sprites': 0.66, 'enemies': 0.8}                                             # = config.js PACKED

def save(im, name, q):
    im.save(OUT / f'{name}.webp', 'WEBP', quality=q, method=6)
    return (OUT / f'{name}.webp').stat().st_size

for name, h in LAYERS.items():
    im = Image.open(SRC / f'{name}.webp')
    im = im.convert('RGBA' if 'A' in im.getbands() else 'RGB')
    w = round(im.width * h / im.height)
    print(name, im.size, '->', (w, h), save(im.resize((w, h), Image.LANCZOS), name, 82))
for name, k in PACKED.items():
    im = Image.open(SRC / f'{name}.webp').convert('RGBA')
    size = (round(im.width * k), round(im.height * k))
    print(name, im.size, '->', size, save(im.resize(size, Image.LANCZOS), name, 86))
im = Image.open(SRC / 'obstacles.webp').convert('RGBA')
print('obstacles', im.size, save(im, 'obstacles', 80))

# the sounds: mono, 64 kbps (the music keeps its exact 16 s: main reads loopEnd from sounds.json)
for f in sorted((SRC / 'audio').rglob('*.mp3')):
    to = OUT / 'audio' / f.relative_to(SRC / 'audio')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(f), '-ac', '1', '-b:a', '64k', str(to)], check=True)
    if to.stat().st_size > f.stat().st_size: shutil.copyfile(f, to)      # never bigger than it was
print('audio', sum(p.stat().st_size for p in (OUT / 'audio').rglob('*.mp3')))
