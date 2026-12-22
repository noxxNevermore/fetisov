import { ArrowUp } from 'lucide-react';
import { useSmoothScroll } from './SmoothScrollProvider';

export function FooterColophon() {
  const { scrollToTop } = useSmoothScroll();

  return (
    <footer className="relative border-t border-white/10 bg-[#0A0A0A] pt-16 pb-12 sm:pt-20 sm:pb-14">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#C8A96A] mb-4">
              Колофон спецвыпуска
            </p>
            <p className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[0.06em] text-[#F5F5F0]">
              FORBES <span className="text-[#C8A96A] italic font-normal">Legends</span>
            </p>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-[#9A9890]">
              Эксклюзивный архивный номер, подготовленный в единственном экземпляре
              при участии независимых наблюдателей, школьного коридора и лобби Dota 2.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2 text-[11px] uppercase tracking-[0.18em] text-[#9A9890]">
            <p className="text-[#F5F5F0]/80">Статус издания: Коллекционное</p>
            <p>Выпуск: № 09? / Декабрь 2026</p>
            <p>ISSN 2026-FETISOV-01</p>
            <p className="pt-2 text-[#C8A96A]">
              Все факты подтверждены кругом общения
            </p>
          </div>

          <div className="md:col-span-2 flex md:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-3 border border-[#C8A96A]/50 bg-transparent px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5F5F0] transition-colors duration-300 hover:border-[#C8A96A] hover:bg-[#C8A96A] hover:text-[#0A0A0A] cursor-pointer"
            >
              <span>Наверх</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
                strokeWidth={1.6}
              />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 text-[11px] text-[#9A9890]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Досье Антона Фетисова · Special Edition. Исключительно для внутреннего чтения.</p>
          <p className="uppercase tracking-[0.2em]">
            Не является официальным журналом · Пародийный спецпроект
          </p>
        </div>
      </div>
    </footer>
  );
}
