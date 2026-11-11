import { canonicalUrl } from '@/logic/seo/canonical/canonical'

export function buildLlmsTxt(
  site: { name: string; url: string; description: string },
  pages: readonly { path: string; title: string; description: string }[],
): string {
  const presentation = [`# ${site.name}`, '', `> ${site.description}`, '']
  if (pages.length === 0) return presentation.join('\n')

  return [
    ...presentation,
    '## Pages',
    '',
    ...pages.map(
      (page) => `- [${page.title}](${canonicalUrl(site.url, page.path)}): ${page.description}`,
    ),
    '',
  ].join('\n')
}
