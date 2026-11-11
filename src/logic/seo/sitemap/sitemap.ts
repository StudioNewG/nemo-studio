import { canonicalUrl } from '@/logic/seo/canonical/canonical'

export function buildSitemap(siteUrl: string, paths: readonly string[]): string {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map((path) => `  <url><loc>${canonicalUrl(siteUrl, path)}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n')
}
