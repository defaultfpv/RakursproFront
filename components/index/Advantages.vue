<script setup>
import { rootData } from '~/public/rootData';

const props = defineProps({
    adv: {
        type: Array,
        default: []
    }
})
</script>

<template>
    <section class="cont-ly relative fcc adv-collaj">
        <img src="/public/root_photos/advantages/new/Rectangle 346.png" :alt="adv[0].title">
        <img src="/public/root_photos/advantages/new/Group 2087330733.png" class="adv-nakleika" :alt="adv[1].title">
        <img src="/public/root_photos/advantages/new/Rectangle 347.png" class="ml32" :alt="adv[2].title">
    </section>
    <section class="flex sb big-ly mt24 adv-items">
        <section v-for="a in adv" class="adv-item">
            <h3 class="f500 accent mt0 fs18-14">{{ a.title }}</h3>
            <article class="mt16 fs14-12 text">{{ a.description }}</article>
        </section>
    </section>
</template>
<style scoped>
.adv-item {
    border-left: 1px solid var(--grey-6);
    padding-left: 6px;
}
.adv-nakleika {
    position: absolute;
}
@media(min-width:760px) {
.adv-item {
    flex: 0 22%;
}
}
@media(max-width:759px) {
    .adv-collaj {
        width: 90%;
        overflow: hidden;
    }
    .adv-collaj > img {
        width: 160px;
    }
    .adv-items {
        flex-wrap: wrap;
    }
    .adv-item {
        flex: 0 45%;
        margin-bottom: 16px;
    }
    .adv-item > h3 {
        margin-bottom: 0;
    }

}
</style>