import { WHATSAPP_PHONE } from "@/constants/links";
import { LEAD_CODE_IN_MESSAGE } from "@/constants/tracking";
import { getLeadCode } from "@/lib/attribution";

export const SITE_GREETING = "Olá! Vim pelo site da TecPonto.";

// Monta o link do WhatsApp com a mensagem já escrita (uma linha por item).
export const whatsAppUrl = (lines: string[]) =>
  `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lines.join("\n"))}`;

// Linha com o código do atendimento (liga a conversa ao anúncio). Ver constants/tracking.ts.
export const leadCodeLines = (): string[] => (LEAD_CODE_IN_MESSAGE ? [`Código: ${getLeadCode()}`] : []);
