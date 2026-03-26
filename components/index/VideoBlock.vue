<script setup>
import { ref } from 'vue';
import HeaderSign from '../ui/HeaderSign.vue';

const isMobile = ref(false)

onMounted(() => {
    isMobile.value = window.innerWidth < 760
})
</script>
<template>
    <section class="mt90 article-bloknot video-block">
        <aside></aside>
        <img src="/root_photos/video.webp" alt="Видео">
        <div class="video-hdr-cont">
            <div class="big-ly">
                <HeaderSign :text="`Два просторных зала`" :color="`white`" :sign-path="`/headers_signs/style-and-lightest.png`" :alt="`Два просторных зала`" :is-mobile="isMobile" :mobile-height-sign="`22`" />
            </div>
        </div>
    </section>
</template>
<style scoped>
.video-block {
    width: 100vw;
    aspect-ratio: 16/10;
    padding-bottom: 0;
    padding-top: 0;
    display: flex;
    position: relative;
}
.video-hdr-cont {
    position: absolute;
    left: 0;
    width: 100%;
}
</style>