#!/usr/bin/env python3
"""Fotos para compartir: la que muestran WhatsApp, Facebook y demás cuando alguien pega un enlace del sitio.
Uso: npm run share      (después de cambiar un título, una etiqueta o una foto de banner)

Cada página tiene la suya, en su idioma: el banner de la página con su título y sus etiquetas encima, sin logo ni menú
(pedido del dueño, 2026-12-14), en 1200 x 630, el tamaño con que esas aplicaciones muestran la vista previa a todo el ancho.
El banner es más apaisado que eso, así que se recorta a lo ancho: FOCUS dice dónde (0 = pegado a la izquierda, 100 = a la
derecha) para que lo principal de la foto se vea entero junto al texto; sin entrada, va el encuadre de la página.

El programa genera el sitio en una carpeta temporal, lee de cada página lo que su banner muestra y escribe
public/assets/img/share/<idioma>/<página>.jpg. Deja anotado en src/_data/shareTexts.json qué texto lleva cada foto:
scripts/check-site.mjs avisa si una página ya dice otra cosa (entonces hay que volver a correr este programa).
Tipografías: Montserrat ExtraBold e Inter SemiBold, las del sitio, instaladas en la computadora (~/Library/Fonts)."""
import glob, html, json, os, re, shutil, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public', 'assets', 'img', 'share')
FONTS = os.path.expanduser('~/Library/Fonts')
W, H = 1200, 630
LANGS = ['es', 'pt', 'fr', 'it']
# Dónde recortar cada foto a lo ancho para compartir (0 a 100). Las que no están usan el encuadre de la página.
# Un número es solo el punto horizontal; (x, arriba) recorta además esa parte de arriba de la foto (0 a 1) para acercarla y
# que lo principal quede por encima del texto.
FOCUS = {
    'laguna-colorada': 0,          # el volcán entero, con la laguna
    'salar-latorre': 79,           # las letras "TORRE TOURS" enteras
    'tunupa': (44, 0.22),          # el volcán sube, fuera del texto
}
# Fotos con lo principal abajo (los jinetes, los jeeps): el texto va arriba, sobre el cielo y los cerros.
TEXT_TOP = {'tupiza-caballos', 'tupiza-jeep'}
framing = json.load(open(os.path.join(ROOT, 'src', '_data', 'bannerSizes.json'), encoding='utf-8'))
font = lambda name, size: ImageFont.truetype(os.path.join(FONTS, name), size)
clean = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).replace(' ', ' ').strip()


def read_page(path):
    """Lo que muestra el banner de una página: título (con antetítulo y subtítulo si los tiene), etiquetas y foto."""
    s = open(path, encoding='utf-8').read()
    h1 = re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S).group(1)
    eyebrow = re.search(r'<span class="eyebrow">(.*?)</span>', h1, re.S)
    sub = re.search(r'<span class="h1-sub">(.*?)</span>', h1, re.S)
    title = h1
    for m in (eyebrow, sub):
        if m:
            title = title.replace(m.group(0), ' ')
    hero = re.search(r'<header class="page-hero".*?</header>', s, re.S)
    chips = re.findall(r'<span class="chip( chip-alt)?">(.*?)</span>', hero.group(0) if hero else '', re.S)
    banner = re.search(r'<img class="(?:page-hero-img|hero-img)" src="[^"]*/banners/([\w-]+)\.jpg"', s)
    return {'eyebrow': clean(eyebrow.group(1)) if eyebrow else '', 'title': clean(title), 'sub': clean(sub.group(1)) if sub else '',
            'chips': [[clean(t), bool(alt)] for alt, t in chips], 'banner': banner.group(1) if banner else 'isla-incahuasi'}


def wrap(draw, text, f, width):
    lines, line = [], ''
    for word in text.split(' '):
        test = (line + ' ' + word).strip()
        if draw.textlength(test, font=f) <= width or not line:
            line = test
        else:
            lines.append(line); line = word
    return lines + ([line] if line else [])


def render(page, out):
    name = page['banner']
    src = Image.open(os.path.join(ROOT, 'public', 'assets', 'img', 'banners', name + '.jpg')).convert('RGB')
    w, h = src.size
    f = framing.get(name, {})
    x = FOCUS.get(name, f.get('homeX', f.get('x', 50)))
    x, top = x if isinstance(x, tuple) else (x, 0)
    y0 = round(h * top)
    cw = min(w, round((h - y0) * W / H))
    left = round((w - cw) * x / 100)
    img = src.crop((left, y0, left + cw, h)).resize((W, H), Image.LANCZOS).convert('RGBA')
    # Velo oscuro abajo, donde va el texto: crece hacia el borde para que las letras se lean sobre cualquier foto.
    up = name in TEXT_TOP
    veil = Image.new('L', (1, H), 0)
    for y in range(H):
        t = max(0, ((H - 1 - y if up else y) - 230) / (H - 230))
        veil.putpixel((0, y), round((170 if up else 205) * t ** 1.25))
    img.alpha_composite(Image.merge('RGBA', (*Image.new('RGB', (W, H), (12, 28, 36)).split(), veil.resize((W, H)))))
    d = ImageDraw.Draw(img)
    M, MAXW = 60, W - 120
    # Etiquetas (abajo del todo)
    y = H - 54
    if page['chips']:
        cf = font('Inter-SemiBold.ttf', 25)
        ch, pad, gap = 46, 18, 10
        y -= ch
        cx = M
        for text, alt in page['chips']:
            tw = d.textlength(text, font=cf)
            if cx + tw + 2 * pad > W - M:
                break
            d.rounded_rectangle((cx, y, cx + tw + 2 * pad, y + ch), radius=ch // 2, fill=(255, 255, 255, 240) if alt else (232, 244, 242, 255))
            d.text((cx + pad, y + ch / 2), text, font=cf, fill=(38, 70, 83) if alt else (26, 122, 111), anchor='lm')
            cx += tw + 2 * pad + gap
        y -= 22
    # Título (y subtítulo más chico y más claro), del tamaño más grande que entre en tres líneas como mucho
    def lay(size):
        tf, sf = font('Montserrat-ExtraBold.ttf', size), font('Montserrat-ExtraBold.ttf', round(size * 0.7))
        return tf, sf, wrap(d, page['title'], tf, MAXW), (wrap(d, page['sub'], sf, MAXW) if page['sub'] else [])
    # Las líneas que hacen falta con letra chica son la meta; se elige la letra más grande que no pase de esas líneas,
    # así un título no se parte por una sola palabra.
    goal = sum(len(x) for x in lay(46)[2:])
    for size in (66, 62, 58, 54, 50, 46):
        tf, sf, tl, sl = lay(size)
        if len(tl) + len(sl) <= goal:
            break
    lines = [(t, tf, (255, 255, 255), round(size * 1.16)) for t in tl] + [(t, sf, (214, 236, 232), round(size * 0.7 * 1.22)) for t in sl]
    if page['eyebrow']:
        lines.insert(0, (page['eyebrow'].upper(), font('Inter-SemiBold.ttf', 24), (255, 255, 255), 44))
    total = sum(l[3] for l in lines)
    ty = y - total
    if up:
        # arriba: primero el título y debajo las etiquetas
        ty = 46
        if page['chips']:
            raise SystemExit('TEXT_TOP todavía no acomoda etiquetas: ' + name)
    shadow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    yy = ty
    for text, fnt, _color, lh in lines:
        sd.text((M, yy + 3), text, font=fnt, fill=(6, 16, 22, 190)); yy += lh
    img.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(7)))
    d = ImageDraw.Draw(img)
    yy = ty
    for text, fnt, color, lh in lines:
        d.text((M, yy), text, font=fnt, fill=color); yy += lh
    os.makedirs(os.path.dirname(out), exist_ok=True)
    img.convert('RGB').save(out, quality=76, optimize=True, progressive=True)


def main():
    only = [a for a in sys.argv[1:] if not a.startswith('--')]
    tmp = tempfile.mkdtemp(prefix='tt-share-')
    try:
        env = {k: v for k, v in os.environ.items() if k not in ('PATH_PREFIX', 'NOINDEX')}
        env.update(ASTRO_TELEMETRY_DISABLED='1', OUT_DIR=tmp)
        subprocess.run(['npx', 'astro', 'build', '--silent'], cwd=ROOT, env=env, check=True)
        pages = {}
        for path in sorted(glob.glob(os.path.join(tmp, '**', 'index.html'), recursive=True)):
            rel = os.path.relpath(os.path.dirname(path), tmp).replace(os.sep, '/')
            rel = '' if rel == '.' else rel
            parts = rel.split('/') if rel else []
            lang = parts[0] if parts and parts[0] in LANGS else 'en'
            key = '__'.join(parts[1:] if lang != 'en' else parts) or 'index'
            pages[f'{lang}/{key}'] = read_page(path)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    todo = {k: v for k, v in pages.items() if not only or any(o in k for o in only)}
    if not only:
        shutil.rmtree(OUT, ignore_errors=True)
    size = 0
    for key, page in todo.items():
        out = os.path.join(OUT, key + '.jpg')
        render(page, out)
        size += os.path.getsize(out)
    if not only:
        json.dump(pages, open(os.path.join(ROOT, 'src', '_data', 'shareTexts.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f'{len(todo)} fotos · {size / 1048576:.1f} MB en total · {size / len(todo) / 1024:.0f} KB cada una en promedio')


main()
