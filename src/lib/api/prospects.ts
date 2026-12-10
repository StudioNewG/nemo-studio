import { supabase } from '@/lib/supabase'
import type { Prospect, ProspectInput, TeamMember } from '@/types/apiContract'

export const prospectKeys = {
  all: ['prospects'] as const,
  team: ['team-members'] as const,
}

export async function fetchProspects(): Promise<Prospect[]> {
  const { data, error } = await supabase()
    .from('prospects')
    .select('*')
    .order('score', { ascending: false, nullsFirst: false })
    .order('created_at', { ascending: false })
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

export async function createProspects(inputs: Partial<ProspectInput>[]): Promise<void> {
  const { error } = await supabase().from('prospects').insert(inputs)
  if (error) throw error
}

export async function updateProspect(id: string, input: Partial<ProspectInput>): Promise<void> {
  const { error } = await supabase().from('prospects').update(input).eq('id', id)
  if (error) throw error
}
