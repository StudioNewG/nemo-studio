const localFileReference = /(?:src|href)="(\/(?!\/)[^"]*\.\w+)"/g

export function localAssetPaths(html: string): string[] {
  return [...new Set(Array.from(html.matchAll(localFileReference), (match) => match[1] ?? ''))]
}
