import { WHATSAPP_PHONE } from "@/features/whatsapp/qualification";
import type { CtaContext } from "@/features/whatsapp/ctaMessages";
import { trackLead } from "@/lib/tracking";

const waUrl = (lines: string[]) =>
  `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lines.filter((l) => l !== undefined).join("\n"))}`;

// Link simples do site (rodapé, FAQ, garantia), com a mensagem do botão.
export const siteWhatsAppUrl = (cta: CtaContext) => waUrl(["Olá! Vim pelo site da TecPonto.", cta.mensagem]);

// Páginas de anúncio: abre o WhatsApp direto, sem perguntas antes.
// A mensagem diz de qual anúncio a pessoa veio e qual botão ela clicou.
// Botões gerais (primeira tela, chamada final, botão redondo) pedem o orçamento do próprio anúncio;
// os demais (um serviço, garantia, leva e traz, oferta) mantêm a mensagem do botão.
const BOTOES_GERAIS = /^(hero|cta-final|servicos-final|botao-flutuante|topo-anuncio)/;

export const directWhatsAppUrl = (assunto = "conserto", cta?: CtaContext) =>
  waUrl([
    `Olá! Vim pelo anúncio de ${assunto}.`,
    !cta || BOTOES_GERAIS.test(cta.id) ? `Quero um orçamento de ${assunto}.` : cta.mensagem,
    "Modelo do celular: ",
  ]);

export const openDirectWhatsApp = (origem: string, assunto?: string, cta?: CtaContext) => {
  trackLead("whatsapp", origem, cta?.id);
  window.open(directWhatsAppUrl(assunto, cta), "_blank", "noopener,noreferrer");
};
