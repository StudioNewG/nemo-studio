import bonneMamanLogo from '@/assets/logo-bonne-maman.webp'
import colorzLogo from '@/assets/logo-colorz.svg'
import koncileLogo from '@/assets/logo-koncile.svg'
import lioraLogo from '@/assets/logo-liora.svg'
import pmuLogo from '@/assets/logo-pmu.svg'
import villeDeParisLogo from '@/assets/logo-ville-de-paris.svg'

import RevealWords from '@/components/pages/Home/RevealWords'
import { home } from '@/data/home'

const { clients } = home

// Hauteur et luminosité réglées à l'œil par logo, pour qu'ils paraissent tous de même taille et de même gris.
const logos = {
  pmu: { src: pmuLogo, width: 1500, height: 580, className: 'h-12 brightness-50' },
  colorz: { src: colorzLogo, width: 94, height: 22, className: 'h-8' },
  liora: { src: lioraLogo, width: 142, height: 43, className: 'h-8' },
  bonneMaman: { src: bonneMamanLogo, width: 364, height: 139, className: 'h-14 brightness-75 contrast-125' },
  villeDeParis: { src: villeDeParisLogo, width: 167, height: 45, className: 'h-10' },
  koncile: { src: koncileLogo, width: 117, height: 29, className: 'h-8' },
}

// Les logos défilent en boucle. Une bande répète la liste pour couvrir les grands écrans, et elle est
// rendue deux fois pour que la fin rejoigne le début.
const track = [...clients.items, ...clients.items]

export default function ClientsSection() {
  return (
    <section aria-labelledby="clients-title" className="pb-[16vh]">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-baseline gap-4 px-5 md:px-8">
        <RevealWords as="h2" id="clients-title" text={clients.title} className="type-section" />
      </div>
      <div className="mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <ul className="flex w-max items-center animate-[marquee_80s_linear_infinite] motion-reduce:animate-none">
          {[...track, ...track].map((client, index) => {
            const logo = logos[client.logo]
            const isCopy = index >= clients.items.length
            return (
              <li
                key={`${client.logo}-${index}`}
                aria-hidden={isCopy}
                className="flex shrink-0 items-center px-[clamp(2rem,5vw,5rem)]"
              >
                <img
                  src={logo.src}
                  alt={isCopy ? '' : client.name}
                  width={logo.width}
                  height={logo.height}
                  loading="lazy"
                  decoding="async"
                  className={`${logo.className} w-auto opacity-45 grayscale transition duration-300 hover:opacity-100 hover:brightness-100 hover:contrast-100 hover:grayscale-0`}
                />
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
