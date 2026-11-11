import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouterProvider, createStaticHandler, createStaticRouter } from 'react-router'

import { routes } from '@/App'
import { pages } from '@/data/pages'
import { site } from '@/data/site'
import { localAssetPaths } from '@/logic/prerender/assets/assets'
import { buildDocument } from '@/logic/prerender/document/document'
import { pageFileName } from '@/logic/prerender/fileName/fileName'
import { isIndexable } from '@/logic/seo/indexability/indexability'
import { buildLlmsTxt } from '@/logic/seo/llms/llms'
import { buildRobotsTxt } from '@/logic/seo/robots/robots'
import { buildSitemap } from '@/logic/seo/sitemap/sitemap'

const prerenderedPages = Object.values(pages)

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
  const htmlFiles = await Promise.all(
    prerenderedPages.map(async (page) => ({
      fileName: pageFileName(page.path),
      content: await renderPage(template, page.path, true),
    })),
  )
  // 404.html sert pour n'importe quelle adresse, il ne peut donc pas être hydraté.
  htmlFiles.push({ fileName: '404.html', content: await renderPage(template, '/404', false) })

  const indexablePages = prerenderedPages.filter(isIndexable)

  return {
    files: [
      ...htmlFiles,
      {
        fileName: 'sitemap.xml',
        content: buildSitemap(
          site.url,
          indexablePages.map((page) => page.path),
        ),
      },
      { fileName: 'robots.txt', content: buildRobotsTxt(site.url) },
      { fileName: 'llms.txt', content: buildLlmsTxt(site, indexablePages) },
    ],
    assetPaths: [...new Set(htmlFiles.flatMap((file) => localAssetPaths(file.content)))],
  }
}
