<template>
  <div class="tariffs-editor">
    <label class="admin-label">Тарифы (3)</label>
    <div class="flex mt12">
      <div v-for="(tariff, i) in localTariffs" :key="i" class="tariff-item fc ais mr16">
        <div>
          <input v-model="tariff.name" class="admin-input" placeholder="Название тарифа" required />
        </div>
        <div class="mt4 mb12">
          <input v-model.number="tariff.price" class="admin-input" type="number" placeholder="Цена" required />
        </div>
  
        <div class="tariff-list fc ais">
          <div 
            v-for="(item, j) in tariff.tariff_list"
            :key="j"
            class="flex mt3"
          >
            <input v-model="item.title" placeholder="Заголовок пункта" class="admin-input" />
            <input v-model="item.description" placeholder="Описание" class="admin-input ml4" />
            <button type="button" @click="removeItem(i, j)" class="admin-close-btn ml4">×</button>
          </div>
          <button type="button" @click="addItem(i)" class="admin-add-btn mt4">+ пункт</button>
        </div>
  
        <button type="button" class="admin-close-btn p4-8 mt12" @click="removeTariff(i)">Удалить тариф</button>
      </div>
    </div>

    <button type="button" @click="addTariff" class="p4-8 admin-add-btn mt16">+ Добавить тариф</button>
  </div>
</template>

<script setup>
const props = defineProps({ modelValue: { type: Array, default: () => [] } })
const emit = defineEmits(['update:modelValue'])

const localTariffs = ref([...props.modelValue])

// При любом изменении внутри — эмитируем новый массив наверх
watch(localTariffs, (newVal) => {
  emit('update:modelValue', [...newVal])   // всегда новый массив!
}, { deep: true })

function addTariff() {
  localTariffs.value.push({
    name: 'Новый тариф',
    price: '0',
    tariff_list: []
  })
}

function removeTariff(index) {
  localTariffs.value.splice(index, 1)
}

function addItem(tariffIndex) {
  localTariffs.value[tariffIndex].tariff_list.push({
    title: '',
    description: ''
  })
}

function removeItem(tariffIndex, itemIndex) {
  localTariffs.value[tariffIndex].tariff_list.splice(itemIndex, 1)
}
</script>
<style>
.admin-label {
  color: #9c3f00;
  font-weight: 600;
}
.admin-input {
  background-color: #d9d9d9;
  border: none;
  outline: none;
  padding: 4px 6px;
  border-radius: 3px;
}
.admin-close-btn {
  background-color: #9b0000;
  border-radius: 3px;
  border: none;
  outline: none;
  color: white;
  transition: all .2s ease-in-out;
}
.admin-add-btn {
  background-color: #298101;
  border-radius: 3px;
  border: none;
  outline: none;
  color: white;
  transition: all .2s ease-in-out;
}
.admin-close-btn:hover {
  background-color: #ff0202;
}
.admin-add-btn:hover {
  background-color: #74eb3d;
}
</style>