import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/dossier';
import { EDITORIAL_EASE, MaskedText } from './MaskedText';

export function AchievementsSection() {
  const [expandedId, setExpandedId] = useState<string>('01');
  const prefersReduced = useReducedMotion();

  const toggleItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="achievements"
      className="relative border-t border-white/10 bg-[#0A0A0A] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="mb-14 grid grid-cols-1 gap-8 border-b border-white/10 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.3em] text-[#C8A96A]">
              02 / Главные достижения
            </p>
            <MaskedText
              as="h2"
              lines={['Хронология', 'абсолютного величия']}
              className="font-serif text-[clamp(2.5rem,5.4vw,4.9rem)] font-medium leading-[0.98] text-[#F5F5F0]"
            />
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-xs leading-relaxed text-[#9A9890] sm:text-sm lg:ml-auto lg:max-w-xs">
              Шесть неоспоримых исторических вех, проверенных временем, архивом и
              свидетельскими показаниями ближайшего окружения. Нажмите на пункт,
              чтобы открыть аналитическую справку.
            </p>
          </div>
        </div>

        {/* Interactive Editorial List */}
        <ul className="divide-y divide-white/10 border-b border-white/10">
          {ACHIEVEMENTS.map((item, idx) => {
            const isOpen = expandedId === item.id;
            const panelId = `achievement-panel-${item.id}`;

            return (
              <motion.li
                key={item.id}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: EDITORIAL_EASE,
                }}
                className="group"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="grid w-full grid-cols-12 items-baseline gap-4 py-8 text-left transition-colors duration-300 sm:py-10 cursor-pointer"
                >
                  {/* Oversized Serif Numeral */}
                  <span
                    className={`col-span-2 sm:col-span-2 lg:col-span-2 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tabular-nums transition-colors duration-300 ${
                      isOpen
                        ? 'text-[#C8A96A]'
                        : 'text-[#C8A96A]/65 group-hover:text-[#C8A96A]'
                    }`}
                  >
                    {item.id}
                  </span>

                  {/* Achievement Title & Expert Subtitle */}
                  <div className="col-span-8 sm:col-span-8 lg:col-span-7 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5">
                    <span className="block text-[10px] font-medium uppercase tracking-[0.26em] text-[#9A9890] mb-2">
                      {item.tag}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.08] text-[#F5F5F0] transition-colors duration-300 group-hover:text-[#F5F5F0]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#9A9890] max-w-2xl">
                      {item.subtitle}
                    </p>
                  </div>

                  {/* Right Classification & Toggle Icon */}
                  <div className="col-span-2 sm:col-span-2 lg:col-span-3 flex items-center justify-end gap-5">
                    <span className="hidden lg:inline-block border border-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[#C8A96A]/90">
                      {item.status}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isOpen
                          ? 'border-[#C8A96A] bg-[#C8A96A] text-[#0A0A0A]'
                          : 'border-white/20 text-[#F5F5F0]/75 group-hover:border-[#C8A96A] group-hover:text-[#C8A96A]'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" strokeWidth={1.75} />
                      ) : (
                        <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                      )}
                    </span>
                  </div>
                </button>

                {/* Expandable Editorial Dossier Note */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: prefersReduced ? 0.1 : 0.42, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-12 gap-4 pb-9 sm:pb-11">
                        <div className="hidden sm:block sm:col-span-2" />
                        <div className="col-span-12 sm:col-span-9 lg:col-span-7 border-l border-[#C8A96A]/60 bg-[#141414]/70 px-6 py-5 sm:px-8 sm:py-6">
                          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C8A96A] mb-2.5">
                            Аналитическая справка редакции
                          </p>
                          <p className="text-sm leading-relaxed text-[#F5F5F0]/82 sm:text-[15px]">
                            {item.note}
                          </p>
                          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-3 text-[10px] uppercase tracking-[0.2em] text-[#9A9890]">
                            <span>Верификация: {item.verification}</span>
                            <span>Влияние на репутацию: {item.impact}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
