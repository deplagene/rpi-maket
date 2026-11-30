import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ButtonLink } from '../../shared/ui/button/Button'
import { cx } from '../../shared/lib/cx'
import { HOME, NAV_SECTIONS, START_CTA } from '../../shared/config/site'
import styles from './SiteHeader.module.css'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cx(styles.navLink, isActive && styles.navLinkActive)

function BrandMark() {
  return (
    <svg
      className={styles.brandMark}
      viewBox="0 0 28 32"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className={styles.brandStar}
        d="M14 0c.7 2.9 2.1 4.3 5 5-2.9.7-4.3 2.1-5 5-.7-2.9-2.1-4.3-5-5 2.9-.7 4.3-2.1 5-5Z"
      />
      <path d="M14 6 20 15H8Z" />
      <path d="M14 11 23 22H5Z" />
      <path d="M14 17 26 29H2Z" />
      <rect x="11" y="28" width="6" height="4" rx="1.5" />
    </svg>
  )
}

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
          aria-label="Хвойтай — на главную"
          onClick={closeMenu}
        >
          <BrandMark />
          <span className={styles.brandText}>ХВОЙТАЙ</span>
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
