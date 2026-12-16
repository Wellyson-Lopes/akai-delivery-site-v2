"""Junta os clipes que já existem, na ordem, em um único filme.

Uso, na pasta do site:  npm run juntar

Grava filme-final/filme.mp4 (celular, 1080x1920) e
filme-final/filme-horizontal.mp4 (computador, 1920x1080), a 30 quadros por
segundo, com áudio padronizado. Cenas que faltam são puladas. Os originais não
são alterados.
"""
import importlib.util
import subprocess
import sys
import tempfile
from pathlib import Path

spec = importlib.util.spec_from_file_location("telas", Path(__file__).with_name("telas-verdes.py"))
telas = importlib.util.module_from_spec(spec)
spec.loader.exec_module(telas)

CENAS = """fome escolhendo confirmando pedido-chega aceita comanda para-cozinha salmao enrolando
hot-roll montagem pronto grampeado motoboy na-rua entrega hora-de-comer""".split()


def tem_audio(video):
    r = subprocess.run([telas.FFPROBE, "-v", "error", "-select_streams", "a", "-show_entries", "stream=index",
                        "-of", "csv=p=0", str(video)], capture_output=True, text=True, check=True)
    return bool(r.stdout.strip())


def normalizar(origem, destino, w, h):
    duracao = telas.info(origem)[3]
    audio = [] if tem_audio(origem) else ["-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo"]
    # quando o formato é outro, o vídeo entra inteiro sobre ele mesmo desfocado
    filtro = (f"[0:v]split[a][b];[a]scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h},boxblur=30:2,"
              f"eq=brightness=-0.25[f];[b]scale={w}:{h}:force_original_aspect_ratio=decrease[p];"
              "[f][p]overlay=(W-w)/2:(H-h)/2,fps=30,format=yuv420p,setsar=1[v]")
    som = "1:a:0" if audio else "0:a:0"
    subprocess.run([telas.FFMPEG, "-v", "error", "-y", "-i", str(origem), *audio, "-filter_complex", filtro,
                    "-map", "[v]", "-map", som, "-t", str(duracao), "-af", "aresample=48000,apad", "-ac", "2",
                    "-c:v", "libx264", "-preset", "medium", "-crf", "21", "-c:a", "aac", "-b:a", "128k",
                    str(destino)], check=True)


def main():
    pasta = Path(sys.argv[1]) if len(sys.argv) > 1 else telas.FILME
    saida = Path(sys.argv[2]) if len(sys.argv) > 2 else telas.SITE / "filme-final"
    saida.mkdir(parents=True, exist_ok=True)
    for sufixo, outro, w, h in (("", "-horizontal", 1080, 1920), ("-horizontal", "", 1920, 1080)):
        with tempfile.TemporaryDirectory() as tmp:
            partes, faltam = [], []
            for n, nome in enumerate(CENAS, 1):
                base = f"c{n:02d}-{nome}"
                origem = next((p for p in (pasta / f"{base}{sufixo}.mp4", pasta / f"{base}{outro}.mp4") if p.exists()), None)
                if origem is None:
                    faltam.append(base)
                    continue
                if base in telas.CENAS and telas.e_verde(origem):
                    print(f"  {origem.name} ainda está com tela verde: rode npm run telas. Pulado.")
                    continue
                parte = Path(tmp) / f"{n:02d}.mp4"
                normalizar(origem, parte, w, h)
                partes.append(parte)
            if not partes:
                print("Nenhum clipe encontrado.")
                return
            lista = Path(tmp) / "lista.txt"
            lista.write_text("".join(f"file '{p.as_posix()}'\n" for p in partes), encoding="utf-8")
            final = saida / f"filme{sufixo}.mp4"
            subprocess.run([telas.FFMPEG, "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lista),
                            "-c", "copy", "-movflags", "+faststart", str(final)], check=True)
            print(f"{final.name}: {len(partes)} de {len(CENAS)} cenas." + (f" Faltam: {', '.join(faltam)}" if faltam else ""))


if __name__ == "__main__":
    main()
