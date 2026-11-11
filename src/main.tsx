import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { type HydrationState, createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'

import '@/app.css'
import { routes } from '@/App'
import { prerenderedHeadAttribute } from '@/logic/prerender/document/document'

declare global {
  interface Window {
    __staticRouterHydrationData?: HydrationState
  }
}

const hydrationData = window.__staticRouterHydrationData
const router = createBrowserRouter(routes, { hydrationData })
const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Élément #root absent de index.html')

const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)

// Les données d'hydratation ne manquent qu'en dev et sur 404.html : on rend au lieu de reprendre.
if (hydrationData) {
  hydrateRoot(rootElement, app)
} else {
  document.querySelectorAll(`[${prerenderedHeadAttribute}]`).forEach((tag) => tag.remove())
  createRoot(rootElement).render(app)
}
