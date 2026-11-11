import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouterProvider, createStaticHandler, createStaticRouter } from 'react-router'

import { routes } from '@/App'
import { localAssetPaths } from '@/logic/prerender/assets/assets'
import { buildDocument } from '@/logic/prerender/document/document'
import { pageFileName } from '@/logic/prerender/fileName/fileName'

const pagePaths = ['/']

const handler = createStaticHandler(routes)

async function renderPage(template: string, path: string, isHydrated: boolean): Promise<string> {
  const context = await handler.query(new Request(`http://localhost${path}`))
  if (context instanceof Response) throw new Error(`Redirection inattendue sur ${path}`)

  const router = createStaticRouter(handler.dataRoutes, context)
  const renderedApp = renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={isHydrated} />
    </StrictMode>,
  )
  return buildDocument(template, renderedApp, { isHydrated })
}

export async function prerender(template: string) {
  const pages = await Promise.all(
    pagePaths.map(async (path) => ({
      fileName: pageFileName(path),
      content: await renderPage(template, path, true),
    })),
  )
  // 404.html sert pour n'importe quelle adresse, il ne peut donc pas être hydraté.
  const notFound = { fileName: '404.html', content: await renderPage(template, '/404', false) }
  const files = [...pages, notFound]

  return {
    files,
    assetPaths: [...new Set(files.flatMap((file) => localAssetPaths(file.content)))],
  }
}
