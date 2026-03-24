<template>
  <div class="gallery-slots">
    <div
      v-for="index in 6"
      :key="index"
      class="gallery-slot relative border-2 border-dashed rounded-lg overflow-hidden bg-gray-50 min-h-[140px]"
      :class="{ 'border-green-400 bg-green-50/30': slots[index - 1]?.url }"
    >
      <!-- Фото загружено -->
      <template v-if="slots[index - 1]?.url">
        <img
          :src="slots[index - 1].url"
          :alt="slots[index - 1].alt || 'Фото галереи'"
          class="w-full h-32 object-cover"
        />
        <button
          type="button"
          @click="remove(index - 1)"
          class="remove-slot-btn"
          :disabled="uploading"
          title="Удалить фото"
        >
          ×
        </button>
        <input
          v-model="slots[index - 1].alt"
          placeholder="Alt-текст..."
          class="admin-alt-input"
          :disabled="uploading"
        />
        <button
          type="button"
          @click="triggerUpload(index - 1)"
          class="change-slot-btn"
          :disabled="uploading"
        >
          Заменить фото
        </button>
      </template>

      <!-- Пустой слот -->
      <template v-else>
        <div class="absolute inset-0 flex flex-col items-center justify-center text-gray-400 text-sm pointer-events-none">
          <Icon name="i-heroicons-photo" class="w-10 h-10 mb-2 opacity-60" />
          <span>Фото {{ index }}</span>
        </div>
        <button
          type="button"
          @click="triggerUpload(index - 1)"
          class="upload-slot-btn absolute inset-0 z-10"
          :disabled="uploading"
        >
          Загрузить
        </button>
      </template>

      <input
        type="file"
        accept="image/*"
        hidden
        :ref="el => { if (el) fileInputs[index - 1] = el }"
        @change="handleFileChange($event, index - 1)"
      />
    </div>
  </div>

  <p v-if="error">{{ error }}</p>
  <p v-if="uploading">Загрузка фото...</p>
</template>

<script setup>
import { Icon } from '@iconify/vue'
const { uploadFile } = useFileUpload()
const config = useRuntimeConfig()

const props = defineProps({
  modelValue: { type: Array, default: () => [] }
})

const emit = defineEmits(['update:modelValue'])

const uploading = ref(false)
const error = ref('')
const fileInputs = ref(Array(6).fill(null)) // фиксированные 6 ref

// Фиксированный массив длиной 6 (с null в пустых местах)
const slots = computed(() => {
  const arr = new Array(6).fill(null)
  // Заполняем только существующими значениями, не сдвигая
  props.modelValue.forEach((img, i) => {
    if (i < 6 && img) arr[i] = { ...img }
  })
  return arr
})

function triggerUpload(slotIndex) {
  if (uploading.value) return
  fileInputs.value[slotIndex]?.click()
}

async function handleFileChange(e, slotIndex) {
  const file = e.target.files?.[0]
  if (!file) return

  uploading.value = true
  error.value = ''

  try {
    // НЕ эмитируем временный blob наверх — показываем превью только локально
    const tempUrl = URL.createObjectURL(file)

    // Локально обновляем слот для превью (только визуально)
    const localUpdated = slots.value.map((img, i) => 
      i === slotIndex ? { url: tempUrl, alt: file.name || `Фото ${slotIndex + 1}` } : (img ? { ...img } : null)
    )
    // Но НЕ emit — чтобы в form.galleryImages не попал blob

    // Загружаем
    const serverPath = await uploadFile(file)
    const realUrl = config.public.fileUrl + serverPath

    // Только теперь обновляем модель
    const updated = new Array(6).fill(null)
    slots.value.forEach((img, i) => {
      updated[i] = (i === slotIndex 
        ? { url: realUrl, alt: file.name || `Фото ${slotIndex + 1}` } 
        : (img ? { ...img } : null)
      )
    })

    emit('update:modelValue', updated)
  } catch (err) {
    error.value = err.message || 'Не удалось загрузить фото'
  } finally {
    uploading.value = false
    e.target.value = ''
  }
}

function remove(slotIndex) {
  // Создаём копию с null на месте удалённого
  const updated = new Array(6).fill(null)
  slots.value.forEach((img, i) => {
    if (i !== slotIndex && img) {
      updated[i] = { ...img }
    }
  })
  emit('update:modelValue', updated)
}
</script>
<style scoped>
.gallery-slot {
  position: relative;
  width: 220px;
  height: 220px;
  overflow: hidden;
}

.gallery-slot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.change-slot-btn {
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
.change-slot-btn:hover {
  background-color: #FFFFFF80;
}
.remove-slot-btn {
  position: absolute;
  top: 0px;
  right: 0px;
  background-color: #00000080;
  color: red;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  z-index: 10;
  font-size: 24px;
  font-weight: 700;
  transition: all .3s ease-in-out;
}
.remove-slot-btn:hover {
  background-color: #FFFFFF80;
}

.admin-alt-input {
  position: absolute;
  top: 12px;
  left: 12px;
  background-color: #00000080;
  color: #fff;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  z-index: 10;
  transition: all .3s ease-in-out;
  border: none;
  outline: none;
}
.admin-alt-input:hover {
  background-color: #FFFFFF80;
}
.gallery-slots {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  width: 760px;
}
</style>