import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import WhatsAppQualificationModal from "@/features/whatsapp/WhatsAppQualificationModal";
import { LANDING_QUALIFICATION_EVENT, openLandingQualification } from "@/features/whatsapp/landingQualification";
import { cta, type CtaContext } from "@/features/whatsapp/ctaMessages";
import { openDirectWhatsApp } from "@/features/whatsapp/directWhatsApp";
import whatsappLogo from "@/assets/icons/whatsapp-logo.svg";
import type { LandingVariant } from "@/types/landing";

type WhatsAppButtonProps = {
  variant?: LandingVariant;
  // Página de anúncio: abre o WhatsApp direto, sem as perguntas antes.
  directOrigin?: string;
  directSubject?: string;
};

const WhatsAppButton = ({ variant, directOrigin, directSubject }: WhatsAppButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [ctaContext, setCtaContext] = useState<CtaContext>(cta.flutuante);
  const [offerVisible, setOfferVisible] = useState(false);
  const lastScrollY = useRef(0);
  const animationFrame = useRef<number | null>(null);
  const shouldAvoidOfferBanner = Boolean(variant && variant !== "troque");

  useEffect(() => {
    const openQualification = (event: Event) => {
      const clicked = (event as CustomEvent<CtaContext | undefined>).detail ?? cta.flutuante;
      if (directOrigin) {
        openDirectWhatsApp(directOrigin, directSubject, clicked);
        return;
      }
      setCtaContext(clicked);
      setIsOpen(true);
    };
    window.addEventListener(LANDING_QUALIFICATION_EVENT, openQualification);
    return () => window.removeEventListener(LANDING_QUALIFICATION_EVENT, openQualification);
  }, [directOrigin, directSubject]);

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
      {!directOrigin && (
        <WhatsAppQualificationModal isOpen={isOpen} onClose={() => setIsOpen(false)} variant={variant} cta={ctaContext} />
      )}

      <motion.button
        onClick={() => openLandingQualification(cta.flutuante)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.25, delay: isOpen ? 0 : 1 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        style={{ bottom: shouldAvoidOfferBanner && offerVisible ? "7.5rem" : "2.25rem" }}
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
