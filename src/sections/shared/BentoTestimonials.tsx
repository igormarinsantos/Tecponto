import { motion, useInView } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import avaliacaoTela from "@/assets/media/avaliacao-tela.mp4";
import avaliacaoTelaCapa from "@/assets/media/avaliacao-tela.webp";
import avaliacaoHomemJovem from "@/assets/media/avaliacao-homem-jovem.mp4";
import avaliacaoHomemJovemCapa from "@/assets/media/avaliacao-homem-jovem.webp";
import avaliacaoBateria from "@/assets/media/avaliacao-bateria.mp4";
import avaliacaoBateriaCapa from "@/assets/media/avaliacao-bateria.webp";
import avaliacaoMulherJovem from "@/assets/media/avaliacao-mulher-jovem.mp4";
import avaliacaoMulherJovemCapa from "@/assets/media/avaliacao-mulher-jovem.webp";
import avaliacaoNaoLigava from "@/assets/media/avaliacao-nao-ligava.mp4";
import avaliacaoNaoLigavaCapa from "@/assets/media/avaliacao-nao-ligava.webp";
import avaliacaoMulher from "@/assets/media/avaliacao-mulher.mp4";
import avaliacaoMulherCapa from "@/assets/media/avaliacao-mulher.webp";
import avaliacaoCamera from "@/assets/media/avaliacao-camera.mp4";
import avaliacaoCameraCapa from "@/assets/media/avaliacao-camera.webp";

const storyVideos = [
  { title: "Troca de tela", description: "Tela nova e celular como novo", video: avaliacaoTela, poster: avaliacaoTelaCapa },
  { title: "Rafael Martins", description: "Atendimento rápido e sem enrolação", video: avaliacaoHomemJovem, poster: avaliacaoHomemJovemCapa },
  { title: "Troca de bateria", description: "Bateria nova, dura o dia todo de novo", video: avaliacaoBateria, poster: avaliacaoBateriaCapa },
  { title: "Camila Ferreira", description: "Orçamento pelo WhatsApp em minutos", video: avaliacaoMulherJovem, poster: avaliacaoMulherJovemCapa },
  { title: "Não ligava", description: "Chegou desligado, saiu funcionando", video: avaliacaoNaoLigava, poster: avaliacaoNaoLigavaCapa },
  { title: "Juliana Rocha", description: "Voltaria e indico para a família", video: avaliacaoMulher, poster: avaliacaoMulherCapa },
  { title: "Câmera", description: "Foto nítida de novo", video: avaliacaoCamera, poster: avaliacaoCameraCapa },
];

// A lista aparece duas vezes seguidas para o carrossel girar sem fim.
const loopVideos = [...storyVideos, ...storyVideos];

const BentoTestimonials = () => {
  const ref = useRef(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  // Os vídeos só começam a baixar e tocar quando a seção chega perto da tela.
  const isNear = useInView(ref, { margin: "300px 0px" });
  const [hoveredIndex, setHoveredIndex] = useState(-1);
  const [audioIndex, setAudioIndex] = useState(-1);

  // Todos ficam em loop sem som enquanto a seção está na tela; fora dela, param.
  useEffect(() => {
    videoRefs.current.forEach((video) => {
      if (!video) return;
      if (isNear) video.play().catch(() => undefined);
      else video.pause();
    });
    if (!isNear) setAudioIndex(-1);
  }, [isNear]);

  // Clique: o vídeo volta do começo com som. Clicar de novo tira o som.
  const toggleAudio = (index: number) => {
    const nextAudioIndex = audioIndex === index ? -1 : index;
    setAudioIndex(nextAudioIndex);

    videoRefs.current.forEach((video, videoIndex) => {
      if (!video) return;
      video.muted = videoIndex !== nextAudioIndex;
      if (videoIndex === nextAudioIndex) video.currentTime = 0;
      video.play().catch(() => undefined);
    });
  };

  const paused = hoveredIndex >= 0 || audioIndex >= 0;

  return (
    <section ref={ref} id="testimonials" className="overflow-hidden bg-background py-12 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-8 px-4 text-center md:mb-12"
      >
        <h2 className="mb-2 text-3xl font-bold text-foreground md:mb-4 md:text-4xl lg:text-5xl">
          Quem consertou, <span className="text-primary">indica.</span>
        </h2>
        <p className="text-sm text-muted-foreground md:text-xl">
          Mais de 2.000 clientes em Guarulhos. Dê o play e veja como foi.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto"
      >
        <div
          className="flex w-max animate-marquee gap-4 motion-reduce:animate-none md:gap-6"
          style={{ animationPlayState: paused ? "paused" : "running" }}
        >
          {loopVideos.map((story, index) => (
            <article
              key={index}
              aria-hidden={index >= storyVideos.length || undefined}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(-1)}
              onClick={() => toggleAudio(index)}
              className="group relative aspect-[9/16] w-[200px] shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-border bg-[#25292D] shadow-strong md:w-[260px]"
            >
              <video
                ref={(node) => {
                  videoRefs.current[index] = node;
                }}
                className="pointer-events-none h-full w-full object-cover"
                loop
                muted={audioIndex !== index}
                playsInline
                autoPlay={isNear}
                preload={isNear ? "auto" : "none"}
                poster={story.poster}
                disablePictureInPicture
                onContextMenu={(event) => event.preventDefault()}
              >
                <source src={story.video} type="video/mp4" />
                Seu navegador não suporta vídeo.
              </video>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 text-white">
                <h3 className="text-base font-bold leading-tight md:text-lg">{story.title}</h3>
                <p className="mt-1 text-xs text-white/75 md:text-sm">{story.description}</p>
              </div>

              <button
                type="button"
                tabIndex={index >= storyVideos.length ? -1 : undefined}
                aria-label={audioIndex === index ? `Mutar vídeo: ${story.title}` : `Ativar áudio do vídeo: ${story.title}`}
                aria-pressed={audioIndex === index}
                onClick={(event) => {
                  event.stopPropagation();
                  toggleAudio(index);
                }}
                className={`absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full shadow-strong transition-all duration-200 md:hidden ${
                  audioIndex === index ? "bg-primary text-primary-foreground" : "bg-white text-[#25292D]"
                }`}
              >
                {audioIndex === index ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
              </button>

              <div
                className={`pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-[11px] font-black uppercase tracking-wide text-[#25292D] shadow-strong transition-all duration-300 ease-out md:flex ${
                  hoveredIndex === index ? "scale-100 opacity-100" : "scale-95 opacity-0"
                }`}
              >
                {audioIndex === index ? <VolumeX className="h-3.5 w-3.5 text-primary" /> : <Volume2 className="h-3.5 w-3.5 text-primary" />}
                {audioIndex === index ? "Clique e desative o áudio" : "Clique e ative o áudio"}
              </div>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default BentoTestimonials;
