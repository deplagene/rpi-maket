import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AppRoutes } from '../app/AppRoutes'
import { CATALOG_SECTION, SECTIONS } from '../shared/config/site'

const HOME_TITLE = 'Ёлка, которая пахнет праздником'

function renderAt(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

function mainNavigation() {
  return screen.getByRole('navigation', { name: 'Основная навигация' })
}

describe('Хвойтай', () => {
  it('renders the hero, the three principles and the brand title', () => {
    renderAt()

    expect(
      screen.getByRole('heading', { level: 1, name: HOME_TITLE }),
    ).toBeInTheDocument()
    expect(screen.getByText('Питомник · сезон 2026')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Выбрать ёлку' })).toHaveAttribute(
      'href',
      '/trees',
    )
    expect(screen.getByRole('heading', { level: 2, name: 'Выбор' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Доставка' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Установка' })).toBeInTheDocument()
    expect(document.title).toBe('Живые ёлки с доставкой — Хвойтай')
  })

  it('marks the home link as the current page', () => {
    renderAt()

    expect(
      within(mainNavigation()).getByRole('link', { name: 'Главная' }),
    ).toHaveAttribute('aria-current', 'page')
  })

  it('navigates to every section from the main navigation', async () => {
    const user = userEvent.setup()
    renderAt()

    for (const section of SECTIONS) {
      await user.click(
        within(mainNavigation()).getByRole('link', {
          name: section.navLabel,
        }),
      )

      expect(
        screen.getByRole('heading', { level: 1, name: section.title }),
      ).toBeInTheDocument()
      expect(
        within(mainNavigation()).getByRole('link', {
          name: section.navLabel,
        }),
      ).toHaveAttribute('aria-current', 'page')
      expect(document.title).toBe(`${section.title} — Хвойтай`)

      if (section.id === CATALOG_SECTION.id) {
        expect(
          screen.getByRole('group', { name: 'Фильтр по высоте' }),
        ).toBeInTheDocument()
        expect(screen.getAllByRole('article')).toHaveLength(6)
      } else {
        expect(screen.getByText(section.note)).toBeInTheDocument()
        expect(screen.getAllByRole('article')).toHaveLength(3)
      }
    }
  })

  it('returns home from the logo and the back link', async () => {
    const user = userEvent.setup()
    renderAt('/delivery')

    await user.click(
      screen.getByRole('link', { name: 'Хвойтай — на главную' }),
    )
    expect(
      screen.getByRole('heading', { level: 1, name: HOME_TITLE }),
    ).toBeInTheDocument()

    await user.click(
      within(mainNavigation()).getByRole('link', { name: 'Доставка' }),
    )
    await user.click(screen.getByRole('link', { name: '← На главную' }))
    expect(
      screen.getByRole('heading', { level: 1, name: HOME_TITLE }),
    ).toBeInTheDocument()
  })

  it('leads from the hero CTA to the catalog', async () => {
    const user = userEvent.setup()
    renderAt()

    await user.click(screen.getByRole('link', { name: 'Выбрать ёлку' }))

    expect(
      screen.getByRole('heading', { level: 1, name: CATALOG_SECTION.title }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('group', { name: 'Фильтр по высоте' }),
    ).toBeInTheDocument()
  })

  it('leads from the header CTA to the catalog', async () => {
    const user = userEvent.setup()
    renderAt()

    await user.click(screen.getByRole('link', { name: 'Заказать' }))

    expect(
      screen.getByRole('heading', { level: 1, name: CATALOG_SECTION.title }),
    ).toBeInTheDocument()
    expect(
      within(mainNavigation()).getByRole('link', { name: 'Ёлки' }),
    ).toHaveAttribute('aria-current', 'page')
  })

  it('filters the catalog by height', async () => {
    const user = userEvent.setup()
    renderAt('/trees')

    const filters = screen.getByRole('group', { name: 'Фильтр по высоте' })
    expect(screen.getAllByRole('article')).toHaveLength(6)
    expect(screen.getByText('6 позиций')).toBeInTheDocument()

    await user.click(within(filters).getByRole('button', { name: 'Выше 2,2 м' }))
    expect(screen.getAllByRole('article')).toHaveLength(2)
    expect(screen.getByText('2 позиции')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 3, name: 'Пихта Фразера' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 3, name: 'Сосна обыкновенная' }),
    ).toBeInTheDocument()

    await user.click(within(filters).getByRole('button', { name: 'В кадке' }))
    expect(screen.getAllByRole('article')).toHaveLength(1)
    expect(screen.getByText('1 позиция')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 3, name: 'Ель в кадке' }),
    ).toBeInTheDocument()

    await user.click(within(filters).getByRole('button', { name: 'Все' }))
    expect(screen.getAllByRole('article')).toHaveLength(6)
    expect(screen.getByText('6 позиций')).toBeInTheDocument()
  })

  it('shows working contact links', () => {
    renderAt('/contacts')

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('link', { name: '+7 (495) 120-26-12' }),
    ).toHaveAttribute('href', 'tel:+74951202612')
    expect(
      within(main).getByRole('link', { name: 'hello@hvoytay.ru' }),
    ).toHaveAttribute('href', 'mailto:hello@hvoytay.ru')
  })

  it('opens the mobile menu and navigates from it', async () => {
    const user = userEvent.setup()
    renderAt()

    const burger = screen.getByRole('button', { name: 'Открыть меню' })
    expect(burger).toHaveAttribute('aria-expanded', 'false')

    await user.click(burger)
    expect(burger).toHaveAttribute('aria-expanded', 'true')

    const mobileNavigation = screen.getByRole('navigation', {
      name: 'Мобильная навигация',
    })
    expect(within(mobileNavigation).getAllByRole('link')).toHaveLength(7)

    await user.click(
      within(mobileNavigation).getByRole('link', { name: 'Доставка' }),
    )

    expect(
      screen.queryByRole('navigation', { name: 'Мобильная навигация' }),
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 1, name: 'Доставка' }),
    ).toBeInTheDocument()
  })

  it('closes the mobile menu with Escape', async () => {
    const user = userEvent.setup()
    renderAt()

    await user.click(screen.getByRole('button', { name: 'Открыть меню' }))
    expect(
      screen.getByRole('navigation', { name: 'Мобильная навигация' }),
    ).toBeInTheDocument()

    await user.keyboard('{Escape}')

    expect(
      screen.queryByRole('navigation', { name: 'Мобильная навигация' }),
    ).not.toBeInTheDocument()
  })

  it('renders a helpful 404 page for unknown routes', () => {
    renderAt('/unknown')

    expect(
      screen.getByRole('heading', { level: 1, name: 'Такой страницы нет' }),
    ).toBeInTheDocument()
    expect(document.title).toBe('Страница не найдена — Хвойтай')
  })

  it('exposes a skip link and a main landmark', () => {
    renderAt()

    expect(
      screen.getByRole('link', { name: 'Перейти к содержанию' }),
    ).toHaveAttribute('href', '#main')
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main')
  })
})
