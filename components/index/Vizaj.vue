<script setup>
const uses = [
    {
        url1: '/root_photos/vizaj.jpg',
        url2: '/root_photos/makeup-1.jpg',
        h: 'Макияж и укладка. Полный образ в нашей студии для любого повода',
        art: 'Ищете опытного визажиста, который поможет вам выглядеть безупречно? Добро пожаловать в нашу студию макияжа. Мы — команда профессионалов, влюбленных в свое дело, и мы знаем, как подчеркнуть вашу уникальную красоту для любого повода.',
        price: '9.990 ₽'
    },
    {
        url1: '/root_photos/vizaj-2.webp',
        url2: '/root_photos/makeup-2.jpg',
        h: ' Обучение «Макияж для себя»',
        art: 'Индивидуальные уроки макияжа, где вы научитесь подбирать тон, корректировать черты лица и создавать безупречный образ для повседневной жизни. Никакой лишней теории — только практика на себе под руководством визажиста.',
        price: '39.990 ₽'
    },
]
</script>
<template>
    <section class="cont-ly">
        <h5 class="hdrs tc">Работы визажистов</h5>
        <div v-for="item in uses" class="vizaj-for-item">
            <section>
                <div class="flex vizaj-img-container">
                    <img :src="item.url1" alt="Визаж">
                    <img :src="item.url1" alt="Визаж">
                    <img :src="item.url1" alt="Визаж">
                    <img :src="item.url1" alt="Визаж">
                    <img :src="item.url1" alt="Визаж">
                    <img :src="item.url1" alt="Визаж">
                </div>
            </section>
            <section class="fc vizaj-offers mt16">
                <div class="flex">
                    <div class="red image-container">
                        <img :src="item.url2" alt="ss">
                    </div>
                    <section class="vizaj-content">
                        <h5 class="fs21 red f500 mr8">{{ item.h }}</h5>
                        <article class="fs14">{{ item.art }}</article>
                        <div class="vizaj-cta flex aic">
                            <span class="fs24">{{ item.price }}</span>
                            <button class="ml12 alternate-btn pi6 ml16">Записаться</button>
                        </div>
                    </section>
                </div>
            </section>
        </div>
    </section>
</template>
<style scoped>
    .image-container {
        position: relative;
        width: 900px;  /* пример ширины */
        height: 300px;/* пример высоты */
        overflow: hidden;
        border-radius: 8px 60px 30px 12px;
        border-right: none;
        box-sizing: border-box;
    }
    .image-container img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }
    .vizaj-img-container {
        gap: 10px;
        justify-content: flex-start;
        width: 100%;
    }
    .vizaj-img-container > img {
        flex: 1 0 16%;
        max-width: 16%;
        height: auto;
        box-sizing: border-box;
        border-radius: 12px;
    }
    .vizaj-offers {
        width: 820px;
        margin-inline: auto;
    }
    .vizaj-offers > div {
        flex: 0 46%;
        border: 1px solid var(--grey-4);
        overflow: hidden;
        border-radius: 12px;
    }
    .vizaj-content {
        display: flex;
        flex-direction: column;
        align-items: end;
        margin-left: 32px;
    }
    .vizaj-cta {
        margin-top: auto;
        margin-bottom: 12px;
        margin-right: 12px;
    }
    .vizaj-for-item {
        margin-bottom: 32px;
    }
</style>