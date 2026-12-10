import OwnerName from '@/components/pages/Admin/OwnerName'
import StatusBadge from '@/components/pages/Admin/StatusBadge'
import { prospectsScreen } from '@/data/admin'
import { lastContactLabel } from '@/logic/prospects/lastContact/lastContact'
import type { Prospect } from '@/types/apiContract'

const cellClassName = 'h-14 px-4 align-middle shadow-[0_1px_0_rgb(15_23_42/0.08)]'
const columns = prospectsScreen.columns

export default function ProspectsTable({
  prospects,
  ownerNames,
  now,
  onOpen,
}: {
  prospects: Prospect[]
  ownerNames: Map<string, string>
  now: Date
  onOpen: (prospect: Prospect) => void
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[960px] table-fixed border-collapse text-left">
        <colgroup>
          <col className="w-[26%]" />
          <col className="w-[7%]" />
          <col className="w-[19%]" />
          <col className="w-[12%]" />
          <col className="w-[13%]" />
          <col className="w-[12%]" />
          <col className="w-[11%]" />
        </colgroup>
        <thead>
          <tr className="text-horse-grey">
            <th className="h-10 px-4 whitespace-nowrap font-normal shadow-[0_1px_0_rgb(15_23_42/0.08)]">
              {columns.business}
            </th>
            <th className="h-10 px-4 text-right whitespace-nowrap font-normal shadow-[0_1px_0_rgb(15_23_42/0.08)]">
              {columns.score}
            </th>
            <th className="h-10 px-4 whitespace-nowrap font-normal shadow-[0_1px_0_rgb(15_23_42/0.08)]">
              {columns.contact}
            </th>
            <th className="h-10 px-4 whitespace-nowrap font-normal shadow-[0_1px_0_rgb(15_23_42/0.08)]">
              {columns.profile}
            </th>
            <th className="h-10 px-4 whitespace-nowrap font-normal shadow-[0_1px_0_rgb(15_23_42/0.08)]">
              {columns.status}
            </th>
            <th className="h-10 px-4 whitespace-nowrap font-normal shadow-[0_1px_0_rgb(15_23_42/0.08)]">
              {columns.owner}
            </th>
            <th className="h-10 px-4 whitespace-nowrap text-right font-normal shadow-[0_1px_0_rgb(15_23_42/0.08)]">
              {columns.lastContact}
            </th>
          </tr>
        </thead>
        <tbody>
          {prospects.map((prospect) => {
            const ownerName = prospect.owner_email
              ? ownerNames.get(prospect.owner_email)
              : undefined
            const place = [prospect.activity, prospect.city].filter(Boolean).join(', ')
            const contactDetail = prospect.phone ?? prospect.email

            return (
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
                  {place && (
                    <p className="truncate text-horse-grey" title={place}>
                      {place}
                    </p>
                  )}
                </td>
                <td
                  className={`${cellClassName} text-right ${prospect.score === null ? 'text-horse-grey' : ''}`}
                >
                  {prospect.score ?? prospectsScreen.noScore}
                </td>
                <td className={cellClassName}>
                  {prospect.contact_name || contactDetail ? (
                    <>
                      {prospect.contact_name && (
                        <p className="truncate" title={prospect.contact_name}>
                          {prospect.contact_name}
                        </p>
                      )}
                      {contactDetail && (
                        <p className="truncate text-horse-grey" title={contactDetail}>
                          {contactDetail}
                        </p>
                      )}
                    </>
                  ) : (
                    <span className="text-horse-grey">{prospectsScreen.noContact}</span>
                  )}
                </td>
                <td className={cellClassName}>
                  {prospect.profile ? (
                    <p className="truncate" title={prospect.profile}>
                      {prospect.profile}
                    </p>
                  ) : (
                    <span className="text-horse-grey">{prospectsScreen.noProfile}</span>
                  )}
                </td>
                <td className={cellClassName}>
                  <StatusBadge status={prospect.status} />
                </td>
                <td className={cellClassName}>
                  {ownerName ? (
                    <OwnerName name={ownerName} />
                  ) : (
                    <span className="text-horse-grey">{prospectsScreen.ownerNone}</span>
                  )}
                </td>
                <td
                  className={`${cellClassName} text-right whitespace-nowrap ${prospect.last_contact_at ? '' : 'text-horse-grey'}`}
                >
                  {lastContactLabel(prospect.last_contact_at, now)}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
