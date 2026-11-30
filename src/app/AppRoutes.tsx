import { Route, Routes } from 'react-router-dom'
import { AppLayout } from './layout/AppLayout'
import { CatalogPage } from '../pages/catalog/CatalogPage'
import { HomePage } from '../pages/home/HomePage'
import { NotFoundPage } from '../pages/not-found/NotFoundPage'
import { SectionPage } from '../pages/section/SectionPage'
import { CATALOG_SECTION, SECTIONS } from '../shared/config/site'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path={CATALOG_SECTION.path} element={<CatalogPage />} />
        {SECTIONS.filter((section) => section.id !== CATALOG_SECTION.id).map(
          (section) => (
            <Route
              key={section.id}
              path={section.path}
              element={<SectionPage section={section} />}
            />
          ),
        )}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
