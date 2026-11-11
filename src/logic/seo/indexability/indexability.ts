export function isIndexable(page: { pendingConfirmations: readonly string[] }): boolean {
  return page.pendingConfirmations.length === 0
}
