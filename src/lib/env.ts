type Rede = { saveData?: boolean; effectiveType?: string };
const nav = navigator as Navigator & { connection?: Rede; deviceMemory?: number };

export const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const leve =
  !!nav.connection?.saveData ||
  /2g/.test(nav.connection?.effectiveType ?? "") ||
  (nav.deviceMemory ?? 8) <= 2 ||
  (nav.hardwareConcurrency || 8) <= 2;
export const movimento = !calmo && !leve;
export const estreito = matchMedia("(max-width: 600px)").matches;
export const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;

declare global {
  interface Window {
    AKAI_CONFIG?: { whatsapp?: string; mensagem?: string };
  }
}
const cfg = window.AKAI_CONFIG ?? {};
export const numero = String(cfg.whatsapp ?? "").replace(/\D/g, "");
export const mensagem = cfg.mensagem ?? "";
export const zap = (texto: string) => `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
