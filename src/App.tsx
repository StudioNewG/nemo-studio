import type { RouteObject } from 'react-router'

import AutomationPage from '@/components/pages/Automation/AutomationPage'
import HomePage from '@/components/pages/Home/HomePage'
import LegalNoticePage from '@/components/pages/LegalNotice/LegalNoticePage'
import NotFoundPage from '@/components/pages/NotFound/NotFoundPage'
import SiteLayout from '@/components/ui/SiteLayout'

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: SiteLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'automatisation', Component: AutomationPage },
      { path: 'mentions-legales', Component: LegalNoticePage },
      { path: '*', Component: NotFoundPage },
    ],
  },
]
