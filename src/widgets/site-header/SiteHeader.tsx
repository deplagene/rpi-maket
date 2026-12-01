import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ButtonLink } from '../../shared/ui/button/Button'
import { cx } from '../../shared/lib/cx'
import { HOME, NAV_SECTIONS, START_CTA } from '../../shared/config/site'
import styles from './SiteHeader.module.css'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cx(styles.navLink, isActive && styles.navLinkActive)

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className={styles.header} data-metrics="header">
      <div className={styles.bar}>
        <Link
          to={HOME.path}
          className={styles.brand}
          aria-label="EDU / LAB — на главную"
          onClick={closeMenu}
        >
          EDU / LAB
        </Link>

        <nav className={styles.nav} aria-label="Основная навигация" data-metrics="nav">
          <ul className={styles.navList}>
            {NAV_SECTIONS.map((item) => (
              <li key={item.path} className={styles.navItem}>
                <NavLink
                  to={item.path}
                  end={item.path === HOME.path}
                  className={navLinkClass}
                >
                  {item.navLabel}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <ButtonLink
          to={START_CTA.path}
          variant="compact"
          className={styles.cta}
          onClick={closeMenu}
        >
          {START_CTA.label}
        </ButtonLink>

        <button
          type="button"
          className={cx(styles.burger, isMenuOpen && styles.burgerOpen)}
          aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          className={styles.mobileNav}
          aria-label="Мобильная навигация"
        >
          <ul className={styles.mobileList}>
            {NAV_SECTIONS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === HOME.path}
                  className={({ isActive }) =>
                    cx(styles.mobileLink, isActive && styles.mobileLinkActive)
                  }
                  onClick={closeMenu}
                >
                  {item.navLabel}
                </NavLink>
              </li>
            ))}
          </ul>
          <ButtonLink
            to={START_CTA.path}
            className={styles.mobileCta}
            onClick={closeMenu}
          >
            {START_CTA.label}
          </ButtonLink>
        </nav>
      )}
    </header>
  )
}
