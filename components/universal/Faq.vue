<script setup>
import { ref } from 'vue'
import RoundPlus from '../ui/RoundPlus.vue';

const props = defineProps(['items'])
const activeIndex = ref(null)

const toggleItem = (index) => {
  activeIndex.value = activeIndex.value === index ? null : index
}
</script>

<template>
  <section class="faq-ly">
    <ul class="fc faq-list">
        <li v-for="(item, index) in props.items" :key="index" class="faq-item">
          <div class="flex aic sb cp" @click="toggleItem(index)">
            <h3 class="noselect fs32-21 text">{{ item.question }}</h3>
            <RoundPlus :isActive="activeIndex === index" :size="48" :type="`colored`" />
          </div>
          <article v-show="activeIndex === index" class="fs16-14 mt12 text answer-ly">{{ item.answer }}</article>
        </li>
    </ul>
  </section>
</template>

<style scoped>
  .faq-item {
    border-bottom: 1px solid var(--alternate-dark);
  }
  .faq-item > div > h3 {
    margin: 0;
    font-weight: 400;
  }

  @media(min-width:760px) {
    .faq-ly {
      margin-top: 64px;
    }
    .faq-item > div > h3  {
      font-size: 21px;
    }
    .answer-ly {
      max-width: 960px;
    }
    .faq-item {
      padding:10px 16px;
    }
  }
  @media(max-width:759px) {
    .faq-ly {
      margin-top: 24px;
    }
    .faq-item > div > h3  {
      font-size: 20px;
      width: 90%;
    }
        .faq-item {
      padding:8px 4px;
    }
  }
</style>