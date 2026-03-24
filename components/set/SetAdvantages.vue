<script setup>
const data = defineProps(['adv', 'h2', 'paths'])

const rootData = data.adv
const h2 = data.h2
const paths = data.paths
</script>

<template>
    <section class="cont-ly mt64">
        <h3 class="hdrs tc">{{ h2 }}</h3>
        <ul class="flex advantages-ly">
            <li v-for="(adv, index) in rootData" class="adv-item">
                <h4>{{ adv.title }}</h4>
                <img :src="`${paths[index]}`" :alt="adv.title">
                <article>{{ adv.text }}</article>
            </li>
        </ul>
        <article class="none">{{ rootData.advantages_text }}</article>
    </section>
</template>
<style scoped>
.advantages-ly {
    flex-wrap: wrap;
    justify-content: space-between; 
}
.adv-item {
    flex: 0 32%;
    margin-bottom: 14px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    position: relative;
    border-radius: 12px;
}
.adv-item > img {
    width: 100%;
    height: 373px;
}
.adv-item > h4 {
    position: absolute;
    font-size: 26px;
    margin-top: 0;
    left: 24px;
    top: 16px;
    color: white;
    opacity: 0.9;
    font-weight: 600;
}
.adv-item > article {
    background-color: #ffca7a;
    bottom: 0;
    margin-top: -72px;
    border-radius: 12px;
    height: 105px;
    padding: 24px;
    border-top-right-radius: 36px;
    line-height: 21px;
    font-size: 14px;
}
</style>