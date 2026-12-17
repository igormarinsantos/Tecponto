import type { LandingVariant } from "@/types/landing";

// Cada botão do site manda uma mensagem própria no WhatsApp.
// "id" aparece na medição de anúncios (qual botão foi clicado);
// "mensagem" é a frase que o cliente já recebe escrita no WhatsApp.
// Para mudar o texto de um botão, é só editar aqui.
// "geral": botão de orçamento genérico. Na página de anúncio ele vira "Quero um orçamento de {assunto}".
export type CtaContext = {
  id: string;
  mensagem: string;
  geral?: boolean;
};

type PorPagina = Record<LandingVariant, string>;

const porPagina = (id: string, mensagens: PorPagina, geral = false) => (variant: LandingVariant): CtaContext => ({
  id: `${id}-${variant}`,
  mensagem: mensagens[variant],
  ...(geral && { geral }),
});

export const cta = {
  // Primeira tela (botão "Solicitar orçamento grátis")
  hero: porPagina("hero", {
    repare: "Meu celular está com problema e quero um orçamento de conserto.",
    troque: "Quero avaliar meu celular usado para trocar por outro.",
    compre: "Quero ver os celulares revisados disponíveis.",
  }, true),

  // Cartões de serviço (Troca de Tela, Troca de Bateria...)
  servico: (variant: LandingVariant, titulo: string): CtaContext => ({
    id: `servico-${titulo.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, "-")}`,
    mensagem:
      variant === "repare"
        ? `Quero um orçamento de ${titulo.toLowerCase()}.`
        : variant === "troque"
          ? `Vi "${titulo}" no site e quero saber mais sobre a troca.`
          : `Vi "${titulo}" no site e quero saber mais.`,
  }),

  // Último cartão da lista de serviços ("Pronto pra consertar?")
  servicosFinal: porPagina("servicos-final", {
    repare: "Quero um orçamento de conserto.",
    troque: "Quero descobrir quanto vale meu usado.",
    compre: "Quero ver os modelos disponíveis.",
  }, true),

  // Seção de garantia
  garantia: porPagina("garantia", {
    repare: "Quero um orçamento de conserto com garantia de 90 dias.",
    troque: "Quero ver os modelos premium disponíveis para troca.",
    compre: "Quero saber mais sobre a garantia de 90 dias dos aparelhos.",
  }),

  // Seção "Buscamos e entregamos" / usado vale dinheiro
  levaETraz: porPagina("leva-e-traz", {
    repare: "Quero que vocês busquem meu celular para o conserto.",
    troque: "Quero saber quanto vale meu usado.",
    compre: "Quero receber o celular em casa.",
  }),

  // Chamada final no fim da página
  final: porPagina("cta-final", {
    repare: "Quero um orçamento grátis de conserto.",
    troque: "Quero avaliar meu celular para usar como entrada.",
    compre: "Quero ver os modelos disponíveis.",
  }, true),

  // Barra de oferta que aparece ao rolar
  oferta: { id: "oferta-10off", mensagem: "Quero aproveitar os 10% OFF para novos clientes." },

  // Botão no topo das páginas de anúncio
  topoAnuncio: { id: "topo-anuncio", mensagem: "Quero um orçamento.", geral: true },

  // Botão verde redondo que fica no canto
  flutuante: { id: "botao-flutuante", mensagem: "Quero falar com a equipe da TecPonto.", geral: true },

  // Seção que simula a conversa no WhatsApp
  simulacaoChat: { id: "simulacao-chat", mensagem: "Quero começar meu atendimento pelo WhatsApp." },

  // Página inicial
  homeHero: porPagina("home-hero", {
    repare: "Quero um orçamento de conserto.",
    troque: "Quero trocar meu celular usado por outro.",
    compre: "Quero comprar um celular revisado.",
  }),

  // Página de contato
  contatoTopo: { id: "contato-topo", mensagem: "Quero falar com a equipe pelo WhatsApp." },
  contatoCartao: { id: "contato-cartao-whatsapp", mensagem: "Quero falar com a equipe pelo WhatsApp." },

  // Links diretos
  rodape: { id: "rodape", mensagem: "Quero falar com a TecPonto." },
  faq: { id: "faq", mensagem: "Tenho uma dúvida que não encontrei no FAQ do site." },
  erro: { id: "pagina-erro", mensagem: "Tive um problema no site e quero falar com a TecPonto." },
  garantiaPagina: { id: "pagina-garantia", mensagem: "Preciso de ajuda com a garantia do meu aparelho." },
} satisfies Record<string, CtaContext | ((...args: never[]) => CtaContext)>;
