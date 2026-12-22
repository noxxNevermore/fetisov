import { useEffect, useState } from 'react';
import { useSmoothScroll } from './SmoothScrollProvider';

const NAV_ITEMS = [
  { label: 'Редакция', href: '#editorial' },
  { label: 'Достижения', href: '#achievements' },
  { label: 'В цифрах', href: '#metrics' },
  { label: 'Lookbook', href: '#lookbook' },
];

export function EditorialNav() {
  const { scrollToTarget, scrollToTop } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled
          ? 'bg-[#0A0A0A]/85 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/30 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
        <button
          type="button"
          onClick={scrollToTop}
          className="group flex items-baseline gap-2.5 text-left transition-opacity duration-300 hover:opacity-80 cursor-pointer"
          aria-label="Вернуться на обложку Forbes Special Edition"
        >
          <span className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#F5F5F0]">
            FORBES
          </span>
          <span className="hidden sm:inline text-[10px] font-medium uppercase tracking-[0.28em] text-[#C8A96A]">
            Special Edition
          </span>
        </button>

        <nav aria-label="Разделы спецвыпуска" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget(item.href);
              }}
              className="relative py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F5F5F0]/75 transition-colors duration-300 hover:text-[#C8A96A]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.22em] text-[#F5F5F0]/60 tabular-nums">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#C8A96A]" aria-hidden="true" />
          <span>№ 09? · 2026</span>
        </div>
      </div>
    </header>
  );
}
