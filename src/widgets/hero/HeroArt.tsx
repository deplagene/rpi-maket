import { cx } from '../../shared/lib/cx'
import styles from './Hero.module.css'

interface HeroArtProps {
  soon?: boolean
  className?: string
}

export function HeroArt({ soon = false, className }: HeroArtProps) {
  return (
    <div
      className={cx(styles.artCard, className)}
      data-metrics="hero-card"
      aria-hidden="true"
    >
      <div className={styles.panel} data-metrics="hero-panel">
        {soon && <span className={styles.soon}>скоро</span>}
        <span className={styles.circlePink} data-metrics="circle-pink" />
        <span className={styles.circleWhite} data-metrics="circle-white" />
      </div>
    </div>
  )
}
