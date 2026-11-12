import type { RouteObject } from 'react-router'

import AiServicesPage from '@/components/pages/AiServices/AiServicesPage'
import HomePage from '@/components/pages/Home/HomePage'
import LegalNoticePage from '@/components/pages/LegalNotice/LegalNoticePage'
import NotFoundPage from '@/components/pages/NotFound/NotFoundPage'
import WebsitesPage from '@/components/pages/Websites/WebsitesPage'
import SiteLayout from '@/components/ui/SiteLayout'

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: SiteLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'sites-web', Component: WebsitesPage },
      { path: 'services-ia', Component: AiServicesPage },
      { path: 'mentions-legales', Component: LegalNoticePage },
      { path: '*', Component: NotFoundPage },
    ],
  },
]
