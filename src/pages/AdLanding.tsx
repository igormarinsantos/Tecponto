import logo from "@/assets/brand/logo-horizontal.png";
import LandingHeroSection from "@/sections/landing/LandingHeroSection";
import BrandCarousel from "@/sections/shared/BrandCarousel";
import StatsSection from "@/sections/shared/StatsSection";
import LandingServicesSection from "@/sections/landing/LandingServicesSection";
import BentoTestimonials from "@/sections/shared/BentoTestimonials";
import WarrantySection from "@/sections/shared/WarrantySection";
import DeliverySection from "@/sections/shared/DeliverySection";
import FAQSection from "@/sections/shared/FAQSection";
import FinalCTASection from "@/sections/landing/FinalCTASection";
import OfferSection from "@/sections/landing/OfferSection";
import WhatsAppButton from "@/features/whatsapp/WhatsAppButton";
import { adNiches, type AdNicheKey } from "@/features/ads/adNiches";

const ADDRESS = "R. Itatira, 341 - Parque Uirapuru, Guarulhos - SP";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${ADDRESS}, 07230-300`)}`;

// Página de anúncio do Google.
// Usa o mesmo visual da página Repare, mas:
// - sem o menu do site (a pessoa não sai da página);
// - todo botão abre o WhatsApp direto, sem perguntas antes;
// - a primeira tela aparece na hora, sem animação de entrada;
// - título, textos e dúvidas mudam conforme o nicho (tela, bateria, iPhone...).
const AdLanding = ({ niche }: { niche: AdNicheKey }) => {
  const config = adNiches[niche];

  return (
    <div className="min-h-screen">
      <div className="absolute inset-x-0 top-0 z-30 flex justify-center px-4 pt-5 md:justify-start md:px-8 md:pt-7 lg:px-12">
        <img src={logo} alt="TecPonto" className="h-5 w-auto md:h-6" width={156} height={18} />
      </div>

      <WhatsAppButton variant="repare" directOrigin={config.origem} directSubject={config.assunto} />

      <LandingHeroSection variant="repare" skipIntro content={config.hero} hideShards={config.hideShards} />
      <BrandCarousel />
      <StatsSection />
      <LandingServicesSection variant="repare" content={config.services} />
      <BentoTestimonials />
      <WarrantySection variant="repare" />
      <DeliverySection variant="repare" />
      <FAQSection variant="repare" items={config.faq} />
      <FinalCTASection variant="repare" content={config.finalCta} />

      <footer className="border-t border-border bg-background pb-28 pt-6 text-center text-xs text-muted-foreground md:pb-8">
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-primary">
          {ADDRESS}
        </a>
        <p className="mt-1">© {new Date().getFullYear()} TecPonto</p>
      </footer>

      <OfferSection />
    </div>
  );
};

export default AdLanding;
