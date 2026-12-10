export function isIndexable(page: {
  pendingConfirmations: readonly string[]
  isPrivate?: boolean
}): boolean {
  return !page.isPrivate && page.pendingConfirmations.length === 0
}
