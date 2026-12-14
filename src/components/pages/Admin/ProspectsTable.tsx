import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowDownIcon, MapPinIcon, XIcon } from 'lucide-react'

import AssigneeSelect from '@/components/pages/Admin/AssigneeSelect'
import CopyButton from '@/components/pages/Admin/CopyButton'
import StatusSelect from '@/components/pages/Admin/StatusSelect'
import { Checkbox } from '@/components/ui/checkbox'
import { SlimScrollbar } from '@/components/ui/slim-scrollbar'
import { prospectsScreen } from '@/data/admin'
import {
  fetchAssignees,
  prospectKeys,
  setProspectAssignees,
  updateProspect,
} from '@/lib/api/prospects'
import { googleMapsUrl } from '@/logic/prospects/googleSearch/googleSearch'
import { cn } from '@/lib/utils'
import type { ProspectSort } from '@/logic/prospects/sort/sort'
import type { Prospect, ProspectStatus } from '@/types/apiContract'

const cellClassName = 'h-14 px-4 align-middle shadow-[0_1px_0_rgb(15_23_42/0.08)]'
const headClassName =
  'sticky top-0 z-10 h-10 bg-surface px-4 whitespace-nowrap font-normal shadow-[0_1px_0_rgb(15_23_42/0.08)]'
const columns = prospectsScreen.columns

export default function ProspectsTable({
  prospects,
  selectedIds,
  isScrollable,
  sort,
  onSortChange,
  onOpen,
  onToggle,
  onToggleAll,
  onDelete,
}: {
  prospects: Prospect[]
  selectedIds: ReadonlySet<string>
  isScrollable: boolean
  sort: ProspectSort
  onSortChange: (sort: ProspectSort) => void
  onOpen: (prospect: Prospect) => void
  onToggle: (id: string) => void
  onToggleAll: (isSelected: boolean) => void
  onDelete: (prospect: Prospect) => void
}) {
  const queryClient = useQueryClient()
  const statusChange = useMutation({
    mutationFn: ({ id, status }: { id: string; status: ProspectStatus }) =>
      updateProspect(id, { status }),
    onMutate: ({ id, status }) => {
      queryClient.setQueryData<Prospect[]>(prospectKeys.all, (current) =>
        current?.map((prospect) => (prospect.id === id ? { ...prospect, status } : prospect)),
      )
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: prospectKeys.all }),
  })
  const assigneesQuery = useQuery({ queryKey: prospectKeys.assignees, queryFn: fetchAssignees })
  const assigneesChange = useMutation({
    mutationFn: ({ id, assigneeIds }: { id: string; assigneeIds: string[] }) =>
      setProspectAssignees(id, assigneeIds),
    onMutate: ({ id, assigneeIds }) => {
      queryClient.setQueryData<Prospect[]>(prospectKeys.all, (current) =>
        current?.map((prospect) =>
          prospect.id === id ? { ...prospect, assignee_ids: assigneeIds } : prospect,
        ),
      )
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: prospectKeys.all }),
  })

  const selectedOnPage = prospects.filter((prospect) => selectedIds.has(prospect.id)).length

  return (
    <>
      {statusChange.isError && (
        <p role="alert" className="px-4 py-3 text-error shadow-[0_1px_0_rgb(15_23_42/0.08)]">
          {prospectsScreen.statusFailed}
        </p>
      )}
      {assigneesChange.isError && (
        <p role="alert" className="px-4 py-3 text-error shadow-[0_1px_0_rgb(15_23_42/0.08)]">
          {prospectsScreen.assigneesFailed}
        </p>
      )}
      <SlimScrollbar
        label={prospectsScreen.tableLabel}
        viewportClassName={cn(
          'overflow-x-auto',
          isScrollable ? 'max-h-[calc(100dvh-240px)]' : 'overflow-y-hidden!',
        )}
      >
        <table className="w-full min-w-[1200px] table-fixed border-collapse text-left">
          <colgroup>
            <col className="w-12" />
            <col className="w-[20%]" />
            <col className="w-[12%]" />
            <col className="w-[18%]" />
            <col className="w-[18%]" />
            <col className="w-[7%]" />
            <col className="w-[12%]" />
            <col className="w-[13%]" />
            <col className="w-14" />
          </colgroup>
          <thead>
            <tr className="text-horse-grey">
              <th className={cn(headClassName, 'pr-0')}>
                <Checkbox
                  aria-label={prospectsScreen.selectAll}
                  checked={selectedOnPage > 0 && selectedOnPage === prospects.length}
                  indeterminate={selectedOnPage > 0 && selectedOnPage < prospects.length}
                  onCheckedChange={(isChecked) => onToggleAll(isChecked)}
                />
              </th>
              <th className={headClassName}>{columns.business}</th>
              <th className={headClassName}>{columns.phone}</th>
              <th className={headClassName}>{columns.email}</th>
              <th
                className={headClassName}
                aria-sort={sort === 'arrondissement' ? 'ascending' : undefined}
              >
                <button
                  type="button"
                  title={
                    sort === 'arrondissement'
                      ? prospectsScreen.sortByName
                      : prospectsScreen.sortByArrondissement
                  }
                  onClick={() =>
                    onSortChange(sort === 'arrondissement' ? 'name' : 'arrondissement')
                  }
                  className={cn(
                    '-ml-2 flex h-8 cursor-pointer items-center gap-1 rounded-md px-2 hover:bg-muted focus-visible:outline-2 focus-visible:outline-accent',
                    sort === 'arrondissement' && 'font-medium text-primary',
                  )}
                >
                  {columns.address}
                  {sort === 'arrondissement' && (
                    <ArrowDownIcon className="size-3.5" strokeWidth={1.5} />
                  )}
                </button>
              </th>
              <th className={headClassName} aria-sort={sort === 'score' ? 'descending' : undefined}>
                <button
                  type="button"
                  title={
                    sort === 'score' ? prospectsScreen.sortByName : prospectsScreen.sortByScore
                  }
                  onClick={() => onSortChange(sort === 'score' ? 'name' : 'score')}
                  className={cn(
                    '-ml-2 flex h-8 cursor-pointer items-center gap-1 rounded-md px-2 hover:bg-muted focus-visible:outline-2 focus-visible:outline-accent',
                    sort === 'score' && 'font-medium text-primary',
                  )}
                >
                  {columns.score}
                  {sort === 'score' && <ArrowDownIcon className="size-3.5" strokeWidth={1.5} />}
                </button>
              </th>
              <th className={headClassName}>{columns.assignees}</th>
              <th className={headClassName}>{columns.status}</th>
              <th className={headClassName}>
                <span className="sr-only">{prospectsScreen.deleteTooltip}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {prospects.map((prospect) => (
              <tr
                key={prospect.id}
                onClick={() => onOpen(prospect)}
                className={cn(
                  'cursor-pointer transition-colors hover:bg-[#fcfbfe] [&:last-child>td]:shadow-none',
                  selectedIds.has(prospect.id) && 'bg-accent-soft/40 hover:bg-accent-soft/60',
                )}
              >
                <td
                  className={cn(cellClassName, 'pr-0')}
                  onClick={(event) => event.stopPropagation()}
                >
                  <Checkbox
                    aria-label={prospectsScreen.selectOne(prospect.business_name)}
                    checked={selectedIds.has(prospect.id)}
                    onCheckedChange={() => onToggle(prospect.id)}
                  />
                </td>
                <td className={cellClassName}>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation()
                        onOpen(prospect)
                      }}
                      title={prospect.business_name}
                      className="block max-w-[75%] cursor-pointer truncate text-left font-medium focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      {prospect.business_name}
                    </button>
                    <a
                      href={googleMapsUrl(prospect)}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={prospectsScreen.searchOnGoogle(prospect.business_name)}
                      title={prospectsScreen.searchOnGoogleTooltip}
                      onClick={(event) => event.stopPropagation()}
                      className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-horse-grey transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      <MapPinIcon className="size-4" strokeWidth={1.5} />
                    </a>
                  </div>
                </td>
                <td className={cellClassName}>
                  {prospect.phone ? (
                    <a
                      href={`tel:${prospect.phone.replace(/[^\d+]/g, '')}`}
                      onClick={(event) => event.stopPropagation()}
                      className="block truncate whitespace-nowrap hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      {prospect.phone}
                    </a>
                  ) : (
                    <span className="text-horse-grey">{prospectsScreen.noPhone}</span>
                  )}
                </td>
                <td className={cellClassName}>
                  {prospect.email ? (
                    <div className="group/copy flex items-center gap-1">
                      <a
                        href={`mailto:${prospect.email}`}
                        title={prospect.email}
                        onClick={(event) => event.stopPropagation()}
                        className="max-w-[75%] truncate hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
                      >
                        {prospect.email}
                      </a>
                      <CopyButton
                        value={prospect.email}
                        label={prospectsScreen.copyEmail(prospect.email)}
                        tooltip={prospectsScreen.copyEmailTooltip}
                        copiedMessage={prospectsScreen.emailCopied}
                      />
                    </div>
                  ) : (
                    <span className="text-horse-grey">{prospectsScreen.noEmail}</span>
                  )}
                </td>
                <td className={cellClassName}>
                  {prospect.address ? (
                    <div className="group/copy flex items-center gap-1">
                      <span className="group/address relative max-w-[75%] min-w-0">
                        <span className="block truncate">{prospect.address}</span>
                        <span
                          role="tooltip"
                          className="pointer-events-none absolute top-full left-0 z-20 mt-1 w-max max-w-[360px] rounded bg-surface px-2 py-1 text-xs text-primary opacity-0 shadow-overlay transition-opacity duration-150 ease-out-quint group-hover/address:opacity-100 group-hover/address:delay-300 motion-reduce:transition-none"
                        >
                          {prospect.address}
                        </span>
                      </span>
                      <CopyButton
                        value={prospect.address}
                        label={prospectsScreen.copyAddress(prospect.address)}
                        tooltip={prospectsScreen.copyAddressTooltip}
                        copiedMessage={prospectsScreen.addressCopied}
                      />
                    </div>
                  ) : (
                    <span className="text-horse-grey">{prospectsScreen.noAddress}</span>
                  )}
                </td>
                <td className={cellClassName}>
                  {prospect.score ?? (
                    <span className="text-horse-grey">{prospectsScreen.noScore}</span>
                  )}
                </td>
                <td className={cellClassName} onClick={(event) => event.stopPropagation()}>
                  <AssigneeSelect
                    assignees={assigneesQuery.data ?? []}
                    value={prospect.assignee_ids}
                    businessName={prospect.business_name}
                    onChange={(assigneeIds) =>
                      assigneesChange.mutate({ id: prospect.id, assigneeIds })
                    }
                  />
                </td>
                {/* Le menu de statut ne doit pas ouvrir la fiche du restaurant. */}
                <td className={cellClassName} onClick={(event) => event.stopPropagation()}>
                  <StatusSelect
                    isCompact
                    value={prospect.status}
                    label={prospectsScreen.statusLabel(prospect.business_name)}
                    onChange={(status) => statusChange.mutate({ id: prospect.id, status })}
                  />
                </td>
                <td className={cn(cellClassName, 'pl-0 text-right')}>
                  <button
                    type="button"
                    aria-label={prospectsScreen.deleteOne(prospect.business_name)}
                    title={prospectsScreen.deleteTooltip}
                    onClick={(event) => {
                      event.stopPropagation()
                      onDelete(prospect)
                    }}
                    className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-horse-grey hover:bg-error-soft hover:text-error focus-visible:outline-2 focus-visible:outline-accent active:scale-[0.97]"
                  >
                    <XIcon className="size-4" strokeWidth={1.5} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </SlimScrollbar>
    </>
  )
}
