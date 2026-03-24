export const useFileUpload = () => {
  const config = useRuntimeConfig()
  const api = (path) => `${config.public.apiUrl}${path}`
  const token = useCookie('auth_token')

  const uploadFile = async (file) => {
    if (!file) throw new Error('Файл не выбран')

    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await $fetch(api('/files'), {
        method: 'POST',
        body: formData,
        headers: {
          // Если токен в Bearer → раскомментируй и подставь свой способ
          Authorization: token.value ? `Bearer ${token.value}` : '',
          // или если куки автоматически отправляются → ничего не нужно
        },
        // credentials: 'include'   // если авторизация через куки (httpOnly или не httpOnly)
      })

      if (!res.success || !res.path) {
        throw new Error(res.message || 'Ошибка загрузки файла')
      }

      return res.path  // "/storage/images/xxxx.png"
    } catch (err) {
      console.error('[Upload]', err)
      throw err
    }
  }

  return { uploadFile }
}