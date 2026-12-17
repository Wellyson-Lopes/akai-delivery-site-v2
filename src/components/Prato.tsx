import { useState } from "react";

export function Prato({ n, alt = "", className }: { n: number; alt?: string; className?: string }) {
  const nome = String(n).padStart(2, "0");
  // vai direto na foto; o desenho antigo só entra se ela faltar (antes baixava os dois)
  const [src, setSrc] = useState(`midia/fotos/prato-${nome}.webp`);
  return <img className={className} src={src} alt={alt} width={1000} height={1000} loading="lazy" decoding="async" onError={() => setSrc(`pratos/P${nome}.webp`)} />;
}
