<script setup>
import { Icon } from '@iconify/vue';
import { ref } from 'vue';
import Modal from '../universal/Modal.vue';

    const hdrItems = [
        {
            title: 'Главная',
            link: '/'
        },
        {
            title: 'Фотосессии',
            link: '#photosets'
        },
        {
            title: 'Тарифы',
            link: '#tarifs'
        },
        {
            title: 'Как проходит съёмка',
            link: '#'
        },
        {
            title: 'Команда',
            link: '#team'
        },
        {
            title: 'Вопрос-ответ',
            link: '#faq'
        },
    ]

    const isModal = ref(false)
    function closeModal() {
        isModal.value = false
    }
    function openModal() {
        isModal.value = true
    }
</script>
<template>
    <section class="header">
        <section class="cont-ly flex sb aic">
            <NuxtLink to="/" class="flex aic">
                <Icon icon="proicons:camera" class="white s24" />
                <span class="white ml4 fs24-18 f500">Лого</span>
            </NuxtLink>
            <nav>
                <a v-for="jacor in hdrItems" :href="jacor.link" class="white ml16 fs14 f500">{{ jacor.title }}</a>
            </nav>
            <nav>
                <button class="alternate-btn pi6" @click="openModal">Оставить заявку</button>
            </nav>
        </section>
    </section>
    <teleport to='body' v-if="isModal">
        <Modal @close-modal="closeModal" />
    </teleport>
</template>
<style scoped>
.header {
    position: fixed;
    top: 0;
    width: 100%;
    background-color: var(--accent);
    padding: 19px 0;
    z-index: 11;
    border-bottom-left-radius: 12px;
    border-bottom-right-radius: 12px;
    box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
}

</style>