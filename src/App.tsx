import type { RouteObject } from 'react-router'

import HomePage from '@/components/pages/Home/HomePage'
import NotFoundPage from '@/components/pages/NotFound/NotFoundPage'
import SiteLayout from '@/components/ui/SiteLayout'

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: SiteLayout,
    children: [
      { index: true, Component: HomePage },
      { path: '*', Component: NotFoundPage },
    ],
  },
]
