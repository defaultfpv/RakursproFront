<script setup>
import { Icon } from '@iconify/vue'
import Modal from '../universal/Modal.vue'
import { ref } from 'vue'

const props = defineProps({
  payload: {
    type: String,
    default: ''
  }
})

const modal = ref(false)

function toggleModal() {
  modal.value = !modal.value
}
</script>

<template>
  <button class="request-btn" @click="toggleModal">
    <span class="btn-text">Оставить заявку</span>
    <aside class="req-round-arrow">
      <Icon icon="line-md:arrow-right" class="s18" />
    </aside>
  </button>

  <Modal v-if="modal" @close-modal="toggleModal" :payload="payload" />
</template>

<style scoped>
.request-btn {
  position: relative;
  display: flex;
  align-items: center;
  width: 218px;
  height: 55px;
  border-radius: 50px;
  border: none;
  background-color: var(--alternate);
  cursor: pointer;
  overflow: hidden;
  transition: background-color 0.5s ease;
}

.btn-text {
  position: absolute;
  left: 24px;
  top: 50%;
  transform: translateY(-50%);
  text-transform: uppercase;
  font-size: 14px;
  color: var(--text);
  white-space: nowrap;
  opacity: 1;
  transition: left 0.48s cubic-bezier(0.34, 1.56, 0.64, 1);
  pointer-events: none; /* чтобы не мешал кликам по кнопке */
}

.req-round-arrow {
  position: absolute;
  top: 50%;
  right: 4px;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background-color: var(--alternate-dark);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: right 0.48s cubic-bezier(0.34, 1.56, 0.64, 1),
              transform 0.48s cubic-bezier(0.34, 1.56, 0.64, 1),
              box-shadow 0.48s ease;
}

.request-btn:hover .btn-text {
  left: calc(100% - 152px); /* текст уезжает вправо, почти к правому краю */
}

.request-btn:hover .req-round-arrow {
  right: calc(100% - 52px); /* круг уезжает влево */
  transform: translateY(-50%) scale(1.1);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
}

/* лёгкое выдвижение стрелки при ховере */
.request-btn:hover .req-round-arrow .iconify {
  transform: translateX(3px);
}

/* опционально: чуть увеличить кнопку при ховере */
.request-btn:hover {
  transform: scale(1.02);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
}
</style>