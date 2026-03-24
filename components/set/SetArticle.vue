<script setup>
    const data = defineProps(['path', 'article'])

    const path = data.path
    const article = data.article
</script>
<template>
    <section class="cont-ly flex sb mt32 seo-ly aic">
        <img :src="path" alt="Фото в фотостудии">
        <article class="ml24">{{ article }}</article>
    </section>
</template>
<style>
    .seo-ly > img {
        width: 420px;
        border-radius: 12px;
    }
    .seo-ly > article {
        font-size: 18px;
        line-height: 26px;
    }
</style>