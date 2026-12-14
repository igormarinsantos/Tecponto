import { useEffect, useState } from "react";
import {
  BadgeCheck,
  Clock,
  CreditCard,
  MapPin,
  MessageSquareText,
  Phone,
  ShieldCheck,
  Star,
  Truck,
  Wrench,
} from "lucide-react";
import logo from "@/assets/brand/logo-horizontal.png";
import whatsappIcon from "@/assets/icons/whatsapp-icon.svg";
import heroPhone from "@/assets/repare/repare-hero-phone-720.webp";
import screenRepair from "@/assets/services/screen-repair.webp";
import battery from "@/assets/services/battery.webp";
import internalRepair from "@/assets/services/internal-repair.webp";
import software from "@/assets/services/software.webp";
import speaker from "@/assets/services/speaker.webp";
import { WHATSAPP_PHONE } from "@/features/whatsapp/qualification";
import { trackLead } from "@/lib/tracking";

const ORIGEM = "lp-conserto-guarulhos";
const PHONE_DISPLAY = "(11) 93064-2742";
const PHONE_TEL = `+${WHATSAPP_PHONE}`;
const ADDRESS = "R. Itatira, 341 - Parque Uirapuru, Guarulhos - SP";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${ADDRESS}, 07230-300`)}`;

const problems = ["Tela quebrada", "Bateria", "Não carrega", "Molhou", "Outro problema"];

const whatsappUrl = (problem?: string) => {
  const lines = [
    "Olá! Vim pelo anúncio e quero um orçamento de conserto.",
    problem ? `Problema: ${problem}` : "",
    "Modelo do celular: ",
  ].filter(Boolean);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lines.join("\n"))}`;
};

const services = [
  { image: screenRepair, title: "Troca de tela", text: "Tela trincada, manchada ou sem toque." },
  { image: battery, title: "Troca de bateria", text: "Descarrega rápido ou desliga sozinho." },
  { image: internalRepair, title: "Conector e placa", text: "Não carrega, não liga ou molhou." },
  { image: speaker, title: "Som e microfone", text: "Não sai som ou a pessoa não te ouve." },
  { image: software, title: "Software", text: "Travando, reiniciando ou sem atualizar." },
];

const steps = [
  { icon: MessageSquareText, title: "Chame no WhatsApp", text: "Mande o modelo e o problema. Respondemos com o orçamento." },
  { icon: Wrench, title: "Aprove o valor", text: "Você sabe o preço e o prazo antes de começarmos." },
  { icon: BadgeCheck, title: "Retire funcionando", text: "Testamos com você e o reparo sai com 90 dias de garantia." },
];

const faq = [
  {
    q: "Quanto tempo demora?",
    a: "A maioria dos reparos fica pronta em até 2 horas. Casos mais complexos podem levar até 24 horas. Sempre avisamos o prazo antes de começar.",
  },
  { q: "O orçamento é pago?", a: "Não. O orçamento é grátis e sem compromisso." },
  { q: "Quais formas de pagamento?", a: "Dinheiro, PIX, débito e crédito em até 3x sem juros." },
  { q: "Atendem quais marcas?", a: "iPhone, Samsung, Motorola, Xiaomi e outras, conforme disponibilidade de peça." },
];

const WhatsAppCta = ({ label, problem, className = "" }: { label: string; problem?: string; className?: string }) => (
  <a
    href={whatsappUrl(problem)}
    target="_blank"
    rel="noopener noreferrer"
    onClick={() => trackLead("whatsapp", ORIGEM, problem)}
    className={`flex items-center justify-center gap-2 rounded-xl bg-[#1FAF38] px-5 font-bold text-white shadow-[0_8px_24px_rgba(31,175,56,0.35)] transition-colors hover:bg-[#189A30] active:scale-[0.98] ${className}`}
  >
    <img src={whatsappIcon} alt="" aria-hidden="true" className="h-5 w-5 brightness-0 invert" />
    {label}
  </a>
);

const CallCta = ({ className = "" }: { className?: string }) => (
  <a
    href={`tel:${PHONE_TEL}`}
    onClick={() => trackLead("ligacao", ORIGEM)}
    className={`flex items-center justify-center gap-2 rounded-xl border-2 border-foreground/15 bg-white px-5 font-bold text-foreground transition-colors hover:border-primary hover:text-primary active:scale-[0.98] ${className}`}
  >
    <Phone className="h-5 w-5" aria-hidden="true" />
    Ligar
  </a>
);

const ConsertoGuarulhos = () => {
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBar(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background pb-24 text-foreground md:pb-0">
      {/* Primeira tela: tudo que a pessoa precisa para chamar */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 pb-8 pt-4 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-10 md:px-8 md:pb-16 md:pt-6">
          <div>
            <div className="mb-5 flex items-center justify-between gap-3 md:mb-10">
              <img src={logo} alt="TecPonto" className="h-5 w-auto md:h-6" width={156} height={18} />
              <a
                href={`tel:${PHONE_TEL}`}
                onClick={() => trackLead("ligacao", ORIGEM, "topo")}
                className="text-sm font-bold text-foreground/80 hover:text-primary"
              >
                {PHONE_DISPLAY}
              </a>
            </div>

            <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-primary md:text-sm">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Guarulhos · Parque Uirapuru
            </p>

            <h1 className="text-[28px] font-bold leading-[1.08] tracking-tight min-[390px]:text-[31px] md:text-5xl lg:text-[56px]">
              Conserto de celular em Guarulhos.{" "}
              <span className="text-primary">A maioria fica pronta em até 2 horas.</span>
            </h1>

            <p className="mt-3 text-[15px] leading-snug text-muted-foreground md:mt-5 md:text-lg">
              Tela, bateria, conector e mais. Orçamento grátis pelo WhatsApp e{" "}
              <strong className="text-foreground">90 dias de garantia</strong>.
            </p>

            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] font-semibold md:mt-6 md:text-sm">
              <li className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-[#FBBC04] text-[#FBBC04]" aria-hidden="true" />
                4,9 no Google
              </li>
              <li className="flex items-center gap-1">
                <BadgeCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                +2.000 clientes
              </li>
              <li className="flex items-center gap-1">
                <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                Garantia de 90 dias
              </li>
            </ul>

            <p className="mt-5 text-sm font-bold md:mt-8">Qual o problema? Toque e fale com a gente:</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {problems.map((problem) => (
                <a
                  key={problem}
                  href={whatsappUrl(problem)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackLead("whatsapp", ORIGEM, problem)}
                  className="rounded-full border border-foreground/15 bg-white px-3 py-1.5 text-[13px] font-semibold transition-colors hover:border-primary hover:text-primary md:text-sm"
                >
                  {problem}
                </a>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-[1fr_auto] gap-2 md:mt-6 md:max-w-md">
              <WhatsAppCta label="Chamar no WhatsApp" className="h-14 whitespace-nowrap text-[15px] min-[390px]:text-base" />
              <CallCta className="h-14" />
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Respondemos em até 5 minutos no horário de atendimento.
            </p>
          </div>

          <div className="relative hidden md:block">
            <div className="absolute inset-8 rounded-full bg-primary/15 blur-3xl" aria-hidden="true" />
            <img
              src={heroPhone}
              alt="Celular com a tela quebrada pronto para conserto na TecPonto"
              width={720}
              height={720}
              fetchPriority="high"
              className="relative mx-auto w-full max-w-[460px]"
            />
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <h2 className="text-2xl font-bold md:text-3xl">O que consertamos</h2>
          <p className="mt-1 text-muted-foreground">iPhone, Samsung, Motorola, Xiaomi e outras marcas.</p>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {services.map((s) => (
              <a
                key={s.title}
                href={whatsappUrl(s.title)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackLead("whatsapp", ORIGEM, s.title)}
                className="flex items-center gap-3 rounded-2xl border border-border bg-background p-3 transition-colors hover:border-primary lg:flex-col lg:items-start"
              >
                <img src={s.image} alt="" loading="lazy" width={64} height={64} className="h-16 w-16 shrink-0 rounded-xl object-cover lg:h-auto lg:w-full" />
                <div>
                  <h3 className="font-bold">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.text}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <h2 className="text-2xl font-bold md:text-3xl">Como funciona</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-3 rounded-2xl bg-white p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-bold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
            <p className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" /> 90 dias de garantia em peça e serviço</p>
            <p className="flex items-center gap-2"><CreditCard className="h-5 w-5 text-primary" aria-hidden="true" /> PIX, débito ou até 3x sem juros</p>
            <p className="flex items-center gap-2"><Truck className="h-5 w-5 text-primary" aria-hidden="true" /> Busca e entrega, conforme disponibilidade</p>
          </div>
        </div>
      </section>

      {/* Dúvidas */}
      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <h2 className="text-2xl font-bold md:text-3xl">Dúvidas rápidas</h2>
          <div className="mt-4 divide-y divide-border">
            {faq.map((item) => (
              <details key={item.q} className="group py-3">
                <summary className="flex cursor-pointer list-none items-center justify-between font-bold">
                  {item.q}
                  <span className="text-primary transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-2 text-sm text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Endereço e chamada final */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-8">
          <h2 className="text-2xl font-bold md:text-3xl">Seu celular funcionando hoje</h2>
          <p className="mx-auto mt-2 max-w-md text-muted-foreground">Mande o modelo e o problema. A gente responde com o valor e o prazo.</p>
          <div className="mx-auto mt-6 grid max-w-md grid-cols-[1fr_auto] gap-2">
            <WhatsAppCta label="Chamar no WhatsApp" className="h-14 whitespace-nowrap text-[15px] min-[390px]:text-base" />
            <CallCta className="h-14" />
          </div>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/80 underline-offset-4 hover:text-primary hover:underline"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {ADDRESS}
          </a>
        </div>
      </section>

      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} TecPonto · Guarulhos - SP
      </footer>

      {/* Barra fixa no celular depois que a pessoa rola */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 p-3 backdrop-blur transition-transform duration-200 md:hidden ${
          showBar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <WhatsAppCta label="Chamar no WhatsApp" className="h-12 whitespace-nowrap text-[15px]" />
          <CallCta className="h-12" />
        </div>
      </div>
    </div>
  );
};

export default ConsertoGuarulhos;
