export interface SectionItem {
  kicker: string
  title: string
  description: string
  href?: string
}

export interface Section {
  id: string
  navLabel: string
  path: string
  eyebrow: string
  title: string
  description: string
  note: string
  items: readonly SectionItem[]
}

export const HOME = {
  navLabel: 'Главная',
  path: '/',
} as const

export const START_CTA = {
  label: 'Заказать',
  path: '/trees',
} as const

export const SECTIONS: readonly Section[] = [
  {
    id: 'trees',
    navLabel: 'Ёлки',
    path: '/trees',
    eyebrow: 'Каталог · сезон 2026',
    title: 'Ёлки и пихты',
    description:
      'Срезаем под заказ: ели, пихты и сосны из питомника. Доставим по Москве и области, поможем установить и убрать дерево после праздников.',
    note: 'Срез в день доставки · доставка по Москве и области',
    items: [],
  },
  {
    id: 'delivery',
    navLabel: 'Доставка',
    path: '/delivery',
    eyebrow: 'Сезон 2026 · доставка',
    title: 'Доставка',
    description:
      'Привозим деревья в удобное окно, аккуратно заносим и устанавливаем. Внутри МКАД — на следующий день после заказа.',
    note: 'Ежедневно 9:00–22:00 · Москва и область',
    items: [
      {
        kicker: 'Шаг 01',
        title: 'Заказ',
        description:
          'Выберите дерево в каталоге или позвоните — подскажем по высоте и породе.',
      },
      {
        kicker: 'Шаг 02',
        title: 'Доставка',
        description:
          'Привезём в выбранное окно, занесём и распакуем. Внутри МКАД — бесплатно от 7 000 ₽.',
      },
      {
        kicker: 'Шаг 03',
        title: 'Установка',
        description:
          'Поставим в крестовину, поправим ветки и уберём упаковку. Утилизация — после праздников.',
      },
    ],
  },
  {
    id: 'farm',
    navLabel: 'Питомник',
    path: '/farm',
    eyebrow: 'Сезон 2026 · питомник',
    title: 'Питомник',
    description:
      'Наша плантация в Подмосковье: ели Нордман, пихты Нобилис и Фразера, сосны. Срезаем только под заказ.',
    note: '42 км от МКАД · экскурсии по записи',
    items: [
      {
        kicker: '01',
        title: 'Свои деревья',
        description:
          'Выращиваем без посредников: от саженца до шестиметровой ели.',
      },
      {
        kicker: '02',
        title: 'Свежий срез',
        description:
          'Срезаем в день доставки — хвоя остаётся свежей и ароматной.',
      },
      {
        kicker: '03',
        title: 'После праздника',
        description:
          'Заберём дерево и отправим на переработку: щепа возвращается в почву.',
      },
    ],
  },
  {
    id: 'reviews',
    navLabel: 'Отзывы',
    path: '/reviews',
    eyebrow: 'Сезон 2026 · отзывы',
    title: 'Отзывы',
    description:
      'Более 1 200 деревьев нашли свой дом в прошлом сезоне. Вот что пишут те, кто уже встречал Новый год с Хвойтаем.',
    note: '4,9 из 5 · 214 отзывов',
    items: [
      {
        kicker: 'Декабрь 2025',
        title: '«Пахнет как в детстве»',
        description:
          'Анна, ель Нордман 1,8–2,2 м: привезли вовремя, помогли установить.',
      },
      {
        kicker: 'Декабрь 2025',
        title: '«Пихта не осыпалась до 14 января»',
        description:
          'Дмитрий, пихта Нобилис: доставили в день среза, ветки плотные.',
      },
      {
        kicker: 'Декабрь 2024',
        title: '«Забрали и увезли после праздников»',
        description: 'Мария, ель в кадке: весной высадили на даче.',
      },
    ],
  },
  {
    id: 'contacts',
    navLabel: 'Контакты',
    path: '/contacts',
    eyebrow: 'Сезон 2026 · контакты',
    title: 'Контакты',
    description:
      'Позвоните или напишите — ответим в течение часа с 10:00 до 21:00. Самовывоз с питомника по записи.',
    note: 'Пн–Вс 10:00–21:00',
    items: [
      {
        kicker: 'Телефон',
        title: '+7 (495) 120-26-12',
        description: 'Заказ и консультации',
        href: 'tel:+74951202612',
      },
      {
        kicker: 'Почта',
        title: 'hello@hvoytay.ru',
        description: 'Для корпоративных заказов',
        href: 'mailto:hello@hvoytay.ru',
      },
      {
        kicker: 'Питомник',
        title: 'Московская область, 42 км от МКАД',
        description: 'Самовывоз и экскурсии по записи',
      },
    ],
  },
]

export const CATALOG_SECTION = SECTIONS[0]
export const NAV_SECTIONS = [HOME, ...SECTIONS] as const
