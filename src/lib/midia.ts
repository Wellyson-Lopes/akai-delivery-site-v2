// Troca automática: usa o arquivo final de midia/ quando ele existe, senão o provisório.
const cache = new Map<string, Promise<boolean>>();

function provar(url: string, testar: (ok: (v: boolean) => void) => void) {
  let p = cache.get(url);
  if (!p) {
    p = new Promise<boolean>(testar);
    cache.set(url, p);
  }
  return p;
}

export const temImagem = (url: string) =>
  provar(url, (ok) => {
    const i = new Image();
    i.onload = () => ok(true);
    i.onerror = () => ok(false);
    i.src = url;
  });

export const temVideo = (url: string) =>
  provar(url, (ok) => {
    const v = document.createElement("video");
    v.preload = "metadata";
    v.muted = true;
    v.onloadedmetadata = () => ok(true);
    v.onerror = () => ok(false);
    v.src = url;
  });
