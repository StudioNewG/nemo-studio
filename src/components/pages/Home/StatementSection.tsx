import LitText from '@/components/pages/Home/LitText'
import { home } from '@/data/home'

const { statement } = home

export default function StatementSection() {
  return (
    <section
      id="studio"
      aria-labelledby="studio-title"
      className="mx-auto max-w-[1240px] scroll-mt-14 px-5 pt-[14vh] pb-[14vh] md:px-8"
    >
      <LitText as="h1" id="studio-title" lines={statement.lines} className="type-statement" />
      <p className="mt-10 max-w-[440px] type-body text-secondary md:ml-[50%]">{statement.text}</p>
      <LitText
        lines={[statement.now]}
        prefix={statement.nowLabel}
        className="mt-[16vh] max-w-[1000px] type-lead"
      />
    </section>
  )
}
