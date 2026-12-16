import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/Marca";
import { mensagem, numero, zap } from "@/lib/env";

const links = [
  ["#o-que-e", "O que é"],
  ["#por-que", "Por que usar"],
  ["#inicio", "O filme"],
  ["#painel", "Painel"],
  ["#modelo", "Modelos"],
  ["#funcoes", "Funções"],
] as const;

export const falar = numero ? { href: zap(mensagem), target: "_blank", rel: "noopener" } : { href: "#contato" };

/** Botão de contato fixo no celular; some no topo e na área de contato. */
function Flutuante() {
  const [mostra, setMostra] = useState(false);
  useEffect(() => {
    const ver = () => {
      const c = document.getElementById("contato")?.getBoundingClientRect();
      setMostra(scrollY > innerHeight && !!c && c.top > innerHeight * 0.8);
    };
    addEventListener("scroll", ver, { passive: true });
    ver();
    return () => removeEventListener("scroll", ver);
  }, []);
  return (
    <a className="botao flutua" hidden={!mostra} {...falar}>
      Falar com a equipe
    </a>
  );
}

export function Topo() {
  const [aberto, setAberto] = useState(false);
  const [solido, setSolido] = useState(false);
  useEffect(() => {
    const ver = () => setSolido(scrollY > 40);
    addEventListener("scroll", ver, { passive: true });
    ver();
    return () => removeEventListener("scroll", ver);
  }, []);
  const botao = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!aberto) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAberto(false);
      botao.current?.focus();
    };
    addEventListener("keydown", tecla);
    return () => removeEventListener("keydown", tecla);
  }, [aberto]);

  return (
    <>
      <header className={solido || aberto ? "topo solido" : "topo"}>
        <Logo />
        <nav aria-label="Principal">
          {links.map(([h, t]) => (
            <a key={h} href={h}>
              {t}
            </a>
          ))}
        </nav>
        <a className="botao pequeno" {...falar}>
          Falar com a equipe
        </a>
        <button ref={botao} className="menu" type="button" aria-expanded={aberto} aria-controls="gaveta" aria-label="Menu" onClick={() => setAberto(!aberto)}>
          <span />
          <span />
          <span />
        </button>
        <div className="progresso" aria-hidden="true" />
      </header>
      <nav className="gaveta" id="gaveta" aria-label="Menu" hidden={!aberto} onClick={() => setAberto(false)}>
        {[...links, ["#compare", "Loja própria ou genérica"], ["#contato", "Falar com a equipe"]].map(([h, t]) => (
          <a key={h} href={h}>
            {t}
          </a>
        ))}
      </nav>
      <Flutuante />
    </>
  );
}
