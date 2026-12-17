import { AnimatePresence, motion } from "motion/react";
import type { CSSProperties } from "react";
import { movimento } from "@/lib/env";

type Frase = { olho?: string; texto: string };

const MARCA: Frase = { olho: "Akai Delivery", texto: "O seu delivery de comida oriental" };
const BASICO: Frase = { olho: "Chega do mesmo", texto: "Cansou de modelos básicos e tradicionais?" };
const TAXAS: Frase = { olho: "Sem depender de ninguém", texto: "Cansado de plataformas que cobram caro por pedido?" };
const SUA: Frase = { olho: "Com o Akai", texto: "A sua marca, o seu cliente, o seu pedido" };

const CARDAPIO: Frase = { olho: "No celular", texto: "O seu cardápio na mão do cliente" };
const TOQUES: Frase = { olho: "Sem complicação", texto: "Do pedido ao pagamento em poucos toques" };
const ETAPAS: Frase = { olho: "No balcão", texto: "Arraste o pedido e acompanhe cada etapa" };

/** Cada frase aparece uma vez por exibição. Nas cenas com telas ela fica atrás do aparelho. */
const POR_CENA: Record<string, Frase> = { "c01-fome": MARCA, "c07-para-cozinha": BASICO, "c08-salmao": TAXAS, "c10-hot-roll": SUA, "c02-escolhendo": CARDAPIO, "c03-confirmando": TOQUES, "c04-pedido-chega": ETAPAS };

export const fraseDaCena = (id: string): Frase | undefined => POR_CENA[id];

/** Onde cada frase aparece; muda a cada passagem. */
const LUGARES = ["alto-centro", "meio-direita", "meio-esquerda", "alto-direita", "meio-centro"] as const;
const lugarDaFrase = (frase: Frase) => ([CARDAPIO, TOQUES, ETAPAS].includes(frase) ? "alto-esquerda" : LUGARES[[MARCA, BASICO, TAXAS, SUA].indexOf(frase)]);

const FITA = ["Akai Delivery", "Loja própria", "Comida oriental", "Painel de pedidos", "A sua marca"];

export function Chamada({ cena, frase }: { cena: number; frase?: Frase }) {
  const lugar = frase ? lugarDaFrase(frase) : "alto-centro";
  const lado = lugar.endsWith("esquerda") ? -1 : 1;

  return (
    <div className="chamada" aria-hidden="true">
      <AnimatePresence mode="wait">
        {frase && (
          <motion.div
            key={`${cena}-${frase.texto}`}
            className={`chamada-passo ${lugar}`}
            initial={{ opacity: 0, x: 80 * lado, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -80 * lado, scale: 0.96 }}
            transition={{ duration: movimento ? 0.28 : 0, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="chamada-bloco">
              {frase.olho && <span className="chamada-olho">{frase.olho}</span>}
              <p>
                {frase.texto.split(" ").map((palavra, i) => (
                  <span key={i} style={{ "--i": i } as CSSProperties}>
                    {palavra}{" "}
                  </span>
                ))}
              </p>
            </div>
            {/* a faixa vai de ponta a ponta da tela, nunca termina no meio */}
            <div className="fita">
              <div>
                {[0, 1].map((volta) => (
                  <span key={volta}>
                    {[...FITA, ...FITA].map((item, i) => (
                      <b key={i}>{item}</b>
                    ))}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
