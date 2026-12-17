import { Clock3 } from "lucide-react";
import WhatsAppButton from "@/features/whatsapp/WhatsAppButton";
import Footer from "@/layouts/Footer";
import { STORE_ADDRESS, STORE_CNPJ } from "@/constants/links";

const sections = [
  {
    title: "Quem somos",
    content: `A TecPonto é uma assistência técnica de celulares, inscrita no CNPJ ${STORE_CNPJ}, localizada em ${STORE_ADDRESS}. Esta política explica quais dados usamos quando você navega no site ou fala com a gente.`,
  },
  {
    title: "Dados que você informa",
    content:
      "No pré-atendimento do site você pode informar nome, modelo do aparelho, problema, prazo e forma de atendimento. Essas respostas ficam só no seu navegador até você tocar em enviar. Elas só chegam até nós quando você envia a mensagem pelo WhatsApp.",
  },
  {
    title: "Dados de navegação e anúncios",
    content:
      "Usamos o Google Tag Manager, o Google Analytics, o Google Ads e o pixel da Meta para entender quantas pessoas visitam o site, de qual anúncio vieram e quantas chamam no WhatsApp. Essas ferramentas podem usar cookies e identificadores do navegador. Também guardamos no seu navegador, por até 90 dias, a origem da visita (por exemplo, a campanha do anúncio) e um código de atendimento, que vai na mensagem do WhatsApp para sabermos de onde veio o contato.",
  },
  {
    title: "Para que usamos",
    content:
      "Para fazer seu orçamento, continuar o atendimento, medir os resultados dos nossos anúncios e melhorar o site. Não vendemos seus dados.",
  },
  {
    title: "Com quem compartilhamos",
    content:
      "Com as ferramentas citadas acima (Google e Meta) e com o WhatsApp, que é onde o atendimento continua. Cada uma segue a própria política de privacidade.",
  },
  {
    title: "Seus direitos",
    content:
      "Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir para ver, corrigir ou apagar seus dados, ou retirar seu consentimento. É só chamar a gente no WhatsApp. Você também pode apagar os cookies e os dados do site nas configurações do seu navegador.",
  },
];

const Privacidade = () => (
  <main className="min-h-screen bg-background pt-24">
    <WhatsAppButton />

    <section className="container mx-auto max-w-3xl px-4 pb-16 pt-10 md:pb-24 md:pt-16">
      <p className="text-sm font-bold uppercase text-primary">Política de privacidade</p>
      <h1 className="mt-3 text-4xl font-bold leading-tight text-foreground md:text-5xl">Como usamos seus dados</h1>
      <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-bold uppercase text-muted-foreground">
        <Clock3 className="h-3.5 w-3.5 text-primary" />
        Atualizado em dezembro de 2026
      </div>

      <div className="mt-10 border-t border-border">
        {sections.map((section) => (
          <article key={section.title} className="border-b border-border py-7">
            <h2 className="text-xl font-bold text-foreground md:text-2xl">{section.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">{section.content}</p>
          </article>
        ))}
      </div>
    </section>

    <Footer />
  </main>
);

export default Privacidade;
