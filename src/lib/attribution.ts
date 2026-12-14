// Guarda de onde a pessoa veio (UTM e identificador de clique do Google/Meta)
// e cria um código curto de atendimento para esta visita.

const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
] as const;

const ATTRIBUTION_STORAGE = "tp_attribution";
const LEAD_CODE_STORAGE = "tp_lead_code";
const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000; // mesma janela máxima de conversão do Google Ads
const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sem 0/O e 1/I, para não confundir

export type Attribution = Partial<Record<(typeof ATTRIBUTION_KEYS)[number] | "landing_page", string>>;

const newLeadCode = () => {
  const bytes = crypto.getRandomValues(new Uint8Array(4));
  return `TP-${Array.from(bytes, (b) => CODE_CHARS[b % CODE_CHARS.length]).join("")}`;
};

// Um código por visita: todos os cliques da mesma visita contam como um atendimento.
export const getLeadCode = () => {
  try {
    const saved = sessionStorage.getItem(LEAD_CODE_STORAGE);
    if (saved) return saved;
    const code = newLeadCode();
    sessionStorage.setItem(LEAD_CODE_STORAGE, code);
    return code;
  } catch {
    return newLeadCode();
  }
};

// Roda uma vez quando o site abre. Só troca a origem salva se o link novo trouxer
// UTM ou identificador de clique (último clique pago/marcado vence; acesso direto não apaga).
export const captureAttribution = () => {
  try {
    const params = new URLSearchParams(window.location.search);
    const found: Attribution = {};
    for (const key of ATTRIBUTION_KEYS) {
      const value = params.get(key);
      if (value) found[key] = value.slice(0, 200);
    }
    if (Object.keys(found).length > 0) {
      localStorage.setItem(
        ATTRIBUTION_STORAGE,
        JSON.stringify({ ...found, landing_page: window.location.pathname, saved_at: Date.now() }),
      );
    }
  } catch {
    // navegador sem armazenamento (aba anônima bloqueada etc.): segue sem origem salva
  }
  getLeadCode();
};

export const getAttribution = (): Attribution => {
  try {
    const saved = JSON.parse(localStorage.getItem(ATTRIBUTION_STORAGE) ?? "null");
    if (!saved || Date.now() - saved.saved_at > MAX_AGE_MS) return {};
    const { saved_at: _savedAt, ...attribution } = saved;
    return attribution;
  } catch {
    return {};
  }
};
