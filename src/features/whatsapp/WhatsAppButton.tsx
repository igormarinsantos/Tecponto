import { motion } from "framer-motion";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { LANDING_QUALIFICATION_EVENT, openLandingQualification } from "@/features/whatsapp/landingQualification";
import { cta, type CtaContext } from "@/features/whatsapp/ctaMessages";
import { openDirectWhatsApp } from "@/features/whatsapp/directWhatsApp";
import { trackQualificationOpen } from "@/lib/tracking";
import whatsappLogo from "@/assets/icons/whatsapp-logo.svg";
import type { LandingVariant } from "@/types/landing";

// As perguntas só baixam quando alguém clica pela primeira vez (a página de anúncio nunca usa).
const WhatsAppQualificationModal = lazy(() => import("@/features/whatsapp/WhatsAppQualificationModal"));

type WhatsAppButtonProps = {
  variant?: LandingVariant;
  // Página de anúncio: abre o WhatsApp direto, sem as perguntas antes.
  direct?: { origem: string; assunto: string };
};

const WhatsAppButton = ({ variant, direct }: WhatsAppButtonProps) => {
  const directOrigem = direct?.origem;
  const directAssunto = direct?.assunto;
  const [isOpen, setIsOpen] = useState(false);
  const [modalLoaded, setModalLoaded] = useState(false);
  const [ctaContext, setCtaContext] = useState<CtaContext>(cta.flutuante);
  const [offerVisible, setOfferVisible] = useState(false);
  const lastScrollY = useRef(0);
  const animationFrame = useRef<number | null>(null);
  const shouldAvoidOfferBanner = Boolean(variant && variant !== "troque");
  const buttonBottom = shouldAvoidOfferBanner && offerVisible ? "7.5rem" : "2.25rem";

  // No PC o chat abre logo acima deste botão: avisa a altura onde ele está.
  useEffect(() => {
    document.documentElement.style.setProperty("--wa-button-bottom", buttonBottom);
  }, [buttonBottom]);

  useEffect(() => {
    const openQualification = (event: Event) => {
      const clicked = (event as CustomEvent<CtaContext | undefined>).detail ?? cta.flutuante;
      if (directOrigem) {
        openDirectWhatsApp(directOrigem, directAssunto, clicked);
        return;
      }
      setCtaContext(clicked);
      trackQualificationOpen(clicked.id);
      setModalLoaded(true);
      setIsOpen(true);
    };
    window.addEventListener(LANDING_QUALIFICATION_EVENT, openQualification);
    return () => window.removeEventListener(LANDING_QUALIFICATION_EVENT, openQualification);
  }, [directOrigem, directAssunto]);

  useEffect(() => {
    const updateVisibility = () => {
      animationFrame.current = null;
      if (!shouldAvoidOfferBanner) {
        setOfferVisible(false);
        return;
      }
      const currentScrollY = window.scrollY;
      const previousScrollY = lastScrollY.current;
      const nextOfferVisible = currentScrollY > 200 && currentScrollY > previousScrollY;
      setOfferVisible((current) => current === nextOfferVisible ? current : nextOfferVisible);
      lastScrollY.current = currentScrollY;
    };

    const handleScroll = () => {
      if (animationFrame.current === null) {
        animationFrame.current = window.requestAnimationFrame(updateVisibility);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationFrame.current !== null) window.cancelAnimationFrame(animationFrame.current);
    };
  }, [shouldAvoidOfferBanner]);

  return (
    <>
      {modalLoaded && (
        <Suspense fallback={null}>
          <WhatsAppQualificationModal isOpen={isOpen} onClose={() => setIsOpen(false)} variant={variant} cta={ctaContext} />
        </Suspense>
      )}

      <motion.button
        onClick={() => openLandingQualification(cta.flutuante)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.25, delay: isOpen ? 0 : 1 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        style={{ bottom: buttonBottom }}
        className="fixed right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-strong transition-all duration-300 hover:bg-[#20BA5A] md:right-9 md:h-16 md:w-16 group"
        aria-label="Abrir conversa no WhatsApp"
      >
        <img src={whatsappLogo} alt="WhatsApp" className="w-8 h-8 md:w-9 md:h-9 invert group-hover:scale-110 transition-transform" />
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-40" />
      </motion.button>
    </>
  );
};

export default WhatsAppButton;
