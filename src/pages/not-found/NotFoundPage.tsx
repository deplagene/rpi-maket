import { useDocumentTitle } from '../../shared/lib/useDocumentTitle'
import { ButtonLink } from '../../shared/ui/button/Button'
import styles from './NotFoundPage.module.css'

export function NotFoundPage() {
  useDocumentTitle('Страница не найдена')

  return (
    <div className="container">
      <section className={styles.page} aria-labelledby="not-found-title">
        <p className={styles.eyebrow}>Ошибка 404</p>
        <h1 id="not-found-title" className={styles.title}>
          Такой страницы нет
        </h1>
        <p className={styles.lead}>
          Возможно, ссылка устарела или дерево уже уехало к другому празднику.
          Вернитесь на главную — там весь сезон.
        </p>
        <ButtonLink to="/" className={styles.cta}>
          На главную
        </ButtonLink>
      </section>
    </div>
  )
}
