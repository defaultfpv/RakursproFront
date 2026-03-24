// middleware/auth.global.js
export default defineNuxtRouteMiddleware(async (to, from) => {
  if (!to.path.startsWith('/admin') || to.path === '/admin/login') {
    return
  }

  const token = useCookie('auth_token')

  if (!token.value) {
    const redirect = encodeURIComponent(to.fullPath)
    return navigateTo(`/admin/login?redirect=${redirect}`, { redirectCode: 302 })
  }

  const config = useRuntimeConfig()
  const apiBase = config.public.apiUrl || 'https://api.pro-rakurs.ru/api/v1'

  try {

    const response = await $fetch(`${apiBase}/users/me`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token.value}`,
        Accept: 'application/json',
      },
    })

    // Проверяем наличие user на верхнем уровне
    if (response && response.user) {
      return
    }


    throw new Error('Ответ не содержит данных пользователя')

  } catch (err) {
    console.error('[Auth Middleware] Ошибка проверки токена:', err.message || err)

    // Очищаем токен
    token.value = null

    const redirect = encodeURIComponent(to.fullPath)
    return navigateTo(`/admin/login?redirect=${redirect}`, { redirectCode: 302 })
  }
})