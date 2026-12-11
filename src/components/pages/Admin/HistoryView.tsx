import { useQuery } from '@tanstack/react-query'
import { ArrowRightIcon } from 'lucide-react'
import { useState } from 'react'

import EmptyState from '@/components/pages/Admin/EmptyState'
import { historyScreen, importFieldLabels, statusLabels } from '@/data/admin'
import { fetchProspectEvents, prospectKeys } from '@/lib/api/prospects'
import {
  eventChanges,
  eventDateLabel,
  type FieldChange,
} from '@/logic/prospects/eventSummary/eventSummary'
import type { ProspectStatus } from '@/types/apiContract'

const cellClassName = 'px-4 py-4 align-top shadow-[0_1px_0_rgb(15_23_42/0.08)]'
const headClassName = 'h-10 px-4 whitespace-nowrap font-normal shadow-[0_1px_0_rgb(15_23_42/0.08)]'
const columns = historyScreen.columns

function valueLabel(change: FieldChange, value: string | null): string {
  if (value === null) return historyScreen.empty
  return change.field === 'status' ? statusLabels[value as ProspectStatus] : value
}

export default function HistoryView({
  actorNames,
  onShowProspects,
}: {
  actorNames: Map<string, string>
  onShowProspects: () => void
}) {
  const eventsQuery = useQuery({ queryKey: prospectKeys.events, queryFn: fetchProspectEvents })
  const [now] = useState(() => new Date())
  const events = eventsQuery.data ?? []

  return (
    <main className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 pt-8 pb-12 sm:px-8">
      <div className="mb-2">
        <h1 className="text-xl leading-7 font-medium tracking-[-0.02em]">{historyScreen.title}</h1>
        <p className="mt-1 text-horse-grey">{historyScreen.description}</p>
      </div>

      <section className="overflow-hidden rounded-md bg-surface shadow-ring">
        {eventsQuery.isError ? (
          <EmptyState
            title={historyScreen.loadFailed}
            actionLabel={historyScreen.retry}
            onAction={() => void eventsQuery.refetch()}
          />
        ) : eventsQuery.isPending ? (
          <div className="h-64" aria-busy="true" />
        ) : events.length === 0 ? (
          <EmptyState
            title={historyScreen.emptyTitle}
            description={historyScreen.emptyDescription}
            actionLabel={historyScreen.backToProspects}
            onAction={onShowProspects}
          />
        ) : (
          <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <table className="w-full min-w-[720px] table-fixed border-collapse text-left">
              <colgroup>
                <col className="w-[16%]" />
                <col className="w-[14%]" />
                <col className="w-[26%]" />
                <col className="w-[44%]" />
              </colgroup>
              <thead>
                <tr className="text-horse-grey">
                  <th className={headClassName}>{columns.date}</th>
                  <th className={headClassName}>{columns.actor}</th>
                  <th className={headClassName}>{columns.business}</th>
                  <th className={headClassName}>{columns.change}</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => {
                  const actor = event.actor_email
                    ? (actorNames.get(event.actor_email) ?? event.actor_email)
                    : historyScreen.unknownActor
                  return (
                    <tr key={event.id} className="[&:last-child>td]:shadow-none">
                      <td className={`${cellClassName} whitespace-nowrap text-horse-grey`}>
                        {eventDateLabel(event.created_at, now)}
                      </td>
                      <td className={cellClassName}>
                        <p className="truncate" title={actor}>
                          {actor}
                        </p>
                      </td>
                      <td className={cellClassName}>
                        <p className="max-w-[75%] truncate font-medium" title={event.business_name}>
                          {event.business_name}
                        </p>
                      </td>
                      <td className={cellClassName}>
                        {event.action !== 'updated' ? (
                          historyScreen[event.action]
                        ) : (
                          <ul className="flex flex-col gap-1">
                            {eventChanges(event).map((change) => (
                              <li key={change.field} className="flex min-w-0 items-center gap-2">
                                <span className="shrink-0 text-horse-grey">
                                  {importFieldLabels[change.field]}
                                </span>
                                <span className="truncate" title={valueLabel(change, change.from)}>
                                  {valueLabel(change, change.from)}
                                </span>
                                <ArrowRightIcon
                                  aria-hidden="true"
                                  className="size-4 shrink-0 text-horse-grey"
                                  strokeWidth={1.5}
                                />
                                <span className="truncate" title={valueLabel(change, change.to)}>
                                  {valueLabel(change, change.to)}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  )
}
