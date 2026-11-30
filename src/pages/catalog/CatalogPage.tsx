import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CATALOG_SECTION } from '../../shared/config/site'
import { useDocumentTitle } from '../../shared/lib/useDocumentTitle'
import { ArtCard } from '../../shared/ui/art-card/ArtCard'
import { TreeArt } from '../../widgets/tree-art/TreeArt'
import {
  HEIGHT_FILTERS,
  PRODUCTS,
  formatPositions,
  formatPrice,
  type HeightFilterId,
} from './catalogContent'
import styles from './CatalogPage.module.css'

const TREE_SIZE_CLASS = {
  small: styles.treeSmall,
  medium: styles.treeMedium,
  large: styles.treeLarge,
  potted: styles.treePotted,
} as const

export function CatalogPage() {
  useDocumentTitle(CATALOG_SECTION.title)

  const [activeFilter, setActiveFilter] = useState<HeightFilterId>('all')

  const products = useMemo(
    () =>
      activeFilter === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((product) => product.category === activeFilter),
    [activeFilter],
  )

  return (
    <div className="container">
      <section className={styles.intro} aria-labelledby="catalog-title">
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{CATALOG_SECTION.eyebrow}</p>
          <h1 id="catalog-title" className={styles.title}>
            {CATALOG_SECTION.title}
          </h1>
          <p className={styles.lead}>{CATALOG_SECTION.description}</p>
          <ul className={styles.notes}>
            <li>Срез в день доставки</li>
            <li>Доставка по Москве и области</li>
            <li>Установка и утилизация</li>
          </ul>
          <dl className={styles.stats}>
            <div className={styles.stat}>
              <dt>В сезон</dt>
              <dd>1 200+</dd>
            </div>
            <div className={styles.stat}>
              <dt>Оценка</dt>
              <dd>4,9</dd>
            </div>
            <div className={styles.stat}>
              <dt>Доставка</dt>
              <dd>1 день</dd>
            </div>
          </dl>
        </div>

        <ArtCard label="Сезон 2026" className={styles.showcase}>
          <span className={styles.halo} />
          <TreeArt variant="blush" className={styles.showcaseTree} />
          <span className={`${styles.snow} ${styles.snowOne}`} />
          <span className={`${styles.snow} ${styles.snowTwo}`} />
          <span className={`${styles.snow} ${styles.snowThree}`} />
        </ArtCard>
      </section>

      <section className={styles.catalog} aria-labelledby="catalog-products">
        <h2 id="catalog-products" className="visually-hidden">
          Все деревья
        </h2>

        <div className={styles.toolbar}>
          <div
            className={styles.filters}
            role="group"
            aria-label="Фильтр по высоте"
          >
            {HEIGHT_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={
                  filter.id === activeFilter
                    ? `${styles.filter} ${styles.filterActive}`
                    : styles.filter
                }
                aria-pressed={filter.id === activeFilter}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <p className={styles.count} aria-live="polite">
            {formatPositions(products.length)}
          </p>
        </div>

        <ul className={styles.grid}>
          {products.map((product) => (
            <li key={product.id}>
              <article className={styles.product}>
                <div className={styles.artTile}>
                  {product.badge && (
                    <span className={styles.badge}>{product.badge}</span>
                  )}
                  <TreeArt
                    variant={product.variant}
                    className={`${styles.productTree} ${TREE_SIZE_CLASS[product.category]}`}
                  />
                </div>
                <div className={styles.body}>
                  <p className={styles.meta}>
                    {product.family} · {product.height}
                  </p>
                  <h3 className={styles.name}>{product.name}</h3>
                  <p className={styles.description}>{product.description}</p>
                  <div className={styles.productFooter}>
                    <span className={styles.price}>
                      {formatPrice(product.price)}
                    </span>
                    <Link
                      to="/contacts"
                      className={styles.order}
                      aria-label={`Заказать: ${product.name}, ${product.height}`}
                    >
                      Заказать
                    </Link>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {products.length === 0 && (
          <p className={styles.empty}>
            В этой высоте пока нет деревьев. Позвоните — подберём под ваш
            интерьер.
          </p>
        )}
      </section>

      <aside className={styles.band} aria-label="Связаться с питомником">
        <div>
          <p className={styles.bandTitle}>Не знаете, какую выбрать?</p>
          <p className={styles.bandText}>
            Позвоните — подскажем по высоте, породе и установке.
          </p>
        </div>
        <a className={styles.phone} href="tel:+74951202612">
          +7 (495) 120-26-12
        </a>
      </aside>
    </div>
  )
}
