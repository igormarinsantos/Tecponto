import { WHATSAPP_PHONE } from "@/constants/links";

export const SITE_GREETING = "Olá! Vim pelo site da TecPonto.";

// Monta o link do WhatsApp com a mensagem já escrita (uma linha por item).
export const whatsAppUrl = (lines: string[]) =>
  `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lines.join("\n"))}`;
