export function canonicalUrl(siteUrl: string, path: string): string {
  return `${siteUrl}${path}`
}

export function declaredCanonicalUrl(
  siteUrl: string,
  page: { path: string; isIndexable: boolean },
): string | undefined {
  return page.isIndexable ? canonicalUrl(siteUrl, page.path) : undefined
}
