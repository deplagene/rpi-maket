import type { TreeVariant } from '../../widgets/tree-art/TreeArt'

export type HeightFilterId = 'all' | 'small' | 'medium' | 'large' | 'potted'

export interface HeightFilter {
  id: HeightFilterId
  label: string
}

export const HEIGHT_FILTERS: readonly HeightFilter[] = [
  { id: 'all', label: 'Все' },
  { id: 'small', label: 'До 1,5 м' },
  { id: 'medium', label: '1,5–2,2 м' },
  { id: 'large', label: 'Выше 2,2 м' },
  { id: 'potted', label: 'В кадке' },
]

export interface Product {
  id: string
  name: string
  family: string
  height: string
  price: number
  description: string
  variant: TreeVariant
  category: Exclude<HeightFilterId, 'all'>
  badge?: string
}

export const PRODUCTS: readonly Product[] = [
  {
    id: 'nordmann-small',
    name: 'Ель Нордман',
    family: 'Ель',
    height: '1,2–1,5 м',
    price: 3900,
    description: 'Компактная и пушистая — для стола или небольшой комнаты.',
    variant: 'spruce',
    category: 'small',
    badge: 'Хит',
  },
  {
    id: 'nordmann-medium',
    name: 'Ель Нордман',
    family: 'Ель',
    height: '1,8–2,2 м',
    price: 6900,
    description: 'Классическая форма и густая хвоя — самая популярная высота.',
    variant: 'wide',
    category: 'medium',
  },
  {
    id: 'nobilis',
    name: 'Пихта Нобилис',
    family: 'Пихта',
    height: '1,5–1,8 м',
    price: 8400,
    description: 'Серебристая хвоя, долго не осыпается и почти не пахнет смолой.',
    variant: 'silver',
    category: 'medium',
    badge: 'Не осыпается',
  },
  {
    id: 'fraser',
    name: 'Пихта Фразера',
    family: 'Пихта',
    height: '2,0–2,5 м',
    price: 12900,
    description: 'Для просторной гостиной: плотные ветки и хвойный аромат.',
    variant: 'wide',
    category: 'large',
  },
  {
    id: 'pine',
    name: 'Сосна обыкновенная',
    family: 'Сосна',
    height: '2,2–2,8 м',
    price: 7500,
    description: 'Длинная хвоя и смолистый запах, стройный ствол.',
    variant: 'pine',
    category: 'large',
  },
  {
    id: 'potted',
    name: 'Ель в кадке',
    family: 'Ель',
    height: '0,8–1,0 м',
    price: 5200,
    description: 'Живая, с корневой системой — весной можно высадить на даче.',
    variant: 'potted',
    category: 'potted',
    badge: 'В кадке',
  },
]

const priceFormatter = new Intl.NumberFormat('ru-RU')

export function formatPrice(value: number) {
  return `${priceFormatter.format(value)} ₽`
}

export function formatPositions(count: number) {
  const mod10 = count % 10
  const mod100 = count % 100
  let word = 'позиций'

  if (mod10 === 1 && mod100 !== 11) {
    word = 'позиция'
  } else if ([2, 3, 4].includes(mod10) && ![12, 13, 14].includes(mod100)) {
    word = 'позиции'
  }

  return `${count} ${word}`
}
