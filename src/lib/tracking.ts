import { GTM_ID } from "@/constants/tracking";
import { adPages } from "@/features/ads/adPages";
import { getAttribution, getLeadCode } from "@/lib/attribution";

// Tudo passa pelo Google Tag Manager: o site só avisa o que aconteceu (dataLayer)
// e o Tag Manager distribui para GA4, Google Ads e Pixel da Meta.
// Eventos e campos estão documentados em materiais/rastreamento/plano-de-rastreamento.md.

type LeadChannel = "whatsapp" | "ligacao";
type TrackingWindow = Window & { dataLayer?: Record<string, unknown>[] };

const push = (data: Record<string, unknown>) => {
  const w = window as TrackingWindow;
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push(data);
};

const pageContext = () => {
  const path = window.location.pathname;
  const niche = Object.entries(adPages).find(([, page]) => page.path === path)?.[0];
  return { page_path: path, page_type: niche ? "anuncio" : "site", ad_niche: niche ?? "" };
};

export const loadTagManager = () => {
  if (!GTM_ID) return;
  push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
};

// Troca de página dentro do site (o site não recarrega ao navegar).
export const trackPageView = (title: string) => {
  push({ event: "virtual_page_view", page_location: window.location.href, page_title: title, ...pageContext() });
};

// Abriu as perguntas antes do WhatsApp (páginas do site, não as de anúncio).
export const trackQualificationOpen = (ctaId?: string) => {
  push({ event: "qualification_open", cta_id: ctaId ?? "", ...pageContext() });
};

// Conversão principal: a pessoa foi para o WhatsApp.
export const trackLead = (channel: LeadChannel, origem: string, ctaId?: string) => {
  push({
    event: "whatsapp_click",
    lead_id: getLeadCode(),
    lead_channel: channel,
    lead_source: origem,
    cta_id: ctaId ?? "",
    ...pageContext(),
    ...getAttribution(),
  });
};
