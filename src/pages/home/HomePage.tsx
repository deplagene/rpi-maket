import { Hero } from '../../widgets/hero/Hero'
import { Principles } from '../../widgets/principles/Principles'
import { useDocumentTitle } from '../../shared/lib/useDocumentTitle'

export function HomePage() {
  useDocumentTitle('Живые ёлки с доставкой')

  return (
    <div className="container">
      <Hero />
      <Principles />
    </div>
  )
}
