<script setup>
import { Icon } from '@iconify/vue';
import { computed } from 'vue';
const props = defineProps({
    isActive: {
        type: Boolean,
        default: false
    },
    size: {
        type: Number,
        default: 32
    },
    type: {
        type: String,
        default: 'uncolored'
    }
})

const isActiveClasses = computed(() => {
    if(props.type === 'colored') return props.isActive ? 'white bg-accent' : 'white bg-alternate'
    return props.isActive ? 'white bg-accent' : 'text bg-white'
})

const sizeClasses = computed(() => {
    return `s${props.size}`
})

const iconSizeClasses = computed(() => {
    if(props.size === 32) return 's18'
    else return 's24'
})

</script>
<template>
    <div :class="`${isActiveClasses} ${sizeClasses}`" class="round-plus" >
        <Icon icon="ic:round-plus"  :class="iconSizeClasses" />
    </div>
</template>
<style scoped>
.round-plus {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    cursor: pointer;
    transition: all .2s ease-in-out;
}
@media(max-width:759px) {
    .s48 {
        width: 32px;
        height: 32px;
    }
}
</style>