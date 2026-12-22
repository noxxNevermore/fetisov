import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ArrowUpRight } from 'lucide-react';
import { LOOKBOOK_PLATES, type LookbookPlate } from '../data/dossier';
import { EDITORIAL_EASE, MaskedText } from './MaskedText';

function LookbookCard({
  plate,
  onSelect,
}: {
  plate: LookbookPlate;
  onSelect: (plate: LookbookPlate) => void;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <motion.figure
      initial={prefersReduced ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
      className={`${plate.gridSpan} ${plate.offsetClass ?? ''}`}
    >
      <button
        type="button"
        onClick={() => onSelect(plate)}
        className="group block w-full text-left cursor-pointer focus-visible:outline-offset-8"
        aria-label={`Открыть снимок ${plate.plateNumber}: ${plate.title}`}
      >
        <div
          ref={frameRef}
          className={`relative w-full overflow-hidden border border-white/10 bg-[#141414] ${plate.aspectClass}`}
        >
          <motion.img
            src={plate.src}
            alt={`${plate.title} — ${plate.caption}`}
            loading="lazy"
            decoding="async"
            width={plate.width}
            height={plate.height}
            style={prefersReduced ? undefined : { y: parallaxY, scale: 1.09 }}
            className="h-full w-full object-cover object-top will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.13]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/65 via-transparent to-[#0A0A0A]/15 transition-opacity duration-500 group-hover:opacity-70"
          />

          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            <span className="border border-white/20 bg-[#0A0A0A]/70 px-3 py-1 text-[9px] font-medium uppercase tracking-[0.24em] text-[#F5F5F0]/90 backdrop-blur-sm">
              {plate.tone}
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#0A0A0A]/70 text-[#F5F5F0]/80 backdrop-blur-sm transition-colors duration-300 group-hover:border-[#C8A96A] group-hover:bg-[#C8A96A] group-hover:text-[#0A0A0A]">
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </span>
          </div>
        </div>

        <figcaption className="mt-4 border-b border-white/10 pb-4">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C8A96A]">
              Plate {plate.plateNumber} · {plate.title}
            </span>
            <span className="shrink-0 text-[10px] uppercase tracking-[0.2em] text-[#9A9890]">
              {plate.year}
            </span>
          </div>
          <p className="mt-2 font-serif text-lg italic leading-snug text-[#F5F5F0]/88 sm:text-xl">
            {plate.caption}
          </p>
        </figcaption>
      </button>
    </motion.figure>
  );
}

export function LookbookGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openPlate = (plate: LookbookPlate) => {
    const idx = LOOKBOOK_PLATES.findIndex((p) => p.id === plate.id);
    if (idx === -1) return;
    setActiveIndex(idx);
    dialogRef.current?.showModal();
  };

  const closeDialog = () => {
    dialogRef.current?.close();
  };

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + LOOKBOOK_PLATES.length) % LOOKBOOK_PLATES.length,
    );
  };

  const showNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % LOOKBOOK_PLATES.length,
    );
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => setActiveIndex(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowLeft') {
        showPrev();
      } else if (e.key === 'ArrowRight') {
        showNext();
      }
    };

    dialog.addEventListener('close', onClose);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      dialog.removeEventListener('close', onClose);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const activePlate = activeIndex !== null ? LOOKBOOK_PLATES[activeIndex] : null;

  return (
    <section
      id="lookbook"
      className="relative bg-[#0A0A0A] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="mb-14 grid grid-cols-1 gap-8 border-b border-white/10 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.3em] text-[#C8A96A]">
              04 / Lookbook · Фотоархив
            </p>
            <MaskedText
              as="h2"
              lines={['Закулисье', 'империи']}
              className="font-serif text-[clamp(2.5rem,5.4vw,4.9rem)] font-medium leading-[0.98] text-[#F5F5F0]"
            />
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-xs leading-relaxed text-[#9A9890] sm:text-sm lg:ml-auto lg:max-w-sm">
              Стилизованная редакционная фотосессия спецвыпуска. В кадре — сам
              герой, его ближайший круг и нерушимая иерархия школьных ступенек.
            </p>
          </div>
        </div>

        {/* Asymmetrical 12-column editorial spread */}
        <div className="grid grid-cols-1 gap-12 sm:gap-14 md:grid-cols-12 md:gap-x-10 md:gap-y-20">
          {LOOKBOOK_PLATES.map((plate) => (
            <LookbookCard key={plate.id} plate={plate} onSelect={openPlate} />
          ))}
        </div>
      </div>

      {/* Native <dialog> Lightbox */}
      <dialog
        ref={dialogRef}
        className="lookbook-dialog"
        aria-label={activePlate ? `Просмотр снимка: ${activePlate.title}` : 'Просмотр фотоархива'}
        onClick={(e) => {
          // Backdrop light-dismiss
          if (e.target === dialogRef.current) {
            closeDialog();
          }
        }}
      >
        {activePlate && (
          <div className="relative flex flex-col overflow-hidden border border-white/15 bg-[#0E0E0E] shadow-[0_32px_90px_rgba(0,0,0,0.85)] md:flex-row">
            <div className="relative max-h-[68svh] bg-[#0A0A0A] md:max-h-[82svh] md:w-[68%] flex items-center justify-center overflow-hidden">
              <img
                src={activePlate.src}
                alt={activePlate.title}
                className="max-h-[68svh] md:max-h-[82svh] w-full object-contain"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 md:w-[32%] md:border-l md:border-white/10">
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C8A96A]">
                      Plate {activePlate.plateNumber} / 0{LOOKBOOK_PLATES.length}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-medium text-[#F5F5F0]">
                      {activePlate.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={closeDialog}
                    aria-label="Закрыть просмотр"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#F5F5F0]/80 transition-colors duration-300 hover:border-[#C8A96A] hover:text-[#C8A96A] cursor-pointer"
                  >
                    <X className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                </div>

                <p className="mt-6 font-serif text-xl italic leading-snug text-[#F5F5F0]/90">
                  {activePlate.caption}
                </p>
                <p className="mt-4 text-xs leading-relaxed text-[#9A9890]">
                  {activePlate.credit}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#9A9890]">
                  {activePlate.tone}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Предыдущий снимок"
                    className="flex h-9 w-9 items-center justify-center border border-white/20 text-[#F5F5F0]/80 transition-colors duration-300 hover:border-[#C8A96A] hover:text-[#C8A96A] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Следующий снимок"
                    className="flex h-9 w-9 items-center justify-center border border-white/20 text-[#F5F5F0]/80 transition-colors duration-300 hover:border-[#C8A96A] hover:text-[#C8A96A] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
