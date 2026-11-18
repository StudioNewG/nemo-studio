import davidsonLogo from '@/assets/logos/davidson.webp'
import koncileLogo from '@/assets/logos/koncile.webp'
import shopifyLogo from '@/assets/logos/shopify.svg'
import { home } from '@/data/home'

const { logos } = home.experience

// Les logos servent de masque sur un fond de la couleur du texte : ils restent tous d'une même teinte, comme
// le reste du bandeau, quelles que soient leurs couleurs d'origine.
const marks = {
  koncile: { src: koncileLogo, ratio: 430 / 105 },
  davidson: { src: davidsonLogo, ratio: 504 / 112 },
  shopify: { src: shopifyLogo, ratio: 1 },
}

const nameClass =
  'text-[clamp(1.75rem,3.2vw,3rem)] font-semibold tracking-[-0.04em] whitespace-nowrap'

function Mark({ name, logo }: (typeof logos)[number]) {
  if (!logo) return <span className={nameClass}>{name}</span>
  const { src, ratio } = marks[logo]
  const image = (
    <span
      role="img"
      aria-label={name}
      className="block h-[clamp(2rem,3vw,2.75rem)] bg-current"
      style={{
        aspectRatio: ratio,
        maskImage: `url("${src}")`,
        maskSize: 'contain',
        maskRepeat: 'no-repeat',
        maskPosition: 'center',
      }}
    />
  )
  if (logo !== 'shopify') return image
  return (
    <span className="flex items-center gap-3">
      {image}
      <span className={nameClass} aria-hidden="true">
        {name}
      </span>
    </span>
  )
}

// Les logos défilent en boucle : la liste est rendue deux fois pour que la fin rejoigne le début.
export default function LogoMarquee() {
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <ul className="flex w-max animate-[marquee_40s_linear_infinite] items-center motion-reduce:animate-none hover:[animation-play-state:paused]">
        {[...logos, ...logos].map((item, index) => (
          <li
            key={`${item.name}-${index}`}
            aria-hidden={index >= logos.length}
            className="px-[clamp(2rem,5vw,5rem)] text-secondary/70"
          >
            <Mark {...item} />
          </li>
        ))}
      </ul>
    </div>
  )
}
