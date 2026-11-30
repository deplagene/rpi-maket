import { ArtCard } from '../../shared/ui/art-card/ArtCard'
import styles from './Hero.module.css'

interface HeroArtProps {
  label?: string
  className?: string
}

export function HeroArt({ label, className }: HeroArtProps) {
  return (
    <ArtCard label={label} className={className}>
      <svg className={styles.spark} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0c1.5 7 5 10.5 12 12-7 1.5-10.5 5-12 12-1.5-7-5-10.5-12-12 7-1.5 10.5-5 12-12Z" />
      </svg>
      <span className={styles.ornamentString} />
      <span className={styles.ornamentCap} />
      <span className={styles.circleAccent} data-metrics="circle-accent" />
      <span className={styles.circleWhite} data-metrics="circle-white" />
      <span className={`${styles.snow} ${styles.snowOne}`} />
      <span className={`${styles.snow} ${styles.snowTwo}`} />
      <span className={`${styles.snow} ${styles.snowThree}`} />
    </ArtCard>
  )
}
