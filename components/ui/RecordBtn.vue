<script setup>
import { Icon } from '@iconify/vue';
import { computed } from 'vue';
import { ref } from 'vue';
import Modal from '../universal/Modal.vue';

const props = defineProps({
    active: {
        type: Boolean,
        default: false
    },
    payload: {
        type: String,
        default: ''
    }
})

const modal = ref(false)

function toggleModal() {
    modal.value = !modal.value
}

const classesWithProps = computed(() => {
    if(!props.active) {
        return {
            span: 'white',
            icon: 'white',
            bg: 'bg-accent',
            round: 'bg-accent-light'
        }
    }
    return {
        span: 'text',
        icon: 'text',
        bg: 'bg-alternate',
        round: 'bg-alternate-dark'
    }
})

</script>
<template>
    <button class="record-btn" :class="classesWithProps.bg" @click="toggleModal">
        <span class="fs14-12" :class="classesWithProps.span">Записаться</span>
        <aside class="round-arrow" :class="classesWithProps.round">
            <Icon icon="line-md:arrow-right"  class="s18" :class="classesWithProps.icon" />
        </aside>
    </button>
    <Modal v-if="modal" @close-modal="toggleModal" :payload="payload" />
</template>
<style scoped>
.record-btn {
    position: relative;
    display: flex;
    align-items: center;
    border: none;
    cursor: pointer;
    transition: all .2s ease-in-out;
}
.record-btn > span {
    text-transform: uppercase;
}
.round-arrow {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 50%;
    right: 2px;
    transform: translateY(-50%);
    border-radius: 50%;
    color: white;
    cursor: pointer;
}
.record-btn:hover {
    background-color: var(--accent-light);
}
@media(min-width:760px) {
.record-btn {
    width: 180px;
    height: 55px;
    border-radius: 50px;
}
.record-btn > span {
    margin-left: 10px;
}
.round-arrow {
    height: 48px;
    width: 48px;
}
}
@media(max-width:759px) {
.record-btn {
    width: 132px;
    height: 40px;
    border-radius: 40px;
}
.record-btn > span {
    margin-left: 6px;
}
.round-arrow {
    height: 32px;
    width: 32px;
}
}
</style>