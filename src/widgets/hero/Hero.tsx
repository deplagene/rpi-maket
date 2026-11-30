import { homeContent } from '../../pages/home/homeContent'
import { ButtonLink } from '../../shared/ui/button/Button'
import { HeroArt } from './HeroArt'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title" data-metrics="hero">
      <div className={styles.copy} data-metrics="hero-copy">
        <p className={styles.eyebrow}>{homeContent.eyebrow}</p>
        <h1
          id="hero-title"
          className={styles.title}
          aria-label={homeContent.title}
        >
          {homeContent.titleLines[0]}{' '}
          <br />
          {homeContent.titleLines[1]}
        </h1>
        <p className={styles.lead}>{homeContent.lead}</p>
        <ButtonLink to={homeContent.cta.path} className={styles.cta}>
          {homeContent.cta.label}
        </ButtonLink>
      </div>
      <HeroArt className={styles.art} />
    </section>
  )
}
