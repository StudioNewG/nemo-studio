import { supabase } from '@/lib/supabase'
import type { Prospect, ProspectInput, TeamMember } from '@/types/apiContract'

export const prospectKeys = {
  all: ['prospects'] as const,
  team: ['team-members'] as const,
}

export async function fetchProspects(): Promise<Prospect[]> {
  const { data, error } = await supabase()
    .from('prospects')
    .select('id, business_name, phone, email, status, created_at')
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

export async function createProspect(input: ProspectInput): Promise<void> {
  const { error } = await supabase().from('prospects').insert(input)
  if (error) throw error
}

export async function updateProspect(id: string, input: Partial<ProspectInput>): Promise<void> {
  const { error } = await supabase().from('prospects').update(input).eq('id', id)
  if (error) throw error
}
