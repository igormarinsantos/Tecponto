import logo from "@/assets/brand/logo-horizontal.png";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { cta } from "@/features/whatsapp/ctaMessages";
import { siteWhatsAppLink } from "@/features/whatsapp/directWhatsApp";

type ErrorPageProps = {
  // "404": endereço que não existe. "falha": algo quebrou ao abrir a página.
  kind?: "404" | "falha";
};

const copy = {
  "404": {
    code: "404",
    title: "Essa página não existe.",
    text: "O link pode estar errado ou a página mudou de lugar. Volte para o início ou fale direto com a gente.",
  },
  falha: {
    code: "Ops",
    title: "Algo deu errado ao abrir a página.",
    text: "Recarregue para tentar de novo. Se continuar, chame a gente no WhatsApp que resolvemos por lá.",
  },
};

// Página de erro simples, usada para endereço inexistente e para falhas do site.
// Usa links comuns (sem o roteador) para funcionar mesmo quando o resto do site quebrou.
const ErrorPage = ({ kind = "404" }: ErrorPageProps) => {
  const { code, title, text } = copy[kind];

  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center bg-white px-6 py-16 text-center text-[#202428]">
      <a href="/" aria-label="TecPonto, voltar para o início">
        <img src={logo} alt="TecPonto" className="h-5 w-auto md:h-6" width={156} height={18} />
      </a>

      <p className="mt-12 text-7xl font-black leading-none text-primary md:text-8xl">{code}</p>
      <h1 className="mt-6 text-2xl font-bold md:text-3xl">{title}</h1>
      <p className="mt-3 max-w-md text-sm text-muted-foreground md:text-base">{text}</p>

      <div className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:w-auto sm:flex-row">
        {kind === "falha" ? (
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-bold uppercase text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Recarregar a página
          </button>
        ) : (
          <a
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-bold uppercase text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Voltar para o início
          </a>
        )}
        <a
          {...siteWhatsAppLink(cta.erro)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#202428]/15 px-7 text-sm font-bold uppercase transition-colors hover:border-[#25D366] hover:text-[#1EAF54]"
        >
          <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
          Falar no WhatsApp
        </a>
      </div>
    </main>
  );
};

export default ErrorPage;
