<!-- components/CtaPulseCircle.vue -->
<template>
  <div class="pulse-cta">
    <button 
      class="pulse-circle"
      aria-label="Связаться с нами"
      @click="toggleModal"
    >
      <Icon :icon="icon" class="pulse-icon" />
    </button>
  </div>
  <Modal v-if="modal" @close-modal="toggleModal" :payload="`Пульсирующая кнопка`" />
</template>

<script setup>
import { Icon } from '@iconify/vue'
import { ref, onMounted, onUnmounted } from 'vue'
import Modal from '../universal/Modal.vue'

defineProps({
  icon: {
    type: String,
    default: 'ph:phone-call-duotone'
  }
})

const modal = ref(false)

function toggleModal() {
  modal.value = !modal.value
}

const isDesktop = ref(true)
let rafId = null
let targetY = ref(0)      // куда должен стремиться круг
let currentY = ref(0)     // текущее положение (с лагом)
let prevScrollY = 0

const LAG_FACTOR_DOWN = 0.04   // маленькое значение = большая задержка при скролле вниз
const LAG_FACTOR_UP   = 0.18   // быстрее возвращается при скролле вверх
const MAX_LIFT = 120           // на сколько пикселей поднимается вверх (падение)

const updatePosition = () => {
  const scrollY = window.scrollY
  const directionDown = scrollY > prevScrollY

  // Целевое смещение: при скролле вниз — поднимаем вверх
  targetY.value = directionDown ? -MAX_LIFT : 0

  // Плавное приближение с разной скоростью в зависимости от направления
  const lag = directionDown ? LAG_FACTOR_DOWN : LAG_FACTOR_UP
  currentY.value += (targetY.value - currentY.value) * lag

  // Применяем transform
  const el = document.querySelector('.pulse-cta')
  if (el) {
    el.style.transform = `translateY(${currentY.value}px)`
  }

  prevScrollY = scrollY
  rafId = requestAnimationFrame(updatePosition)
}

const checkDevice = () => {
  isDesktop.value = window.innerWidth >= 1024
}

onMounted(() => {
  checkDevice()
  window.addEventListener('resize', checkDevice)

  if (isDesktop.value) {
    prevScrollY = window.scrollY
    updatePosition() // запускаем цикл анимации
  }
})

onUnmounted(() => {
  window.removeEventListener('resize', checkDevice)
  cancelAnimationFrame(rafId)
})
</script>

<style scoped>
.pulse-cta {
  position: fixed;
  bottom: 32px;
  right: 32px;
  z-index: 9999;
  pointer-events: auto;
  will-change: transform;           /* оптимизация для плавности */
  transition: opacity 0.5s ease;    /* на случай скрытия */
}

.pulse-circle {
  position: relative;
  border-radius: 50%;
  background: linear-gradient(135deg, #FF8839 0%, #fcb576 100%);
  box-shadow: 
    0 8px 32px #FF883940,
    0 0 0 0 #FF883970;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: pulse 2.4s infinite ease-in-out;
}

.pulse-circle:hover {
  transform: scale(1.14);
  box-shadow: 
    0 12px 48px #FF883980,
    0 0 0 14px #FF883940;
  animation: none;
}

@keyframes pulse {
  0%   { box-shadow: 0 8px 32px #FF883960, 0 0 0 0 #FF883970; }
  70%  { box-shadow: 0 8px 32px #FF883960, 0 0 0 28px #FF883910; }
  100% { box-shadow: 0 8px 32px #FF883960, 0 0 0 0 #FF883910; }
}

/* Скрываем на мобильных */
/* @media (max-width: 1023px) {
  .pulse-cta {
    display: none;
  }
} */
@media(min-width:760px) {
.pulse-circle {
  width: 72px;
  height: 72px;
}
.pulse-icon {
  font-size: 36px;
  color: white;
}
}
@media(max-width:759px) {
  .pulse-circle {
  width: 42px;
  height: 42px;
}
.pulse-icon {
  font-size: 21px;
  color: white;
}
}
</style>