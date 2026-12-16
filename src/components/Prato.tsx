import { useEffect, useRef, useState } from "react";
import { useNaTela } from "@/lib/hooks";
import { temImagem } from "@/lib/midia";

export function Prato({ n, alt = "", className }: { n: number; alt?: string; className?: string }) {
  const nome = String(n).padStart(2, "0");
  const ref = useRef<HTMLImageElement>(null);
  const perto = useNaTela(ref, "300px");
  const [src, setSrc] = useState(`pratos/P${nome}.webp`);
  useEffect(() => {
    if (perto) temImagem(`midia/fotos/prato-${nome}.webp`).then((ok) => ok && setSrc(`midia/fotos/prato-${nome}.webp`));
  }, [perto, nome]);
  return <img ref={ref} className={className} src={src} alt={alt} width={1000} height={1000} loading="lazy" decoding="async" />;
}
