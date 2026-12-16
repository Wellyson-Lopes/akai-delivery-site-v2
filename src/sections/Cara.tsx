import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useRef } from "react";
import { Celular, Telas } from "@/components/Molduras";

const exemplos = [
  ["tema-noite", "Exemplo de loja em tema escuro", "Noite e dourado"],
  ["loja-inicio", "Loja no padrão Akai", "Vermelho Akai"],
  ["tema-verde", "Exemplo de loja em tons de verde", "Verde bambu"],
  ["tema-laranja", "Exemplo de loja em tons de laranja", "Laranja da wok"],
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
