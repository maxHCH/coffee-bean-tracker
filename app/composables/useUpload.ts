/**
 * Uploads an image to the server endpoint, which stores it in
 * Supabase Storage and returns its public URL.
 */
export const useUpload = () => {
  const uploadImage = async (file: File) => {
    const body = new FormData()
    body.append('file', file)
    const { url } = await $fetch<{ url: string }>('/api/upload-image', {
      method: 'POST',
      body,
    })
    return url
  }

  return { uploadImage }
}
