import { Award, BatteryCharging, Clock, FileText, MessageCircle, Shield, Smartphone, Zap } from "lucide-react";
import { getLandingContent } from "@/content/landingContent";
import bateriaInchada from "@/assets/repare/bateria-inchada.webp";
import type { AdNicheKey } from "@/features/ads/adPages";
import type { LandingFaqItem, LandingVariantContent } from "@/content/landingContent";

// Páginas de anúncio por nicho.
// Todas usam o visual da página Repare; aqui ficam só os textos de cada uma.
// Para criar um nicho novo: adicione o endereço e o título do Google em adPages.ts e copie um bloco aqui.

export type AdNiche = {
  origem: string; // nome que aparece na medição de anúncios
  assunto: string; // entra na mensagem do WhatsApp: "Vim pelo anúncio de ..."
  hero: LandingVariantContent["hero"];
  services: LandingVariantContent["services"];
  faq: LandingFaqItem[];
  finalCta: LandingVariantContent["finalCta"];
  hideShards?: boolean; // tira os cacos de vidro da primeira tela
};

const base = getLandingContent("repare");

// Coloca o serviço do nicho em primeiro na lista.
const servicesFirst = (title: string) => [
  ...base.services.items.filter((item) => item.title === title),
  ...base.services.items.filter((item) => item.title !== title),
];

const strong = (text: string) => <span className="font-bold text-foreground">{text}</span>;

// Preço "a partir de" que entra no texto da primeira tela, em destaque.
const preco = <span className="whitespace-nowrap font-bold text-primary">a partir de R$ 99,90</span>;

export const adNiches: Record<AdNicheKey, AdNiche> = {
  geral: {
    origem: "lp-conserto-guarulhos",
    assunto: "conserto",
    hero: {
      ...base.hero,
      description: (
        <>
          {strong("Conserto de celular em Guarulhos")} {preco}, com {strong("garantia de 90 dias")}. A maioria fica pronta em até 2 horas.
        </>
      ),
    },
    services: base.services,
    faq: base.faq,
    finalCta: base.finalCta,
  },

  tela: {
    origem: "lp-troca-de-tela",
    assunto: "troca de tela",
    hero: {
      ...base.hero,
      title: "Tela do celular",
      highlight: "quebrou?",
      description: (
        <>
          {strong("Troca de tela em Guarulhos")} {preco}, com {strong("garantia de 90 dias")}. A maioria fica pronta em até 2 horas.
        </>
      ),
      features: [
        { icon: Zap, text: "Maioria em até 2h" },
        { icon: Shield, text: "90 Dias Garantia" },
        { icon: Smartphone, text: "iPhone e Android" },
      ],
      imageAlt: "Celular com a tela quebrada para troca de tela em Guarulhos",
    },
    services: {
      ...base.services,
      title: "Troca de Tela e Mais",
      subtitle: (
        <>
          {strong("Tela trincada, manchada ou sem toque?")} A gente troca. E resolve os outros problemas do aparelho também.
        </>
      ),
      items: servicesFirst("Troca de Tela"),
    },
    faq: [
      {
        icon: FileText,
        question: "Quanto custa trocar a tela?",
        answer: "Depende do modelo. Mande o modelo no WhatsApp e passamos o valor e o prazo antes de começar. O orçamento é grátis.",
      },
      {
        icon: Smartphone,
        question: "Perco meus dados na troca de tela?",
        answer: "Normalmente não: a troca de tela não mexe na memória do aparelho. Mesmo assim, se o celular ainda liga, recomendamos fazer backup antes.",
      },
      ...base.faq,
    ],
    finalCta: {
      ...base.finalCta,
      title: (
        <>
          Sua tela nova em pouco
          <br />
          tempo, <span className="text-primary">com 90 dias de garantia</span>
        </>
      ),
    },
  },

  bateria: {
    origem: "lp-troca-de-bateria",
    assunto: "troca de bateria",
    hideShards: true,
    hero: {
      ...base.hero,
      title: "Bateria do celular",
      highlight: "acabando rápido?",
      description: (
        <>
          {strong("Troca de bateria em Guarulhos")} {preco}: bateria nova, teste de funcionamento e {strong("garantia de 90 dias")}.
        </>
      ),
      features: [
        { icon: BatteryCharging, text: "Bateria Nova" },
        { icon: Shield, text: "90 Dias Garantia" },
        { icon: Zap, text: "Maioria em até 2h" },
      ],
      image: bateriaInchada,
      imageAlt: "Bateria de celular inchada para troca em Guarulhos",
    },
    services: {
      ...base.services,
      title: "Troca de Bateria e Mais",
      subtitle: (
        <>
          {strong("Descarrega rápido, desliga sozinho ou esquenta?")} Pode ser a bateria. A gente testa e troca.
        </>
      ),
      items: servicesFirst("Troca de Bateria"),
    },
    faq: [
      {
        icon: BatteryCharging,
        question: "Como sei se preciso trocar a bateria?",
        answer: "Se o celular descarrega rápido, desliga sozinho, esquenta ou a bateria estufou. No iPhone, veja em Ajustes > Bateria > Saúde da Bateria: abaixo de 80% já vale trocar.",
      },
      {
        icon: FileText,
        question: "Quanto custa trocar a bateria?",
        answer: "Depende do modelo. Mande o modelo no WhatsApp e passamos o valor e o prazo antes de começar. O orçamento é grátis.",
      },
      ...base.faq,
    ],
    finalCta: {
      ...base.finalCta,
      title: (
        <>
          Celular aguentando o dia
          <br />
          de novo, <span className="text-primary">com bateria nova e garantia</span>
        </>
      ),
    },
  },

  iphone: {
    origem: "lp-conserto-iphone",
    assunto: "conserto de iPhone",
    hero: {
      ...base.hero,
      title: "Conserto de iPhone",
      highlight: "em Guarulhos",
      description: (
        <>
          {strong("Tela, bateria, conector e mais")} {preco}. Orçamento grátis pelo WhatsApp e {strong("garantia de 90 dias")}.
        </>
      ),
      features: [
        { icon: Zap, text: "Maioria em até 2h" },
        { icon: Shield, text: "90 Dias Garantia" },
        { icon: Award, text: "Peças de Qualidade" },
      ],
      imageAlt: "iPhone com a tela quebrada para conserto em Guarulhos",
    },
    services: {
      ...base.services,
      title: "Reparos de iPhone",
      subtitle: <>{strong("Os problemas mais comuns em iPhone")}, resolvidos com orçamento antes e garantia depois.</>,
    },
    faq: [
      {
        icon: Smartphone,
        question: "Vocês consertam qual modelo de iPhone?",
        answer: "Mande o modelo no WhatsApp e confirmamos na hora se temos a peça e qual o prazo.",
      },
      {
        icon: Clock,
        question: "Quanto tempo demora o conserto do iPhone?",
        answer: "A maioria dos reparos fica pronta em até 2 horas. Casos mais complexos podem levar até 24 horas. Sempre avisamos o prazo antes de começar.",
      },
      {
        icon: MessageCircle,
        question: "Vocês fazem orçamento sem compromisso?",
        answer: "Sim. Avaliamos o caso, explicamos o caminho e informamos o valor antes de iniciar o serviço.",
      },
      ...base.faq.filter((item) => !/tempo demora|orçamento sem compromisso/i.test(item.question)),
    ],
    finalCta: {
      ...base.finalCta,
      title: (
        <>
          Seu iPhone funcionando em pouco
          <br />
          tempo, <span className="text-primary">com 90 dias de garantia</span>
        </>
      ),
    },
  },
};
