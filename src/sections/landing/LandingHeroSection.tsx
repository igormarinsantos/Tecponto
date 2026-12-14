import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Zap, CheckCircle2 } from "lucide-react";
import handLeft from "@/assets/devices/hand-old-phone.webp";
import handRight from "@/assets/devices/hand-new-phone.webp";
import customer1 from "@/assets/people/customer-1.webp";
import customer2 from "@/assets/people/customer-2.webp";
import customer3 from "@/assets/people/customer-3.webp";
import customer4 from "@/assets/people/customer-4.webp";
import type { LandingVariant } from "@/types/landing";
import { getLandingContent } from "@/content/landingContent";
import type { LandingVariantContent } from "@/content/landingContent";
import { openLandingQualification } from "@/features/whatsapp/landingQualification";
import { cta } from "@/features/whatsapp/ctaMessages";

// Import glass shard PNG cutouts
import shard1 from "@/assets/repare/shard-1.webp";
import shard2 from "@/assets/repare/shard-2.webp";
import shard3 from "@/assets/repare/shard-3.webp";
import shard4 from "@/assets/repare/shard-4.webp";
import shard5 from "@/assets/repare/shard-5.webp";
import shard6 from "@/assets/repare/shard-6.webp";
import shard7 from "@/assets/repare/shard-7.webp";

const heroCustomers = [customer1, customer2, customer3, customer4];

const glassShardsList = [
  {
    src: shard1,
    className: "absolute left-[-2%] md:left-[-10%] lg:left-[-15%] top-[-5%] w-[12%] z-20 pointer-events-none filter drop-shadow-[0_10px_15px_rgba(0,0,0,0.2)] repare-shard",
    depth: 0.5,
    speed: 1.8,
    phase: 0.0,
    ampX: 5,
    ampY: 20,
    ampRot: 8,
    maxOpacity: 1,
    centerXMultiplier: 0.65,
    centerYMultiplier: 0.55,
  },
  {
    src: shard2,
    className: "absolute right-[-4%] md:right-[-12%] lg:right-[-20%] top-[8%] w-[15%] z-20 pointer-events-none filter drop-shadow-[0_10px_15px_rgba(0,0,0,0.2)] repare-shard",
    depth: 0.7,
    speed: 1.4,
    phase: 1.5,
    ampX: 6,
    ampY: 25,
    ampRot: -10,
    maxOpacity: 1,
    centerXMultiplier: -0.7,
    centerYMultiplier: 0.42,
  },
  {
    src: shard3,
    className: "absolute left-[-4%] md:left-[-12%] lg:left-[-18%] top-[30%] w-[16%] z-0 pointer-events-none filter drop-shadow-[0_8px_12px_rgba(0,0,0,0.15)] blur-[0.8px] repare-shard",
    depth: -0.3,
    speed: 1.1,
    phase: 3.0,
    ampX: 4,
    ampY: 18,
    ampRot: 6,
    maxOpacity: 0.75,
    centerXMultiplier: 0.68,
    centerYMultiplier: 0.2,
  },
  {
    src: shard4,
    className: "absolute right-[-3%] md:right-[-10%] lg:right-[-15%] top-[55%] w-[11%] z-20 pointer-events-none filter drop-shadow-[0_8px_12px_rgba(0,0,0,0.2)] repare-shard",
    depth: 0.9,
    speed: 1.9,
    phase: 4.5,
    ampX: 7,
    ampY: 22,
    ampRot: -15,
    maxOpacity: 1,
    centerXMultiplier: -0.65,
    centerYMultiplier: -0.05,
  },
  {
    src: shard5,
    className: "absolute left-[-2%] md:left-[-8%] lg:left-[-12%] bottom-[12%] w-[13%] z-20 pointer-events-none filter drop-shadow-[0_10px_15px_rgba(0,0,0,0.2)] repare-shard",
    depth: 0.6,
    speed: 1.5,
    phase: 2.1,
    ampX: 6,
    ampY: 20,
    ampRot: 7,
    maxOpacity: 1,
    centerXMultiplier: 0.62,
    centerYMultiplier: -0.38,
  },
  {
    src: shard6,
    className: "absolute right-[-6%] md:right-[-15%] lg:right-[-22%] bottom-[18%] w-[18%] z-0 pointer-events-none filter drop-shadow-[0_8px_12px_rgba(0,0,0,0.15)] blur-[1.2px] repare-shard",
    depth: -0.5,
    speed: 1.2,
    phase: 0.8,
    ampX: 5,
    ampY: 28,
    ampRot: -8,
    maxOpacity: 0.7,
    centerXMultiplier: -0.72,
    centerYMultiplier: -0.32,
  },
  {
    src: shard7,
    className: "absolute left-[25%] top-[-15%] w-[11%] z-20 pointer-events-none filter drop-shadow-[0_6px_10px_rgba(0,0,0,0.2)] repare-shard",
    depth: 0.4,
    speed: 1.7,
    phase: 5.2,
    ampX: 4,
    ampY: 16,
    ampRot: 12,
    maxOpacity: 1,
    centerXMultiplier: 0.25,
    centerYMultiplier: 0.65,
  },
];

const GlassShards = () => (
  <div className="absolute inset-0 pointer-events-none overflow-visible animate-pulse-slow" aria-hidden="true">
    {glassShardsList.map((shard, index) => (
      <img
        key={index}
        src={shard.src}
        className={shard.className}
        style={{ opacity: 0, transform: 'scale(0) translate3d(0,0,0)' }}
      />
    ))}
  </div>
);

type LandingHeroSectionProps = {
  variant?: LandingVariant;
  // Mostra tudo na hora, sem a animação de entrada (páginas de anúncio).
  skipIntro?: boolean;
  // Textos próprios (páginas de anúncio por nicho).
  content?: LandingVariantContent["hero"];
  // Esconde os cacos de vidro (ex.: página de bateria).
  hideShards?: boolean;
};

const LandingHeroSection = ({ variant = "repare", skipIntro = false, content: contentOverride, hideShards = false }: LandingHeroSectionProps) => {
  // Na página de anúncio a primeira tela aparece na hora, sem animação de entrada.
  const intro = <T,>(from: T) => (skipIntro ? false : from);
  const content = contentOverride ?? getLandingContent(variant).hero;
  const repareContainerRef = useRef<HTMLDivElement>(null);
  const troqueHandsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (variant !== "repare") return;
    const container = repareContainerRef.current;
    if (!container) return;

    const shards = container.querySelectorAll<HTMLImageElement>(".repare-shard");
    const phoneImg = container.querySelector<HTMLImageElement>(".repare-phone");
    
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rAFId = 0;
    let time = 0;
    // Na página de anúncio o celular já começa quase no lugar, para aparecer mais rápido.
    let burstProgress = skipIntro ? 0.7 : 0;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const handleMouseMove = (event: MouseEvent) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const animateParallax = () => {
      const isMobile = window.innerWidth < 768;
      time += 0.01;
      
      // Easing for entry burst (shards fly out on mount)
      if (burstProgress < 1) {
        burstProgress += (1 - burstProgress) * 0.035;
        if (1 - burstProgress < 0.001) burstProgress = 1;
      }

      if (isMobile) {
        // Automatic float on mobile
        currentX = Math.sin(time * 0.8) * 0.2;
        currentY = Math.cos(time * 0.6) * 0.2;
      } else {
        // Smooth follow client mouse position on desktop
        currentX += (targetX - currentX) * 0.08;
        currentY += (targetY - currentY) * 0.08;
      }

      // Apply interactive 3D rotation and vertical float to phone mockup
      if (phoneImg) {
        const phoneScale = 0.85 + 0.15 * burstProgress;
        const phoneFloatY = Math.sin(time * 1.6 + 1.5) * 12;
        phoneImg.style.transform = `
          rotateY(${currentX * 12}deg)
          rotateX(${-currentY * 12}deg)
          translateY(${phoneFloatY}px)
          scale(${phoneScale})
        `;
        phoneImg.style.opacity = burstProgress.toString();
      }

      // Apply 3D float, parallax and entry burst to shards
      const containerWidth = container.clientWidth || 340;
      const containerHeight = container.clientHeight || 600;

      shards.forEach((shard, index) => {
        const config = glassShardsList[index];
        if (!config) return;

        // Parallax movement based on mouse
        const moveX = currentX * config.depth * 90;
        const moveY = currentY * config.depth * 90;
        
        // Auto-floating oscillations
        const floatX = Math.sin(time * config.speed + config.phase) * config.ampX;
        const floatY = Math.cos(time * config.speed + config.phase) * config.ampY;
        const floatRot = Math.sin(time * config.speed * 0.8 + config.phase) * config.ampRot;

        // Entry burst displacement (starts at center of phone, ends at outer float position)
        const burstX = config.centerXMultiplier * containerWidth * (1 - burstProgress);
        const burstY = config.centerYMultiplier * containerHeight * (1 - burstProgress);
        const shardScale = burstProgress * 1.0;

        shard.style.transform = `
          translate3d(${moveX + floatX + burstX}px, ${moveY + floatY + burstY}px, ${config.depth * 60}px)
          rotate(${floatRot}deg)
          scale(${shardScale})
        `;
        shard.style.opacity = (burstProgress * config.maxOpacity).toString();
      });

      rAFId = requestAnimationFrame(animateParallax);
    };

    animateParallax();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rAFId);
    };
  }, [variant, skipIntro]);

  useEffect(() => {
    if (variant !== "troque") return;
    const container = troqueHandsRef.current;
    if (!container) return;

    const leftHand = container.querySelector<HTMLElement>(".troque-hand-left");
    const rightHand = container.querySelector<HTMLElement>(".troque-hand-right");
    if (!leftHand || !rightHand) return;

    let targetY = 0;
    let currentY = 0;
    let time = 0;
    let rAFId = 0;

    const handleMouseMove = (event: MouseEvent) => {
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const animateHands = () => {
      time += 0.01;
      currentY += (targetY - currentY) * 0.07;

      const idleLeftY = Math.cos(time * 1.1) * 5;
      const idleRightY = Math.cos(time * 1.25 + 0.8) * 5;

      leftHand.style.transform = `
        translate3d(0, ${currentY * 28 + idleLeftY}px, 0)
      `;
      rightHand.style.transform = `
        translate3d(0, ${currentY * -28 + idleRightY}px, 0)
      `;

      rAFId = requestAnimationFrame(animateHands);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    animateHands();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rAFId);
    };
  }, [variant]);

  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center bg-background overflow-hidden pt-24 md:pt-28 pb-12">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Absolute hands for trade page (aligned to screen edges) */}
      {variant === "troque" && (
        <div ref={troqueHandsRef} className="absolute inset-0 pointer-events-none hidden lg:block" aria-hidden="true">
          {/* Left Hand Image */}
          <div className="troque-hand-left absolute left-0 top-1/2 z-10 w-[28%] min-w-[200px] max-w-[420px] will-change-transform">
            <div className="-translate-y-1/2">
            <motion.img
              src={handLeft}
              alt="Mão entregando celular antigo"
              initial={intro({ opacity: 0, x: -100 })}
              animate={{ opacity: 1, x: 0, y: [0, -10, 0], rotate: [-1.5, 0.5, -1.5] }}
              transition={{
                opacity: { duration: 0.8, delay: 0.4 },
                x: { duration: 0.8, delay: 0.4 },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 5, repeat: Infinity, ease: "easeInOut" },
              }}
              className="w-full object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.12)]"
            />
            </div>
          </div>
          
          {/* Right Hand Image */}
          <div className="troque-hand-right absolute right-0 top-1/2 z-10 w-[28%] min-w-[200px] max-w-[420px] will-change-transform">
            <div className="-translate-y-1/2">
            <motion.img
              src={handRight}
              alt="Mão recebendo celular novo"
              initial={intro({ opacity: 0, x: 100 })}
              animate={{ opacity: 1, x: 0, y: [0, 10, 0], rotate: [1.5, -0.5, 1.5] }}
              transition={{
                opacity: { duration: 0.8, delay: 0.4 },
                x: { duration: 0.8, delay: 0.4 },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
                rotate: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
              }}
              className="w-full object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.12)]"
            />
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-[1360px] mx-auto">
          {/* Two Column Layout */}
          {variant === "troque" ? (
            <div className="relative w-full py-6 md:py-12">
              {/* Centered Content */}
              <div className="flex flex-col items-center text-center max-w-4xl mx-auto relative z-20">
                {/* Badges Row */}
                <motion.div
                  initial={intro({ opacity: 0, y: -20 })}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="flex flex-wrap items-center gap-2 md:gap-3 mb-4 md:mb-6 justify-center"
                >
                  <div className="inline-flex items-center gap-1.5 md:gap-2 bg-card/80 backdrop-blur-sm px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-border/50">
                    <MapPin className="w-3 h-3 text-primary" />
                    <span className="text-[10px] md:text-xs font-medium text-foreground uppercase">Guarulhos, SP</span>
                  </div>
                </motion.div>

                {/* Main Heading */}
                <motion.h1
                  initial={intro({ opacity: 0, y: 30 })}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-3 md:mb-4 leading-tight tracking-tight"
                >
                  {content.title}{" "}
                  <span className="text-primary relative block sm:inline">
                    {content.highlight}
                  </span>
                </motion.h1>

                {/* Description */}
                <motion.p
                  initial={intro({ opacity: 0, y: 30 })}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-sm md:text-base lg:text-lg text-muted-foreground mb-4 md:mb-6 max-w-2xl"
                >
                  {content.description}
                </motion.p>

                {/* Feature Pills */}
                <motion.div
                  initial={intro({ opacity: 0, y: 20 })}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="flex flex-wrap gap-2 md:gap-3 mb-5 md:mb-6 justify-center"
                >
                  {content.features.map((feature, index) => (
                    <motion.div
                      key={feature.text}
                      initial={intro({ opacity: 0, scale: 0.8 })}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                      className="flex items-center gap-1.5 bg-card/60 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border/30"
                    >
                      <feature.icon className="w-3.5 h-3.5 text-primary" />
                      <span className="text-[11px] md:text-xs font-medium text-foreground">{feature.text}</span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* CTA Button */}
                <motion.div
                  initial={intro({ opacity: 0, y: 30 })}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                  className="mb-5 md:mb-6"
                >
                  {content.price && (
                    <p className="mb-3 text-sm text-muted-foreground md:text-base">
                      A partir de <span className="text-2xl font-bold text-foreground md:text-3xl">{content.price}</span>
                    </p>
                  )}
                  <Button
                    size="lg"
                    onClick={() => openLandingQualification(cta.hero(variant))}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 md:px-8 py-5 md:py-6 text-sm md:text-base rounded-full uppercase shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 group"
                  >
                    <WhatsAppIcon className="!size-5" />
                    <span>Solicitar Orçamento Grátis</span>
                  </Button>
                </motion.div>

                {/* Mobile/Tablet image showcase (hidden on desktop) */}
                <motion.div
                  initial={intro({ opacity: 0, scale: 0.95 })}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="w-screen max-w-none aspect-[1.6] relative my-4 flex items-center justify-center lg:hidden overflow-visible select-none"
                >
                  {/* Left hand (old phone) */}
                  <motion.img
                    src={handLeft}
                    alt="Celular antigo usado"
                    animate={{ y: [0, -6, 0], rotate: [-2, 0, -2] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute left-[-20%] w-[80%] object-contain drop-shadow-xl z-10"
                  />
                  {/* Right hand (new phone) */}
                  <motion.img
                    src={handRight}
                    alt="Celular novo premium"
                    animate={{ y: [0, 6, 0], rotate: [2, 0, 2] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                    className="absolute right-[-20%] w-[80%] object-contain drop-shadow-2xl z-20"
                  />
                </motion.div>

                {/* Social Proof */}
                <motion.div
                  initial={intro({ opacity: 0 })}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4"
                >
                  <div className="flex -space-x-2">
                    {heroCustomers.map((src, i) => (
                      <img 
                        key={i}
                        src={src} 
                        alt={`Cliente satisfeito ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-background object-cover"
                      />
                    ))}
                  </div>
                  <div className="flex flex-col items-center sm:items-start">
                    <span className="text-xs md:text-sm font-bold text-foreground">+2000 Clientes Atendidos</span>
                    <div className="flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-green-500" />
                      <span className="text-[10px] md:text-xs text-muted-foreground">Avaliação 4.9/5 no Google</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          ) : (
            /* Two Column Layout */
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">
              {/* Left Column - Text Content */}
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
                {/* Badges Row */}
                <motion.div
                  initial={intro({ opacity: 0, y: -20 })}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="flex flex-wrap items-center gap-2 md:gap-3 mb-4 md:mb-6 justify-center lg:justify-start"
                >
                  <div className="inline-flex items-center gap-1.5 md:gap-2 bg-card/80 backdrop-blur-sm px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-border/50">
                    <MapPin className="w-3 h-3 text-primary" />
                    <span className="text-[10px] md:text-xs font-medium text-foreground uppercase">Guarulhos, SP</span>
                  </div>
                  
                  <div className="inline-flex items-center gap-1.5 md:gap-2 bg-primary text-primary-foreground px-3 py-1.5 md:px-4 md:py-2 rounded-full">
                    <Clock className="w-3 h-3" />
                    <span className="text-[10px] md:text-xs font-semibold uppercase">{content.eyebrow}</span>
                  </div>
                </motion.div>

                {/* Main Heading */}
                <motion.h1
                  initial={intro({ opacity: 0, y: 30 })}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-3 md:mb-4 leading-tight tracking-tight"
                >
                  {content.title}{" "}
                  <span className="text-primary relative">
                    {content.highlight}
                  </span>
                </motion.h1>

                {/* Description */}
                <motion.p
                  initial={intro({ opacity: 0, y: 30 })}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-sm md:text-base lg:text-lg text-muted-foreground mb-4 md:mb-6 max-w-2xl"
                >
                  {content.description}
                </motion.p>

                {/* Feature Pills */}
                <motion.div
                  initial={intro({ opacity: 0, y: 20 })}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="flex flex-wrap gap-2 md:gap-3 mb-5 md:mb-6 justify-center lg:justify-start"
                >
                  {content.features.map((feature, index) => (
                    <motion.div
                      key={feature.text}
                      initial={intro({ opacity: 0, scale: 0.8 })}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                      className="flex items-center gap-1.5 bg-card/60 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border/30"
                    >
                      <feature.icon className="w-3.5 h-3.5 text-primary" />
                      <span className="text-[11px] md:text-xs font-medium text-foreground">{feature.text}</span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* CTA Button */}
                <motion.div
                  initial={intro({ opacity: 0, y: 30 })}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                  className="mb-5 md:mb-6"
                >
                  {content.price && (
                    <p className="mb-3 text-sm text-muted-foreground md:text-base">
                      A partir de <span className="text-2xl font-bold text-foreground md:text-3xl">{content.price}</span>
                    </p>
                  )}
                  <Button
                    size="lg"
                    onClick={() => openLandingQualification(cta.hero(variant))}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 md:px-8 py-5 md:py-6 text-sm md:text-base rounded-full uppercase shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 group"
                  >
                    <WhatsAppIcon className="!size-5" />
                    <span>Solicitar Orçamento Grátis</span>
                  </Button>
                </motion.div>

                {/* Social Proof */}
                <motion.div
                  initial={intro({ opacity: 0 })}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                  className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 md:gap-4"
                >
                  <div className="flex -space-x-2">
                    {heroCustomers.map((src, i) => (
                      <img 
                        key={i}
                        src={src} 
                        alt={`Cliente satisfeito ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-background object-cover"
                      />
                    ))}
                  </div>
                  <div className="flex flex-col items-center sm:items-start">
                    <span className="text-xs md:text-sm font-bold text-foreground">+2000 Clientes Atendidos</span>
                    <div className="flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-green-500" />
                      <span className="text-[10px] md:text-xs text-muted-foreground">Avaliação 4.9/5 no Google</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right Column - Phone Image */}
              <motion.div
                initial={intro({ opacity: 0, scale: 0.9 })}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className={`order-1 lg:order-2 flex justify-center relative ${variant === "repare" ? "lg:justify-center" : "lg:justify-end"}`}
              >
                {variant === "repare" ? (
                  <div ref={repareContainerRef} className="relative w-fit mx-auto select-none flex items-center justify-center">
                    {!hideShards && <GlassShards />}
                    <img 
                      src={content.image}
                      alt={content.imageAlt} 
                      decoding="async"
                      className="w-full max-w-[340px] md:max-w-[460px] lg:max-w-[560px] drop-shadow-3xl relative z-10 repare-phone"
                      style={{ opacity: 0, transform: 'scale(0.8) translate3d(0,0,0)' }}
                    />
                  </div>
                ) : (
                  <>
                    <motion.div
                      animate={{ y: [0, 10, 0], x: [0, -5, 0] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                      className="absolute bottom-8 md:bottom-16 right-0 md:right-4 bg-primary/90 text-primary-foreground px-3 py-2 rounded-lg shadow-lg hidden sm:block"
                    >
                      <div className="flex items-center gap-2">
                        <Zap className="w-3 h-3" />
                        <span className="text-[10px] md:text-xs font-bold">{content.floatingBadge}</span>
                      </div>
                    </motion.div>

                    {/* Phone Image */}
                    <motion.img 
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      src={content.image}
                      alt={content.imageAlt} 
                      decoding="async"
                      className="w-full max-w-[160px] md:max-w-[220px] lg:max-w-[280px] drop-shadow-2xl relative z-10"
                    />
                  </>
                )}
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default LandingHeroSection;
