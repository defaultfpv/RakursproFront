<template>
  <div class="login-page">
    <div class="login-card">
      <h1>Вход в панель управления</h1>

      <div class="form">
        <input
          v-model="credentials.email"
          type="text"
          placeholder="Логин"
          class="i-text"
          autocomplete="username"
          autofocus
        />

        <input
          v-model="credentials.password"
          type="password"
          placeholder="Пароль"
          class="i-text mt-4"
          autocomplete="current-password"
        />
      </div>

      <div v-if="errorMessage" class="error mt-3">
        {{ errorMessage }}
      </div>

      <button
        class="btn-enter mt-6"
        @click="handleLogin"
        :disabled="loading"
      >
        {{ loading ? 'Проверка...' : 'Войти →' }}
      </button>

      <!-- <p class="mt-8 text-sm text-gray-500">
        Забыли пароль? <NuxtLink to="/admin/reset">Восстановить</NuxtLink>
      </p> -->
    </div>
  </div>
</template>

<script setup>
const { login } = useAuthState()

const config = useRuntimeConfig()
const api = (path) => `${config.public.apiUrl}${path}`
const route = useRoute()
const redirect = route.query.redirect || '/admin'

const credentials = ref({
  email: 'babchenkod1999@gmail.com',
  password: '123123123'
})

const loading = ref(false)
const errorMessage = ref('')

async function handleLogin() {
  if (!credentials.value.email.trim() || !credentials.value.password.trim()) {
    errorMessage.value = 'Введите логин и пароль'
    return
  }

  errorMessage.value = ''
  loading.value = true

  try {
    // ───────────────────────────────────────────────
    // Реальный запрос (раскомментируй когда будет бэкенд)
    const res = await $fetch(api('/auth/login'), {
      method: 'POST',
      body: credentials.value,
      credentials: 'include'   // если используешь httpOnly cookies
    })
    console.log(res)

    if (!res.token) {
      throw new Error(res.message || 'Неверный логин или пароль')
    }

    // Если бэкенд возвращает токен:
    useCookie('auth_token', { maxAge: 60*60*24*14, secure: true,  httpOnly: false }).value = res.token

    // Если бэкенд устанавливает httpOnly cookie сам — просто вызываем login

    // Имитация успешного входа (удали когда будет API)
    // await new Promise(r => setTimeout(r, 700))
    // ───────────────────────────────────────────────

    // Успех → редирект
    login(redirect)

  } catch (err) {
    errorMessage.value = err.message || 'Ошибка входа. Попробуйте позже.'
    console.error('[Login]', err)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f9fafb;
  padding: 1rem;
}

.login-card {
  background: white;
  padding: 2.5rem 2rem;
  border-radius: 1rem;
  box-shadow: 0 10px 25px rgba(0,0,0,0.08);
  max-width: 420px;
  width: 100%;
  text-align: center;
}

h1 {
  margin-bottom: 1.5rem;
  font-size: 1.75rem;
  font-weight: 600;
  color: #111827;
}

.form {
  display: flex;
  flex-direction: column;
}

.i-text {
  padding: 0.75rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 1rem;
}

.i-text:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59,130,246,0.15);
}

.btn-enter {
  width: 100%;
  padding: 0.9rem;
  background: #2563eb;
  color: white;
  font-weight: 500;
  border-radius: 0.5rem;
  transition: background 0.2s;
}

.btn-enter:hover:not(:disabled) {
  background: #1d4ed8;
}

.btn-enter:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.error {
  color: #dc2626;
  font-size: 0.95rem;
  min-height: 1.25rem;
}
</style>