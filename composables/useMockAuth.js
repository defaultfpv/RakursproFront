// composables/useMockAuth.js
import { ref } from 'vue'

const isAuthenticated = ref(false)

export function useMockAuth() {
  function login(redirect = '/admin') {
    isAuthenticated.value = true
    return navigateTo(redirect)
  }

  function logout() {
    isAuthenticated.value = false
    return navigateTo('/admin/login')
  }

  return {
    isAuthenticated,
    login,
    logout
  }
}

export const authState = { isAuthenticated }