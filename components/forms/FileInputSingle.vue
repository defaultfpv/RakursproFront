<template>
  <div class="file-single">
    <input
      type="file"
      accept="image/*"
      @change="handleFileChange"
      hidden
      ref="fileInput"
    />
    <button 
      type="button" 
      class="upload-btn" 
      @click="$refs.fileInput.click()"
      :disabled="uploading"
    >
      <Icon name="i-heroicons-cloud-arrow-up" class="w-5 h-5" />
      {{ uploading ? 'Загрузка...' : (modelValue?.url ? 'Заменить баннер' : 'Загрузить баннер') }}
    </button>

    <div v-if="modelValue?.url" class="current-preview mt-3">
      <img :src="modelValue.url" alt="Баннер" class="admin-banner-img" />
      <input 
        v-model="modelValue.alt" 
        placeholder="Alt-текст для баннера" 
        class="admin-banner-alt" 
      />
    </div>

    <p v-if="error" class="red mt-2 text-sm">{{ error }}</p>
  </div>
</template>

<script setup>
import { Icon } from '@iconify/vue'
const { uploadFile } = useFileUpload()

const config = useRuntimeConfig()

const props = defineProps({
  modelValue: { type: [Object, null], default: null }
})

const emit = defineEmits(['update:modelValue'])

const fileInput = ref(null)
const uploading = ref(false)
const error = ref('')

async function handleFileChange(e) {
  const file = e.target.files?.[0]
  if (!file) return

  uploading.value = true
  error.value = ''

  try {
    // Показываем временный превью сразу
    const tempUrl = URL.createObjectURL(file)
    emit('update:modelValue', {
      url: tempUrl,
      alt: file.name || 'Баннер'
    })

    // Загружаем на сервер
    const serverPath = await uploadFile(file)
    

    // Заменяем временный URL на реальный
    emit('update:modelValue', {
      url: config.public.fileUrl + serverPath,
      alt: file.name || 'Баннер'
    })
  } catch (err) {
    error.value = err.message || 'Не удалось загрузить баннер'
    // Можно откатить к предыдущему значению, если нужно
  } finally {
    uploading.value = false
  }
}
</script>
<style scoped>
.current-preview, .file-single {
  position: relative;
  width: 220px;
  height: 200px;
  overflow: hidden;
}
.admin-banner-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.admin-banner-alt {
  position: absolute;
  top: 12px;
  left: 10px;
  background-color: #00000080;
  color: #fff;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  z-index: 10;
  transition: all .3s ease-in-out;
  outline: none;
}
.admin-banner-alt:hover {
  background-color: #FFFFFF80;
}
.upload-btn {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: #00000080;
  color: #fff;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  z-index: 10;
  transition: all .3s ease-in-out;
  width: 200px;
}
.upload-btn:hover {
  background-color: #FFFFFF80;
}
</style>