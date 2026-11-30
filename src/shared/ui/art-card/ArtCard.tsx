import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import styles from './ArtCard.module.css'

interface ArtCardProps {
  label?: string
  className?: string
  children: ReactNode
}

export function ArtCard({ label, className, children }: ArtCardProps) {
  return (
    <div
      className={cx(styles.card, className)}
      data-metrics="hero-card"
      aria-hidden="true"
    >
      <div className={styles.panel} data-metrics="hero-panel">
        {label && <span className={styles.pill}>{label}</span>}
        {children}
      </div>
    </div>
  )
}
