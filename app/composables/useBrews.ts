import type { Brew, BrewInput } from '~/types'

/**
 * CRUD helpers for the `brews` table (沖煮紀錄).
 */
export const useBrews = () => {
  const supabase = useSupabaseClient()

  const listBrewsForBean = async (beanId: string) => {
    const { data, error } = await supabase
      .from('brews')
      .select('*')
      .eq('bean_id', beanId)
      .order('brewed_at', { ascending: false })
    if (error) throw error
    return (data ?? []) as Brew[]
  }

  const listAllBrews = async () => {
    const { data, error } = await supabase
      .from('brews')
      .select('*')
      .order('brewed_at', { ascending: false })
    if (error) throw error
    return (data ?? []) as Brew[]
  }

  const createBrew = async (input: BrewInput) => {
    const user = useSupabaseUser()
    const { data, error } = await supabase
      .from('brews')
      .insert({ ...input, user_id: user.value?.id })
      .select()
      .single()
    if (error) throw error
    return data as Brew
  }

  const updateBrew = async (id: string, patch: Partial<BrewInput>) => {
    const { data, error } = await supabase
      .from('brews')
      .update(patch)
      .eq('id', id)
      .select()
      .single()
    if (error) throw error
    return data as Brew
  }

  const deleteBrew = async (id: string) => {
    const { error } = await supabase.from('brews').delete().eq('id', id)
    if (error) throw error
  }

  return { listBrewsForBean, listAllBrews, createBrew, updateBrew, deleteBrew }
}
