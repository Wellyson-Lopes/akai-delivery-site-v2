import { Celular, Note, type Tela } from "@/components/Molduras";
import { TelasGira } from "@/components/TelasGira";

const modelos: { id: string; nome: string; texto: string; pc: Tela[]; cel: Tela[] }[] = [
  {
    id: "akai",
    nome: "Modelo Akai",
    texto: "Claro, com a mesa de pratos que gira e o atalho para montar o combinado. Serve para qualquer cozinha oriental.",
    pc: [
      { nome: "akai-pc-1", alt: "Modelo Akai no computador: início com o prato em destaque" },
      { nome: "akai-pc-2", alt: "Modelo Akai no computador: monte seu combinado" },
      { nome: "akai-pc-3", alt: "Modelo Akai no computador: cardápio completo" },
      { nome: "akai-pc-4", alt: "Modelo Akai no computador: rodapé" }
    ],
    cel: [
      { nome: "akai-cel-1", alt: "Modelo Akai no celular: início" },
      { nome: "akai-cel-2", alt: "Modelo Akai no celular: monte seu combinado" },
      { nome: "akai-cel-3", alt: "Modelo Akai no celular: cardápio" },
      { nome: "akai-cel-4", alt: "Modelo Akai no celular: rodapé" }
    ],
  },
  {
    id: "japones",
    nome: "Modelo japonês",
    texto: "Fundo escuro, vermelho e ouro, cortina de entrada, prato da vez e cardápio por categoria. Feito para restaurante japonês.",
    pc: [
      { nome: "japones-pc-1", alt: "Modelo japonês no computador: prato da vez" },
      { nome: "japones-pc-2", alt: "Modelo japonês no computador: mais pedidos" },
      { nome: "japones-pc-3", alt: "Modelo japonês no computador: cardápio" },
      { nome: "japones-pc-4", alt: "Modelo japonês no computador: cru ou maçaricado" },
      { nome: "japones-pc-5", alt: "Modelo japonês no computador: rodapé" }
    ],
    cel: [
      { nome: "japones-cel-1", alt: "Modelo japonês no celular: início" },
      { nome: "japones-cel-2", alt: "Modelo japonês no celular: mais pedidos" },
      { nome: "japones-cel-3", alt: "Modelo japonês no celular: cardápio" },
      { nome: "japones-cel-4", alt: "Modelo japonês no celular: da cozinha" },
      { nome: "japones-cel-5", alt: "Modelo japonês no celular: rodapé" }
    ],
  },
  {
    id: "chines",
    nome: "Modelo chinês",
    texto: "Amarelo e vermelho vivos, lanternas, cardápio numerado e pedido sempre à vista. Feito para restaurante chinês.",
    pc: [
      { nome: "chines-pc-1", alt: "Modelo chinês no computador: início com lanternas" },
      { nome: "chines-pc-2", alt: "Modelo chinês no computador: mais pedidos" },
      { nome: "chines-pc-3", alt: "Modelo chinês no computador: cardápio por categoria" },
      { nome: "chines-pc-4", alt: "Modelo chinês no computador: rodapé" },
    ],
    cel: [
      { nome: "chines-cel-1", alt: "Modelo chinês no celular: início" },
      { nome: "chines-cel-2", alt: "Modelo chinês no celular: mais pedidos" },
      { nome: "chines-cel-3", alt: "Modelo chinês no celular: cardápio" },
      { nome: "chines-cel-4", alt: "Modelo chinês no celular: rodapé" },
    ],
  },
];

/** Exemplos de modelo de loja; cada um passa por várias partes da loja no computador e no celular. */
export function Modelos() {
  return (
    <section className="modelos" id="dois-modelos">
      <div className="cabeca surge">
        <h2>Vários modelos para escolher, ou crie o seu</h2>
        <p>Estes são alguns exemplos. Você pode escolher um deles ou criar um modelo do zero, só seu, descrito do seu jeito: cores, logo, estilo e cardápio.</p>
      </div>
      <div className="modelos-grade">
        {modelos.map((m, i) => (
          <article key={m.id} className="modelo surge">
            <div className="modelo-palco">
              <Note>
                <TelasGira larga telas={m.pc} atraso={i * 900} />
              </Note>
              <div className="modelo-cel">
                <Celular>
                  <TelasGira telas={m.cel} atraso={i * 900 + 450} intervalo={3600} />
                </Celular>
              </div>
            </div>
            <h3>{m.nome}</h3>
            <p>{m.texto}</p>
          </article>
        ))}
      </div>
      <p className="legenda">Telas reais de exemplos, com nome e cardápio de demonstração. Seu modelo pode ser totalmente diferente.</p>
    </section>
  );
}
