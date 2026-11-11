import { site } from '@/data/site'
import { canonicalUrl, declaredCanonicalUrl } from '@/logic/seo/canonical/canonical'
import { serializeJsonLd } from '@/logic/seo/jsonLd/jsonLd'

export default function Seo({
  title,
  description,
  path,
  shareImage,
  isIndexable,
  jsonLd,
}: {
  title: string
  description?: string
  path?: string
  shareImage?: string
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
      {shareImage && (
        <>
          <meta property="og:image" content={canonicalUrl(site.url, shareImage)} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
        </>
      )}
      <meta name="twitter:card" content={shareImage ? 'summary_large_image' : 'summary'} />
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
