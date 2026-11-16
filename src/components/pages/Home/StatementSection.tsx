import { home } from '@/data/home'

const { statement } = home

// Le drap reste vierge : ce texte n'est lu que par les moteurs et les lecteurs d'écran.
export default function StatementSection() {
  return (
    <section id="studio" data-drape-content="" aria-labelledby="studio-title" className="sr-only">
      <h1 id="studio-title">
        {statement.lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h1>
      <p>{statement.text}</p>
      <p>
        {statement.nowLabel} {statement.now}
      </p>
    </section>
  )
}
