import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { AnimatePresence } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Note, Telas } from "@/components/Molduras";
import { Prato } from "@/components/Prato";
import { AnimatedListItem } from "@/components/ui/animated-list";
import { BorderBeam } from "@/components/ui/border-beam";
import { movimento } from "@/lib/env";
import { useNaTela } from "@/lib/hooks";

const pedidos = [1, 2, 3, 4].map((i) => ({ nome: `painel-pedidos-${i}`, alt: "Quadro de pedidos do painel" }));
const abas = [
  { nome: "Pedidos em movimento", telas: pedidos },
  { nome: "Visão geral", telas: [{ nome: "painel-visao-geral", alt: "Visão geral de vendas com dados de exemplo" }] },
  { nome: "Cardápio", telas: [{ nome: "painel-produtos", alt: "Lista de produtos do cardápio no painel" }] },
];
const fila = [
  [1, "Combinado 20 peças", "Pix, entrega"],
  [9, "Gyoza", "Cartão, entrega"],
  [8, "Yakisoba de frango", "Retirada no balcão"],
  [6, "Temaki de salmão", "Dinheiro, com troco"],
  [4, "Hot roll", "Maquininha na porta"],
] as const;

export function Painel() {
  const ref = useRef<HTMLElement>(null);
  const [aba, setAba] = useState(0);
  const [n, setN] = useState(movimento ? 0 : 3);
  const visivel = useNaTela(ref);

  useEffect(() => {
    if (!movimento || !visivel) return;
    const id = setInterval(() => !document.hidden && setN((v) => v + 1), 2200);
    return () => clearInterval(id);
  }, [visivel]);

  const gravacao = useRef<HTMLVideoElement>(null);
  // a gravação só roda com a seção na tela
  useEffect(() => {
    if (visivel) gravacao.current?.play().catch(() => {});
    else gravacao.current?.pause();
  }, [visivel, aba]);

  // o notebook abre conforme a rolagem
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference) and (min-width: 700px)", () => {
        gsap.fromTo(
          ".tampa",
          { rotationX: -68, transformPerspective: 1600 },
          { rotationX: 0, ease: "none", scrollTrigger: { trigger: ".painel-grade", start: "top 85%", end: "top 30%", scrub: 0.6 } },
        );
      });
    },
    { scope: ref },
  );

  const teclas = (e: KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const k = (i + d + abas.length) % abas.length;
    setAba(k);
    document.getElementById(`aba-${k}`)?.focus();
  };

  const chegados = Array.from({ length: Math.min(n + 1, 4) }, (_, k) => n - k);

  return (
    <section className="painel" id="painel" ref={ref}>
      <div className="cabeca surge">
        <h2>E veja o seu lado do balcão</h2>
        <p>O painel abre no computador ou no tablet da cozinha. Toque nas abas.</p>
      </div>
      <div className="abas" role="tablist" aria-label="Telas do painel">
        {abas.map((a, i) => (
          <button key={a.nome} id={`aba-${i}`} type="button" role="tab" aria-controls="tela-painel" aria-selected={i === aba} tabIndex={i === aba ? 0 : -1} onClick={() => setAba(i)} onKeyDown={(e) => teclas(e, i)}>
            {a.nome}
          </button>
        ))}
      </div>
      <div className="painel-grade">
        <div className="painel-palco" id="tela-painel" role="tabpanel" aria-labelledby={`aba-${aba}`}>
          <Note extra={movimento && <BorderBeam size={120} duration={7} colorFrom="#C9A24D" colorTo="#C8102E" borderWidth={3} />}>
            {aba === 0 && movimento ? (
              <video ref={gravacao} className="tela-video" src="midia/videos/painel-pedidos.mp4" poster="telas/painel-pedidos-1.webp" muted loop playsInline preload="metadata" aria-label="Pedidos mudando de etapa no painel" />
            ) : (
              <Telas larga telas={abas[aba].telas} ativa={0} />
            )}
          </Note>
        </div>
        <div className="chegando" aria-hidden="true">
          <AnimatePresence initial={false}>
            {chegados.map((k) => {
              const [prato, nome, info] = fila[k % fila.length];
              return (
                <AnimatedListItem key={k}>
                  <div className="pedido">
                    <Prato n={prato} />
                    <div>
                      <b>Novo pedido #{105 + k}</b>
                      <span>{nome}</span>
                      <span>{info}</span>
                    </div>
                  </div>
                </AnimatedListItem>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
      <p className="legenda">Telas reais, com pedidos e valores de exemplo.</p>
    </section>
  );
}
