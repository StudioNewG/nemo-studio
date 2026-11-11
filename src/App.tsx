import type { RouteObject } from 'react-router'

import HomePage from '@/components/pages/Home/HomePage'
import NotFoundPage from '@/components/pages/NotFound/NotFoundPage'

export const routes: RouteObject[] = [
  {
    path: '/',
    children: [
      { index: true, Component: HomePage },
      { path: '*', Component: NotFoundPage },
    ],
  },
]
