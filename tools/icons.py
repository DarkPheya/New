#!/usr/bin/env python3
"""Маленькие копии иконок листьев: img/icons/<id>.webp (128 px) -> img/icons/s/<id>.webp (48 px).

  python3 tools/icons.py

При общем плане дерево грузит маленькие копии только для листьев на экране, большими (128 px) картинки
становятся при приближении (см. iconsCheck в js/app.js). После добавления новых иконок запусти скрипт ещё раз.
Нужен Pillow: pip install pillow
"""
import os
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
BIG, SMALL, TILE, QUALITY = 'img/icons', 'img/icons/s', 48, 82


def main():
    ids = sorted(f[:-5] for f in os.listdir(BIG) if f.endswith('.webp'))
    os.makedirs(SMALL, exist_ok=True)
    for name in ids:  # маленькие копии старых иконок не трогаем
        src, dst = f'{ROOT}/{BIG}/{name}.webp', f'{ROOT}/{SMALL}/{name}.webp'
        if os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(src):
            continue
        Image.open(src).convert('RGBA').resize((TILE, TILE), Image.LANCZOS).save(dst, 'WEBP', quality=QUALITY, method=6)
    size = sum(os.path.getsize(f'{ROOT}/{SMALL}/{f}') for f in os.listdir(SMALL))
    print(f'{len(ids)} иконок, маленькие копии {size // 1024} KB')


if __name__ == '__main__':
    main()
