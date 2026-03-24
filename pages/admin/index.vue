<!-- pages/admin/index.vue -->
<template>
  <div class="admin-bg">
    <div class="admin-container admin-ly">
      <header class="admin-header">
        <h1>Админ-панель — редактирование страниц</h1>
        <button class="btn-logout" @click="logout">Выйти</button>
      </header>
  
      <section>
        <h2>Список страниц / услуг для редактирования</h2>
  
        <div class="pages-list" v-if="pages">
          <div v-for="page in pages" :key="page.id" class="page-item">
            <NuxtLink :to="`/admin/${page.slug}`" class="page-link">
              <span class="page-id">#{{ page.id }}</span>
              <span class="page-title">{{ page.name }}</span>
              <span class="page-slug">/{{ page.slug }}</span>
            </NuxtLink>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  middleware: 'auth'
})

const { logout } = useAuthState()
const config = useRuntimeConfig()
const api = (path) => `${config.public.apiUrl}${path}`

const { data, pending, error, refresh } = await useFetch(api('/pages'))

const pages = computed(() => data.value.sort((a,b) => a.id - b.id) || [])
</script>

<style scoped>
.admin-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 30px 20px;
}

.admin-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  padding-bottom: 20px;
  border-bottom: 1px solid #ddd;
}

.admin-header h1 {
  margin: 0;
  font-size: 1.8rem;
}

.btn-logout {
  padding: 8px 16px;
  background: #e63946;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.btn-logout:hover {
  background: #d00000;
}

.pages-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.page-item {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.15s;
}

.page-item:hover {
  border-color: #ffffff;
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.08);
  transform: scaleY(1.2);
}

.page-link {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 24px;
  text-decoration: none;
  color: #333;
}

.page-id {
  min-width: 50px;
  font-weight: bold;
  color: #666;
  font-size: 1.1rem;
}

.page-title {
  flex: 1;
  font-size: 1.15rem;
  font-weight: 500;
}

.page-slug {
  color: #888;
  font-size: 0.95rem;
  font-family: monospace;
}
</style>