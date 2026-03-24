<script setup>
    // import photosets from '../../requests/todos/photosets.json'
    import RoundArrow from '../ui/RoundArrow.vue';
    import { ref } from 'vue';

    const props = defineProps({
        photosets: {
            type: Array,
            default: []
        }
    })


    const hoveredIndex = ref(-1)
</script>

<template>
    <section id="photosets" class="photosets">
        <nav class="flex cont-ly sets-container">
            <NuxtLink v-for="(set, index) in photosets" 
              :to="set.status === 'active' ? `/photosets/${set.slug}` : undefined"
              class="set-item"
              @mouseenter="hoveredIndex = index"
              @mouseleave="hoveredIndex = -1"
            >
                <section class="set-item-content">
                    <div class="stylistic-arrow">
                        <RoundArrow :is-active="hoveredIndex === index" />
                    </div>
                    <img :src="`/root_photos/sets/${index + 1}.png`" :alt="set.name">
                    <h2 class="fs18-14 f400 text caps">{{ set.name }}</h2>
                </section>
            </NuxtLink>
        </nav>
    </section>
</template>

<style scoped>
    .sets-container {
        flex-wrap: wrap;
        justify-content: space-between;
    }
    .set-item {
        overflow: hidden;
        display: flex;
        transition: all 0.3s ease;
    }
    .set-item-content {
        position: relative;
    }
    .stylistic-arrow {
        position: absolute;
        top: 4px;
        right: 4px;
    }
    .set-item-content > img {
        width: 100%;
    }

    @media(min-width:760px) {
        .photosets {
            margin-top: 90px;
        }
        .set-item {
            flex: 0 24%;
            margin-bottom: 32px;
        }
        .set-item-content > h2 {
            margin: 6px 0;
        }
    }
    @media(max-width:759px) {
        .photosets {
            margin-top: 42px;
        }
        .set-item {
            flex: 0 48%;
            margin-bottom: 12px;
        }
        .set-item-content > h2 {
            margin: 3px 0;
        }
    }
</style>