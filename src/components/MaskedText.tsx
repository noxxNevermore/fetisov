import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface MaskedTextProps {
  lines: string[];
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

export function MaskedText({
  lines,
  as = 'h2',
  className = '',
  lineClassName = '',
  delay = 0,
  stagger = 0.09,
  immediate = false,
}: MaskedTextProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });
  const shouldReveal = prefersReduced || immediate || isInView;
  const Tag = as;

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {lines.map((line, index) => (
          <span
            key={`${line}-${index}`}
            className="block overflow-hidden pb-[0.08em] -mb-[0.08em]"
          >
            <motion.span
              className={`block will-change-transform ${lineClassName}`}
              initial={
                prefersReduced
                  ? { opacity: 1, y: '0%' }
                  : { y: '108%', opacity: 0.01 }
              }
              animate={
                shouldReveal
                  ? { y: '0%', opacity: 1 }
                  : { y: '108%', opacity: 0.01 }
              }
              transition={{
                duration: prefersReduced ? 0 : 0.85,
                ease: EDITORIAL_EASE,
                delay: prefersReduced ? 0 : delay + index * stagger,
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </Tag>
    </div>
  );
}
