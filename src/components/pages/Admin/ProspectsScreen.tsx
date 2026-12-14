import { useQuery } from '@tanstack/react-query'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  LogOutIcon,
  PlusIcon,
  SearchIcon,
  Trash2Icon,
  UploadIcon,
} from 'lucide-react'
import { useMemo, useState } from 'react'

import AdminButton from '@/components/pages/Admin/AdminButton'
import DeleteDialog from '@/components/pages/Admin/DeleteDialog'
import EmptyState from '@/components/pages/Admin/EmptyState'
import HistoryView from '@/components/pages/Admin/HistoryView'
import ImportDialog from '@/components/pages/Admin/ImportDialog'
import OwnerName from '@/components/pages/Admin/OwnerName'
import ProspectPanel from '@/components/pages/Admin/ProspectPanel'
import ProspectsTable from '@/components/pages/Admin/ProspectsTable'
import StatusTabs from '@/components/pages/Admin/StatusTabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { adminNav, importDialog, noAccess, prospectsScreen } from '@/data/admin'
import { site } from '@/data/site'
import { signOut } from '@/lib/api/auth'
import { cn } from '@/lib/utils'
import { fetchProspects, fetchTeamMembers, prospectKeys } from '@/lib/api/prospects'
import { arrondissementCounts } from '@/logic/prospects/arrondissement/arrondissement'
import { filterProspects, type ProspectFilters } from '@/logic/prospects/filter/filter'
import { paginate, type PageChoice } from '@/logic/prospects/pagination/pagination'
import { sortProspects, type ProspectSort } from '@/logic/prospects/sort/sort'
import { statusCounts } from '@/logic/prospects/statusCounts/statusCounts'
import type { Prospect } from '@/types/apiContract'

const noFilters: ProspectFilters = { status: 'all', query: '', arrondissement: 'all' }

const arrondissementItems = [
  { value: 'all' as const, label: prospectsScreen.allArrondissements },
  ...Array.from({ length: 20 }, (_, index) => ({
    value: index + 1,
    label: prospectsScreen.arrondissement(index + 1),
  })),
]

type View = 'prospects' | 'history'

type PanelState = { isOpen: false } | { isOpen: true; prospect: Prospect | undefined }

export default function ProspectsScreen({ email }: { email: string }) {
  const teamQuery = useQuery({ queryKey: prospectKeys.team, queryFn: fetchTeamMembers })
  const prospectsQuery = useQuery({ queryKey: prospectKeys.all, queryFn: fetchProspects })
  const [filters, setFilters] = useState(noFilters)
  const [panel, setPanel] = useState<PanelState>({ isOpen: false })
  const [isImportOpen, setIsImportOpen] = useState(false)
  const [view, setView] = useState<View>('prospects')
  const [pageChoice, setPageChoice] = useState<PageChoice>(1)
  const [sort, setSort] = useState<ProspectSort>('name')
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(new Set())
  const [deletion, setDeletion] = useState<{ isOpen: boolean; prospects: Prospect[] }>({
    isOpen: false,
    prospects: [],
  })

  function updateFilters(next: ProspectFilters) {
    setFilters(next)
    if (pageChoice !== 'all') setPageChoice(1)
  }

  function toggleSelection(ids: string[], isSelected: boolean) {
    const next = new Set(selectedIds)
    for (const id of ids) {
      if (isSelected) next.add(id)
      else next.delete(id)
    }
    setSelectedIds(next)
  }

  const teamMembers = useMemo(() => teamQuery.data ?? [], [teamQuery.data])
  const actorNames = useMemo(
    () => new Map(teamMembers.map((member) => [member.email, member.first_name])),
    [teamMembers],
  )
  const prospects = useMemo(() => prospectsQuery.data ?? [], [prospectsQuery.data])
  const visibleProspects = sortProspects(filterProspects(prospects, filters), sort)
  const page = paginate(visibleProspects, pageChoice)
  const countsByArrondissement = arrondissementCounts(
    filterProspects(prospects, { ...filters, arrondissement: 'all' }),
  )
  const selectedProspects = prospects.filter((prospect) => selectedIds.has(prospect.id))
  const currentMember = teamMembers.find((member) => member.email === email.toLowerCase())

  // RLS ne renvoie l'équipe qu'à ses membres : une liste vide veut dire que ce compte n'en est pas.
  if (teamQuery.isSuccess && !currentMember) {
    return (
      <main className="flex min-h-dvh items-center justify-center p-4">
        <div className="flex w-full max-w-[360px] flex-col gap-4 rounded-md bg-surface p-8 shadow-raised">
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
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 text-sm font-medium">
            <span
              aria-hidden="true"
              className="flex size-7 items-center justify-center rounded-md bg-accent text-on-accent"
            >
              {site.logoMark}
            </span>
            {site.name}
          </div>
          <nav aria-label={adminNav.label} className="flex gap-1">
            {(['prospects', 'history'] as const).map((item) => (
              <button
                key={item}
                type="button"
                aria-current={view === item ? 'page' : undefined}
                onClick={() => setView(item)}
                className={cn(
                  'flex h-8 cursor-pointer items-center rounded-md px-3 text-horse-grey transition-[background-color,scale] hover:bg-muted active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-accent',
                  view === item && 'bg-muted font-medium text-primary',
                )}
              >
                {adminNav[item]}
              </button>
            ))}
          </nav>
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

      {view === 'history' ? (
        <HistoryView actorNames={actorNames} onShowProspects={() => setView('prospects')} />
      ) : (
        <main className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 pt-8 pb-12 sm:px-8">
          <div className="mb-2 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-xl leading-7 font-medium tracking-[-0.02em]">
                {prospectsScreen.title}
              </h1>
              <p className="mt-1 text-horse-grey">{prospectsScreen.count(prospects.length)}</p>
            </div>
            <div className="flex gap-2">
              <AdminButton onClick={() => setIsImportOpen(true)}>
                <UploadIcon strokeWidth={1.5} />
                {importDialog.open}
              </AdminButton>
              <AdminButton
                variant="primary"
                onClick={() => setPanel({ isOpen: true, prospect: undefined })}
              >
                <PlusIcon strokeWidth={1.5} />
                {prospectsScreen.add}
              </AdminButton>
            </div>
          </div>

          <StatusTabs
            counts={statusCounts(filterProspects(prospects, { ...filters, status: 'all' }))}
            selected={filters.status}
            onSelect={(status) => updateFilters({ ...filters, status })}
          />

          <section className="overflow-hidden rounded-md bg-surface shadow-ring">
            <div className="flex flex-wrap gap-2 p-3 shadow-[0_1px_0_rgb(15_23_42/0.08)]">
              <label className="flex h-8 w-full max-w-[360px] items-center gap-2 rounded-md px-3 text-horse-grey shadow-[inset_0_0_0_1px_rgb(15_23_42/0.12)] focus-within:shadow-[inset_0_0_0_1px_var(--color-horse-blue),0_0_0_3px_rgb(38_31_236/0.14)]">
                <SearchIcon className="size-4 shrink-0" strokeWidth={1.5} />
                <span className="sr-only">{prospectsScreen.searchLabel}</span>
                <input
                  type="search"
                  value={filters.query}
                  onChange={(event) => updateFilters({ ...filters, query: event.target.value })}
                  placeholder={prospectsScreen.searchPlaceholder}
                  className="h-full min-w-0 flex-1 bg-transparent text-primary outline-none placeholder:text-placeholder"
                />
              </label>
              <Select<number | 'all'>
                items={arrondissementItems}
                value={filters.arrondissement}
                onValueChange={(arrondissement) =>
                  arrondissement !== null && updateFilters({ ...filters, arrondissement })
                }
              >
                <SelectTrigger
                  aria-label={prospectsScreen.arrondissementLabel}
                  className="h-8 w-[200px]"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {arrondissementItems.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                      <span className="text-horse-grey">{countsByArrondissement[item.value]}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedProspects.length > 0 && (
                <div className="ml-auto flex items-center gap-2">
                  <span className="text-horse-grey">
                    {prospectsScreen.selected(selectedProspects.length)}
                  </span>
                  <AdminButton
                    variant="ghost"
                    className="h-8 px-3"
                    onClick={() => setSelectedIds(new Set())}
                  >
                    {prospectsScreen.clearSelection}
                  </AdminButton>
                  <AdminButton
                    className="h-8 px-3 text-error"
                    onClick={() => setDeletion({ isOpen: true, prospects: selectedProspects })}
                  >
                    <Trash2Icon strokeWidth={1.5} />
                    {prospectsScreen.deleteSelection}
                  </AdminButton>
                </div>
              )}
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
                onAction={() => updateFilters(noFilters)}
              />
            ) : (
              <>
                <ProspectsTable
                  prospects={page.items}
                  selectedIds={selectedIds}
                  isScrollable={pageChoice === 'all'}
                  sort={sort}
                  onSortChange={(next) => {
                    setSort(next)
                    if (pageChoice !== 'all') setPageChoice(1)
                  }}
                  onOpen={(prospect) => setPanel({ isOpen: true, prospect })}
                  onToggle={(id) => toggleSelection([id], !selectedIds.has(id))}
                  onToggleAll={(isSelected) =>
                    toggleSelection(
                      page.items.map((prospect) => prospect.id),
                      isSelected,
                    )
                  }
                  onDelete={(prospect) => setDeletion({ isOpen: true, prospects: [prospect] })}
                />
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 shadow-[0_-1px_0_rgb(15_23_42/0.08)]">
                  <p className="text-horse-grey">
                    {prospectsScreen.range(page.first, page.last, visibleProspects.length)}
                  </p>
                  <div className="flex items-center gap-1">
                    <AdminButton
                      variant="ghost"
                      className="h-8 px-3"
                      onClick={() => setPageChoice(pageChoice === 'all' ? 1 : 'all')}
                    >
                      {pageChoice === 'all' ? prospectsScreen.showPages : prospectsScreen.showAll}
                    </AdminButton>
                    {pageChoice !== 'all' && (
                      <>
                        <AdminButton
                          variant="ghost"
                          aria-label={prospectsScreen.previousPage}
                          title={prospectsScreen.previousPage}
                          disabled={page.page === 1}
                          className="size-8 px-0"
                          onClick={() => setPageChoice(page.page - 1)}
                        >
                          <ChevronLeftIcon strokeWidth={1.5} />
                        </AdminButton>
                        <AdminButton
                          variant="ghost"
                          aria-label={prospectsScreen.nextPage}
                          title={prospectsScreen.nextPage}
                          disabled={page.page === page.pageCount}
                          className="size-8 px-0"
                          onClick={() => setPageChoice(page.page + 1)}
                        >
                          <ChevronRightIcon strokeWidth={1.5} />
                        </AdminButton>
                      </>
                    )}
                  </div>
                </div>
              </>
            )}
          </section>
        </main>
      )}

      <DeleteDialog
        isOpen={deletion.isOpen}
        prospects={deletion.prospects}
        onClose={() => setDeletion({ ...deletion, isOpen: false })}
        onDeleted={(ids) => toggleSelection(ids, false)}
      />

      <ImportDialog
        isOpen={isImportOpen}
        existingProspects={prospects}
        onClose={() => setIsImportOpen(false)}
      />

      <ProspectPanel
        isOpen={panel.isOpen}
        prospect={panel.isOpen ? panel.prospect : undefined}
        onClose={() => setPanel({ isOpen: false })}
      />
    </>
  )
}
