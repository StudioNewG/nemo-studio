import { supabase } from '@/lib/supabase'
import type { Prospect, ProspectEvent, ProspectInput, TeamMember } from '@/types/apiContract'

export const prospectKeys = {
  all: ['prospects'] as const,
  team: ['team-members'] as const,
  events: ['prospect-events'] as const,
}

export async function fetchProspects(): Promise<Prospect[]> {
  const { data, error } = await supabase()
    .from('prospects')
    .select('id, business_name, phone, email, status, address, web_need, pitch_reason, approach, created_at')
    .order('business_name')
  if (error) throw error
  return data as Prospect[]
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
