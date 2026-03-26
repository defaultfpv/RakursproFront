<script setup>
import FormTextarea from '~/components/forms/FormTextarea.vue'
import FileInputSingle from '~/components/forms/FileInputSingle.vue'
import FileInputMultiple from '~/components/forms/FileInputMultiple.vue'
import TariffsEditor from '~/components/forms/TariffsEditor.vue'
import AdvantagesEditor from '~/components/forms/AdvantagesEditor.vue'
import FaqEditor from '~/components/forms/FaqEditor.vue'

import Editor from '~/components/Editor.vue'
import Banner from '~/components/index/Banner.vue'

const route = useRoute()
const { logout } = useAuthState()

const config = useRuntimeConfig()
const api = (path) => `${config.public.apiUrl}${path}`

const prefix = route.params.slug
const slug = route.params.slug

const { data: currentPage, pending, error } = await useAsyncData(
  `page-${slug}`,
  async () => {
    // 1. Получаем список страниц (краткие данные)
    const pages = await $fetch(api('/pages'))

    // 2. Ищем страницу по prefix / slug / или любому другому полю
    const found = pages.find(p => 
      p.prefix === prefix || 
      p.slug === prefix || 
      p.url?.endsWith(prefix)
    )

    if (!found || !found.id) {
      throw createError({
        statusCode: 404,
        statusMessage: `Страница с адресом ${prefix} не найдена`
      })
    }

    // 3. Запрашиваем полную версию страницы
    const fullPage = await $fetch(api(`/pages/${found.id}`))

    return fullPage
  }
)

const form = ref({
  title: '',
  description: '',
  h1: '',
  banner_text: '',
  tariffs: [],
  advantages: [],
  html1: '',
  html2: '',
  faqs: [],
  status: true,
  galleryImages: [],
  bannerImage: null
})

// Предпросмотры
const bannerPreview = ref(false)
const galleryPreview = ref(false)

// Заглушка данных при смене slug (потом → fetch)
watch(() => route.params.slug, (slug) => {
  if (!slug || !currentPage) {
    form.value = getDefaultForm()
    return
  }

  const allImages = currentPage.value.images || []

  // Пример заполнения
  //  "id": 4, "type": "style", "name": "Семейные фотосессии", "slug": "family-shooting", "title": null, "description": null, "h1": null, "banner_text": null, "html1": null, "html2": null, "status": null, "tariffs": [], "advantages": [], "faqs": [], "images": [] }
  form.value = {
    title: currentPage.value.title || '',
    description: currentPage.value.description || '',
    h1: currentPage.value.h1 || '',
    banner_text: currentPage.value.banner_text || '',
    tariffs: currentPage.value.tariffs ? [...currentPage.value.tariffs.map(t => ({
     ...t,
     tariff_list: t.tariff_list ? [...t.tariff_list] : []   // глубокая копия вложенного массива
    }))] : [],
    advantages: currentPage.value.advantages ? [...currentPage.value.advantages] : [],
    faqs: currentPage.value.faqs ? [...currentPage.value.faqs] : [],
    html1: currentPage.value.html1 || '',
    html2: currentPage.value.html2 || '',
    status: currentPage.value.status === 'active' ? true : false,
    galleryImages: allImages
      .filter(img => img.type === 'gallery')
      .slice(0, 6)
      .map(img => ({ url: img.url, alt: img.alt || '' })),
    bannerImage: allImages.find(img => img.type === 'banner') || null
  }
}, { immediate: true })

function getDefaultForm() {
  return {
    title: '',
    description: '',
    h1: '',
    banner_text: '',
    tariffs: [],
    advantages: [],
    html1: '',
    html2: '',
    faqs: [],
    status: true,
    galleryImages: [],
    bannerImage: null,
  }
}

function validateForm() {
  const f = form.value

  // 1. Текстовые поля
  if (!f.title.trim()) return 'Поле Title обязательно'
  if (!f.description.trim()) return 'Поле Description обязательно'
  if (!f.h1.trim()) return 'Поле H1 обязательно'
  if (!f.banner_text.trim()) return 'Текст на баннере обязателен'
  if (!f.html1.trim()) return 'Первый HTML-блок обязателен'
  if (!f.html2.trim()) return 'Второй HTML-блок обязателен'


  // 3. Тарифы
  if (!f.tariffs || f.tariffs.length === 0) return 'Добавьте хотя бы один тариф'
  for (const [i, t] of f.tariffs.entries()) {
    if (!t.name?.trim()) return `У тарифа ${i + 1} не заполнено название`
    if (!t.tariff_list || t.tariff_list.length === 0) {
      return `У тарифа ${i + 1} нет ни одного пункта`
    }
    for (const [j, item] of t.tariff_list.entries()) {
      if (!item.title?.trim()) return `У тарифа ${i + 1}, пункт ${j + 1} не заполнен заголовок`
      if (!item.description?.trim()) return `У тарифа ${i + 1}, пункт ${j + 1} не заполнено описание`
    }
  }

  // 4. Преимущества
  if (!f.advantages || f.advantages.length === 0) return 'Добавьте хотя бы одно преимущество'
  for (const [i, a] of f.advantages.entries()) {
    if (!a.title?.trim()) return `У преимущества ${i + 1} не заполнен заголовок`
    if (!a.description?.trim()) return `У преимущества ${i + 1} не заполнено описание`
  }

  // 5. FAQ
  if (!f.faqs || f.faqs.length === 0) return 'Добавьте хотя бы один вопрос в FAQ'
  for (const [i, faq] of f.faqs.entries()) {
    if (!faq.question?.trim()) return `У FAQ ${i + 1} не заполнен вопрос`
    if (!faq.answer?.trim()) return `У FAQ ${i + 1} не заполнен ответ`
  }

  // 6. Изображения — строго 6 gallery + 1 banner
  const images = [
    ...(f.galleryImages || []).filter(img => img !== null).map(img => ({
      type: 'gallery',
      url: img.url,
      alt: img.alt
    })),
    ...(f.bannerImage ? [{
      type: 'banner',
      url: f.bannerImage.url,
      alt: f.bannerImage.alt
    }] : [])
  ]

  if (images.filter(i => i.type === 'gallery').length !== 6) {
    return 'В галерее должно быть ровно 6 фотографий'
  }
  if (images.filter(i => i.type === 'banner').length !== 1) {
    return 'Должен быть ровно один баннер'
  }
  for (const [i, img] of images.entries()) {
    if (!img.url?.trim()) return `У изображения ${i + 1} не указан URL`
    if (!img.alt?.trim()) return `У изображения ${i + 1} не заполнен alt-текст`
  }

  // Всё ок
  return null // null = валидно
}

async function save() {
  const validationError = validateForm()
  if (validationError) {
    alert(`Ошибка валидации:\n${validationError}`)
    return
  }

  // Подготавливаем payload
  const payload = {
    title: form.value.title.trim(),
    description: form.value.description.trim(),
    h1: form.value.h1.trim(),
    banner_text: form.value.banner_text.trim(),
    html1: form.value.html1.trim(),
    html2: form.value.html2.trim(),
    status: form.value.status ? 'active' : 'arhived',

    tariffs: form.value.tariffs.map(t => ({
      name: t.name.trim(),
      price: t.price,
      tariff_list: t.tariff_list.map(item => ({
        title: item.title.trim(),
        description: item.description.trim()
      }))
    })),

    advantages: form.value.advantages.map(a => ({
      title: a.title.trim(),
      description: a.description.trim()
    })),

    faqs: form.value.faqs.map(f => ({
      question: f.question.trim(),
      answer: f.answer.trim()
    })),

    images: [
      // Галерея (6 шт)
      ...form.value.galleryImages
        .filter(img => img !== null)
        .map(img => ({
          type: 'gallery',
          url: img.url.trim(),
          alt: img.alt.trim()
        })),
      // Баннер (1 шт)
      ...(form.value.bannerImage ? [{
        type: 'banner',
        url: form.value.bannerImage.url.trim(),
        alt: form.value.bannerImage.alt.trim()
      }] : [])
    ]
  }
  console.log(payload)

  try {
    // Реальный запрос (замени на свой роут)
    const response = await $fetch(api(`/pages/${currentPage.value.id}`), {
      method: 'PATCH',
      body: payload,
      headers: {
        Authorization: `Bearer ${useCookie('auth_token').value}`, // если нужно
      }
    })

    alert('Страница успешно сохранена!')
    console.log('Ответ сервера:', response)
    // Можно сделать refresh() или перенаправить
  } catch (err) {
    console.error('Ошибка сохранения:', err)
    alert('Не удалось сохранить страницу: ' + (err.message || 'Сервер вернул ошибку'))
  }
}

function reset() {
  if (confirm('Сбросить все изменения?')) {
    form.value = getDefaultForm()
  }
}

function bannerPreviewHandler() {
  bannerPreview.value = !bannerPreview.value
}

</script>

<template>
  {{ form.tariffs }}
  <div class="admin-bg pb64">
    <div class="big-ly admin-ly">
      <header>
        <div class="flex sb aic">
          <h1>Редактирование: {{ currentPage?.name || 'Страница не найдена' }}</h1>
          <button @click="logout" class="btn-logout ">Выйти</button>
        </div>
        <NuxtLink to="/admin" class="fs21 f500 text all2s hover-accent">← Назад к списку</NuxtLink>
      </header>
    </div>
      <div v-if="currentPage">
      <div class="big-ly admin-ly">
        <!-- Основные текстовые поля -->
        <div class="mt24">
          <FormTextarea label="Title (заголовок окна)" v-model="form.title" :maxlength="120" required />
        </div>
        <div class="mt24">
          <FormTextarea label="Description (meta description)" v-model="form.description" :maxlength="160" required />
        </div>
        <div class="mt24">
          <FormTextarea label="H1 (главный заголовок на странице)" v-model="form.h1" :maxlength="100" />
        </div>
  
        <!-- Баннер -->
        <div class="field-group mt24">
          <label class="admin-label">Баннер (URL)</label>
          <FileInputSingle v-model="form.bannerImage" />
        </div>
        <FormTextarea label="Текст на баннере" v-model="form.banner_text" :maxlength="80" />
        <div>
          <button @click.stop="bannerPreviewHandler">
            {{ bannerPreview ? 'Скрыть предпросмотр' : 'Предпросмотр баннера' }}
          </button>
        </div>
      </div>
      <div v-if="bannerPreview" style="margin-top: -64px;">
        <Banner :banner-text="form.banner_text" :banner-url="form.bannerImage.url" :h1="form.h1" />
      </div>
      <div class="big-ly admin-ly">
        <!-- Галерея -->
        <div class="field-group mt24">
          <label class="admin-label">Галерея фотографий</label>
          <FileInputMultiple v-model="form.galleryImages" />
        </div>
      </div>
      <div class="big-ly admin-ly">
        <!-- Тарифы -->
        <TariffsEditor v-model="form.tariffs" />
  
        <!-- Преимущества -->
         <div class="mt24">
           <AdvantagesEditor v-model="form.advantages" />
         </div>
  
        <!-- HTML блоки -->
        <div class="field-group mt24">
          <label class="admin-label">Первый HTML-блок</label>
          <div class="mt4">
            <ClientOnly>
              <Editor v-model="form.html1" :show-toolbar="true" min-height="180px" placeholder="Содержимое первого блока..." />
            </ClientOnly>
          </div>
        </div>
        <div class="field-group mt24">
          <label class="admin-label">Второй HTML-блок</label>
          <div class="mt4">
            <ClientOnly>
              <Editor v-model="form.html2" :show-toolbar="true" min-height="180px" placeholder="Содержимое второго блока..." />
            </ClientOnly>
          </div>
        </div>
  
        <!-- FAQ -->
        <FaqEditor v-model="form.faqs" />
  
        <!-- Переключатель видимости -->
        <div class="field-group switch-group">
          <label>Показывать страницу на сайте</label>
          <label class="switch">
            <input type="checkbox" v-model="form.status" />
            <span class="slider-c round"></span>
          </label>
        </div>
  
        <div class="actions">
          <button @click="save" class="submit-btn">Сохранить изменения</button>
        </div>
      </div>
  
  
      </div>
      <div v-else>
        <p>Страница не найдена</p>
        <NuxtLink to="/admin">Вернуться к списку</NuxtLink>
      </div>
    </div>
</template>

<style scoped>
/* Только группировка полей — стили подключай глобально */
.field-group { margin-bottom: 24px; }
.actions { margin-top: 40px; display: flex; gap: 16px; }
.switch-group { display: flex; align-items: center; gap: 16px; }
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
.admin-label {
  color: #9c3f00;
  font-weight: 600;
}
.submit-btn {
    border-radius: 4px;
    transition: all .2s ease-in-out;
    font-weight: 500;
    border: none;
    outline: none;
    background-color: #007a00;
    color: white;
    padding: 6px 12px;
}
.submit-btn:hover {
  background-color: #01b801;
}
</style>