import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { adPages } from "@/features/ads/adPages";
import { trackPageView } from "@/lib/tracking";

export const seoByPath: Record<string, {
  title: string;
  description: string;
  keywords: string;
  noindex?: boolean;
}> = {
  "/": {
    title: "TecPonto | Compra, Troca e Reparo de Celular em Guarulhos",
    description: "A TecPonto atende em Guarulhos com reparo de celular, troca de usado como entrada e venda de celulares revisados pela loja Shopee.",
    keywords: "TecPonto, conserto de celular Guarulhos, trocar celular usado, celular revisado, assistencia tecnica Cumbica",
  },
  "/repare": {
    title: "Conserto de Celular em Guarulhos | TecPonto",
    description: "Reparo de celular em Guarulhos com diagnostico pelo WhatsApp, troca de tela, bateria, software e garantia de 90 dias conforme atendimento.",
    keywords: "conserto de celular Guarulhos, troca de tela, troca de bateria, reparo iPhone, assistencia tecnica celular",
  },
  "/troque": {
    title: "Troque Seu Celular Usado por Outro | TecPonto",
    description: "Use seu celular usado como entrada e receba uma pre-avaliacao pelo WhatsApp para trocar por um aparelho revisado.",
    keywords: "trocar celular usado, avaliar celular usado, celular usado como entrada, troca de celular Guarulhos",
  },
  "/compre": {
    title: "Celulares Revisados na Shopee | TecPonto",
    description: "Acesse a loja Shopee da TecPonto para ver celulares revisados e modelos disponiveis.",
    keywords: "celular revisado, comprar celular, loja Shopee TecPonto, celular usado revisado",
  },
  "/garantia": {
    title: "Politica de Garantia TecPonto | Compras, Trocas e Reparos",
    description: "Consulte as condicoes gerais de garantia da TecPonto para compras, trocas e reparos de celular.",
    keywords: "garantia TecPonto, garantia conserto celular, termos de garantia celular",
  },
  "/faq": {
    title: "Duvidas Frequentes | TecPonto",
    description: "Veja respostas sobre reparo de celular, troca de usado, compra de aparelhos revisados, garantia, pagamento e atendimento.",
    keywords: "FAQ TecPonto, duvidas conserto celular, duvidas troca celular, garantia celular",
  },
  "/contato": {
    title: "Contato TecPonto | Atendimento pelo WhatsApp",
    description: "Fale com a TecPonto pelo WhatsApp para comprar, trocar ou reparar seu celular em Guarulhos.",
    keywords: "contato TecPonto, WhatsApp TecPonto, orcamento celular Guarulhos",
  },
  "/privacidade": {
    title: "Politica de Privacidade | TecPonto",
    description: "Saiba quais dados a TecPonto usa no site e no atendimento pelo WhatsApp, e como pedir para ver ou apagar seus dados.",
    keywords: "politica de privacidade TecPonto, LGPD TecPonto",
  },
};

const ensureMeta = (name: string) => {
  let meta = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = name;
    document.head.appendChild(meta);
  }
  return meta;
};

// Páginas de anúncio: ficam fora da busca orgânica para não competir com as páginas do site.
const adSeoByPath = Object.fromEntries(
  Object.values(adPages).map(({ path, title, description }) => [path, { title, description, keywords: "", noindex: true }]),
);

export const isKnownPath = (pathname: string) => {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return path in seoByPath || path in adSeoByPath;
};

const notFoundSeo = { title: "Página não encontrada | TecPonto", description: "", keywords: "", noindex: true };

const RouteSeo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = seoByPath[pathname] ?? adSeoByPath[pathname] ?? notFoundSeo;
    document.title = seo.title;
    trackPageView(seo.title);
    ensureMeta("description").content = seo.description;
    ensureMeta("keywords").content = seo.keywords;
    ensureMeta("robots").content = seo.noindex ? "noindex, follow" : "index, follow";

    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute("content", seo.title);
    document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute("content", seo.description);
    document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]')?.setAttribute("content", seo.title);
    document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]')?.setAttribute("content", seo.description);
  }, [pathname]);

  return null;
};

export default RouteSeo;
