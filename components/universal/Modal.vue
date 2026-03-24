<script setup>
import { reactive, ref } from 'vue';
import { isStringLengthBetween } from '~/validators/simple';
import PhoneInput from '../forms/PhoneInput.vue';

const props = defineProps({
  payload: {
    type: String,
    default: ''
  }
})

const loka = {
  title: document.getElementsByTagName('title')[0].innerHTML || 'Не определено',
  url: window.location.href
}
const emits = defineEmits(['close-modal'])

function closeModal() {
    emits('close-modal')
}

function stopProp(ev) {
    ev.stopPropagation();
}

const userData = reactive({
    name: '',
    phone: '',
})

const config = useRuntimeConfig()
const token = useCookie('auth_token')

const submitForm = async () => {
    // Проверяем длину name, например от 2 до 30 символов
  if (!isStringLengthBetween(userData.name, 2, 30)) {
    alert('Поле "Имя" должно содержать от 2 до 30 символов')
    return
  }
  if (!isStringLengthBetween(userData.phone, 6, 20)) {
    alert('Поле "Телефон" должно содержать от 6 до 20 символов')
    return
  }
  try {
    await $fetch(`${config.public.apiUrl}/email/send`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json'
      },
      body: {
        name: userData.name,
        phone: `7${userData.phone}`,
        comment: `Заявка со страницы: ${loka.title}  Элемент: ${props.payload} Ссылка: ${loka.url}`
      }
    })
    closeModal()
    alert(`Спасибо, ${userData.name}! Ваша заявка принята.`)
    userData.name = ''
    userData.phone = ''

  } catch (error) {
    console.error('Ошибка отправки заявки:', error)
  }
}

const submitError = ref(false)

</script>

<template>
    <div class="modal-overlay" @click="closeModal">
        <div class="modal-content fc ais" @click="stopProp">
            <h4 class="fs24 mt0">Оставить заявку</h4>
            <div class="fc">
              <PhoneInput
                v-model="userData.phone"
                :error="submitError" 
              />
              <input type="text" placeholder="Имя" class="i-text mt8 i320" v-model="userData.name">
            </div>
            <span class="fs12 mt12 i320">Нажимая "Продлжить" вы подтверждаете своё согласие с <a href="/">Политикой конфидекциальности</a></span>
            <button class="accent-btn mt12 i320" @click="submitForm">Отправить</button>
        </div>
    </div>
</template>