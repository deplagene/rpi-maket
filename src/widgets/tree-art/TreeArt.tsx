import { cx } from '../../shared/lib/cx'
import styles from './TreeArt.module.css'

export type TreeVariant =
  | 'spruce'
  | 'silver'
  | 'wide'
  | 'pine'
  | 'potted'
  | 'blush'

interface TreeArtProps {
  variant: TreeVariant
  className?: string
}

const POT_TRANSFORM =
  'translate(110 252) scale(0.64) translate(-110 -252)'

export function TreeArt({ variant, className }: TreeArtProps) {
  const hasPot = variant === 'potted'

  return (
    <svg
      className={cx(styles.tree, styles[variant], className)}
      viewBox="0 0 220 300"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse
        className={styles.shadow}
        cx="110"
        cy={hasPot ? 280 : 258}
        rx={hasPot ? 52 : 64}
        ry="9"
      />

      <g transform={hasPot ? POT_TRANSFORM : undefined}>
        <rect className={styles.trunk} x="103" y="218" width="14" height="38" rx="5" />

        <g className={styles.canopy}>
          <path
            className={styles.layerTop}
            d="M110 36 145 98c2 4-1 9-6 9H81c-5 0-8-5-6-9z"
          />
          <path
            className={styles.layerMid}
            d="M110 74 159 155c2 4-1 9-6 9H67c-5 0-8-5-6-9z"
          />
          <path
            className={styles.layerBottom}
            d="M110 118 175 222c2 4-1 9-6 9H51c-5 0-8-5-6-9z"
          />
        </g>

        <path
          className={styles.star}
          d="M110 0c1.7 8.4 5.6 12.3 14 14-8.4 1.7-12.3 5.6-14 14-1.7-8.4-5.6-12.3-14-14 8.4-1.7 12.3-5.6 14-14Z"
        />

        <g className={styles.ornaments}>
          <circle cx="92" cy="160" r="4.5" />
          <circle cx="126" cy="146" r="3.5" />
          <circle cx="110" cy="196" r="5" />
        </g>

        <g className={styles.snow}>
          <circle cx="72" cy="208" r="2.2" />
          <circle cx="146" cy="200" r="1.8" />
          <circle cx="88" cy="120" r="1.8" />
          <circle cx="132" cy="106" r="1.5" />
          <circle cx="62" cy="150" r="1.5" />
        </g>
      </g>

      {hasPot && (
        <g className={styles.pot}>
          <rect x="78" y="232" width="64" height="12" rx="5" />
          <path d="M86 244h48l-6 30c-.4 2-2 3-4 3H96c-2 0-3.6-1-4-3z" />
          <path
            className={styles.potHighlight}
            d="M92 248h8l1 20h-8z"
          />
        </g>
      )}
    </svg>
  )
}
