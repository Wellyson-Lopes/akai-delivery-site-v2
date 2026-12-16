"""Encaixa as telas reais do sistema nos vídeos de tela verde (cenas c02, c03 e c04).

Uso, na pasta do site:  npm run telas

1. Salve o vídeo da IA em public/midia/filme/ com o nome do PROMPTS.md.
2. O script guarda o original verde em originais/verde/ (nunca o altera)
   e grava no lugar o vídeo já com as telas. O site toca só o vídeo pronto.

A câmera e o aparelho precisam estar parados. Dedo ou mão na frente da tela
continuam na frente.
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image

SITE = Path(__file__).resolve().parent.parent
FILME = SITE / "public" / "midia" / "filme"
ORIGINAIS = SITE / "originais" / "verde"
TELAS = SITE / "public" / "telas"
BIN = Path.home() / ".editor-video" / "bin"
FFMPEG = str(BIN / "ffmpeg.exe") if (BIN / "ffmpeg.exe").exists() else "ffmpeg"
FFPROBE = str(BIN / "ffprobe.exe") if (BIN / "ffprobe.exe").exists() else "ffprobe"

CENAS = {
    "c02-escolhendo": ["loja-inicio", "loja-cardapio", "loja-combinado"],
    "c03-confirmando": ["loja-pedido", "loja-dados", "loja-pagamento"],
    "c04-pedido-chega": ["painel-pedidos-1", "painel-pedidos-2", "painel-pedidos-3", "painel-pedidos-4"],
}
TROCA = 0.25  # segundos de passagem entre uma tela e outra


def info(video):
    saida = subprocess.run(
        [FFPROBE, "-v", "error", "-select_streams", "v:0", "-show_entries",
         "stream=width,height,r_frame_rate:format=duration", "-of", "json", str(video)],
        capture_output=True, text=True, check=True).stdout
    dados = json.loads(saida)
    s = dados["streams"][0]
    num, den = s["r_frame_rate"].split("/")
    return int(s["width"]), int(s["height"]), float(num) / float(den), float(dados["format"]["duration"])


def quadros(video, w, h):
    p = subprocess.Popen([FFMPEG, "-v", "error", "-i", str(video), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                         stdout=subprocess.PIPE)
    tam = w * h * 3
    while True:
        b = p.stdout.read(tam)
        if len(b) < tam:
            break
        yield np.frombuffer(b, np.uint8).reshape(h, w, 3)
    p.wait()


def verde(q):
    """Quanto cada ponto é verde de tela, de 0 (nada) a 1."""
    r, g, b = (q[..., i].astype(np.int16) for i in range(3))
    excesso = g - np.maximum(r, b)
    alfa = np.clip((excesso - 30) / 60.0, 0, 1)
    alfa[g < 80] = 0
    return alfa.astype(np.float32)


def maior_mancha(m):
    """Fica só com a maior área ligada (ignora outros verdes pequenos na cena)."""
    passo = 4
    peq = m[::passo, ::passo].copy()
    h, w = peq.shape
    melhor = []
    for y0, x0 in zip(*np.nonzero(peq)):
        if not peq[y0, x0]:
            continue
        pilha, area = [(y0, x0)], []
        peq[y0, x0] = False
        while pilha:
            y, x = pilha.pop()
            area.append((y, x))
            for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if 0 <= ny < h and 0 <= nx < w and peq[ny, nx]:
                    peq[ny, nx] = False
                    pilha.append((ny, nx))
        if len(area) > len(melhor):
            melhor = area
    if len(melhor) < 50:
        return None
    ys, xs = zip(*melhor)
    caixa = np.zeros_like(m)
    folga = passo * 2
    caixa[max(min(ys) * passo - folga, 0):max(ys) * passo + folga, max(min(xs) * passo - folga, 0):max(xs) * passo + folga] = True
    return m & caixa


def reta(t, v):
    """Ajusta v = a*t + b descartando pontos fora (dedo, cantos redondos)."""
    usar = np.ones(len(t), bool)
    for _ in range(4):
        a, b = np.polyfit(t[usar], v[usar], 1)
        erro = np.abs(v - (a * t + b))
        usar = erro <= max(1.5, np.percentile(erro, 70))
    return a, b


def cantos(mascara):
    """Os 4 cantos, pelo cruzamento das retas de cada borda."""
    ys, xs = np.nonzero(mascara)
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    colunas = np.arange(int(x0 + 0.15 * (x1 - x0)), int(x1 - 0.15 * (x1 - x0)))
    linhas = np.arange(int(y0 + 0.15 * (y1 - y0)), int(y1 - 0.15 * (y1 - y0)))
    colunas = colunas[mascara[:, colunas].any(0)]
    linhas = linhas[mascara[linhas].any(1)]
    cima = mascara[:, colunas].argmax(0)
    baixo = mascara.shape[0] - 1 - mascara[::-1, colunas].argmax(0)
    esq = mascara[linhas].argmax(1)
    dir_ = mascara.shape[1] - 1 - mascara[linhas, ::-1].argmax(1)
    t, b = reta(colunas, cima.astype(float)), reta(colunas, baixo.astype(float))
    l, r = reta(linhas, esq.astype(float)), reta(linhas, dir_.astype(float))

    def cruza(horizontal, vertical, dx, dy):
        a, c = horizontal  # y = a*x + c
        m, n = vertical    # x = m*y + n
        y = (a * n + c) / (1 - a * m)
        return (m * y + n + dx, y + dy)

    return [cruza(t, l, -1, -1), cruza(t, r, 2, -1), cruza(b, r, 2, 2), cruza(b, l, -1, 2)]


def perspectiva(destino, origem):
    """Coeficientes que o PIL usa para levar cada ponto do vídeo ao ponto da tela."""
    a, v = [], []
    for (x, y), (u, w) in zip(destino, origem):
        a.append([x, y, 1, 0, 0, 0, -u * x, -u * y])
        a.append([0, 0, 0, x, y, 1, -w * x, -w * y])
        v += [u, w]
    return np.linalg.solve(np.array(a, float), np.array(v, float))


def preparar_telas(nomes, quad, w, h):
    p = [np.array(c) for c in quad]
    larg = (np.linalg.norm(p[1] - p[0]) + np.linalg.norm(p[2] - p[3])) / 2
    alt = (np.linalg.norm(p[3] - p[0]) + np.linalg.norm(p[2] - p[1])) / 2
    prontas = []
    for nome in nomes:
        im = Image.open(TELAS / f"{nome}.webp").convert("RGB")
        # corta a tela na proporção do aparelho, sem achatar; mantém o topo
        alvo = larg / alt
        if im.width / im.height > alvo:
            nw = round(im.height * alvo)
            im = im.crop(((im.width - nw) // 2, 0, (im.width - nw) // 2 + nw, im.height))
        else:
            im = im.crop((0, 0, im.width, round(im.width / alvo)))
        origem = [(0, 0), (im.width, 0), (im.width, im.height), (0, im.height)]
        coef = perspectiva(quad, origem)
        prontas.append(np.asarray(im.transform((w, h), Image.PERSPECTIVE, coef, Image.BICUBIC), np.float32))
    return prontas


def compor(original, saida, nomes):
    w, h, fps, duracao = info(original)
    total = max(1, round(duracao * fps))
    uniao = np.zeros((h, w), bool)
    areas = []
    for i, q in enumerate(quadros(original, w, h)):
        if i % max(1, total // 24) == 0:
            m = verde(q) > 0.5
            uniao |= m
            areas.append(m.sum())
    mascara = maior_mancha(uniao)
    if mascara is None or mascara.sum() < w * h * 0.01:
        raise SystemExit(f"{original.name}: não achei tela verde.")
    if np.median(areas) < mascara.sum() * 0.6:
        print(f"  aviso: {original.name} parece ter o aparelho em movimento; confira o resultado.")
    quad = cantos(mascara)
    print("  cantos:", [(round(x), round(y)) for x, y in quad])
    telas = preparar_telas(nomes, quad, w, h)

    xs, ys = [c[0] for c in quad], [c[1] for c in quad]
    x0, x1 = max(int(min(xs)) - 6, 0), min(int(max(xs)) + 7, w)
    y0, y1 = max(int(min(ys)) - 6, 0), min(int(max(ys)) + 7, h)
    telas = [t[y0:y1, x0:x1] for t in telas]

    tmp = saida.with_suffix(".tmp.mp4")
    enc = subprocess.Popen(
        [FFMPEG, "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{w}x{h}", "-r", str(fps),
         "-i", "-", "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "23", "-pix_fmt", "yuv420p",
         "-movflags", "+faststart", str(tmp)], stdin=subprocess.PIPE)
    parte = duracao / len(telas)
    for i, q in enumerate(quadros(original, w, h)):
        t = i / fps
        k = min(int(t / parte), len(telas) - 1)
        tela = telas[k]
        resta = t - k * parte
        if k and resta < TROCA:
            f = resta / TROCA
            tela = telas[k - 1] * (1 - f) + tela * f
        q = q.copy()
        recorte = q[y0:y1, x0:x1].astype(np.float32)
        alfa = verde(q[y0:y1, x0:x1])[..., None]
        # tira o reflexo verde das bordas (dedo, moldura)
        limite = np.maximum(recorte[..., 0], recorte[..., 2])
        recorte[..., 1] = np.minimum(recorte[..., 1], limite + 8)
        q[y0:y1, x0:x1] = np.clip(recorte * (1 - alfa) + tela * alfa, 0, 255).astype(np.uint8)
        enc.stdin.write(q.tobytes())
    enc.stdin.close()
    if enc.wait():
        raise SystemExit("ffmpeg falhou ao gravar o vídeo.")
    tmp.replace(saida)


def e_verde(video):
    w, h, _, _ = info(video)
    b = subprocess.run([FFMPEG, "-v", "error", "-i", str(video), "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                       capture_output=True, check=True).stdout
    return (verde(np.frombuffer(b, np.uint8).reshape(h, w, 3)) > 0.5).mean() > 0.01


def main():
    ORIGINAIS.mkdir(parents=True, exist_ok=True)
    feito = 0
    for base, nomes in CENAS.items():
        for nome in (f"{base}.mp4", f"{base}-horizontal.mp4"):
            novo, guardado = FILME / nome, ORIGINAIS / nome
            if novo.exists() and e_verde(novo):
                # um original novo substitui o guardado; o anterior fica com número
                if guardado.exists():
                    n = 1
                    while (ORIGINAIS / f"{guardado.stem}-anterior{n}.mp4").exists():
                        n += 1
                    guardado.rename(ORIGINAIS / f"{guardado.stem}-anterior{n}.mp4")
                shutil.move(novo, guardado)
            if not guardado.exists():
                continue
            print(f"montando {nome}")
            compor(guardado, novo, nomes)
            feito += 1
    print(f"{feito} vídeo(s) montado(s)." if feito else "Nenhum vídeo de tela verde encontrado em public/midia/filme/.")


if __name__ == "__main__":
    sys.exit(main())
