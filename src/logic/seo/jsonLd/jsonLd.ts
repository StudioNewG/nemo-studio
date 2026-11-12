import { canonicalUrl } from '@/logic/seo/canonical/canonical'

export function buildOrganizationJsonLd(site: { name: string; url: string; area: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: site.name,
    url: canonicalUrl(site.url, '/'),
    areaServed: site.area,
  }
}

export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replaceAll('<', '\\u003c')
}

export function buildFaqPageJsonLd(questions: readonly { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }
}
