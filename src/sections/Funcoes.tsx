const cliente = [
  ["Pedido sem cadastro", "Sem senha para criar. O telefone já reconhece quem pediu antes no mesmo aparelho."],
  ["Monte seu combinado", "O cliente toca nos pratos e vê a bandeja se encher, com o total somando."],
  ["Busca e categorias", "Temaki, hot roll, bebida: acha em um toque."],
  ["Molhos, embalagem e hashi", "Os adicionais aparecem na hora de fechar o pedido."],
  ["Entrega ou retirada", "O CEP preenche a rua e o bairro define a taxa e o tempo."],
  ["Pix, cartão ou na porta", "Pix e cartão pelo Mercado Pago, ou dinheiro com troco e maquininha."],
  ["Acompanhar o pedido", "O cliente vê em que etapa está, pelo código ou pelo telefone."],
];
const dono = [
  ["Quadro de pedidos", "Novos, em preparo, saiu e concluídos, com alerta sonoro."],
  ["Cardápio na sua mão", "Mude preço, foto e descrição, pause o que acabou e crie pratos novos."],
  ["Promoções com dia marcado", "Escolha os dias da semana ou o período e o preço volta sozinho depois."],
  ["Taxa por bairro", "Informe o raio de entrega e ajuste taxa e tempo de cada bairro no mapa."],
  ["Seus clientes", "Veja quem pediu, quanto comprou e o que pediu cada um."],
  ["Vendas em gráficos", "Faturamento, ticket médio, horários e mais vendidos, com PDF."],
  ["Equipe com acessos", "Dono, gerente, atendente e cozinha, cada um vendo o que precisa."],
  ["Fotos e vídeos da loja", "Troque as imagens pelo próprio painel quando quiser."],
];

function Coluna({ titulo, itens, extra = "" }: { titulo: string; itens: string[][]; extra?: string }) {
  return (
    <div className={`func-col ${extra}`}>
      <h3>
        {titulo}
      </h3>
      <ul>
        {itens.map(([t, p]) => (
          <li key={t} className="surge">
            <h4>{t}</h4>
            <p>{p}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Funcoes() {
  return (
    <section className="funcoes" id="funcoes">
      <div className="cabeca surge">
        <h2>Tudo o que já vem no Akai</h2>
      </div>
      <div className="func-grade">
        <Coluna titulo="Para o seu cliente" itens={cliente} />
        <Coluna titulo="Para o seu restaurante" itens={dono} extra="dono" />
      </div>
    </section>
  );
}
