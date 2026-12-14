import { WHATSAPP_PHONE } from "@/features/whatsapp/qualification";
import { trackLead } from "@/lib/tracking";

// Abre o WhatsApp direto, com a mensagem pronta, sem perguntas antes.
// Usado nas páginas de anúncio, onde cada segundo conta.
// "assunto" entra na mensagem para a equipe saber de qual anúncio a pessoa veio.
export const directWhatsAppUrl = (assunto = "conserto") => {
  const lines = [
    `Olá! Vim pelo anúncio de ${assunto} e quero um orçamento.`,
    "Modelo do celular: ",
  ];
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lines.join("\n"))}`;
};

export const openDirectWhatsApp = (origem: string, assunto?: string) => {
  trackLead("whatsapp", origem, assunto);
  window.open(directWhatsAppUrl(assunto), "_blank", "noopener,noreferrer");
};
