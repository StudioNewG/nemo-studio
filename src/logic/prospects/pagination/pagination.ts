export const pageSize = 25

export type PageChoice = number | 'all'

export type Page<T> = {
  items: T[]
  page: number
  pageCount: number
  first: number
  last: number
}

export function paginate<T>(items: readonly T[], choice: PageChoice): Page<T> {
  if (choice === 'all') {
    return {
      items: [...items],
      page: 1,
      pageCount: 1,
      first: items.length ? 1 : 0,
      last: items.length,
    }
  }
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize))
  const page = Math.min(Math.max(1, choice), pageCount)
  const start = (page - 1) * pageSize
  const pageItems = items.slice(start, start + pageSize)
  return {
    items: pageItems,
    page,
    pageCount,
    first: pageItems.length ? start + 1 : 0,
    last: start + pageItems.length,
  }
}
