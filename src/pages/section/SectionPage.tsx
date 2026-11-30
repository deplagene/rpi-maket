import { Link } from 'react-router-dom'
import type { Section } from '../../shared/config/site'
import { useDocumentTitle } from '../../shared/lib/useDocumentTitle'
import { HeroArt } from '../../widgets/hero/HeroArt'
import styles from './SectionPage.module.css'

interface SectionPageProps {
  section: Section
}

export function SectionPage({ section }: SectionPageProps) {
  useDocumentTitle(section.title)

  return (
    <div className="container">
      <section className={styles.intro} aria-labelledby="section-title">
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{section.eyebrow}</p>
          <h1 id="section-title" className={styles.title}>
            {section.title}
          </h1>
          <p className={styles.lead}>{section.description}</p>
          <div className={styles.statusRow}>
            <span className={styles.note}>
              <span className={styles.dot} aria-hidden="true" />
              {section.note}
            </span>
            <Link to="/" className={styles.backLink}>
              ← На главную
            </Link>
          </div>
        </div>
        <HeroArt label="Сезон 2026" className={styles.art} />
      </section>

      <section
        className={styles.items}
        aria-label={`${section.title}: подробности`}
      >
        {section.items.map((item) => (
          <article key={item.title} className={styles.item}>
            <p className={styles.kicker}>{item.kicker}</p>
            <h2 className={styles.itemTitle}>
              {item.href ? (
                <a className={styles.itemLink} href={item.href}>
                  {item.title}
                </a>
              ) : (
                item.title
              )}
            </h2>
            <p className={styles.itemText}>{item.description}</p>
          </article>
        ))}
      </section>
    </div>
  )
}
