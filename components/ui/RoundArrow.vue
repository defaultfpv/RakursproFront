<script setup>
import { Icon } from '@iconify/vue';
import { computed } from 'vue';
const props = defineProps({
    isActive: {
        type: Boolean,
        default: false
    }
})

const isActiveClasses = computed(() => {
    return props.isActive ? 'white bg-accent' : 'text bg-alternate'
})

</script>
<template>
    <div :class="isActiveClasses" class="round-arrow">
        <Icon icon="line-md:arrow-right"  class="s18" />
    </div>
</template>
<style scoped>
.round-arrow {
    display: flex;
    align-items: center;
    justify-content: center;

    border-radius: 50%;
    cursor: pointer;
    transition: all .2s ease-in-out;
}
@media(min-width:760px) {
    .round-arrow {
        width: 48px;
        height: 48px;
    }
}
@media(max-width:759px) {
    .round-arrow {
        width: 24px;
        height: 24px;
    }
}
</style>