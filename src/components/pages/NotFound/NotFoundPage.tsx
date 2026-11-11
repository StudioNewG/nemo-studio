import Seo from '@/components/ui/Seo'
import { notFound } from '@/data/notFound'

export default function NotFoundPage() {
  return (
    <main className="mx-auto max-w-[904px] px-5 py-16 lg:py-24">
      <Seo title={notFound.title} isIndexable={false} />
      <h1 className="font-heading text-h2-sm font-medium lg:text-h2">{notFound.heading}</h1>
    </main>
  )
}
