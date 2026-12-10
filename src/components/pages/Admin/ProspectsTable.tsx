import { useMutation, useQueryClient } from '@tanstack/react-query'

import StatusSelect from '@/components/pages/Admin/StatusSelect'
import { prospectsScreen } from '@/data/admin'
import { prospectKeys, updateProspect } from '@/lib/api/prospects'
import type { Prospect, ProspectStatus } from '@/types/apiContract'

const cellClassName = 'h-14 px-4 align-middle shadow-[0_1px_0_rgb(15_23_42/0.08)]'
const headClassName = 'h-10 px-4 whitespace-nowrap font-normal shadow-[0_1px_0_rgb(15_23_42/0.08)]'
const columns = prospectsScreen.columns

export default function ProspectsTable({
  prospects,
  onOpen,
}: {
  prospects: Prospect[]
  onOpen: (prospect: Prospect) => void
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

  return (
    <>
      {statusChange.isError && (
        <p role="alert" className="px-4 py-3 text-error shadow-[0_1px_0_rgb(15_23_42/0.08)]">
          {prospectsScreen.statusFailed}
        </p>
      )}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] table-fixed border-collapse text-left">
          <colgroup>
            <col className="w-[36%]" />
            <col className="w-[20%]" />
            <col className="w-[26%]" />
            <col className="w-[18%]" />
          </colgroup>
          <thead>
            <tr className="text-horse-grey">
              <th className={headClassName}>{columns.business}</th>
              <th className={headClassName}>{columns.phone}</th>
              <th className={headClassName}>{columns.email}</th>
              <th className={headClassName}>{columns.status}</th>
            </tr>
          </thead>
          <tbody>
            {prospects.map((prospect) => (
              <tr
                key={prospect.id}
                onClick={() => onOpen(prospect)}
                className="cursor-pointer transition-colors hover:bg-[#fcfbfe] [&:last-child>td]:shadow-none"
              >
                <td className={cellClassName}>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      onOpen(prospect)
                    }}
                    title={prospect.business_name}
                    className="block max-w-full cursor-pointer truncate text-left font-medium focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    {prospect.business_name}
                  </button>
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
                    <a
                      href={`mailto:${prospect.email}`}
                      title={prospect.email}
                      onClick={(event) => event.stopPropagation()}
                      className="block truncate hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      {prospect.email}
                    </a>
                  ) : (
                    <span className="text-horse-grey">{prospectsScreen.noEmail}</span>
                  )}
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
