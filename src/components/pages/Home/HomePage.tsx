import { homeContent } from '@/data/home'

export default function HomePage() {
  return (
    <main>
      <title>{homeContent.title}</title>
      <h1>{homeContent.heading}</h1>
    </main>
  )
}
