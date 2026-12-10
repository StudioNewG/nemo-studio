import type { RouteObject } from 'react-router'

import HomePage from '@/components/pages/Home/HomePage'
import LegalNoticePage from '@/components/pages/LegalNotice/LegalNoticePage'
import NotFoundPage from '@/components/pages/NotFound/NotFoundPage'
import SiteLayout from '@/components/ui/SiteLayout'

export const routes: RouteObject[] = [
  // Chargé à part : la vitrine n'embarque ni Supabase ni le dashboard.
  {
    path: '/admin',
    lazy: async () => ({
      Component: (await import('@/components/pages/Admin/AdminPage')).default,
    }),
  },
  {
    path: '/',
    Component: SiteLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'mentions-legales', Component: LegalNoticePage },
      { path: '*', Component: NotFoundPage },
    ],
  },
]
