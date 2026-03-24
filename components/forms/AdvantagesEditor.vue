<template>
  <div>
    <label class="admin-label">Преимущества (4)</label>
    <div class="flex mt12">
      <div v-for="(adv, i) in localAdvantages" :key="i" class="fc ais mr16">
        <input v-model="adv.title" placeholder="Название преимущества" class="admin-input" />
        <textarea v-model="adv.description" placeholder="Описание" rows="2" class="form-textarea i320"></textarea>
        <button @click="remove(i)" style="align-self: center;" class="admin-close-btn mt4">×</button>
      </div>
    </div>
    <button type="button" class="admin-add-btn mt16" @click="addAdvantage">+ Добавить</button>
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

const localAdvantages = ref([])

// 1. При изменении props — делаем независимую копию
watch(
  () => props.modelValue,
  (newVal) => {
    localAdvantages.value = newVal.map(item => ({ ...item })) // глубокая копия каждого объекта
  },
  { immediate: true, deep: true }
)

// 2. При любом изменении внутри — эмитим новый массив
watch(
  localAdvantages,
  (newVal) => {
    emit('update:modelValue', newVal.map(item => ({ ...item })))
  },
  { deep: true }
)

function addAdvantage() {
  localAdvantages.value.push({ title: '',description: '' })
}

function remove(index) {
  localAdvantages.value.splice(index, 1)
}
</script>

<style scoped>
.admin-label {
  color: #9c3f00;
  font-weight: 600;
}
.form-textarea {
  background-color: antiquewhite;
  margin-top: 4px;
}

</style>