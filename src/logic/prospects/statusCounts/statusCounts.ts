import type { ProspectStatus } from '@/types/apiContract'

export function statusCounts(
  prospects: readonly { status: ProspectStatus }[],
): Record<ProspectStatus | 'all', number> {
  const counts = {
    all: prospects.length,
    to_contact: 0,
    contacted: 0,
    meeting: 0,
    quote_sent: 0,
    signed: 0,
    not_interested: 0,
  }
  for (const { status } of prospects) counts[status] += 1
  return counts
}
