<template>
  <div class="faq-editor">
    <label class="admin-label">Часто задаваемые вопросы (FAQ)</label>

    <div
      v-for="(faq, index) in localFaqs"
      :key="index"
      class="faq-item mt4"
    >
      <div class="flex">
        <div>
          <input
            v-model="faq.question"
            placeholder="Вопрос"
            class="admin-input i320 mb2"
          />
        </div>
        <button
          type="button"
          @click="removeFaq(index)"
          class="admin-close-btn"
          title="Удалить вопрос"
        >
          ×
        </button>
      </div>

      <textarea
        v-model="faq.answer"
        placeholder="Ответ..."
        rows="3"
        class="form-textarea i620"
      ></textarea>
    </div>

    <button
      type="button"
      @click="addFaq"
      class="admin-add-btn"
    >
      + Добавить новый вопрос
    </button>

    <div v-if="localFaqs.length === 0">
      Пока вопросов нет
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:modelValue'])

const localFaqs = ref([])

// 1. Синхронизируем local → props только когда props изменился извне
//    (не от нашего emit)
watch(
  () => props.modelValue,
  (newVal) => {
    // Простая проверка на реальное отличие, чтобы избежать лишних перезаписей
    if (JSON.stringify(newVal) !== JSON.stringify(localFaqs.value)) {
      localFaqs.value = newVal.map(faq => ({ ...faq })) // глубокая копия
    }
  },
  { immediate: true }
)

// 2. Когда меняется local (ввод, добавление, удаление) — эмитируем наверх
//    Но БЕЗ deep: true в этом watch — Vue сам отследит изменения внутри
watch(
  localFaqs,
  () => {
    emit('update:modelValue', localFaqs.value.map(faq => ({ ...faq })))
  },
  { deep: true }
)

function addFaq() {
  localFaqs.value.push({ question: '', answer: '' })
}

function removeFaq(index) {
  localFaqs.value.splice(index, 1)
}
</script>
<style scoped>
.form-textarea {
  background-color: antiquewhite;
  margin-top: 4px;
}
</style>