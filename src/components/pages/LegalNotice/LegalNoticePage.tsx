import { Link } from 'react-router'

import { buttonVariants } from '@/components/ui/button'
import Eyebrow from '@/components/ui/Eyebrow'
import Seo from '@/components/ui/Seo'
import { contact } from '@/data/contact'
import { legalNotice } from '@/data/legalNotice'
import { pages } from '@/data/pages'
import { isIndexable } from '@/logic/seo/indexability/indexability'

export default function LegalNoticePage() {
  const contactDetails = { phone: contact.phone.label, email: contact.email.label }

  return (
    <main className="px-5 pt-8 pb-16 lg:pt-16 lg:pb-24">
      <Seo
        title={pages.legalNotice.title}
        description={pages.legalNotice.description}
        path={pages.legalNotice.path}
        shareImage={pages.legalNotice.shareImage}
        isIndexable={isIndexable(pages.legalNotice)}
      />
      <div className="mx-auto flex max-w-[720px] flex-col items-start gap-8 lg:gap-12">
        <Link to={legalNotice.backHome.to} className={buttonVariants({ variant: 'ghost' })}>
          {legalNotice.backHome.label}
        </Link>
        <div className="flex flex-col gap-3">
          <Eyebrow>{legalNotice.eyebrow}</Eyebrow>
          <h1 className="font-heading text-display-sm font-medium lg:text-display">
            {legalNotice.title}
          </h1>
          <p className="text-secondary">{legalNotice.updatedAt}</p>
        </div>
        {legalNotice.sections.map((section) => (
          <section key={section.title} className="flex flex-col gap-3">
            <h2 className="font-heading text-h3 font-medium">{section.title}</h2>
            <p className="text-secondary lg:text-lg">{section.text(contactDetails)}</p>
          </section>
        ))}
      </div>
    </main>
  )
}
