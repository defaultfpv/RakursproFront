<script setup>
import LogoGrey from '../ui/LogoGrey.vue';
import RequestBtn from '../ui/RequestBtn.vue';
import { Icon } from '@iconify/vue';
import { ref } from 'vue';

const props = defineProps({
    isMobile: {
        type: Boolean,
        default: false
    }
})

const isOpened = ref(false)

    const hdrItems = [
        {
            title: 'Главная',
            link: '/'
        },
        
        {
            title: 'Фотосессии',
            link: '#photosets-ly'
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
            title: 'Вопрос-ответ',
            link: '#faq'
        },
    ]

function toggleMenu() {
    isOpened.value === true ? isOpened.value = false : isOpened.value = true
}
</script>
<template>
    <section class="header">
        <section class="big-ly flex sb aic">
            <LogoGrey />
            <nav class="header-links flex sb" v-if="!isMobile">
                <a v-for="jacor in hdrItems" :href="jacor.link" class="text caps ml16 fs14 f500 ">{{ jacor.title }}</a>
            </nav>
            <nav v-if="!isMobile">
                <RequestBtn :payload="`Шапка страницы`" />
            </nav>
            <div v-if="isMobile">
                <button class="off-btn all2s" @click="toggleMenu" v-if="!isOpened">
                    <Icon icon="stash:burger-classic" class="text s32" />
                </button>
                <button class="off-btn all2s" @click="toggleMenu" v-else>
                    <Icon icon="material-symbols:close-rounded" class="text s32" />
                </button>
            </div>
            <section v-if="isMobile && isOpened" class="burger-content fc sb">
                <section>
                    <nav class="fc">
                        <a v-for="jacor in hdrItems" :href="jacor.link" @click="toggleMenu" class="text caps ml16 mt16 fs14 f500">{{ jacor.title }}</a>
                    </nav>
                    <section class="mt24 ml16">
                        <RequestBtn />
                    </section>
                </section>
                <section class="fc mb16 ml16">
                    <nav class="fc">
                        <a class="text fs14-12" href="https://yandex.ru/maps/org/okhotny_ryad/1064113182/?indoorLevel=1&ll=37.614608%2C55.755804&z=17.07">г. Москва, метро Охотный ряд, ул. Строителей, д. 1</a>
                        <a class="text fs14-12 mt8" href="mailto:mail@mail.ru">mail@mail.ru</a>
                        <a class="text fs14-12 mt8" href="/">Реквизиты компании</a>
                    </nav>
                    <nav class="fc mt24 mb16">
                        <a class="text fs14-12" href="/">Согласие на обработку персональных данных</a>
                        <a class="text fs14-12 mt8" href="/">Пользовательское соглашение</a>
                        <a class="text fs14-12 mt8" href="/">Политика конфиденциальности</a>
                    </nav>
                </section>
            </section>
        </section>
    </section>
</template>
<style scoped>
.header {
    position: fixed;
    top: 0;
    width: 100%;
    background-color: var(--white);
    padding: 11px 0;
    z-index: 11;
    box-shadow: 0px 2px 15px 0px #0000001A;
}
.header-links {
    flex-grow: 1;
    margin-inline: 58px;
}

.burger-content {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100vw;
    height: calc(100vh - 46px);
    z-index: 1000;
    background-color: var(--white);
}
.header-links > a {
    transition: all .2s ease-in-out;
    padding-bottom: 2px;
    border-bottom: 1px solid transparent;
}
.header-links > a:hover {
    border-color: var(--text);
}
</style>