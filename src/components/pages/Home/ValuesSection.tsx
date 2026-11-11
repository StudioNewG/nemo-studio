import { EyeIcon, LightbulbIcon, RocketIcon, UsersIcon } from 'lucide-react'

import ValueCard from '@/components/pages/Home/ValueCard'
import SectionHeading from '@/components/ui/SectionHeading'
import { home } from '@/data/home'

const icons = {
  rocket: RocketIcon,
  eye: EyeIcon,
  lightbulb: LightbulbIcon,
  users: UsersIcon,
}

export default function ValuesSection() {
  const { values } = home

  return (
    <section
      id="valeurs"
      aria-labelledby="valeurs-title"
      className="bg-muted px-5 py-16 lg:section-screen lg:py-24"
    >
      <div className="mx-auto flex max-w-[904px] flex-col gap-8 lg:gap-12">
        <SectionHeading
          id="valeurs-title"
          eyebrow={values.eyebrow}
          title={values.title}
          subtitle={values.subtitle}
        />
        <ul className="grid gap-4 md:grid-cols-2 lg:gap-8">
          {values.items.map((value) => (
            <li key={value.name} className="grid">
              <ValueCard
                icon={icons[value.icon]}
                name={value.name}
                title={value.title}
                text={value.text}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
