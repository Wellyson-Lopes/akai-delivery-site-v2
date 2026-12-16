import { Prato } from "@/components/Prato";
import SpotlightCard from "@/components/SpotlightCard";

const razoes = [
  [2, "Nigiris de salmão", "O cliente é seu", "Nome, telefone e histórico de pedidos ficam no seu painel."],
  [4, "Hot rolls com molho", "Ninguém ao lado", "Na sua loja só aparecem os seus pratos. Não há vizinho disputando a atenção."],
  [9, "Gyozas dourados", "Você decide", "Preço, promoção, bairro atendido e taxa de entrega são escolhas suas."],
] as const;

function Rota({ classe, titulo, meio }: { classe: string; titulo: string; meio: string }) {
  return (
    <div className={`rota surge ${classe}`}>
      <h3>{titulo}</h3>
      <ol>
        <li>Seu cliente</li>
        <li className="meio-caminho">{meio}</li>
        <li>Seu restaurante</li>
      </ol>
      <div className="pista" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

export function PorQue() {
  return (
    <section className="porque" id="por-que">
      <div className="ripas" aria-hidden="true" />
      <div className="cabeca surge">
        <h2>Chega de pagar pedágio em cada pedido</h2>
        <p>Plataformas de entrega ficam com uma porcentagem alta e com o contato do cliente.</p>
      </div>
      <div className="rotas">
        <Rota classe="ruim" titulo="Por um marketplace" meio="A plataforma fica com uma fatia e com o contato" />
        <Rota classe="boa" titulo="Pela sua loja Akai" meio="A loja leva a sua marca e o pedido é seu" />
      </div>
      <ul className="razoes">
        {razoes.map(([n, alt, t, p]) => (
          <li key={t} className="surge">
            <SpotlightCard className="razao" spotlightColor="#C9A24D" intensity={0.25}>
              <Prato n={n} alt={alt} />
              <h3>{t}</h3>
              <p>{p}</p>
            </SpotlightCard>
          </li>
        ))}
      </ul>
      <p className="nota surge">
        O Akai pode andar junto com o que você já usa: comece mandando seus clientes fiéis para a sua própria loja. Pagamentos online têm a tarifa do Mercado Pago, na sua própria conta.
      </p>
    </section>
  );
}
