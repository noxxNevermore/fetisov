import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { KEY_METRICS, type MetricItem } from '../data/dossier';
import { EDITORIAL_EASE, MaskedText } from './MaskedText';

function AnimatedMetricValue({ metric }: { metric: MetricItem }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(
    prefersReduced ? metric.target : 0,
  );

  useEffect(() => {
    if (!isInView) return;
    if (prefersReduced) {
      setDisplayValue(metric.target);
      return;
    }

    const duration = metric.target === 0 ? 600 : 1450;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // Ease-out quint
      const eased = 1 - Math.pow(1 - progress, 5);
      const next = Math.round(eased * metric.target);
      setDisplayValue(next);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, metric.target, prefersReduced]);

  const formatted = metric.spaceThousands
    ? displayValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
    : String(displayValue);

  return (
    <span
      ref={ref}
      className="font-serif text-[clamp(3.2rem,6vw,5.4rem)] font-medium leading-none tracking-[-0.01em] text-[#C8A96A] tabular-nums"
    >
      {formatted}
      <span className="text-[#F5F5F0]/90">{metric.suffix}</span>
    </span>
  );
}

export function MetricsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="metrics"
      className="relative border-t border-b border-white/10 bg-[#141414] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none editorial-grain absolute inset-0 opacity-[0.025]"
      />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="mb-14 flex flex-col gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.3em] text-[#C8A96A]">
              03 / В цифрах
            </p>
            <MaskedText
              as="h2"
              lines={['Независимый аудит', 'легенды']}
              className="font-serif text-[clamp(2.3rem,4.6vw,4.1rem)] font-medium leading-[1.02] text-[#F5F5F0]"
            />
          </div>
          <p className="max-w-sm text-xs uppercase leading-relaxed tracking-[0.16em] text-[#9A9890]">
            Ключевые показатели эффективности по состоянию на декабрь 2026 года.
            Погрешность расчётов: минимальная.
          </p>
        </div>

        <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {KEY_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.08,
                ease: EDITORIAL_EASE,
              }}
              className={`flex flex-col justify-between py-9 sm:py-8 sm:px-6 lg:px-8 first:sm:pl-0 last:lg:pr-0 ${
                idx > 0 ? 'lg:border-l lg:border-white/10' : ''
              } ${idx % 2 === 1 ? 'sm:border-l sm:border-white/10' : ''} ${
                idx >= 2 ? 'sm:border-t sm:border-white/10 lg:border-t-0' : ''
              }`}
            >
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#9A9890] mb-6">
                  KPI // 0{idx + 1}
                </p>
                <AnimatedMetricValue metric={metric} />
              </div>

              <div className="mt-8 border-t border-white/10 pt-4">
                <h3 className="text-sm font-medium uppercase tracking-[0.16em] text-[#F5F5F0]">
                  {metric.label}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9A9890]">
                  {metric.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
