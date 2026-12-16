import type { ReactNode } from "react";
import SpotlightCard from "@/components/SpotlightCard";

const icones: Record<string, ReactNode> = {
  instala: (<><path className="t" d="M8 26v20a4 4 0 0 0 4 4h40a4 4 0 0 0 4-4V26" /><path className="t anim-desce" d="M32 8v28m-10-10 10 10 10-10" /></>),
  treino: (<><path className="t" d="M4 24 32 12l28 12-28 12z" /><path className="t" d="M16 30v13c8 7 24 7 32 0V30" /><path className="t anim-balanca" d="M54 27v18" /></>),
  suporte: (<><path className="t" d="M12 34v-4a20 20 0 0 1 40 0v4" /><rect className="t" x="8" y="33" width="10" height="16" rx="4" /><rect className="t" x="46" y="33" width="10" height="16" rx="4" /><path className="t anim-pisca" d="M50 49c0 6-6 8-15 8" /></>),
  facil: <path className="t anim-toca" d="M26 34V14a5 5 0 0 1 10 0v17l12 3c5 1 7 5 6 10l-2 14H28L14 40c-2-4 3-8 7-4z" />,
  funcoes: (<><rect className="t" x="9" y="9" width="20" height="20" rx="4" /><rect className="t" x="35" y="9" width="20" height="20" rx="4" /><rect className="t" x="9" y="35" width="20" height="20" rx="4" /><rect className="t anim-gira" x="35" y="35" width="20" height="20" rx="4" /></>),
  modelo: (<><circle className="t" cx="32" cy="32" r="24" /><circle className="c1" cx="22" cy="24" r="4" /><circle className="c2 anim-pisca" cx="38" cy="20" r="4" /><circle className="c3" cx="45" cy="34" r="4" /><path className="t" d="M32 56c-8-6 2-12-2-18" /></>),
};
const cartoes = [
  ["instala", "Instalação fácil", "A gente prepara a loja e o painel do seu restaurante para você começar."],
  ["treino", "Treinamento para uso", "Você e sua equipe aprendem a receber pedidos e a mexer no cardápio."],
  ["suporte", "Suporte mensal", "Surgiu dúvida no meio do movimento? Nossa equipe acompanha você."],
  ["facil", "Fácil de usar", "Botões grandes e palavras do dia a dia, para quem atende e para quem pede."],
  ["funcoes", "Muitas funcionalidades", "Pedidos, cardápio, promoções, entrega, clientes e relatórios no mesmo painel."],
  ["modelo", "Modelo individual", "Logo, cores e detalhes de cada restaurante. A sua loja não parece a do vizinho."],
] as const;

export function Cartoes() {
  return (
    <section className="cartoes-sec" id="por-nos">
      <div className="cabeca surge">
        <h2>Você não fica sozinho com o sistema</h2>
      </div>
      <ul className="cartoes">
        {cartoes.map(([i, t, p]) => (
          <li key={i} className="surge">
            <SpotlightCard className="cartao" spotlightColor="#C9A24D" intensity={0.3}>
              <svg viewBox="0 0 64 64" aria-hidden="true">
                {icones[i]}
              </svg>
              <h3>{t}</h3>
              <p>{p}</p>
            </SpotlightCard>
          </li>
        ))}
      </ul>
    </section>
  );
}
