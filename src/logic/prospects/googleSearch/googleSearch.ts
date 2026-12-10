import type { Prospect } from '@/types/apiContract'

export function googleSearchUrl({ business_name, phone }: Pick<Prospect, 'business_name' | 'phone'>) {
  const query = phone ? `${business_name} ${phone}` : business_name
  return `https://www.google.com/search?${new URLSearchParams({ q: query })}`
}
