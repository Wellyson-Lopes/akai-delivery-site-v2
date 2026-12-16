import { useState, type FormEvent } from "react";
import { Logo } from "@/components/Marca";
import { Midia } from "@/components/Midia";
import { Prato } from "@/components/Prato";
import { mensagem, numero, zap } from "@/lib/env";

const campos = [
  ["nome", "Seu nome", "name"],
  ["restaurante", "Nome do restaurante", "organization"],
  ["cidade", "Cidade", "address-level2"],
] as const;

export function Contato() {
  const [retorno, setRetorno] = useState("");

  // nada é guardado nem enviado pelo site: com número configurado, só abre o WhatsApp
  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!numero) {
      setRetorno("O contato ainda não está ligado, então nada foi enviado. Em breve você fala com a equipe por aqui.");
      return;
    }
    const d = new FormData(e.currentTarget);
    const linhas = [...campos.map(([k, r]) => [k, r]), ["duvida", "Quero saber"]].filter(([k]) => d.get(k)).map(([k, r]) => `${r}: ${d.get(k)}`);
    window.open(zap([mensagem, ...linhas].join("\n")), "_blank", "noopener");
    setRetorno("Abrimos o WhatsApp com a sua mensagem. É só enviar.");
  };

  return (
    <section className="contato" id="contato">
      <div className="contato-cena">
        <Midia video="v06-entrega" provisorio="entrega" />
      </div>
      <div className="contato-texto surge">
        <h2>Fale com nossa equipe de vendas e suporte</h2>
        <p>Contamos todos os detalhes e ajudamos a finalizar o seu pedido.</p>
        <a className="botao ouro" {...(numero ? { href: zap(mensagem), target: "_blank", rel: "noopener" } : { href: "#formulario" })}>
          Chamar no WhatsApp
        </a>
        <Prato n={1} alt="Combinado de sushi em tábua de madeira" />
      </div>
      <form className="formulario surge" id="formulario" onSubmit={enviar} noValidate>
        {campos.map(([k, r, ac]) => (
          <label key={k}>
            {r}
            <input name={k} autoComplete={ac} maxLength={80} />
          </label>
        ))}
        <label>
          O que você quer saber
          <textarea name="duvida" rows={3} maxLength={500} />
        </label>
        <button className="botao" type="submit">
          Quero falar com a equipe
        </button>
        <p className="retorno" role="status" aria-live="polite">
          {retorno}
        </p>
      </form>
    </section>
  );
}

export function Rodape() {
  return (
    <footer className="rodape">
      <Logo />
      <p>Sistema de pedidos para restaurantes orientais: loja do cliente e painel da cozinha.</p>
      <a href="#inicio">Voltar ao começo</a>
    </footer>
  );
}
