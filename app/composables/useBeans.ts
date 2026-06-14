import type { Bean, BeanInput } from '~/types'

/**
 * CRUD helpers for the `beans` table.
 * RLS ensures each query is automatically scoped to the logged-in user.
 */
export const useBeans = () => {
  const supabase = useSupabaseClient()

  const listBeans = async (opts?: { finished?: boolean }) => {
    let query = supabase
      .from('beans')
      .select('*')
      .order('created_at', { ascending: false })

    if (typeof opts?.finished === 'boolean') {
      query = query.eq('is_finished', opts.finished)
    }

    const { data, error } = await query
    if (error) throw error
    return (data ?? []) as Bean[]
  }

  const getBean = async (id: string) => {
    const { data, error } = await supabase
      .from('beans')
      .select('*')
      .eq('id', id)
      .single()
    if (error) throw error
    return data as Bean
  }

  const createBean = async (input: BeanInput) => {
    const user = useSupabaseUser()
    const { data, error } = await supabase
      .from('beans')
      .insert({ ...input, user_id: user.value?.id })
      .select()
      .single()
    if (error) throw error
    return data as Bean
  }

  const updateBean = async (id: string, patch: Partial<BeanInput>) => {
    const { data, error } = await supabase
      .from('beans')
      .update(patch)
      .eq('id', id)
      .select()
      .single()
    if (error) throw error
    return data as Bean
  }

  const deleteBean = async (id: string) => {
    const { error } = await supabase.from('beans').delete().eq('id', id)
    if (error) throw error
  }

  return { listBeans, getBean, createBean, updateBean, deleteBean }
}
