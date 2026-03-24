<script setup>
import { ref } from 'vue'
import { Icon } from '@iconify/vue';

const props = defineProps(['items', 'faq_header'])
const activeIndex = ref(null)

const toggleItem = (index) => {
  activeIndex.value = activeIndex.value === index ? null : index
}
</script>

<template>
  <section class="mt64">
    <h4 class="tc hdrs">{{ faq_header }}</h4>
    <ul class="min-ly fc faq-list">
        <li v-for="(item, index) in props.items" :key="index" class="faq-item">
          <div class="flex aic sb cp" @click="toggleItem(index)">
            <h3 class="noselect">{{ item.question }}</h3>
            <Icon icon="simple-line-icons:plus" class="s24 opened-icon-def" :class="{ 'opened-icon': activeIndex === index }" />
          </div>
          <article v-show="activeIndex === index" class="fs14 mt12">{{ item.answer }}</article>
        </li>
    </ul>
  </section>
</template>

<style scoped>
  .opened-icon-def {
    transition: all .2s ease-in-out;
  }
  .opened-icon {
    transform: rotate(45deg);
  }
  .faq-list {
    border-top: 3px solid var(--accent);
  }
  .faq-item {
    border-bottom: 3px solid var(--accent);
    padding:10px 16px;
  }
  .faq-item > div > h3 {
    margin: 0;
    font-size: 21px;
    font-weight: 400;
    font-size: 21px;
  }
</style>