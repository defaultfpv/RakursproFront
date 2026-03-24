<!-- Editor.vue -->
<template>
  <div class="editor-wrapper" :class="wrapperClass">
    <!-- Тулбар -->
    <div v-if="showToolbar" ref="toolbarRef" class="ql-toolbar ql-snow editor-toolbar">

      

      <span class="ql-formats colors">
        <span
          v-for="color in colorPalette"
          :key="color.value"
          class="ql-color"
          :title="color.label"
          :data-value="color.value"
        ></span>
      </span>

      <span class="ql-formats">
        <!-- ← Новая кнопка изображения -->
        <button type="button" class="ql-image" title="Вставить изображение" @click="openImageUpload">
          <svg viewBox="0 0 18 18">
            <rect x="3" y="3" width="12" height="12" rx="2"></rect>
            <circle cx="6" cy="6" r="2"></circle>
            <polygon points="11,7 15,11 15,15 3,15 3,11"></polygon>
          </svg>
        </button>
      </span>
    </div>

    <!-- Сам редактор -->
    <div
      ref="editorRef"
      class="ql-container ql-snow editor-content"
      :class="{ 'has-error': error }"
      :style="{ minHeight: minHeight }"
    ></div>

    <div v-if="error" class="error-message">
      {{ error }}
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, computed } from 'vue'
import Quill from 'quill'
import 'quill/dist/quill.snow.css'
import { useFileUpload } from '~/composables/useFileUpload'
const { uploadFile } = useFileUpload()

// Продублировать цвета в стилях
const colorPalette = [
  { value: '#d3d3d3', label: 'Серый'   },
  { value: '#fb5e3d', label: 'Красный' },
  { value: '#46cf79', label: 'Зелёный' },
]

const props = defineProps({
  modelValue: {       // v-model в формате HTML
    type: String,
    default: ''
  },
  showToolbar: {
    type: Boolean,
    default: true
  },
  minHeight: {
    type: String,
    default: '120px'
  },
  placeholder: {
    type: String,
    default: 'Введите текст...'
  },
  error: {
    type: String,
    default: null
  },
  wrapperClass: {
    type: String,
    default: ''
  },
})

const emit = defineEmits(['update:modelValue'])

const editorRef = ref(null)
const toolbarRef = ref(null)
let quill = null

const config = useRuntimeConfig()

const imageInput = ref(null)

// Новый метод — открывает выбор файла
function openImageUpload() {
  if (!quill) return

  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'image/*'
  input.click()

  input.onchange = async () => {
    const file = input.files?.[0]
    if (!file) return

    const range = quill.getSelection(true) || { index: 0 }
    const index = range.index

    // Временный placeholder (можно заменить на свою иконку загрузки)
    quill.insertEmbed(index, 'image', 'https://via.placeholder.com/150?text=Загрузка...')
    quill.setSelection(index + 1)

    try {
      const serverPath = await uploadFile(file)
      const realUrl = config.public.fileUrl + serverPath

      // Заменяем placeholder на реальную картинку
      quill.deleteText(index, 1)
      quill.insertEmbed(index, 'image', realUrl)
      quill.setSelection(index + 1)
    } catch (err) {
      quill.deleteText(index, 1)
      alert('Ошибка загрузки изображения: ' + (err.message || 'Неизвестная ошибка'))
    }
  }
}

const quillOptions = {
  theme: 'snow',
  placeholder: props.placeholder,
  modules: {
    toolbar: {
      container: props.showToolbar ? toolbarRef.value : false,
      handlers: {
        link: function(value) {
          if (value) {
            const href = prompt('Введите URL:')
            if (href) this.quill.format('link', href)
          } else {
            this.quill.format('link', false)
          }
        }
      }
    },
    clipboard: {
      matchVisual: false
    }
  }
}

// ────────────────────────────────────────────────
// В onMounted заменить создание Quill на:
onMounted(() => {
  if (!editorRef.value) return

  quill = new Quill(editorRef.value, quillOptions)

  // Поддержка цветов (твой код остаётся)
  const colorSwatches = toolbarRef.value?.querySelectorAll('.colors span.ql-color') || []
  colorSwatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      const color = swatch.getAttribute('data-value')
      if (color) quill.format('color', color)
    })
  })

  // Активный цвет
  quill.on('selection-change', (range) => {
    if (range) {
      const format = quill.getFormat(range)
      const currentColor = format.color || '#000000'
      colorSwatches.forEach(s => {
        s.classList.toggle('ql-active', s.getAttribute('data-value') === currentColor)
      })
    }
  })

  // Начальное значение
  if (props.modelValue) {
    quill.root.innerHTML = props.modelValue
  }

  // Твой блокировщик paste/drop остаётся без изменений
  const blockInvalidPaste = (e) => {
    const hasImage = e.clipboardData?.types?.some(t => t.startsWith('image/'))
    const hasFile = e.clipboardData?.files?.length > 0
    if (hasImage || hasFile) {
      e.preventDefault()
      e.stopPropagation()
    }
  }

  editorRef.value.addEventListener('paste', blockInvalidPaste, true)
  editorRef.value.addEventListener('drop', (e) => {
    if (e.dataTransfer?.files?.length) {
      e.preventDefault()
      e.stopPropagation()
    }
  }, true)

  // Синхронизация v-model (твой код)
  quill.on('text-change', () => {
    let html = quill.root.innerHTML
      .replace(/<p><br><\/p>/g, '<p></p>')
      .trim()
    emit('update:modelValue', html === '<p></p>' ? '' : html)
  })

  const toolbar = quill.getModule('toolbar')
  
  toolbar.addHandler('image', () => {
    const input = document.createElement('input')
    input.setAttribute('type', 'file')
    input.setAttribute('accept', 'image/*')
    input.click()

    input.onchange = async () => {
      const file = input.files?.[0]
      if (!file) return

      const range = quill.getSelection(true) || { index: 0 }
      const index = range.index

      // Вставляем временный лоадер (опционально)
      quill.insertEmbed(index, 'image', '/loading.gif') // или любой placeholder
      quill.setSelection(index + 1)

      try {
        // Твой uploadFile из composable (как раньше)
        const serverPath = await uploadFile(file)
        const realUrl = config.public.fileUrl + serverPath

        // Удаляем лоадер и вставляем реальную картинку
        quill.deleteText(index, 1)
        quill.insertEmbed(index, 'image', realUrl)
        quill.setSelection(index + 1)
      } catch (err) {
        // Ошибка → удаляем лоадер и показываем уведомление
        quill.deleteText(index, 1)
        alert('Не удалось загрузить изображение: ' + (err.message || 'Ошибка'))
      }
    }
  })
})

onUnmounted(() => {
  if (quill) quill = null
})

watch(() => props.modelValue, (newHtml) => {
  if (!quill) return
  const current = quill.root.innerHTML
  if (newHtml !== current && newHtml !== current.replace(/<p><br><\/p>/g, '<p></p>')) {
    quill.root.innerHTML = newHtml || ''
  }
}, { immediate: true })
</script>

<style scoped>
.colors span.ql-color[data-value="#d3d3d3"] { background-color: #d3d3d3; }
.colors span.ql-color[data-value="#fb5e3d"] { background-color: #fb5e3d; }
.colors span.ql-color[data-value="#46cf79"] { background-color: #46cf79; }
.editor-wrapper {
  position: relative;
  width: 100%;
}

.editor-toolbar {
  border: 1px solid #d1d5db;
  border-bottom: none;
  background: #f9fafb;
  padding: 8px 12px;
  border-radius: 6px 6px 0 0;
}

.editor-content {
  border: 1px solid #d1d5db;
  border-radius: 0 0 6px 6px;
  min-height: 120px;
  background: white;
  padding: 12px;
  font-size: 15px;
  line-height: 1.5;
}

.editor-content:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.has-error .editor-content {
  border-color: #ef4444;
}

.error-message {
  color: #ef4444;
  font-size: 0.875rem;
  margin-top: 6px;
}

/* Цветные кружки */
.colors span.ql-color {
  display: inline-block;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid white;
  box-shadow: 0 0 0 1px #d1d5db;
  margin: 0 4px;
  cursor: pointer;
  vertical-align: middle;
}

.colors span.ql-color:hover {
  box-shadow: 0 0 0 2px #3b82f6;
}

/* Убираем ненужные элементы тулбара, если они появятся */
.ql-toolbar .ql-picker {
  display: none; /* скрываем ненужные pickers */
}

.ql-editor img,
.ql-editor video,
.ql-editor iframe {
  display: none !important; /* на всякий случай */
}
.ql-header {
  width: 100px;
}

</style>