const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const COVER_HERO_IMAGE = asset('images/processed/hero-cover.jpg');
export const EDITORIAL_INTRO_IMAGE = asset('images/processed/editorial-intro.jpg');

export interface AchievementItem {
  id: string;
  title: string;
  tag: string;
  subtitle: string;
  status: string;
  note: string;
  verification: string;
  impact: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: '01',
    title: 'Он родился',
    tag: 'Событие эпохи · Фундамент',
    subtitle:
      'Беспрецедентный дебют в реальном мире, заложивший основу всей дальнейшей легенды.',
    status: 'Подтверждено',
    note: 'По оценкам независимых биографов, именно этот рискованный шаг запустил цепочку событий, с последствиями которых круг общения вынужден разбираться до сих пор. Второе столь же уверенное решение в досье пока не зафиксировано.',
    verification: 'Свидетели присутствуют',
    impact: 'Критическое',
  },
  {
    id: '02',
    title: 'Закончил 9 классов (не факт)',
    tag: 'Академический аудит · Спорный актив',
    subtitle:
      'Инвестиция в среднее образование с крайне туманной отчётностью и отсутствием оригинала аттестата.',
    status: 'На проверке',
    note: 'Редакция направила три официальных запроса в школьный архив, однако получила лишь неразборчивую запись в журнале посещаемости и встречный вопрос: «А он точно к нам ходил?». Статус актива остаётся спекулятивным.',
    verification: 'Ожидается аттестат',
    impact: 'Неопределённое',
  },
  {
    id: '03',
    title: '3к часов в Доте',
    tag: 'Цифровой капитал · Киберспорт',
    subtitle:
      'Свыше 125 полных суток чистого стратегического присутствия на полях древнего сражения.',
    status: 'Steam API',
    note: 'Время, за которое можно было выучить три иностранных языка, написать роман или хотя бы дочитать параграф по геометрии. Вместо этого капитал был хладнокровно вложен в поиск виноватого саппорта и стабильный винрейт, не требующий комментариев.',
    verification: '100% документально',
    impact: 'Необратимое',
  },
  {
    id: '04',
    title: 'Навеки девственник',
    tag: 'Корпоративная стабильность · Резерв',
    subtitle:
      'Эталонная приверженность принципам неприкосновенности, неподвластная рыночной конъюнктуре.',
    status: 'Бессрочно',
    note: 'В эпоху турбулентных отношений и коротких трендов Антон демонстрирует редкую дисциплину: нулевая волатильность, абсолютная сохранность первоначального статуса и полное отсутствие предпосылок к изменению прогноза на горизонте 2026–2050 гг.',
    verification: 'Единогласно подтверждено',
    impact: 'Легендарное',
  },
  {
    id: '05',
    title: 'Играет в Раст (хреново)',
    tag: 'Выживание · Антикризисный кейс',
    subtitle:
      'Последовательная стратегия быстрого обнуления собственной базы на любом сервере.',
    status: 'Рейд-риск',
    note: 'Эксперты отмечают уникальный талант Антона: тратить четыре часа на фарм ресурсов, чтобы затем героически потерять всё вместе с кибиткой в первые пять минут после встречи с голым соседом с камнем. Инвестиционная привлекательность тиммейта стремится к нулю.',
    verification: 'Логи сервера',
    impact: 'Болезненное',
  },
  {
    id: '06',
    title: 'Его все унижают',
    tag: 'Социальный феномен · Монополия',
    subtitle:
      'Абсолютный консенсус окружения, превративший героя в универсальную единицу измерения иронии.',
    status: '100% охват',
    note: 'Редчайший случай полного единодушия в истории неформальных переговоров: независимо от темы спора, состава компании и времени суток, финальный аргумент неизменно возвращается к персоне Антона Фетисова. Рыночная доля самоиронии — абсолютная.',
    verification: 'Круг общения',
    impact: 'Тотальное',
  },
];

export interface MetricItem {
  id: string;
  target: number;
  suffix: string;
  spaceThousands?: boolean;
  label: string;
  detail: string;
}

export const KEY_METRICS: MetricItem[] = [
  {
    id: 'dota-hours',
    target: 3000,
    suffix: '+',
    spaceThousands: true,
    label: 'Часов в Dota 2',
    detail: 'Стратегический простой длиною в целый семестр университетской жизни.',
  },
  {
    id: 'school-grades',
    target: 9,
    suffix: '?',
    label: 'Классов образования',
    detail: 'Предварительная оценка. Независимый аудит не завершён.',
  },
  {
    id: 'argument-wins',
    target: 0,
    suffix: '%',
    label: 'Побед в спорах',
    detail: 'Стабильный исторический минимум, удерживаемый без единого сбоя.',
  },
  {
    id: 'roast-level',
    target: 100,
    suffix: '%',
    label: 'Уровень унижения',
    detail: 'Абсолютный максимум по внутреннему индексу круга общения.',
  },
];

export interface LookbookPlate {
  id: string;
  plateNumber: string;
  src: string;
  title: string;
  caption: string;
  credit: string;
  tone: string;
  year: string;
  width: number;
  height: number;
  aspectClass: string;
  gridSpan: string;
  offsetClass?: string;
}

export const LOOKBOOK_PLATES: LookbookPlate[] = [
  {
    id: 'duo',
    plateNumber: '01',
    src: asset('images/processed/gallery-01-duo.jpg'),
    title: 'Совет директоров',
    caption:
      '«Переговоры за закрытыми дверями: Антон (справа) делает вид, что понимает повестку дня.»',
    credit: 'Съёмка: архив школьного коридора // Стиль: Savile Row Edition',
    tone: 'Color Grade · Amber',
    year: '2026',
    width: 900,
    height: 1200,
    aspectClass: 'aspect-[3/4]',
    gridSpan: 'md:col-span-7',
  },
  {
    id: 'stairs',
    plateNumber: '02',
    src: asset('images/processed/gallery-02-stairs.jpg'),
    title: 'Иерархия высоты',
    caption:
      '«Редкий документальный кадр, исчерпывающе описывающий пункт № 06 данного спецвыпуска.»',
    credit: 'Локация: бруталистские ступени // Leica Monochrom Study',
    tone: 'Monochrome · B&W',
    year: '2026',
    width: 900,
    height: 1200,
    aspectClass: 'aspect-[3/4]',
    gridSpan: 'md:col-span-5',
    offsetClass: 'md:mt-24',
  },
  {
    id: 'cap',
    plateNumber: '03',
    src: asset('images/processed/gallery-03-cap.jpg'),
    title: 'Акционер на проверке',
    caption:
      '«Улыбка человека, только что посоветовавшего вложиться в сомнительный проект.»',
    credit: 'Портретная серия: «Ближний круг» // Warm Studio Light',
    tone: 'Color Grade · Champagne',
    year: '2026',
    width: 900,
    height: 1200,
    aspectClass: 'aspect-[3/4]',
    gridSpan: 'md:col-span-5',
    offsetClass: 'md:mt-10',
  },
  {
    id: 'vest',
    plateNumber: '04',
    src: asset('images/processed/gallery-04-vest.jpg'),
    title: 'Комитет по этике',
    caption:
      '«Взгляд эксперта, которому только что рассказали про новый план Антона на выходные.»',
    credit: 'Портретная серия: «Рецензенты» // Silver Gelatin Print',
    tone: 'Monochrome · B&W',
    year: '2026',
    width: 900,
    height: 1200,
    aspectClass: 'aspect-[3/4]',
    gridSpan: 'md:col-span-6 md:col-start-7',
  },
  {
    id: 'circle',
    plateNumber: '05',
    src: asset('images/processed/gallery-05-circle.jpg'),
    title: 'Ближний круг',
    caption:
      '«Око бури: в центре — абсолютное дзен-спокойствие человека, принявшего свою судьбу.»',
    credit: 'Юбилейный разворот // Vanity Fair × Forbes Special Foldout',
    tone: 'Foldout · Editorial Color',
    year: '2026',
    width: 1200,
    height: 900,
    aspectClass: 'aspect-[4/3]',
    gridSpan: 'md:col-span-10 md:col-start-2',
  },
];
