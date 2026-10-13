#!/usr/bin/env python3
"""
VYRO Store — baixa e padroniza as fotos dos produtos (img/produtos/<id>.jpg)

Fontes (ferramentas/fontes-fotos.json):
  ["nike",   "<código de estilo>"]  → API pública de produtos da Nike (foto oficial em static.nike.com)
  ["stockx", "<nome da imagem>"]    → imagem do produto no StockX (images.stockx.com)

Tratamento: fundo do estúdio vira branco, o produto é recortado e centralizado
(4:3 para tênis, quadrado para o resto). Fotos com modelo mantêm o fundo original.

Uso (precisa de internet, curl, Python 3 com Pillow e numpy):
    python3 ferramentas/baixar_fotos.py
Uso exclusivamente educacional, para a apresentação do Visita Etec.
"""
import json, subprocess, sys, os, io
from PIL import Image, ImageDraw, ImageChops
AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)
DEST = sys.argv[1] if len(sys.argv) > 1 else os.path.join(RAIZ, 'img', 'produtos')
fontes = json.load(open(os.path.join(AQUI, 'fontes-fotos.json')))
dados = json.loads(subprocess.run(['node', '-e', "console.log(JSON.stringify(require(process.argv[1]).produtos.map(p=>({id:p.id,categoria:p.categoria}))))", os.path.join(RAIZ, 'js', 'data.js')], capture_output=True).stdout)
categoria = {p['id']: p['categoria'] for p in dados}

def curl(url):
    return subprocess.run(['curl', '-s', '-m', '60', '-L', url], capture_output=True).stdout

def imagem_nike(codigo):
    url = ('https://api.nike.com/product_feed/threads/v2/?filter=marketplace(US)&filter=language(en)'
           '&filter=channelId(d9a5bc42-4b9c-4976-858a-f159cf99c647)'
           f'&filter=productInfo.merchProduct.styleColor({codigo})')
    o = json.loads(curl(url))['objects'][0]
    urls = []
    def walk(nos):
        for n in nos:
            u = n.get('properties', {}).get('squarishURL')
            if u: urls.append(u)
            walk(n.get('nodes', []))
    walk(o['publishedContent']['nodes'])
    estudio = [u for u in urls if '/t_default/u_' in u]   # fotos de estúdio (vista lateral)
    u = (estudio or urls)[0]
    return u.replace('/t_default/', '/t_PDP_1280_v1/')

def fundo_branco(im, com_modelo=False):
    # Várias "sementes" de preenchimento em toda a borda: cada uma clareia a faixa
    # do degradê de fundo perto dela, até encontrar o produto.
    im = im.copy(); w, h = im.size
    passo = max(8, min(w, h) // 60)
    sementes = [(x, 0) for x in range(0, w, passo)] + \
               [(0, y) for y in range(0, h, passo)] + [(w - 1, y) for y in range(0, h, passo)]
    if not com_modelo:  # nas fotos com modelo, a borda de baixo corta a roupa
        sementes += [(x, h - 1) for x in range(0, w, passo)]
    for xy in sementes:
        px = im.getpixel(xy)
        if px != (255, 255, 255) and min(px) >= 205:  # só parte de pontos claros (fundo)
            ImageDraw.floodfill(im, xy, (255, 255, 255), thresh=18)
    return im

def limpar_residuos(im):
    # Pixels quase brancos e sem cor (reflexo do chão do estúdio) viram branco puro.
    import numpy as np
    a = np.asarray(im).astype(np.int16)
    claro = (a.min(axis=2) >= 232) & ((a.max(axis=2) - a.min(axis=2)) <= 10)
    a[claro] = 255
    return Image.fromarray(a.astype('uint8'))

def enquadrar(im, proporcao, lado):
    im = limpar_residuos(im)
    dif = ImageChops.difference(im, Image.new('RGB', im.size, 'white')).convert('L').point(lambda v: 255 if v > 22 else 0)
    caixa = dif.getbbox() or (0, 0, im.width, im.height)
    im = im.crop(caixa)
    W, H = (lado, round(lado / proporcao))
    escala = min(W * 0.86 / im.width, H * 0.86 / im.height)
    im = im.resize((max(1, round(im.width * escala)), max(1, round(im.height * escala))), Image.LANCZOS)
    tela = Image.new('RGB', (W, H), 'white')
    tela.paste(im, ((W - im.width) // 2, (H - im.height) // 2))
    return tela

os.makedirs(DEST, exist_ok=True)
for pid, (tipo, ref) in fontes.items():
    u = imagem_nike(ref) if tipo == 'nike' else f'https://images.stockx.com/images/{ref}.jpg?fit=fill&bg=FFFFFF&w=1400&h=1000&fm=png&q=95&trim=color'
    raw = curl(u)
    im = Image.open(io.BytesIO(raw)).convert('RGBA')
    fundo = Image.new('RGBA', im.size, 'white'); fundo.alpha_composite(im); im = fundo.convert('RGB')
    tenis = categoria[pid] == 'tenis'
    com_modelo = categoria[pid] == 'roupas' or pid == 'bolsa-nike-heritage-crossbody'
    if com_modelo:  # foto de catálogo com modelo: mantém o fundo do estúdio, só reduz
        final = im.resize((900, 900), Image.LANCZOS)
    else:
        final = enquadrar(fundo_branco(im), 4 / 3 if tenis else 1, 1000 if tenis else 900)
    caminho = f'{DEST}/{pid}.jpg'
    final.save(caminho, 'JPEG', quality=84, optimize=True, progressive=True)
    print(f'{pid:42} {tipo:6} origem {im.size} -> {final.size} {os.path.getsize(caminho)//1024} KB')
