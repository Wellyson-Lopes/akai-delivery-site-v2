import { Celular, Note, Telas } from "@/components/Molduras";
import { Prato } from "@/components/Prato";
import { Marquee } from "@/components/ui/marquee";

const fila = (ids: number[]) => ids.map((n) => <Prato key={n} n={n} className="prato-gira" />);

export function Esteira() {
  return (
    <div className="esteira" id="pratos" aria-hidden="true">
      <Marquee pauseOnHover className="[--duration:38s] [--gap:1.6rem]" repeat={3}>
        {fila([1, 2, 3, 4, 5, 6])}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:44s] [--gap:1.6rem]" repeat={3}>
        {fila([7, 8, 9, 10, 11, 12])}
      </Marquee>
    </div>
  );
}

export function OQue() {
  return (
    <section className="oque" id="o-que-e">
      <div className="cabeca surge">
        <h2>Akai é o sistema de delivery feito para a cozinha oriental</h2>
        <p>Japonês, chinês, poke, yakisoba. Duas partes que conversam entre si.</p>
      </div>
      <div className="duas">
        <article className="lado surge">
          <div className="cena-mini">
            <Celular className="inclina-e">
              <Telas telas={[{ nome: "loja-combinado", alt: "Monte seu combinado na loja Akai" }]} />
            </Celular>
          </div>
          <h3>A loja, para quem tem fome</h3>
          <p>Seu cardápio com fotos grandes, sacola, entrega ou retirada e pagamento. O cliente pede pelo navegador, sem instalar nada.</p>
        </article>
        <article className="lado surge">
          <div className="cena-mini">
            <Note>
              <Telas larga telas={[{ nome: "painel-pedidos-3", alt: "Quadro de pedidos do painel Akai" }]} />
            </Note>
          </div>
          <h3>O painel, para quem cozinha e administra</h3>
          <p>Cada pedido aparece na tela com itens, endereço e pagamento. Você aceita, prepara e despacha.</p>
        </article>
      </div>
    </section>
  );
}
