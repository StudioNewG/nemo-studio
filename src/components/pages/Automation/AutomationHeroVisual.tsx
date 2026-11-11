import { CircleCheckIcon, MailIcon } from 'lucide-react'

import InboxMock from '@/components/pages/Automation/InboxMock'
import { automation } from '@/data/automation'

const chipClassName =
  'absolute flex items-center gap-2 rounded-full border bg-surface px-4 py-2 text-sm font-medium whitespace-nowrap shadow-card'

function ApprovedChip({ className }: { className: string }) {
  return (
    <div className={`${chipClassName} ${className}`}>
      <CircleCheckIcon className="size-4 text-success" />
      {automation.visual.chips.approved}
    </div>
  )
}

export default function AutomationHeroVisual() {
  const { draft, chips } = automation.visual

  return (
    <div aria-hidden="true" className="shrink-0">
      <div className="relative h-[354px] w-[350px] xl:hidden">
        <div className="absolute top-1.5 left-14 h-[300px] w-[294px] rounded-[10px] border border-dashed border-accent" />
        <div className="absolute top-[19px] left-11 h-[300px] w-[294px] rounded-[10px] bg-accent-soft" />
        <div className="absolute top-[34px] left-0 w-[318px]">
          <InboxMock isCompact />
        </div>
        <ApprovedChip className="top-[312px] left-5" />
      </div>
      <div className="relative hidden h-[480px] w-[560px] xl:block">
        <div className="absolute top-[10px] left-[90px] h-[420px] w-[470px] rounded-xl border border-dashed border-accent" />
        <div className="absolute top-[30px] left-[70px] h-[420px] w-[470px] rounded-xl bg-accent-soft" />
        <div className="absolute top-[84px] left-0 w-[430px]">
          <InboxMock isCompact={false} />
        </div>
        <div className="absolute top-[262px] left-[296px] flex w-[250px] flex-col gap-3 rounded-lg border bg-surface p-4 shadow-card">
          <span className="font-mono text-eyebrow font-medium text-accent uppercase">
            {draft.title}
          </span>{' '}
          <span className="flex flex-col gap-2">
            <span className="h-2 w-full rounded-full bg-disabled" />
            <span className="h-2 w-full rounded-full bg-disabled" />
            <span className="h-2 w-[130px] rounded-full bg-disabled" />
          </span>
          <span className="flex gap-2 text-sm font-medium">
            <span className="rounded-md bg-accent px-4 py-2 text-on-accent">{draft.approve}</span>{' '}
            <span className="rounded-md border border-strong bg-surface px-4 py-2">
              {draft.edit}
            </span>
          </span>
        </div>
        <div className={`${chipClassName} top-[44px] left-[230px]`}>
          <MailIcon className="size-4 text-accent" />
          {chips.sorted}
        </div>
        <ApprovedChip className="top-[416px] left-[28px]" />
      </div>
    </div>
  )
}
