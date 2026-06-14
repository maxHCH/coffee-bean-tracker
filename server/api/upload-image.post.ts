import { serverSupabaseClient } from '#supabase/server'

/**
 * Uploads a bean-bag photo to Supabase Storage and returns its public URL.
 * Expects multipart/form-data with a single `file` field.
 *
 * The `bean-images` bucket + policies are provisioned by
 * supabase/migrations/0002_storage.sql.
 */
export default defineEventHandler(async (event) => {
  const form = await readMultipartFormData(event)
  const file = form?.find((part) => part.name === 'file')

  if (!file?.data) {
    throw createError({ statusCode: 400, statusMessage: '缺少上傳檔案' })
  }

  const supabase = await serverSupabaseClient(event)
  const ext = file.filename?.split('.').pop() ?? 'jpg'
  const path = `${crypto.randomUUID()}.${ext}`

  const { error } = await supabase.storage
    .from('bean-images')
    .upload(path, file.data, {
      contentType: file.type ?? 'image/jpeg',
      upsert: false,
    })
  if (error) throw createError({ statusCode: 500, statusMessage: error.message })

  const { data } = supabase.storage.from('bean-images').getPublicUrl(path)
  return { url: data.publicUrl }
})
