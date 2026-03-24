<script setup>
import LogoWhite from '../ui/LogoWhite.vue';
</script>
<template>
    <footer>
        <section class="cont-ly fc">
            <section class="flex relative flex-mob-col">
                <aside class="footer-nakleika"></aside>
                <nav class="fc">
                    <a class="white all2s hover-accent fs14-12" href="https://yandex.ru/maps/org/okhotny_ryad/1064113182/?indoorLevel=1&ll=37.614608%2C55.755804&z=17.07">г. Москва, метро Охотный ряд, ул. Строителей, д. 1</a>
                    <a class="white all2s hover-accent fs14-12 mt8" href="mailto:eburdenkova@yandex.ru">eburdenkova@yandex.ru</a>
                    <a class="white all2s hover-accent fs14-12 mt8" href="/">Реквизиты компании</a>
                </nav>
                <nav class="fc ml24 qz453458763">
                    <a class="white all2s hover-accent fs14-12" href="/">Согласие на обработку персональных данных</a>
                    <a class="white all2s hover-accent fs14-12 mt8" href="/">Пользовательское соглашение</a>
                    <a class="white all2s hover-accent fs14-12 mt8" href="/">Политика конфиденциальности</a>
                </nav>
            </section>
            <section class="mt42">
                <nuxt-link to="/">
                    <LogoWhite />
                </nuxt-link>
            </section>
        </section>
    </footer>
</template>
<style>
footer {
    background-color: var(--text);
}
@media(min-width:760px) {
    .footer-nakleika {
        position: absolute;
        top: -300px;
        right: 0;
        width: 400px;
        height: 400px;
        background-image: url('/public/root_photos/Group 2087330758.png');
        background-size: contain;
        background-position: center;
        background-repeat: no-repeat
    }
    footer {
        padding: 112px 0 62px 0;
    }
}
@media(max-width:759px) {
    .footer-nakleika {
        display: none;
    }
    footer {
        padding: 42px 0 12px 0;
    }
    .qz453458763 {
        margin-left: 0;
        margin-top: 24px;
    }
}
</style>