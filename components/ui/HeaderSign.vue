<script setup>
import { computed } from 'vue';
const props = defineProps({
    range: Number,
    text: String,
    signPath: String,
    isMobile: {
        type: Boolean,
        default: false
    },
    mobileHeightSign: {
        type: String,
        default: ''
    },
    alt: {
        type: String,
        default: ''
    },
    color: {
        type: String,
        default: 'text'
    }
})

const mobStyles = computed(() => {
    if(props.mobileHeightSign.length && props.isMobile) {
        return `height: ${props.mobileHeightSign}px`
    }
})
</script>
<template>
    <section class="relative">
        <h2 class="header-sign-h" :class="color" v-if="range === 2">{{ text }}</h2>
        <h3 class="header-sign-h" :class="color" v-else-if="range === 3">{{ text }}</h3>
        <h4 class="header-sign-h" :class="color" v-else>{{ text }}</h4>
        <img class="header-sign-img" :style="`${mobStyles}`" :src="signPath" :alt="alt">
    </section>
</template>
<style scoped>
    .header-sign-h {
        font-weight: 400;
        text-transform: uppercase;
    }
    .header-sign-img {
        position: absolute;
    }
    @media(min-width:760px) {
        .header-sign-h {
            font-size: 70px;
        }
        .header-sign-img {
            left: 260px;
            top: 52px;
        }
    }
    @media(max-width:759px) {
        .header-sign-h {
            font-size: 26px;
        }
        .header-sign-img {
            height: 40px;
            left: 36px;
            top: 20px;
        }
    }
</style>