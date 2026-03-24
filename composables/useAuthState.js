// composables/useAuthState.ts
export const useAuthState = () => {
  const token = useCookie('auth_token')
  const isAuthenticated = useState('auth:authenticated', () => !!token.value)
  const user = useState('auth:user', () => null)

  // При инициализации — синхронизируем
  watch(token, (newToken) => {
    isAuthenticated.value = !!newToken
  }, { immediate: true })

  function login(redirect = '/admin') {
    // ... (как было)
    isAuthenticated.value = true
    return navigateTo(redirect, { replace: true })
  }

  function logout() {
    token.value = null
    isAuthenticated.value = false
    user.value = null
    return navigateTo('/admin/login')
  }

  return { isAuthenticated, user, login, logout }
}