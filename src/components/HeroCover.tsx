import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { EDITORIAL_EASE, MaskedText } from './MaskedText';
import { COVER_HERO_IMAGE } from '../data/dossier';
import { useSmoothScroll } from './SmoothScrollProvider';

function EditorialBarcode() {
  const bars = [
    2, 1, 2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2, 1, 2, 1, 3, 1, 1, 2, 1, 1, 2, 3, 1, 2, 1, 1, 2,
  ];
  let x = 0;
  return (
    <div className="flex flex-col items-end gap-1.5 select-none" aria-hidden="true">
      <div className="flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.2em] text-[#F5F5F0]/70 tabular-nums">
        <span>ISSN 2026-FETISOV-01</span>
      </div>
      <div className="bg-[#F5F5F0] px-2.5 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.65)]">
        <svg width="118" height="36" viewBox="0 0 118 36" fill="none" role="presentation">
          {bars.map((w, i) => {
            const currentX = x;
            x += w + (i % 3 === 0 ? 2 : 1.5);
            return (
              <rect
                key={i}
                x={currentX}
                y={0}
                width={w}
                height={i % 7 === 0 ? 34 : 28}
                fill="#0A0A0A"
              />
            );
          })}
          <text
            x="59"
            y="35"
            textAnchor="middle"
            fill="#0A0A0A"
            fontSize="6.5"
            fontFamily="Manrope, sans-serif"
            letterSpacing="2.2"
          >
            9780003000090
          </text>
        </svg>
      </div>
      <span className="text-[9px] uppercase tracking-[0.22em] text-[#9A9890]">
        Тираж: 1 экз. · Бесценно
      </span>
    </div>
  );
}

export function HeroCover() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollToTarget } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip overflow-y-hidden bg-[#0A0A0A] pt-20 pb-8 sm:pb-12"
    >
      {/* Full-bleed hero portrait with soft parallax */}
      <motion.div
        className="absolute inset-0 z-0 will-change-transform"
        style={prefersReduced ? undefined : { y: imageY, scale: imageScale }}
      >
        <img
          src={COVER_HERO_IMAGE}
          alt="Антон Фетисов — обложка спецвыпуска Forbes"
          fetchPriority="high"
          decoding="async"
          width={1600}
          height={900}
          className="h-full w-full object-cover object-[72%_22%] sm:object-[66%_20%]"
        />
      </motion.div>

      {/* Atmospheric editorial scrims for razor-sharp contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/20 sm:via-[#0A0A0A]/65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none editorial-grain absolute inset-0 z-[2] opacity-[0.035]"
      />

      {/* Giant Magazine Masthead */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14 pt-2 sm:pt-4">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
          className="flex flex-col gap-3 border-b border-white/15 pb-4 sm:pb-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[#C8A96A]">
            <span>Спецвыпуск · Эксклюзив</span>
            <span className="text-[#F5F5F0]/70">Декабрь 2026 · Архив легенд</span>
          </div>
          <div
            aria-hidden="true"
            className="font-serif text-[clamp(3.2rem,10.2vw,8.6rem)] font-semibold leading-[0.82] tracking-[0.08em] text-[#F5F5F0]/95 select-none mix-blend-screen"
          >
            FORBES
          </div>
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.32em] text-[#F5F5F0]/65">
            <span>Special Edition // Legends</span>
            <span className="hidden sm:inline text-[#C8A96A]">Спецпроект года</span>
          </div>
        </motion.div>
      </div>

      {/* Main Cover Typography & Teasers */}
      <motion.div
        style={prefersReduced ? undefined : { opacity: copyOpacity }}
        className="relative z-10 mx-auto mt-auto grid w-full max-w-[1440px] grid-cols-1 items-end gap-10 px-5 pt-16 sm:px-8 sm:pt-20 lg:grid-cols-12 lg:px-14"
      >
        <div className="lg:col-span-8">
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: EDITORIAL_EASE }}
            className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#C8A96A]"
          >
            <span className="h-px w-8 bg-[#C8A96A]" aria-hidden="true" />
            <span>Феномен современности</span>
          </motion.p>

          <MaskedText
            as="h1"
            lines={['АНТОН', 'ФЕТИСОВ']}
            immediate
            delay={0.32}
            stagger={0.11}
            className="font-serif text-[clamp(3.4rem,9.2vw,8.4rem)] font-medium uppercase leading-[0.88] tracking-[0.03em] text-[#F5F5F0]"
          />

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.62, ease: EDITORIAL_EASE }}
            className="mt-6 max-w-xl font-serif text-xl italic leading-snug text-[#F5F5F0]/88 sm:text-2xl lg:text-[1.75rem]"
          >
            «История абсолютного величия и сомнительных решений»
          </motion.p>

          {/* Editorial cover teasers */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.82, ease: EDITORIAL_EASE }}
            className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-6"
          >
            <button
              type="button"
              onClick={() => scrollToTarget('#achievements')}
              className="group text-left cursor-pointer"
            >
              <span className="block text-[10px] font-medium uppercase tracking-[0.26em] text-[#C8A96A]">
                Стр. 04 · Досье
              </span>
              <span className="mt-1 block text-xs sm:text-sm text-[#F5F5F0]/85 transition-colors duration-300 group-hover:text-[#C8A96A]">
                6 исторических побед без единой попытки
              </span>
            </button>

            <span className="hidden h-8 w-px bg-white/15 sm:block" aria-hidden="true" />

            <button
              type="button"
              onClick={() => scrollToTarget('#metrics')}
              className="group text-left cursor-pointer"
            >
              <span className="block text-[10px] font-medium uppercase tracking-[0.26em] text-[#C8A96A]">
                Стр. 12 · Аудит
              </span>
              <span className="mt-1 block text-xs sm:text-sm text-[#F5F5F0]/85 transition-colors duration-300 group-hover:text-[#C8A96A]">
                3 000+ часов, 9? классов и 0% побед в спорах
              </span>
            </button>
          </motion.div>
        </div>

        {/* Barcode & Scroll Indicator */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.9, ease: EDITORIAL_EASE }}
          className="flex items-end justify-between lg:col-span-4 lg:flex-col lg:items-end lg:gap-10"
        >
          <button
            type="button"
            onClick={() => scrollToTarget('#editorial')}
            className="group flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-[#F5F5F0]/65 transition-colors duration-300 hover:text-[#C8A96A] cursor-pointer"
          >
            <span className="relative block h-10 w-px bg-white/20 overflow-hidden" aria-hidden="true">
              <span className="scroll-cue-line absolute inset-0 bg-[#C8A96A]" />
            </span>
            <span>Листать выпуск</span>
          </button>

          <EditorialBarcode />
        </motion.div>
      </motion.div>
    </section>
  );
}
