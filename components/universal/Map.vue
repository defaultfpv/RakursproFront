<script setup>
const props = defineProps(['isMobile'])
</script>
<template>
    <div v-if="!isMobile">
        <iframe src="https://yandex.ru/map-widget/v1/?um=constructor%3A7fb889da735b8db4864e9d0f3775035e1a4b9ecd4761afba50dc673fae339622&amp;source=constructor" width="100%" height="600" frameborder="0"></iframe>
    </div>
    <div v-else>
        <iframe src="https://yandex.ru/map-widget/v1/?um=constructor%3A7fb889da735b8db4864e9d0f3775035e1a4b9ecd4761afba50dc673fae339622&amp;source=constructor" width="100%" height="300" frameborder="0"></iframe>
    </div>
</template>