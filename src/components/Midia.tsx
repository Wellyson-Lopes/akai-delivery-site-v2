import { useEffect, useRef, useState } from "react";
import { estreito, movimento } from "@/lib/env";
import { useNaTela } from "@/lib/hooks";
import { temImagem, temVideo } from "@/lib/midia";

type Props = {
  /** nome do vídeo final em midia/videos (sem .mp4) */
  video: string;
  /** vídeo provisório em videos/ */
  provisorio?: string;
  /** foto provisória em fotos/ */
  foto?: string;
  /** nome da foto final em midia/fotos */
  fotoFinal?: string;
};

/** Vídeo mudo com poster, carregado só perto da tela e pausado fora dela. */
export function Midia({ video, provisorio, foto, fotoFinal }: Props) {
  const caixa = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLVideoElement>(null);
  const perto = useNaTela(caixa, "200px");
  const [src, setSrc] = useState<string>();
  const [poster, setPoster] = useState(provisorio ? `videos/${provisorio}.webp` : undefined);
  const [imagem, setImagem] = useState(foto ? `fotos/${foto}.webp` : undefined);
  const carregado = useRef(false);

  useEffect(() => {
    if (!perto || carregado.current) return;
    carregado.current = true;
    (async () => {
      const posterFinal = `midia/videos/${video}.webp`;
      if (await temImagem(posterFinal)) setPoster(posterFinal);
      if (fotoFinal && (await temImagem(`midia/fotos/${fotoFinal}.webp`))) setImagem(`midia/fotos/${fotoFinal}.webp`);
      if (!movimento) return;
      const vertical = `midia/videos/${video}-vertical.mp4`;
      const normal = `midia/videos/${video}.mp4`;
      if (estreito && (await temVideo(vertical))) setSrc(vertical);
      else if (await temVideo(normal)) setSrc(normal);
      else if (provisorio) setSrc(`videos/${provisorio}.mp4`);
    })();
  }, [perto, video, provisorio, fotoFinal]);

  useEffect(() => {
    if (!tag.current) return;
    if (perto) tag.current.play().catch(() => {});
    else tag.current.pause();
  }, [perto, src]);

  return (
    <div className="midia" ref={caixa} aria-hidden="true">
      {imagem && !src && <img src={imagem} alt="" loading="lazy" decoding="async" />}
      {(src || (!imagem && poster)) && <video ref={tag} src={src} poster={poster} muted loop playsInline preload="metadata" />}
    </div>
  );
}
