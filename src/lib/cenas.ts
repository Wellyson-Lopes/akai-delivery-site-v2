export type Provisorio =
  | { video: string }
  | { foto: string }
  | { prato: number }
  | { aparelho: "celular" | "notebook"; telas: string[]; fundo: string; fundoVideo?: string };

export type Cena = {
  id: string;
  capitulo: string;
  titulo: string;
  texto: string;
  onde: string;
  nota?: string;
  provisorio: Provisorio;
};

const painel = (n: number[]) => n.map((i) => `painel-pedidos-${i}`);

export const CENAS: Cena[] = [
  { id: "c01-fome", capitulo: "A fome bate", titulo: "O delivery do seu restaurante, com a sua cara.", texto: "Acompanhe um pedido do começo ao fim.", onde: "Em casa", provisorio: { video: "midia/videos/v04-cliente.mp4" } },
  { id: "c02-escolhendo", capitulo: "Escolhendo os pratos", titulo: "Ela escolhe na sua loja", texto: "Fotos grandes, cardápio e combinado, direto no navegador.", onde: "Celular do cliente", provisorio: { aparelho: "celular", telas: ["loja-inicio", "loja-cardapio", "loja-combinado"], fundo: "midia/fotos/f03-mesa.webp" } },
  { id: "c03-confirmando", capitulo: "Pedido confirmado", titulo: "Confere, informa o endereço e paga", texto: "Pix, cartão ou na hora de receber.", onde: "Celular do cliente", provisorio: { aparelho: "celular", telas: ["loja-pedido", "loja-dados", "loja-pagamento"], fundo: "midia/fotos/f03-mesa.webp" } },
  { id: "c04-pedido-chega", capitulo: "Chegou no restaurante", titulo: "O pedido aparece no balcão", texto: "No painel, com itens, endereço e pagamento.", onde: "Notebook do restaurante", provisorio: { aparelho: "notebook", telas: painel([1, 2, 3, 4]), fundo: "midia/fotos/f02-bancada.webp", fundoVideo: "midia/videos/v03-mesa-notebook.mp4" } },
  { id: "c05-aceita", capitulo: "Pedido aceito", titulo: "Um toque e o pedido é aceito", texto: "O cliente acompanha em que etapa está.", onde: "Notebook do restaurante", provisorio: { aparelho: "notebook", telas: painel([3, 4]), fundo: "midia/fotos/f02-bancada.webp" } },
  { id: "c06-comanda", capitulo: "A comanda", titulo: "A comanda segue para o preparo", texto: "Tudo o que foi pedido, sem anotar de novo.", onde: "Balcão", nota: "A impressão em impressora térmica ainda está em testes.", provisorio: { aparelho: "notebook", telas: painel([2]), fundo: "midia/fotos/f02-bancada.webp" } },
  { id: "c07-para-cozinha", capitulo: "Para a cozinha", titulo: "A cozinha já sabe o que fazer", texto: "Novos, em preparo, saiu e concluídos.", onde: "Cozinha", provisorio: { video: "midia/videos/v02-cozinha.mp4" } },
  { id: "c08-salmao", capitulo: "Salmão fresco", titulo: "Corte na hora", texto: "Seu preparo, do seu jeito.", onde: "Cozinha", provisorio: { video: "midia/videos/v09-corte.mp4" } },
  { id: "c09-enrolando", capitulo: "Enrolando", titulo: "Peça por peça", texto: "O sistema cuida do pedido. Você cuida do sabor.", onde: "Cozinha", provisorio: { video: "videos/sushiman.mp4" } },
  { id: "c10-hot-roll", capitulo: "Hot roll", titulo: "Quente e crocante", texto: "O prato que o cliente viu na foto.", onde: "Cozinha", provisorio: { video: "midia/videos/v05-macarico.mp4" } },
  { id: "c11-montagem", capitulo: "Montando a caixa", titulo: "A caixa ganha forma", texto: "Molhos, embalagem e hashi já vieram no pedido.", onde: "Cozinha", provisorio: { prato: 1 } },
  { id: "c12-pronto", capitulo: "Pedido pronto", titulo: "Pronto para sair", texto: "Um toque no painel muda a etapa do pedido.", onde: "Balcão", provisorio: { foto: "fotos/A05.webp" } },
  { id: "c13-grampeado", capitulo: "Embalado", titulo: "Embalado e fechado", texto: "A sua marca chega junto com o sabor.", onde: "Balcão", provisorio: { foto: "fotos/A05.webp" } },
  { id: "c14-motoboy", capitulo: "Com o motoboy", titulo: "Saiu para entrega", texto: "Taxa e tempo definidos por bairro.", onde: "Porta do restaurante", provisorio: { video: "videos/entrega.mp4" } },
  { id: "c15-na-rua", capitulo: "A caminho", titulo: "A caminho", texto: "O cliente consulta o pedido pelo código ou pelo telefone.", onde: "Na rua", provisorio: { video: "videos/entrega.mp4" } },
  { id: "c16-entrega", capitulo: "Na porta", titulo: "Chegou", texto: "Direto do seu restaurante para o seu cliente.", onde: "Casa do cliente", provisorio: { foto: "fotos/A05.webp" } },
  { id: "c17-hora-de-comer", capitulo: "Hora de comer", titulo: "Hora de comer", texto: "E o contato desse cliente fica com você.", onde: "Em casa", provisorio: { foto: "midia/fotos/f03-mesa.webp" } },
];
