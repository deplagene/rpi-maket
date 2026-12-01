import { homeContent } from '../../pages/home/homeContent'
import styles from './Principles.module.css'

export function Principles() {
  return (
    <section className={styles.principles} aria-label="Три принципа" data-metrics="principles">
      {homeContent.principles.map((principle) => (
        <article key={principle.index} className={styles.card}>
          <span className={styles.index} aria-hidden="true">
            {principle.index}
          </span>
          <h2 className={styles.label}>{principle.title}</h2>
        </article>
      ))}
    </section>
  )
}
