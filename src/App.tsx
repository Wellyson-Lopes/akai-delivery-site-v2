import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, useRef } from "react";
import { leve, movimento } from "@/lib/env";
import { Cara } from "./sections/Cara";
import { Cartoes } from "./sections/Cartoes";
import { Compare } from "./sections/Compare";
import { Contato, Rodape } from "./sections/Contato";
import { Filme } from "./sections/Filme";
import { Funcoes } from "./sections/Funcoes";
import { Esteira, OQue } from "./sections/OQue";
import { Modelos } from "./sections/Modelos";
import { Painel } from "./sections/Painel";
import { PorQue } from "./sections/PorQue";
import { Topo } from "./sections/Topo";

gsap.registerPlugin(useGSAP, ScrollTrigger);
export default function App() {
  const raiz = useRef<HTMLDivElement>(null);

  // rolagem suave ligada ao ScrollTrigger
  useEffect(() => {
    if (leve) document.documentElement.classList.add("leve");
    if (!movimento) return;
    document.documentElement.style.scrollBehavior = "auto";
    const lenis = new Lenis({ anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useGSAP(
    () => {
      gsap.to(".progresso", { "--p": 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } });
      if (!movimento) return;
      // entradas em grupo, uma vez só
      gsap.set(".surge", { autoAlpha: 0, y: 48 });
      ScrollTrigger.batch(".surge", {
        start: "top 90%",
        once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.09, overwrite: true }),
      });
      // depois que imagens e fontes chegam, as posições mudam
      addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
    },
    { scope: raiz },
  );

  return (
    <div ref={raiz}>
      <a className="pular" href="#conteudo">
        Ir para o conteúdo
      </a>
      <Topo />
      <main id="conteudo">
        <Filme />
        <Esteira />
        <OQue />
        <PorQue />
        <Painel />
        <Compare />
        <Cara />
        <Modelos />
        <Cartoes />
        <Funcoes />
        <Contato />
      </main>
      <Rodape />
    </div>
  );
}
