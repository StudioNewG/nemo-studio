import type { Prospect } from '@/types/apiContract'

// Le nom seul tombe sur des définitions (« Back to Back ») : on ajoute de quoi viser l'établissement.
export function googleMapsUrl({
  business_name,
  address,
  phone,
}: Pick<Prospect, 'business_name' | 'address' | 'phone'>) {
  const query = `${business_name} ${address ?? phone ?? 'Paris'}`
  return `https://www.google.com/maps/search/?${new URLSearchParams({ api: '1', query })}`
}
