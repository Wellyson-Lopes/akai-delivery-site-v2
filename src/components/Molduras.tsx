import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Tela = { nome: string; alt: string };

/** Telas empilhadas; a de índice `ativa` aparece. Só as `ate` primeiras entram na página (as outras baixam quando chega a vez). */
export function Telas({ telas, ativa = 0, larga, ate = telas.length }: { telas: Tela[]; ativa?: number; larga?: boolean; ate?: number }) {
  return telas.slice(0, ate).map((t, i) => (
    <img
      key={t.nome}
      className={cn("quadro", i === ativa && "ativo")}
      src={`telas/${t.nome}.webp`}
      alt={i === ativa ? t.alt : ""}
      width={larga ? 1440 : 585}
      height={larga ? 900 : 1266}
      loading="lazy"
      decoding="async"
    />
  ));
}

export function Celular({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("celular", className)}>
      <span className="ilha" aria-hidden="true" />
      <div className="visor">{children}</div>
    </div>
  );
}

export function Note({ children, extra }: { children: ReactNode; extra?: ReactNode }) {
  return (
    <div className="note">
      <div className="tampa">
        <span className="camera" aria-hidden="true" />
        <div className="visor">{children}</div>
        {extra}
      </div>
      <div className="base" aria-hidden="true" />
    </div>
  );
}
