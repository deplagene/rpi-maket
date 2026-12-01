export interface SectionItem {
  kicker: string
  title: string
  description: string
}

export interface Section {
  id: string
  navLabel: string
  path: string
  eyebrow: string
  title: string
  description: string
  items: readonly SectionItem[]
}

export const HOME = {
  navLabel: 'Главная',
  path: '/',
} as const

export const START_CTA = {
  label: 'Начать',
  path: '/enroll',
} as const

export const SECTIONS: readonly Section[] = [
  {
    id: 'courses',
    navLabel: 'Курсы',
    path: '/courses',
    eyebrow: 'Раздел 02 / 06',
    title: 'Курсы',
    description:
      'Шесть модулей о том, как строить визуальную коммуникацию — от первого эскиза и сетки до прототипа и защиты проекта.',
    items: [
      {
        kicker: 'Модуль 01',
        title: 'Основа',
        description: 'Композиция, ритм и цвет: собираем визуальный словарь.',
      },
      {
        kicker: 'Модуль 02',
        title: 'Типографика',
        description: 'Шрифтовые пары, иерархия и текст, который хочется читать.',
      },
      {
        kicker: 'Модуль 03',
        title: 'Интерфейс',
        description: 'Сетки, состояния и прототип: от макета к рабочему экрану.',
      },
    ],
  },
  {
    id: 'teachers',
    navLabel: 'Преподаватели',
    path: '/teachers',
    eyebrow: 'Раздел 03 / 06',
    title: 'Преподаватели',
    description:
      'Кураторы — практики из студий и продуктовых команд. Показывают процесс, а не только результат.',
    items: [
      {
        kicker: 'Куратор',
        title: 'Анна Ким',
        description: 'Арт-директор, 12 лет в айдентике и редакционном дизайне.',
      },
      {
        kicker: 'Куратор',
        title: 'Марк Ли',
        description: 'Продуктовый дизайнер: исследование, интерфейсы, дизайн-системы.',
      },
      {
        kicker: 'Куратор',
        title: 'Ольга Вет',
        description: 'Типограф и преподаватель: книга, плакат, цифровая типографика.',
      },
    ],
  },
  {
    id: 'schedule',
    navLabel: 'Расписание',
    path: '/schedule',
    eyebrow: 'Раздел 04 / 06',
    title: 'Расписание',
    description:
      'Занятия два раза в неделю, вечерние группы. Расписание первой волны уже собрано.',
    items: [
      {
        kicker: 'Понедельник · 19:00',
        title: 'Лекция',
        description: 'Введение в визуальную коммуникацию и разбор референсов.',
      },
      {
        kicker: 'Среда · 19:00',
        title: 'Практика',
        description: 'Разбор эскизов, работа с сеткой и критика куратора.',
      },
      {
        kicker: 'Суббота · 12:00',
        title: 'Воркшоп',
        description: 'Прототип, тестирование и подготовка к защите.',
      },
    ],
  },
  {
    id: 'reviews',
    navLabel: 'Отзывы',
    path: '/reviews',
    eyebrow: 'Раздел 05 / 06',
    title: 'Отзывы',
    description:
      'Собрали отзывы студентов, которые прошли полный цикл — от идеи до проекта в портфолио.',
    items: [
      {
        kicker: 'Выпуск 2025',
        title: '«Стало ясно, зачем каждая линия»',
        description: 'Илья, курс «Дизайн-основы»',
      },
      {
        kicker: 'Выпуск 2024',
        title: '«Собрала портфолио за семь недель»',
        description: 'Мария, курс «Интерфейсы»',
      },
      {
        kicker: 'Выпуск 2025',
        title: '«Процесс важнее магии»',
        description: 'Соня, курс «Типографика»',
      },
    ],
  },
  {
    id: 'enroll',
    navLabel: 'Запись',
    path: '/enroll',
    eyebrow: 'Раздел 06 / 06',
    title: 'Запись',
    description:
      'Оставьте заявку — ответим в течение дня, расскажем про формат и ближайшую группу.',
    items: [
      {
        kicker: 'Шаг 01',
        title: 'Заявка',
        description: 'Короткая форма: контакты и пара слов о цели.',
      },
      {
        kicker: 'Шаг 02',
        title: 'Знакомство',
        description: 'Созвон на 20 минут: подбираем маршрут и группу.',
      },
      {
        kicker: 'Шаг 03',
        title: 'Старт',
        description: 'Первый брифинг, доступ к материалам и куратору.',
      },
    ],
  },
]

export const NAV_SECTIONS = [HOME, ...SECTIONS] as const
