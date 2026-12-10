import { supabase } from '@/lib/supabase'
import type {
  Assignee,
  Prospect,
  ProspectEvent,
  ProspectInput,
  TeamMember,
} from '@/types/apiContract'

type ProspectRow = Omit<Prospect, 'assignee_ids'> & {
  prospect_assignees: { assignee_id: string }[]
}

export const prospectKeys = {
  all: ['prospects'] as const,
  team: ['team-members'] as const,
  events: ['prospect-events'] as const,
  assignees: ['assignees'] as const,
}

export async function fetchProspects(): Promise<Prospect[]> {
  const { data, error } = await supabase()
    .from('prospects')
    .select(
      'id, business_name, phone, email, status, address, web_need, pitch_reason, approach, score, created_at, prospect_assignees(assignee_id)',
    )
    .order('business_name')
  if (error) throw error
  return (data as ProspectRow[]).map(({ prospect_assignees, ...prospect }) => ({
    ...prospect,
    assignee_ids: prospect_assignees.map((row) => row.assignee_id),
  }))
}

export async function fetchAssignees(): Promise<Assignee[]> {
  const { data, error } = await supabase().from('assignees').select('id, name, color').order('name')
  if (error) throw error
  return data
}

export async function setProspectAssignees(
  prospectId: string,
  assigneeIds: string[],
): Promise<void> {
  const removal = supabase().from('prospect_assignees').delete().eq('prospect_id', prospectId)
  const { error } = await (assigneeIds.length > 0
    ? removal.not('assignee_id', 'in', `(${assigneeIds.join(',')})`)
    : removal)
  if (error) throw error
  if (assigneeIds.length === 0) return
  const { error: insertError } = await supabase()
    .from('prospect_assignees')
    .upsert(
      assigneeIds.map((assignee_id) => ({ prospect_id: prospectId, assignee_id })),
      { ignoreDuplicates: true },
    )
  if (insertError) throw insertError
}

export async function fetchTeamMembers(): Promise<TeamMember[]> {
  const { data, error } = await supabase()
    .from('team_members')
    .select('email, first_name')
    .order('first_name')
  if (error) throw error
  return data
}

export async function createProspects(inputs: ProspectInput[]): Promise<void> {
  const { error } = await supabase().from('prospects').insert(inputs)
  if (error) throw error
}

export async function updateProspect(id: string, input: Partial<ProspectInput>): Promise<void> {
  const { error } = await supabase().from('prospects').update(input).eq('id', id)
  if (error) throw error
}

export async function fetchProspectEvents(): Promise<ProspectEvent[]> {
  const { data, error } = await supabase()
    .from('prospect_events')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(300)
  if (error) throw error
  return data as ProspectEvent[]
}

export async function deleteProspects(ids: string[]): Promise<void> {
  const { error } = await supabase().from('prospects').delete().in('id', ids)
  if (error) throw error
}
