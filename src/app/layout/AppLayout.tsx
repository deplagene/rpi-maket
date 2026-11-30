import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { SiteHeader } from '../../widgets/site-header/SiteHeader'
import styles from './AppLayout.module.css'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export function AppLayout() {
  return (
    <div className={styles.app}>
      <a className={styles.skipLink} href="#main">
        Перейти к содержанию
      </a>
      <ScrollToTop />
      <SiteHeader />
      <main id="main" className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer} data-metrics="footer">
        <div className={`container ${styles.footerInner}`}>
          <a className={styles.footerPhone} href="tel:+74951202612">
            +7 (495) 120-26-12
          </a>
          <span className={styles.variant}>
            © 2026 Хвойтай · живые ёлки из питомника
          </span>
        </div>
      </footer>
    </div>
  )
}
