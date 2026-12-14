import { WHATSAPP_PHONE } from "@/features/whatsapp/qualification";
import { trackLead } from "@/lib/tracking";

// Abre o WhatsApp direto, com a mensagem pronta, sem perguntas antes.
// Usado nas páginas de anúncio, onde cada segundo conta.
export const directWhatsAppUrl = (problem?: string) => {
  const lines = [
    "Olá! Vim pelo anúncio e quero um orçamento de conserto.",
    problem ? `Problema: ${problem}` : "",
    "Modelo do celular: ",
  ].filter(Boolean);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lines.join("\n"))}`;
};

export const openDirectWhatsApp = (origem: string, problem?: string) => {
  trackLead("whatsapp", origem, problem);
  window.open(directWhatsAppUrl(problem), "_blank", "noopener,noreferrer");
};
