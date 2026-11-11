import { site } from '@/data/site'
import { canonicalUrl, declaredCanonicalUrl } from '@/logic/seo/canonical/canonical'
import { serializeJsonLd } from '@/logic/seo/jsonLd/jsonLd'

export default function Seo({
  title,
  description,
  path,
  isIndexable,
  jsonLd,
}: {
  title: string
  description?: string
  path?: string
  isIndexable: boolean
  jsonLd?: object
}) {
  const canonical = path ? declaredCanonicalUrl(site.url, { path, isIndexable }) : undefined

  return (
    <>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      {!isIndexable && <meta name="robots" content="noindex" />}
      {canonical && <link rel="canonical" href={canonical} />}
      <meta property="og:site_name" content={site.name} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="fr_FR" />
      <meta property="og:title" content={title} />
      {description && <meta property="og:description" content={description} />}
      {path && <meta property="og:url" content={canonicalUrl(site.url, path)} />}
      <meta name="twitter:card" content="summary" />
      {jsonLd && (
        <script
          type="application/ld+json"
          // Le JSON ne contient que des données du site, et « < » y est échappé.
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
      )}
    </>
  )
}
