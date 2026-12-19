import { useEffect, useRef, useState } from "react";
import { Telas, type Tela } from "@/components/Molduras";

/** Passa de uma tela para a próxima sozinha, só enquanto está visível. Sem movimento, fica na primeira. */
export function TelasGira({ telas, larga, intervalo = 3200, atraso = 0 }: { telas: Tela[]; larga?: boolean; intervalo?: number; atraso?: number }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    let t = 0;
    const io = new IntersectionObserver(([e]) => {
      window.clearTimeout(t);
      window.clearInterval(id);
      if (e.isIntersecting) t = window.setTimeout(() => (id = window.setInterval(() => setN((v) => (v + 1) % telas.length), intervalo)), atraso);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
      window.clearInterval(id);
    };
  }, [telas.length, intervalo, atraso]);
  return (
    <div ref={ref} className="gira">
      <Telas telas={telas} ativa={n} larga={larga} />
    </div>
  );
}
