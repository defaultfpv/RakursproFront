<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { Icon } from '@iconify/vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: '(XXX) XXX-XX-XX'
  },
  error: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue'])

const displayValue = ref('')
const cleanValue = ref(props.modelValue.replace(/\D/g, '').slice(0, 10))
const localShake = ref(false)

const inputRef = ref(null)

const charCount = computed(() => {
  return `${cleanValue.value.length} / 10`
})

const errorClass = computed(() => ({
  'input-invalid': props.error || localShake.value
}))

// Синхронизация из родителя
watch(() => props.modelValue, (newVal) => {
  cleanValue.value = newVal.replace(/\D/g, '').slice(0, 10)
  displayValue.value = formatMask(cleanValue.value)
})

// В onInput — исправляем ограничение
const onInput = (e) => {
  // Берём только цифры из ввода
  let inputDigits = e.target.value.replace(/\D/g, '')

  // Лимит 10 цифр — берём ровно 10, если больше
  if (inputDigits.length > 10) {
    inputDigits = inputDigits.slice(0, 10)
    localShake.value = true
    setTimeout(() => localShake.value = false, 400)
  }

  cleanValue.value = inputDigits
  displayValue.value = formatMask(inputDigits)
  emit('update:modelValue', inputDigits)
}

// В formatMask — убираем лишнее ограничение, пусть форматирует все 10
const formatMask = (digits) => {
  if (!digits) return ''

  let formatted = ''

  // (999) — первые 3
  if (digits.length > 0) formatted += '(' + digits.slice(0, 3)
  // ) XXX — следующие 3
  if (digits.length > 3) formatted += ') ' + digits.slice(3, 6)
  // - XX — следующие 2
  if (digits.length > 6) formatted += '-' + digits.slice(6, 8)
  // - XX — последние 2
  if (digits.length > 8) formatted += '-' + digits.slice(8, 10)

  return formatted
}

const onFocus = () => {
  nextTick(() => {
    if (inputRef.value) {
      inputRef.value.setSelectionRange(0, 0)
    }
  })
}

const onKeyDown = (e) => {
  // Только цифры и управляющие клавиши
  // Разрешаем Ctrl+V / Cmd+V (вставка)
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v') {
    return; // пропускаем, вставка обработается в @paste
  }

  // Разрешаем только цифры и управляющие клавиши
  if (!/[0-9]/.test(e.key) && 
      !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Home', 'End'].includes(e.key)) {
    e.preventDefault();
  }
}

// Добавь в <script setup>

// Функция парсинга вставленного текста — максимально надёжная
const parsePastedText = (text) => {
  if (!text) return ''

  text = text.trim()

  // Убираем всё, что не + и не цифры
  let cleaned = text.replace(/[^+0-9]/g, '')

  // Если есть +, берём всё после первого +
  const plusIndex = cleaned.indexOf('+')
  if (plusIndex !== -1) {
    cleaned = cleaned.slice(plusIndex + 1)
  }

  // Убираем ведущие 7 или 8 после +
  if (cleaned.startsWith('7') || cleaned.startsWith('8')) {
    cleaned = cleaned.slice(1)
  }

  // Берём первые 10 цифр
  return cleaned.replace(/\D/g, '').slice(0, 10)
}

// Событие вставки — перехватываем Ctrl+V / правый клик → Вставить
const onPaste = async (e) => {
  e.preventDefault()

  let pastedText = ''

  // Пробуем clipboard API
  try {
    pastedText = (e.clipboardData || window.clipboardData).getData('text')
  } catch (err) {
    console.warn('Clipboard access denied, falling back')
  }

  // Если не получилось — используем fallback
  if (!pastedText) {
    try {
      pastedText = await navigator.clipboard.readText()
    } catch (err) {
      console.warn('Clipboard read failed', err)
      return
    }
  }

  // Парсим
  const parsedDigits = parsePastedText(pastedText)

  // Обновляем
  cleanValue.value = parsedDigits
  displayValue.value = formatMask(parsedDigits)
  emit('update:modelValue', parsedDigits)

  // Курсор в конец
  nextTick(() => {
    if (inputRef.value) {
      const len = displayValue.value.length
      inputRef.value.focus()
      inputRef.value.setSelectionRange(len, len)
    }
  })
}
</script>

<template>
  <div class="phone-input-wrapper flex aic" >
    <span class="phone-prefix flex aic">
      <Icon icon="twemoji:flag-russia" class="s24" />
      <span class="ml4">
        +7
      </span>
    </span>
    <input
      ref="inputRef"
      :value="displayValue"
      :placeholder="placeholder"
      :class="[
        'phone-input',
        errorClass,
        { 'shake': localShake }
      ]"
      @input="onInput"
      @focus="onFocus"
      @keydown="onKeyDown"
      @paste="onPaste"
      autocomplete="off"
      inputmode="tel"
      maxlength="16"
    />

    <div class="char-counter">
      {{ charCount }}
    </div>
  </div>
</template>

<style scoped>
.phone-input-wrapper {
  position: relative;
  width: 100%;
  max-width: 420px;
}

.phone-prefix {
  padding: 12px 8px;
  border-right: none;
  border-radius: 8px 0 0 8px;
  color: var(--text);
  font-size: 16px;
  font-family: monospace;
  white-space: nowrap;
}

.phone-input {
  flex: 1;
  padding: 12px 40px 12px 8px;
  background: var(--grey-4);
  font-size: 16px;
  line-height: 1.5;
  transition: all 0.25s ease;
  box-sizing: border-box;
  outline: none;
  font-family: monospace;
  border: none !important;
}

.phone-input:focus {
  box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.15);
}

/* Ошибка + шейк */
.input-invalid {
  animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
}

.shake {
  animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
}

@keyframes shake {
  10%,90% { transform: translate3d(-1px,0,0); }
  20%,80% { transform: translate3d(2px,0,0); }
  30%,50%,70% { transform: translate3d(-4px,0,0); }
  40%,60% { transform: translate3d(4px,0,0); }
}

/* Счётчик */
.char-counter {
  position: absolute;
  bottom: 8px;
  right: 12px;
  font-size: 12px;
  color: var(--grey-4);
  pointer-events: none;
}
</style>