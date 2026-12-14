import type { CtaContext } from "@/features/whatsapp/ctaMessages";

export const LANDING_QUALIFICATION_EVENT = "tecponto:open-landing-qualification";

// Abre o atendimento pelo WhatsApp levando junto qual botão foi clicado.
export const openLandingQualification = (cta?: CtaContext) => {
  window.dispatchEvent(new CustomEvent<CtaContext | undefined>(LANDING_QUALIFICATION_EVENT, { detail: cta }));
};
