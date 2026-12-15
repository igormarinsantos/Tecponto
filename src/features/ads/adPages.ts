// Lista única das páginas de anúncio: endereço e textos para o Google.
// Arquivo leve de propósito (sem imagens nem textos da página), porque o menu e o SEO
// carregam com o site todo. Os textos de cada página ficam em adNiches.tsx.
// Para criar um nicho novo: adicione aqui e em adNiches.tsx.
export type AdNicheKey = "geral" | "tela" | "bateria" | "iphone";

export const adPages: Record<AdNicheKey, { path: string; title: string; description: string }> = {
  geral: {
    path: "/conserto-celular-guarulhos",
    title: "Conserto de Celular em Guarulhos | Reparo a partir de 60 min | TecPonto",
    description: "Conserto de celular em Guarulhos: tela, bateria, conector e mais. Orçamento grátis pelo WhatsApp e 90 dias de garantia.",
  },
  tela: {
    path: "/troca-de-tela-guarulhos",
    title: "Troca de Tela de Celular em Guarulhos | TecPonto",
    description: "Troca de tela de celular em Guarulhos com orçamento grátis pelo WhatsApp e 90 dias de garantia.",
  },
  bateria: {
    path: "/troca-de-bateria-guarulhos",
    title: "Troca de Bateria de Celular em Guarulhos | TecPonto",
    description: "Troca de bateria de celular em Guarulhos: bateria nova, teste de funcionamento e 90 dias de garantia.",
  },
  iphone: {
    path: "/conserto-iphone-guarulhos",
    title: "Conserto de iPhone em Guarulhos | TecPonto",
    description: "Conserto de iPhone em Guarulhos: tela, bateria, conector e mais. Orçamento grátis e 90 dias de garantia.",
  },
};

const adPaths = new Set(Object.values(adPages).map((page) => page.path));
export const isAdPage = (pathname: string) => adPaths.has(pathname);
