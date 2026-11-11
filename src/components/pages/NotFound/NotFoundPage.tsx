import { notFoundContent } from '@/data/notFound'

export default function NotFoundPage() {
  return (
    <main>
      <title>{notFoundContent.title}</title>
      <meta name="robots" content="noindex" />
      <h1>{notFoundContent.heading}</h1>
    </main>
  )
}
