import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { EDITORIAL_INTRO_IMAGE } from '../data/dossier';
import { EDITORIAL_EASE, MaskedText } from './MaskedText';

export function EditorialIntro() {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section
      id="editorial"
      className="relative border-t border-white/10 bg-[#0A0A0A] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section meta header */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5 sm:mb-16">
          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#C8A96A]">
            01 / Колонка редактора
          </p>
          <p className="text-[10px] uppercase tracking-[0.26em] text-[#9A9890]">
            Слово главного редактора · Эксклюзивный обзор
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16 xl:gap-20">
          {/* Asymmetrical Left Portrait */}
          <figure className="lg:col-span-5">
            <div
              ref={imageWrapRef}
              className="relative aspect-[3/4] w-full overflow-hidden border border-white/10 bg-[#141414]"
            >
              <motion.img
                src={EDITORIAL_INTRO_IMAGE}
                alt="Антон Фетисов с архивными коробками — студийный ч/б портрет"
                loading="lazy"
                decoding="async"
                width={900}
                height={1200}
                style={prefersReduced ? undefined : { y: parallaxY, scale: 1.12 }}
                className="h-full w-full object-cover object-top will-change-transform grayscale contrast-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/50 via-transparent to-transparent"
              />
              <span className="absolute top-4 left-4 border border-white/20 bg-[#0A0A0A]/75 px-3 py-1 text-[9px] font-medium uppercase tracking-[0.26em] text-[#F5F5F0]/85 backdrop-blur-sm">
                Архив · B&W
              </span>
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-b border-white/10 pb-3 text-[11px] text-[#9A9890]">
              <span>
                <span className="uppercase tracking-[0.2em] text-[#C8A96A]">Снимок 01.</span>{' '}
                Курьер стратегических активов и неразгаданных тайн.
              </span>
              <span className="shrink-0 uppercase tracking-[0.18em] text-[#F5F5F0]/50">
                35mm
              </span>
            </figcaption>
          </figure>

          {/* Editorial Essay Column */}
          <div className="lg:col-span-7 lg:pl-6 xl:pl-10">
            <MaskedText
              as="h2"
              lines={['Искусство быть легендой,', 'не пошевелив пальцем']}
              className="font-serif text-[clamp(2.4rem,4.8vw,4.4rem)] font-medium leading-[1.02] tracking-[0.01em] text-[#F5F5F0]"
            />

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.15, ease: EDITORIAL_EASE }}
              className="mt-10 space-y-6 text-[15px] leading-[1.85] text-[#F5F5F0]/80 sm:text-[16.5px]"
            >
              <p className="editorial-dropcap">
                История мировой экономики знает тысячи людей, которые годами строили
                империи, не спали ночами и переписывали учебники по менеджменту.
                Антон Фетисов пошёл принципиально иным путём. Он стал абсолютной
                легендой своего круга общения, не приложив к этому ровным счётом
                никаких усилий — ни бизнес-плана, ни харизмы, ни даже внятного
                объяснения, как так вышло.
              </p>

              <p>
                Пока остальные гонятся за признанием, Антон методично удерживает
                уникальное равновесие между мифическими девятью классами образования
                и тремя тысячами часов, пожертвованными миду в Dota 2. Каждое его
                решение вызывает у аналитиков редакции благоговейный ужас, а у друзей —
                неконтролируемый приступ здорового смеха.
              </p>
            </motion.div>

            {/* Champagne bordered pull-quote */}
            <motion.blockquote
              initial={prefersReduced ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, delay: 0.22, ease: EDITORIAL_EASE }}
              className="mt-12 border-l-2 border-[#C8A96A] pl-6 py-1 sm:pl-8"
            >
              <p className="font-serif text-2xl italic leading-snug text-[#F5F5F0] sm:text-3xl">
                «Его не нужно приглашать в комнату, чтобы стать главным объектом
                обсуждения. Достаточно просто знать, что он сейчас снова сливает катку».
              </p>
              <footer className="mt-4 text-[10px] font-medium uppercase tracking-[0.26em] text-[#C8A96A]">
                — Анонимный совет директоров школьного коридора
              </footer>
            </motion.blockquote>

            {/* Editorial signature */}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] uppercase tracking-[0.22em] text-[#9A9890]">
              <span>Редакционная коллегия Forbes Special</span>
              <span className="text-[#F5F5F0]/70">Досье № 001 / Одобрено единогласно</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
