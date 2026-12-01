import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AppRoutes } from '../app/AppRoutes'
import { SECTIONS } from '../shared/config/site'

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

describe('EDU / LAB', () => {
  it('renders the hero and the three principles', () => {
    renderAt()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Дизайн, который говорит за себя',
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('Пространство для нового')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Изучить' })).toHaveAttribute(
      'href',
      '/courses',
    )
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(3)
    expect(document.title).toBe(
      'Дизайн, который говорит за себя — EDU / LAB',
    )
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
      expect(screen.getByText('Раздел в разработке')).toBeInTheDocument()
      expect(document.title).toBe(`${section.title} — EDU / LAB`)
    }
  })

  it('returns home from the logo and the back link', async () => {
    const user = userEvent.setup()
    renderAt('/courses')

    await user.click(
      screen.getByRole('link', { name: 'EDU / LAB — на главную' }),
    )
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Дизайн, который говорит за себя',
      }),
    ).toBeInTheDocument()

    await user.click(within(mainNavigation()).getByRole('link', { name: 'Курсы' }))
    await user.click(screen.getByRole('link', { name: '← На главную' }))
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Дизайн, который говорит за себя',
      }),
    ).toBeInTheDocument()
  })

  it('leads from the hero CTA to the courses section', async () => {
    const user = userEvent.setup()
    renderAt()

    await user.click(screen.getByRole('link', { name: 'Изучить' }))

    expect(
      screen.getByRole('heading', { level: 1, name: 'Курсы' }),
    ).toBeInTheDocument()
  })

  it('leads from the header CTA to enrollment', async () => {
    const user = userEvent.setup()
    renderAt()

    await user.click(screen.getByRole('link', { name: 'Начать' }))

    expect(
      screen.getByRole('heading', { level: 1, name: 'Запись' }),
    ).toBeInTheDocument()
    expect(
      within(mainNavigation()).getByRole('link', { name: 'Запись' }),
    ).toHaveAttribute('aria-current', 'page')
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
      within(mobileNavigation).getByRole('link', { name: 'Расписание' }),
    )

    expect(
      screen.queryByRole('navigation', { name: 'Мобильная навигация' }),
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 1, name: 'Расписание' }),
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
    expect(document.title).toBe('Страница не найдена — EDU / LAB')
  })

  it('exposes a skip link and a main landmark', () => {
    renderAt()

    expect(
      screen.getByRole('link', { name: 'Перейти к содержанию' }),
    ).toHaveAttribute('href', '#main')
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main')
  })
})
