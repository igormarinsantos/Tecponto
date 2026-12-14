import type { CtaContext } from "@/features/whatsapp/ctaMessages";
import { leadCodeLines, SITE_GREETING, whatsAppUrl } from "@/features/whatsapp/whatsAppUrl";
import { trackLead } from "@/lib/tracking";

// Link simples do site (rodapé, FAQ, garantia), com a mensagem do botão e a medição do clique.
export const siteWhatsAppLink = (cta: CtaContext) => ({
  href: whatsAppUrl([SITE_GREETING, cta.mensagem, ...leadCodeLines()]),
  onClick: () => trackLead("whatsapp", "site", cta.id),
});

// Páginas de anúncio: abre o WhatsApp direto, sem perguntas antes.
// A mensagem diz de qual anúncio a pessoa veio e qual botão ela clicou.
// Botões gerais (marcados com "geral" no ctaMessages) pedem o orçamento do próprio anúncio;
// os demais (um serviço, garantia, leva e traz, oferta) mantêm a mensagem do botão.
const directWhatsAppUrl = (assunto = "conserto", cta?: CtaContext) =>
  whatsAppUrl([
    `Olá! Vim pelo anúncio de ${assunto}.`,
    !cta || cta.geral ? `Quero um orçamento de ${assunto}.` : cta.mensagem,
    ...leadCodeLines(),
    "Modelo do celular: ",
  ]);

export const openDirectWhatsApp = (origem: string, assunto?: string, cta?: CtaContext) => {
  trackLead("whatsapp", origem, cta?.id);
  window.open(directWhatsAppUrl(assunto, cta), "_blank", "noopener,noreferrer");
};
