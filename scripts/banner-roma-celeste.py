#!/usr/bin/env python3
"""Arma el banner del tour de 5 días con Ciudad de Roma y Laguna Celeste a partir de dos banners que ya existen.

Uso: python3 scripts/banner-roma-celeste.py [salida.jpg]

Izquierda: Ciudad de Roma (banners/ciudad-de-roma.jpg). Derecha: Laguna Celeste con el volcán Uturuncu
(banners/uturuncu.jpg). En el medio, una línea blanca, como en el banner de "Cities and Nature".

Por qué no son dos mitades pegadas tal cual: el banner se recorta distinto en cada pantalla. En celular solo se ve un
tercio del ancho; en pantallas anchas se pierde hasta un tercio del alto. En la foto original la laguna ocupa solo la
franja de abajo, justo lo que se corta. Por eso la foto de la laguna va más chica y más arriba, y se le añade un poco
de cielo arriba y de agua abajo (lo añadido sale de la misma foto). El encuadre que usa la página está en site.css
(.page-hero-img[src$="/roma-celeste.jpg"]).
"""
import os
import sys

from PIL import Image, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = os.path.join(ROOT, 'src', 'assets', 'img', 'banners')
W, H = 2048, 744
SEAM = 6                      # ancho de la línea blanca
HALF = (W - SEAM) // 2        # 1021 px por lado

# ── Izquierda: Ciudad de Roma ─────────────────────────────────────────────────────────────────────────────────────
# Se amplía un poco y se alinea arriba para que las agujas de roca bajen dentro de la franja que se ve en pantallas
# anchas, y se corta a la derecha justo después de las agujas, para que queden junto a la línea (en celular solo se ve
# la franja pegada a ella).
ROMA_SCALE = 1.2
ROMA_RIGHT = 0.745            # borde derecho del recorte, como fracción del ancho de la foto

# ── Derecha: Laguna Celeste ───────────────────────────────────────────────────────────────────────────────────────
CELESTE_SCALE = 0.68
CELESTE_LEFT = 0.267          # borde izquierdo del recorte: deja la cumbre cerca de la línea, para que se vea en celular
SKY = 66                      # px de cielo que se añaden arriba


def roma():
    im = Image.open(os.path.join(B, 'ciudad-de-roma.jpg')).convert('RGB')
    w = HALF / ROMA_SCALE
    h = H / ROMA_SCALE
    x1 = ROMA_RIGHT * im.width
    return im.resize((HALF, H), Image.LANCZOS, box=(x1 - w, 0, x1, h))


def celeste():
    im = Image.open(os.path.join(B, 'uturuncu.jpg')).convert('RGB')
    w = HALF / CELESTE_SCALE
    x0 = min(CELESTE_LEFT * im.width, im.width - w)        # sin pasarse del borde derecho de la foto
    ph = round(im.height * CELESTE_SCALE)                 # alto de la foto ya reducida
    photo = im.resize((HALF, ph), Image.LANCZOS, box=(x0, 0, x0 + w, im.height))
    out = Image.new('RGB', (HALF, H))
    out.paste(photo, (0, SKY))
    # Cielo: hacia arriba sigue el color de la primera fila de la foto (suavizado), un poco más oscuro cada vez, como
    # se oscurece el cielo real hacia lo alto.
    row = photo.crop((0, 0, HALF, 3)).resize((HALF // 24, 1), Image.BOX).resize((HALF, 1), Image.BICUBIC)   # solo las 3 primeras filas, suavizadas a lo ancho
    sky = row.resize((HALF, SKY), Image.NEAREST)
    shade = Image.new('L', (1, SKY))
    for y in range(SKY):
        shade.putpixel((0, y), round(255 * 0.07 * (SKY - y) / SKY))
    sky.paste(Image.new('RGB', (HALF, SKY), (0, 40, 70)), (0, 0), shade.resize((HALF, SKY)))
    out.paste(sky, (0, 0))
    fade(out, photo.crop((0, 0, HALF, 12)).filter(ImageFilter.GaussianBlur(3)).transpose(Image.FLIP_TOP_BOTTOM), (0, SKY - 12), 12, up=True)
    # Agua: debajo de la foto sigue la misma agua. Primero su reflejo al mismo tamaño y, fundida con él, la misma
    # franja ampliada (el agua más cercana se ve con ondas más grandes).
    bottom = SKY + ph
    need = H - bottom
    near = photo.crop((0, ph - 44, HALF, ph)).transpose(Image.FLIP_TOP_BOTTOM)
    zoom = 2.4
    cw = HALF / (CELESTE_SCALE * zoom)
    cx = x0 + (w - cw) * 0.55
    rows = min(72, round((need - 10) / (CELESTE_SCALE * zoom)) + 2)   # solo el agua más cercana, que es pareja
    far = im.crop((int(cx), im.height - rows, int(cx + cw), im.height)).transpose(Image.FLIP_TOP_BOTTOM)
    far = far.resize((HALF, need), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.1))
    out.paste(far, (0, bottom))
    fade(out, near, (0, bottom), 44)
    return out


def fade(base, piece, at, rows, up=False):
    """Pega piece sobre base en at, desvaneciéndolo a lo largo de sus últimas filas (o de las primeras, con up)."""
    mask = Image.new('L', (1, piece.height), 255)
    for y in range(piece.height):
        d = y if up else piece.height - 1 - y               # distancia al borde que se desvanece
        if d < rows:
            mask.putpixel((0, y), round(255 * d / rows))
    base.paste(piece, at, mask.resize(piece.size))


def build():
    out = Image.new('RGB', (W, H), 'white')
    out.paste(roma(), (0, 0))
    out.paste(celeste(), (HALF + SEAM, 0))
    return out


if __name__ == '__main__':
    dest = sys.argv[1] if len(sys.argv) > 1 else os.path.join(B, 'roma-celeste.jpg')
    build().save(dest, quality=80, optimize=True, progressive=True)
    print(dest, os.path.getsize(dest) // 1024, 'KB')
