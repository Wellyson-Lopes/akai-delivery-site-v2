import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useRef, useState, type CSSProperties } from "react";

export function Compare() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLElement>(null);
  // a barra vai e volta uma vez para mostrar que dá para arrastar
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const p = { v: 50 };
        gsap.timeline({ scrollTrigger: { trigger: ".comparador", start: "top 60%", once: true }, onUpdate: () => setPos(Math.round(p.v)) })
          .to(p, { v: 80, duration: 0.7, ease: "power2.inOut" })
          .to(p, { v: 22, duration: 1, ease: "power2.inOut" })
          .to(p, { v: 50, duration: 0.6, ease: "power2.out" });
      });
    },
    { scope: ref },
  );
  return (
    <section className="compare" id="compare" ref={ref}>
      <div className="cabeca surge">
        <h2>Site genérico ou a sua loja?</h2>
        <p>Arraste a barra e compare.</p>
      </div>
      <div className="comparador surge" style={{ "--pos": pos } as CSSProperties}>
        <div className="camada akai">
          <img className="larga" src="telas/loja-computador.webp" alt="Loja Akai com os pratos em destaque" width={1440} height={900} loading="lazy" />
          <img className="alta" src="telas/loja-inicio.webp" alt="Loja Akai no celular" width={585} height={1266} loading="lazy" />
        </div>
        <div className="camada generico" role="img" aria-label="Exemplo desenhado de um site genérico, cinza, com produtos sem foto">
          <div className="g-topo">
            <b>LOGO</b>
            <span>Início</span>
            <span>Produtos</span>
            <span>Contato</span>
          </div>
          <div className="g-banner">Bem-vindo à nossa loja</div>
          <div className="g-grade">
            {[1, 2, 3, 4].map((i) => (
              <div key={i}>
                <i />
                <span>Produto {i}</span>
                <em>Descrição do produto</em>
                <u>Comprar</u>
              </div>
            ))}
          </div>
        </div>
        <input type="range" min={0} max={100} value={pos} aria-label="Quanto mostrar do site genérico" onChange={(e) => setPos(+e.target.value)} />
        <span className="alca" aria-hidden="true" />
      </div>
      <div className="compare-legendas">
        <p>
          <b>Genérico:</b> cara de qualquer negócio, produto sem apetite.
        </p>
        <p>
          <b>Akai:</b> os seus pratos, o seu nome e um caminho curto até o pedido.
        </p>
      </div>
    </section>
  );
}
