export const prerenderedHeadAttribute = 'data-prerendered-head'

const headMarker = '<!--app-head-->'
const htmlMarker = '<!--app-html-->'

// renderToString écrit en tête de sa sortie les title, meta et link rendus par les composants
// (fermés en "/>"), puis l'arbre de l'app.
const leadingHoistedTag = /^(?:<title>[\s\S]*?<\/title>|<meta\b[^>]*\/>|<link\b[^>]*\/>)/

export function buildDocument(
  template: string,
  renderedApp: string,
  { isHydrated }: { isHydrated: boolean },
): string {
  if (!template.includes(headMarker) || !template.includes(htmlMarker)) {
    throw new Error(`Le gabarit doit contenir ${headMarker} et ${htmlMarker}`)
  }

  const headTags: string[] = []
  let appHtml = renderedApp
  let match = leadingHoistedTag.exec(appHtml)
  while (match) {
    headTags.push(match[0])
    appHtml = appHtml.slice(match[0].length)
    match = leadingHoistedTag.exec(appHtml)
  }

  // Sans hydratation, React crée ses propres balises à côté de celles du prérendu :
  // main.tsx retire celles marquées avant de rendre.
  const head = isHydrated
    ? headTags.join('')
    : headTags.map((tag) => tag.replace(/^<(\w+)/, `<$1 ${prerenderedHeadAttribute}=""`)).join('')

  return template.replace(headMarker, () => head).replace(htmlMarker, () => appHtml)
}
