import { canonicalUrl } from '@/logic/seo/canonical/canonical'

export function buildOrganizationJsonLd(site: {
  name: string
  url: string
  description: string
  area: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: site.name,
    url: canonicalUrl(site.url, '/'),
    description: site.description,
    areaServed: site.area,
  }
}

export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replaceAll('<', '\\u003c')
}
