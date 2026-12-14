type LeadChannel = "whatsapp" | "ligacao";

type TrackingWindow = Window & {
  fbq?: (...args: unknown[]) => void;
  gtag?: (...args: unknown[]) => void;
  dataLayer?: Record<string, unknown>[];
};

// Registra um contato (clique no WhatsApp ou em "Ligar").
// Funciona sozinho assim que o Pixel da Meta, o Google Ads/Analytics
// ou o Google Tag Manager forem instalados no index.html.
export const trackLead = (channel: LeadChannel, origem: string, detalhe?: string) => {
  const w = window as TrackingWindow;
  const params = { canal: channel, origem, detalhe: detalhe ?? "" };

  w.dataLayer?.push({ event: "lead_contato", ...params });
  w.fbq?.("track", "Contact", params);
  w.gtag?.("event", "generate_lead", { method: channel, origem, detalhe: detalhe ?? "" });
};
