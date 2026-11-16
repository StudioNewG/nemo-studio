import { home } from '@/data/home'

const { statement } = home

// Le premier écran sous le rideau : ce texte est imprimé sur le drap, qui le recouvre.
export default function StatementSection() {
  return (
    <section
      id="studio"
      data-drape-content=""
      aria-labelledby="studio-title"
      className="mx-auto flex h-svh max-w-[1240px] scroll-mt-14 flex-col justify-center px-5 pt-14 md:px-8"
    >
      <h1 id="studio-title" className="type-statement">
        {statement.lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h1>
      <p className="mt-8 max-w-[440px] type-body text-secondary md:ml-[50%]">{statement.text}</p>
      <p className="mt-[7vh] max-w-[1000px] type-lead">
        <span className="text-secondary">{statement.nowLabel}</span> {statement.now}
      </p>
    </section>
  )
}
