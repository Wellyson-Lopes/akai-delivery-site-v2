import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useRef } from "react";
import { Celular, Telas } from "@/components/Molduras";

const exemplos = [
  ["akai-cel-1", "Loja no modelo Akai, claro com vermelho", "Modelo Akai"],
  ["japones-cel-1", "Loja no modelo japonês, escuro com vermelho e ouro", "Modelo japonês"],
  ["chines-cel-1", "Loja no modelo chinês, amarelo e vermelho", "Modelo chinês"],
  ["tema-verde", "Loja no modelo Akai em tons de verde", "Verde bambu"],
] as const;

export function Cara() {
  const ref = useRef<HTMLElement>(null);
  // os celulares saem de uma pilha e se abrem em leque
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference) and (min-width: 901px)", () => {
        gsap.from(".leque figure", {
          x: (i: number) => (1.5 - i) * 260,
          rotation: (i: number) => (i - 1.5) * 12,
          ease: "none",
          scrollTrigger: { trigger: ".leque", start: "top 90%", end: "top 25%", scrub: 0.8 },
        });
      });
      // no celular os aparelhos sobem e se endireitam, um depois do outro, conforme a rolagem
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference) and (max-width: 900px)", () => {
        gsap.utils.toArray<HTMLElement>(".leque figure").forEach((el, i) => {
          gsap.from(el, {
            y: 90,
            x: i % 2 ? 40 : -40,
            rotation: i % 2 ? 9 : -9,
            opacity: 0.2,
            scale: 0.92,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 98%", end: "top 55%", scrub: 0.6 },
          });
        });
      });
    },
    { scope: ref },
  );
  return (
    <section className="cara" id="modelo" ref={ref}>
      <div className="cabeca surge">
        <h2>Cada restaurante com a sua cara</h2>
        <p>Montamos o modelo com o seu logo, as suas cores e os seus detalhes.</p>
      </div>
      <div className="leque">
        {exemplos.map(([nome, alt, legenda]) => (
          <figure key={nome}>
            <Celular>
              <Telas telas={[{ nome, alt }]} />
            </Celular>
            <figcaption>{legenda}</figcaption>
          </figure>
        ))}
      </div>
      <p className="legenda">Exemplos de aparência feitos no próprio sistema, com nomes e cardápio de demonstração.</p>
    </section>
  );
}
