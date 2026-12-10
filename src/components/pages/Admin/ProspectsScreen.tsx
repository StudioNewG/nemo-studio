import { useQuery } from '@tanstack/react-query'
import { LogOutIcon, PlusIcon, SearchIcon } from 'lucide-react'
import { useMemo, useState } from 'react'

import AdminButton from '@/components/pages/Admin/AdminButton'
import OwnerName from '@/components/pages/Admin/OwnerName'
import ProspectPanel from '@/components/pages/Admin/ProspectPanel'
import ProspectsTable from '@/components/pages/Admin/ProspectsTable'
import StatusTabs from '@/components/pages/Admin/StatusTabs'
import { noAccess, prospectsScreen } from '@/data/admin'
import { site } from '@/data/site'
import { signOut } from '@/lib/api/auth'
import { fetchProspects, fetchTeamMembers, prospectKeys } from '@/lib/api/prospects'
import { filterProspects, type ProspectFilters } from '@/logic/prospects/filter/filter'
import { statusCounts } from '@/logic/prospects/statusCounts/statusCounts'
import type { Prospect } from '@/types/apiContract'

const noFilters: ProspectFilters = { status: 'all', query: '' }

type PanelState = { isOpen: false } | { isOpen: true; prospect: Prospect | undefined }

export default function ProspectsScreen({ email }: { email: string }) {
  const teamQuery = useQuery({ queryKey: prospectKeys.team, queryFn: fetchTeamMembers })
  const prospectsQuery = useQuery({ queryKey: prospectKeys.all, queryFn: fetchProspects })
  const [filters, setFilters] = useState(noFilters)
  const [panel, setPanel] = useState<PanelState>({ isOpen: false })

  const teamMembers = useMemo(() => teamQuery.data ?? [], [teamQuery.data])
  const prospects = useMemo(() => prospectsQuery.data ?? [], [prospectsQuery.data])
  const visibleProspects = filterProspects(prospects, filters)
  const currentMember = teamMembers.find((member) => member.email === email.toLowerCase())

  // RLS ne renvoie l'équipe qu'à ses membres : une liste vide veut dire que ce compte n'en est pas.
  if (teamQuery.isSuccess && !currentMember) {
    return (
      <main className="flex min-h-dvh items-center justify-center p-4">
        <div className="flex w-full max-w-[360px] flex-col gap-4 rounded-xl bg-surface p-8 shadow-raised">
          <div className="flex flex-col gap-1">
            <h1 className="text-base leading-6 font-medium">{noAccess.title}</h1>
            <p className="text-horse-grey">{noAccess.description(email)}</p>
          </div>
          <AdminButton className="self-start" onClick={() => void signOut()}>
            {noAccess.signOut}
          </AdminButton>
        </div>
      </main>
    )
  }

  return (
    <>
      <header className="flex h-14 items-center justify-between bg-surface px-4 shadow-[0_1px_0_rgb(15_23_42/0.08)] sm:px-8">
        <div className="flex items-center gap-3 text-sm font-medium">
          <span
            aria-hidden="true"
            className="flex size-7 items-center justify-center rounded-md bg-accent text-on-accent"
          >
            {site.logoMark}
          </span>
          {site.name}
          <span className="font-normal text-horse-grey">/</span>
          <span>{prospectsScreen.breadcrumb}</span>
        </div>
        <div className="flex items-center gap-2">
          {currentMember && <OwnerName name={currentMember.first_name} />}
          <button
            type="button"
            aria-label={prospectsScreen.signOut}
            title={prospectsScreen.signOut}
            onClick={() => void signOut()}
            className="flex size-8 cursor-pointer items-center justify-center rounded-md text-horse-grey hover:bg-muted focus-visible:outline-2 focus-visible:outline-accent active:scale-[0.97]"
          >
            <LogOutIcon className="size-4" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      <main className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 pt-8 pb-12 sm:px-8">
        <div className="mb-2 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-xl leading-7 font-medium tracking-[-0.02em]">
              {prospectsScreen.title}
            </h1>
            <p className="mt-1 text-horse-grey">{prospectsScreen.count(prospects.length)}</p>
          </div>
          <AdminButton
            variant="primary"
            onClick={() => setPanel({ isOpen: true, prospect: undefined })}
          >
            <PlusIcon strokeWidth={1.5} />
            {prospectsScreen.add}
          </AdminButton>
        </div>

        <StatusTabs
          counts={statusCounts(filterProspects(prospects, { ...filters, status: 'all' }))}
          selected={filters.status}
          onSelect={(status) => setFilters({ ...filters, status })}
        />

        <section className="overflow-hidden rounded-xl bg-surface shadow-raised">
          <div className="flex flex-wrap gap-2 p-3 shadow-[0_1px_0_rgb(15_23_42/0.08)]">
            <label className="flex h-8 w-full max-w-[360px] items-center gap-2 rounded-md px-3 text-horse-grey shadow-[inset_0_0_0_1px_rgb(15_23_42/0.12)] focus-within:shadow-[inset_0_0_0_1px_var(--color-horse-blue),0_0_0_3px_rgb(38_31_236/0.14)]">
              <SearchIcon className="size-4 shrink-0" strokeWidth={1.5} />
              <span className="sr-only">{prospectsScreen.searchLabel}</span>
              <input
                type="search"
                value={filters.query}
                onChange={(event) => setFilters({ ...filters, query: event.target.value })}
                placeholder={prospectsScreen.searchPlaceholder}
                className="h-full min-w-0 flex-1 bg-transparent text-primary outline-none placeholder:text-placeholder"
              />
            </label>
          </div>

          {prospectsQuery.isError ? (
            <EmptyState
              title={prospectsScreen.loadFailed}
              actionLabel={prospectsScreen.retry}
              onAction={() => void prospectsQuery.refetch()}
            />
          ) : prospectsQuery.isPending ? (
            <div className="h-64" aria-busy="true" />
          ) : prospects.length === 0 ? (
            <EmptyState
              title={prospectsScreen.emptyTitle}
              description={prospectsScreen.emptyDescription}
              actionLabel={prospectsScreen.add}
              onAction={() => setPanel({ isOpen: true, prospect: undefined })}
            />
          ) : visibleProspects.length === 0 ? (
            <EmptyState
              title={prospectsScreen.noMatchTitle}
              description={prospectsScreen.noMatchDescription}
              actionLabel={prospectsScreen.clearFilters}
              onAction={() => setFilters(noFilters)}
            />
          ) : (
            <>
              <ProspectsTable
                prospects={visibleProspects}
                onOpen={(prospect) => setPanel({ isOpen: true, prospect })}
              />
              {(filters.query !== '' || filters.status !== 'all') && (
                <p className="px-4 py-3 text-horse-grey shadow-[0_-1px_0_rgb(15_23_42/0.08)]">
                  {prospectsScreen.shown(visibleProspects.length, prospects.length)}
                </p>
              )}
            </>
          )}
        </section>
      </main>

      <ProspectPanel
        isOpen={panel.isOpen}
        prospect={panel.isOpen ? panel.prospect : undefined}
        onClose={() => setPanel({ isOpen: false })}
      />
    </>
  )
}

function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string
  description?: string
  actionLabel: string
  onAction: () => void
}) {
  return (
    <div className="flex flex-col items-center gap-4 px-6 py-16 text-center">
      <div className="flex flex-col gap-1">
        <p className="font-medium">{title}</p>
        {description && <p className="text-horse-grey">{description}</p>}
      </div>
      <AdminButton onClick={onAction}>{actionLabel}</AdminButton>
    </div>
  )
}
