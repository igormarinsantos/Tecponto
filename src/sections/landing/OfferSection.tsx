import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Tag } from "lucide-react";
import { openLandingQualification } from "@/features/whatsapp/landingQualification";
import { cta } from "@/features/whatsapp/ctaMessages";

const OfferSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const lastScrollY = useRef(0);
  const animationFrame = useRef<number | null>(null);

  useEffect(() => {
    const updateVisibility = () => {
      animationFrame.current = null;
      const currentScrollY = window.scrollY;
      const previousScrollY = lastScrollY.current;
      
      const nextVisible = currentScrollY > 200 && currentScrollY > previousScrollY;
      setIsVisible((current) => current === nextVisible ? current : nextVisible);
      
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
      if (animationFrame.current !== null) {
        window.cancelAnimationFrame(animationFrame.current);
      }
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-40 bg-primary backdrop-blur-sm"
        >
      <div className="container mx-auto px-3 md:px-4 py-2 md:py-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 md:gap-4 text-center sm:text-left">
          <div className="flex w-full items-center justify-center gap-3 sm:w-auto sm:justify-start md:gap-4">
            <div className="flex items-center gap-1.5 flex-shrink-0 md:gap-2">
              <Tag className="h-3 w-3 md:h-4 md:w-4 text-primary-foreground flex-shrink-0" />
              <span className="font-bold text-primary-foreground text-[11px] md:text-base whitespace-nowrap">
                10% OFF NOVOS CLIENTES
              </span>
            </div>
          </div>

          <Button
            size="sm"
            onClick={() => openLandingQualification(cta.oferta)}
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-bold text-sm md:text-sm px-3 md:px-6 h-9 md:h-10 hover:scale-105 transition-base whitespace-nowrap uppercase w-full sm:w-auto"
          >
            <WhatsAppIcon className="!size-4 md:!size-5" />
            Aproveitar Agora
          </Button>
        </div>
      </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default OfferSection;
