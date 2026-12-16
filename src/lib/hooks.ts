import { useEffect, useState, type RefObject } from "react";

export function useNaTela(ref: RefObject<Element | null>, margem = "0px") {
  const [dentro, setDentro] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => setDentro(e.isIntersecting), { rootMargin: margem });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, margem]);
  return dentro;
}
