import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { Chamada, fraseDaCena } from "@/components/Chamada";
import { Celular, Note, Telas } from "@/components/Molduras";
import { CENAS, type Cena } from "@/lib/cenas";
import { estreito, movimento } from "@/lib/env";
import { useNaTela } from "@/lib/hooks";
import { temVideo } from "@/lib/midia";
import { cn } from "@/lib/utils";
import { falar } from "./Topo";

// segundos de uma cena sem o clipe final: imagens passam rápido, telas do sistema ficam mais para dar tempo de ver
const IMAGEM = 3;
const APRESENTACAO = 7;
const duracaoDe = (c: (typeof CENAS)[number]) => c.duracao ?? ("aparelho" in c.provisorio ? APRESENTACAO : IMAGEM);
const semClipe = (cena: number) => duracaoDe(CENAS[cena]);
const TROCA = 300; // ms: a faixa cobre a tela e só então a cena muda
/** Nas cenas com celular ou notebook a faixa passa por trás do aparelho, nunca por cima. */
const temAparelho = (i: number) => "aparelho" in CENAS[i].provisorio;

/** Duas faixas que cruzam a cena; o sentido alterna a cada troca. */
function Passagem({ n }: { n: number }) {
  if (n === 0) return null;
  return (
    <div className={cn("passagem", n % 2 === 0 && "volta")} key={n} aria-hidden="true">
      <i />
      <i />
    </div>
  );
}
const emPe = matchMedia("(max-aspect-ratio: 1/1)").matches;

/** undefined: procurando; null: sem clipe final */
type Clipe = { src: string; inteiro: boolean } | null | undefined;

async function procurar(cena: Cena): Promise<Clipe> {
  if (!movimento) return null;
  const vertical = `midia/filme/${cena.id}.mp4`;
  const deitado = `midia/filme/${cena.id}-horizontal.mp4`;
  const [primeiro, segundo] = emPe ? [vertical, deitado] : [deitado, vertical];
  const existe = async (src: string) => __CLIPES__.includes(src.slice("midia/filme/".length)) && (await temVideo(src));
  if (await existe(primeiro)) return { src: primeiro, inteiro: false };
  if (await existe(segundo)) return { src: segundo, inteiro: true };
  return null;
}

/** No celular em pé tenta a versão -vertical; se não existir, o navegador passa para a deitada. */
const fontes = (src: string) => (
  <>
    {emPe && src.startsWith("midia/") && <source src={src.replace(".mp4", "-vertical.mp4")} type="video/mp4" />}
    <source src={src} type="video/mp4" />
  </>
);

function Fundo({ cena, ativa, pausado, t, soFundo }: { cena: Cena; ativa: boolean; pausado: boolean; t: number; soFundo?: boolean }) {
  const p = cena.provisorio;
  const ref = useRef<HTMLVideoElement>(null);
  const video = "video" in p ? p.video : "aparelho" in p ? p.fundoVideo : undefined;
  const tela = useRef<HTMLVideoElement>(null);
  const telaVideo = "aparelho" in p && movimento ? p.telaVideo : undefined;

  // a gravação da tela recomeça a cada entrada na cena e para junto com o filme
  useEffect(() => {
    if (!ativa && tela.current) tela.current.currentTime = 0;
  }, [ativa]);
  useEffect(() => {
    if (ativa && !pausado) tela.current?.play().catch(() => {});
    else tela.current?.pause();
  }, [ativa, pausado]);

  useEffect(() => {
    if (ativa && !pausado) ref.current?.play().catch(() => {});
    else ref.current?.pause();
  }, [ativa, pausado]);

  if ("aparelho" in p) {
    const n = Math.min(Math.floor((t / duracaoDe(cena)) * p.telas.length), p.telas.length - 1);
    const telas = p.telas.map((nome) => ({ nome, alt: cena.onde }));
    return (
      <>
        <div className="fundo apagado">
          <img src={p.fundo} alt="" />
          {/* no celular o fundo fica só na foto: dois vídeos ao mesmo tempo travam aparelho simples */}
          {video && movimento && !estreito && (
            <video ref={ref} muted loop playsInline preload={ativa ? "auto" : "metadata"}>
              {fontes(video)}
            </video>
          )}
        </div>
        {soFundo ? null : p.aparelho === "celular" ? (
          <Celular>
            <Telas telas={telas} ativa={n} />
          </Celular>
        ) : (
          <Note>
            {telaVideo ? (
              <video ref={tela} className="tela-video" src={telaVideo} muted playsInline preload="auto" aria-label="Pedidos mudando de etapa no painel" />
            ) : (
              <Telas telas={telas} ativa={n} larga />
            )}
          </Note>
        )}
      </>
    );
  }
  if ("prato" in p) {
    return (
      <div className="fundo prato-cena">
        <img src={`pratos/P${String(p.prato).padStart(2, "0")}.webp`} alt="" width={1000} height={1000} />
      </div>
    );
  }
  return (
    <div className="fundo">
      {"foto" in p && <img src={p.foto} alt="" />}
      {video && movimento && (
            <video ref={ref} muted loop playsInline preload={ativa ? "auto" : "metadata"}>
              {fontes(video)}
            </video>
          )}
      {video && !movimento && <img src="fotos/A01.webp" alt="" />}
    </div>
  );
}

export function Filme() {
  const secao = useRef<HTMLElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const visivel = useNaTela(secao, "-35% 0px");
  const [cena, setCena] = useState(0);
  const [anterior, setAnterior] = useState<number>();
  const [t, setT] = useState(0);
  const [pausado, setPausado] = useState(!movimento);
  const [fim, setFim] = useState(false);
  const [clipes, setClipes] = useState<Clipe[]>([]);
  const espera = useRef(0);
  const [cortinaFoi, setCortinaFoi] = useState(false);
  const [abrindo, setAbrindo] = useState(movimento);

  // o filme só começa depois que a cortina de abertura sai
  useEffect(() => {
    const id = setTimeout(() => setAbrindo(false), 1300);
    return () => clearTimeout(id);
  }, []);

  const ultima = CENAS.length - 1;
  // a próxima cena só carrega depois da abertura, para não disputar com o primeiro vídeo
  const proxima = !abrindo && cena < ultima ? cena + 1 : undefined;
  const clipe = clipes[cena];

  // procura o clipe da cena atual e já deixa o próximo carregando
  useEffect(() => {
    [cena, cena + 1].forEach((i) => {
      if (CENAS[i]) procurar(CENAS[i]).then((c) => setClipes((v) => (v[i] !== undefined ? v : Object.assign([...v], { [i]: c }))));
    });
  }, [cena]);

  const ir = useCallback(
    (i: number) => {
      const alvo = Math.max(0, Math.min(ultima, i));
      setAnterior(cena);
      setCena(alvo);
      setT(0);
      setFim(false);
      espera.current = 0;
      const v = videos.current[alvo];
      if (v) v.currentTime = 0;
    },
    [cena, ultima],
  );

  // onde: cena em que a faixa é desenhada (atrás do aparelho); null = por cima, entre duas imagens
  const [faixa, setFaixa] = useState<{ n: number; onde: number | null }>({ n: 0, onde: null });
  const troca = useRef<number>(undefined);

  /** Muda de cena. A faixa sai na frente chamando a próxima. */
  const trocar = useCallback(
    (i: number) => {
      const alvo = Math.max(0, Math.min(ultima, i));
      window.clearTimeout(troca.current);
      troca.current = undefined;
      if (alvo === cena || !movimento) return ir(alvo);
      // chegando numa apresentação: troca na hora, com a faixa atrás do aparelho
      const chega = temAparelho(alvo);
      setFaixa((f) => ({ n: f.n + 1, onde: chega ? alvo : temAparelho(cena) ? cena : null }));
      if (chega) return ir(alvo);
      troca.current = window.setTimeout(() => {
        troca.current = undefined;
        ir(alvo);
      }, TROCA);
    },
    [cena, ir, ultima],
  );

  const roda = !pausado && visivel && !fim && !abrindo;

  useEffect(() => {
    const v = videos.current[cena];
    videos.current.forEach((o, i) => i !== cena && o?.pause());
    if (!v) return;
    if (roda) v.play().catch((e: DOMException) => e.name === "NotAllowedError" && setPausado(true));
    else v.pause();
  }, [cena, roda, clipe]);

  useEffect(() => {
    if (!roda) return;
    const id = setInterval(() => {
      if (document.hidden || clipes[cena] === undefined || troca.current !== undefined) return;
      const v = videos.current[cena];
      const fimDaCena = v ? v.ended : t >= semClipe(cena);
      if (!fimDaCena) {
        setT(v ? v.currentTime : t + 0.1);
        return;
      }
      if (cena === ultima) {
        setFim(true);
        return;
      }
      // segura o último quadro até o próximo clipe estar pronto (no máximo 2,5 s)
      const p = videos.current[cena + 1];
      if ((clipes[cena + 1] === undefined || (p && p.readyState < 3)) && espera.current < 25) {
        espera.current += 1;
        return;
      }
      trocar(cena + 1);
    }, 100);
    return () => clearInterval(id);
  }, [roda, cena, t, clipes, trocar, ultima]);

  const teclas = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") trocar(cena + 1);
    if (e.key === "ArrowLeft") trocar(cena - 1);
  };

  const atual = CENAS[cena];
  const duracao = videos.current[cena]?.duration || semClipe(cena);
  const fr = Math.min(t / duracao, 1);
  const frase = fim ? undefined : fraseDaCena(atual.id);
  const camadas = [...new Set([anterior, cena, proxima].filter((i): i is number => i !== undefined))];

  // como nos Stories: tocar/clicar ou arrastar para o lado. Botões e links seguem com a função deles.
  const gesto = useRef<{ x: number; y: number } | null>(null);
  const arrastou = useRef(false);
  const livre = (alvo: EventTarget) => !fim && !abrindo && !(alvo as HTMLElement).closest("a, button, .controles, .fim");
  const passar = (d: 1 | -1) => (d === 1 && cena === ultima ? setFim(true) : trocar(cena + d));

  const inicioDoGesto = (e: PointerEvent) => {
    arrastou.current = false;
    gesto.current = e.isPrimary && livre(e.target) ? { x: e.clientX, y: e.clientY } : null;
  };
  const fimDoGesto = (e: PointerEvent) => {
    const g = gesto.current;
    gesto.current = null;
    if (!g) return;
    const dx = e.clientX - g.x;
    // arraste para o lado; rolar a página para baixo não conta
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(e.clientY - g.y)) return;
    arrastou.current = true;
    passar(dx < 0 ? 1 : -1);
  };
  const tocarNaTela = (e: MouseEvent<HTMLElement>) => {
    // o clique que o mouse dispara no fim de um arraste não conta de novo
    if (arrastou.current || !livre(e.target)) return;
    const r = e.currentTarget.getBoundingClientRect();
    passar(e.clientX - r.left < r.width * 0.3 ? -1 : 1);
  };

  return (
    <section onClick={tocarNaTela} onPointerDown={inicioDoGesto} onPointerUp={fimDoGesto} onDragStart={(e) => e.preventDefault()} className={cn("filme", pausado && "parado")} id="inicio" ref={secao} aria-label="Filme: um pedido do começo ao fim" onKeyDown={teclas}>
      <h1 className="so-leitor">O delivery do seu restaurante, com a sua cara.</h1>
      {camadas.map((i) => {
        const c = clipes[i];
        const ativa = i === cena;
        return (
          <div key={i} className={cn("camada-filme", ativa ? "ativa" : i === anterior ? "saindo" : "esperando", c?.inteiro && "inteiro")} aria-hidden={!ativa}>
            {(!c || c.inteiro) && <Fundo soFundo={!!c} cena={CENAS[i]} ativa={ativa && !c} pausado={!roda} t={ativa ? t : i < cena ? semClipe(i) : 0} />}
            {faixa.onde === i && !fim && <Passagem n={faixa.n} />}
            {temAparelho(i) && (i === cena || i === anterior) && !fim && <Chamada cena={i} frase={abrindo ? undefined : fraseDaCena(CENAS[i].id)} />}
            {c && (
              <video
                className="clipe-final"
                ref={(el) => {
                  videos.current[i] = el;
                  return () => {
                    videos.current[i] = null;
                  };
                }}
                src={c.src}
                muted
                playsInline
                preload="auto"
              />
            )}
          </div>
        );
      })}

      <Chamada cena={cena} frase={abrindo || temAparelho(cena) ? undefined : frase} />
      {faixa.onde === null && !fim && <Passagem n={faixa.n} />}
      {movimento && !cortinaFoi && (
        <div className="cortina-filme" aria-hidden="true" onAnimationEnd={(e) => e.animationName === "abre" && setCortinaFoi(true)}>
          <div className="cortina-marca">
            <img src="marca/akai-icone.svg" alt="" />
            <b>Akai.</b>
            <span>Delivery oriental</span>
          </div>
        </div>
      )}

      <div className={cn("legenda-cena", cena === 0 && "sem-titulo")}>
        <span className="onde">{atual.onde}</span>
        <p className={cn("titulo", cena === 0 && "grande")} key={cena}>
          {atual.titulo}
        </p>
        <p>{atual.texto}</p>
        {atual.nota && <p className="ressalva">{atual.nota}</p>}
        {cena === 0 && !fim && (
          <a className="botao" {...falar}>
            Falar com a equipe
          </a>
        )}
      </div>

      {pausado && !fim && (
        <button type="button" className="play-grande" onClick={() => setPausado(false)}>
          Tocar o filme
        </button>
      )}

      {fim && (
        <div className="fim">
          <img src="marca/akai-icone.svg" alt="" />
          <p>Seu restaurante pode receber pedidos assim.</p>
          <a className="botao" {...falar}>
            Falar com a equipe
          </a>
          <a className="botao vazado" href="#o-que-e">
            Conhecer o Akai
          </a>
          <button
            type="button"
            className="botao vazado"
            onClick={() => {
              ir(0);
              setPausado(false);
            }}
          >
            Ver de novo
          </button>
        </div>
      )}

      <div className="controles">
        <div className="capitulos" role="group" aria-label="Cenas do filme">
          {CENAS.map((c, i) => (
            <button key={c.id} type="button" className="cap" aria-label={`Cena ${i + 1}: ${c.capitulo}`} title={c.capitulo} aria-current={i === cena || undefined} onClick={() => trocar(i)}>
              <i style={{ "--t": i < cena ? 1 : i === cena ? (pausado ? 1 : fr) : 0 } as CSSProperties} />
            </button>
          ))}
        </div>
        <div className="botoes">
          <button type="button" className="ic voltar" aria-label="Cena anterior" disabled={cena === 0} onClick={() => trocar(cena - 1)} />
          <button type="button" className={cn("ic", pausado ? "tocar" : "pausar")} aria-label={pausado ? "Tocar" : "Pausar"} onClick={() => setPausado(!pausado)} />
          <button type="button" className="ic avancar" aria-label="Próxima cena" disabled={cena === ultima} onClick={() => trocar(cena + 1)} />
          <span className="conta">
            {cena + 1} de {CENAS.length}
          </span>
          <a className="pula" href="#pratos">
            Pular filme
          </a>
        </div>
      </div>
    </section>
  );
}
