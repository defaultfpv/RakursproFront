<script setup>
import RecordBtn from '../ui/RecordBtn.vue';

const makeupItems = [
    {
        img: '/root_photos/learning/1.png',
        h: 'Макияж и укладка',
        sign: 'Полный образ в нашей студии для любого повода',
        text: 'Ищете опытного визажиста, который поможет вам выглядеть безупречно? Добро пожаловать в нашу студию макияжа. Мы — команда профессионалов, влюбленных в свое дело, и мы знаем, как подчеркнуть вашу уникальную красоту для любого повода.',
        link: '/beauty/makeup',
        price: '9.990 ₽'
    },
    {
        img: '/root_photos/learning/1.png',
        h: 'Обучение «Макияж для себя»',
        sign: 'Индивидуальные уроки макияжа',
        text: 'Вы научитесь подбирать тон, корректировать черты лица и создавать безупречный образ для повседневной жизни. Никакой лишней теории — только практика на себе под руководством визажиста',
        link: '/beauty/makeup-learn',
        price: '39 990 ₽'
    },
]
</script>
<template>
    <section class="fc cont-ly mt90 makeup-items-container">
        <nuxt-link v-for="mi in makeupItems" :to="mi.link">
            <section class="text flex makeup-item">
                <section class="makeup-img-ly">
                    <img :src="mi.img" :alt="mi.h">
                </section>
                <section class="makeup-item-info fc">
                    <h3 class="mt0 fs32-21 caps f400">{{ mi.h }}</h3>
                    <h4 class="fs24-16 f400">{{ mi.sign }}</h4>
                    <p class="fs16-12">{{ mi.text }}</p>
                    <div class="flex sb mta makeup-card-bottom">
                        <span class="fs40-24">{{ mi.price }}</span>
                        <RecordBtn :payload="`${mi.h} ${mi.price}`"/>
                    </div>
                </section>
            </section>
        </nuxt-link>
    </section>
</template>
<style scoped>
.makeup-img-ly {
    display: flex;
    position: relative;
}
.makeup-item-info {
    background-color: var(--alternate);
    position: relative;
}
.makeup-item-info::after {
  content: "";
  position: absolute;
  width: 0;
  height: 0;
  border-style: solid;
  z-index: 1;
  pointer-events: none;
}
.makeup-img-ly::after {
  content: "";
  position: absolute;
  width: 0;
  height: 0;
  border-style: solid;
  z-index: 1;
  pointer-events: none;
}
@media(min-width:760px) {
    .makeup-item {
        width: 80%;
        margin-inline: auto;
    }
    .makeup-img-ly {
        width: 291px;
        height: 422px;
    }
    .makeup-item-info::after {
        top: 0;
        right: 0;
        border-width: 0 86px 86px 0;
        border-color: transparent white transparent  transparent;
    }
    .makeup-img-ly::after {
        bottom: 0;
        left: 0;
        border-width: 86px 0 0 86px;
        border-color: transparent transparent transparent  white;
    }
    .makeup-items-container {
        gap: 24px;
    }
    .makeup-item-info > h4 {
        margin: 64px 0 12px 0;
    }
    .makeup-item-info {
        padding: 36px 26px 24px 26px;
    }
}
@media(max-width:759px) {
    .makeup-item {
        flex-direction: column;
    }
    .makeup-img-ly {
        width: 100%;
        height: 350px;
    }
    .makeup-img-ly > img {
        flex-grow: 1;
        object-fit: cover;
    }
    .makeup-items-container {
        gap: 12px;
    }
    .makeup-item-info > h4 {
        margin: 0px 0 8px 0;
    }
    .makeup-img-ly::after {
        top: 0;
        right: 0;
        border-width: 0 46px 46px 0;
        border-color: transparent white transparent  transparent;
    }
    .makeup-item-info::after {
        bottom: 0;
        left: 0;
        border-width: 46px 0 0 46px;
        border-color: transparent transparent transparent  white;
    }
    .makeup-item-info {
        padding: 36px 16px;
    }
    .makeup-card-bottom {
        margin-top: 24px;
    }
}
</style>