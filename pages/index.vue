<template>
  <div v-if="mainContent">
    <header>
      <Header :isMobile="isMobile" />
      <Banner :h1="mainContent.h1" :bannerText="mainContent.banner_text" :bannerUrl="mainContent.banner_url" />
    </header>
    <main>
      <section class="big-ly" id="photosets-ly">
        <HeaderSign :range="2" :text="`Фотосессии`" :signPath="`/headers_signs/pod_luboj_zapros.png`" :alt="`Фотосессии в Москве под любой запрос`" />
        <Photosets :photosets="stylePages" />
      </section>
      <section id="tarifs">
        <section class="big-ly">
          <HeaderSign :range="2" :text="`Тарифы`" :signPath="`/headers_signs/semok.png`" :alt="`Тарифы съёмок`" :isMobile="isMobile" :mobileHeightSign="`20`" />
        </section>
        <Tarifs :tarifs="mainContent.tariffs" />
        <VideoBlock />
      </section>
      <section>
        <section class="big-ly">
          <h3 class="none">Почему клиенты выбирают нас</h3>
          <HeaderSign :range="4" :text="`Почему клиенты`" :signPath="`/headers_signs/vibiraut-nas.png`" :alt="`Почему клиенты выбирают нас`" />
        </section>
        <Advantages :adv="mainContent.advantages" />
        <section class="mt64">
          <ProfiTeam />
        </section>
        <section class="mt64">
          <AllInclusive />
        </section>
        <section class="mt64">
          <ComfortConfidence />
        </section>
        <section class="mt64">
          <ProfessionalPhotoshooting />
        </section>
      </section>
      <Gallery2 :photosUrls="gallery" :h="`Работы`" />
      <MakeupLearning />
      <Article :html="mainContent.html1" />
      <section class="big-ly">
        <HeaderSign :range="3" :text="`Наша команда`" :signPath="`/headers_signs/professionalov.png`" :alt="`Команда профессионалов`" />
        <Team />
      </section>
      <Article :html="mainContent.html2" />
      <section class="sert-ly">
        <Sertificate />
      </section>
      <section class="art-3">
        <Article :html="photoalbumContent" />
      </section>
      <section class="big-ly" id="faq">
        <HeaderSign :range="3" :text="`Часто задаваемые вопросы`" />
        <Faq :items="rootData.faq_items" />
      </section>
      <section>
        <section class="big-ly flex sb aie flex-mob-col mob-ais">
          <div>
            <HeaderSign :range="4" :text="`Как нас найти`" :signPath="`/headers_signs/adres-studii.png`" :alt="`Адрес фотостудии в Москве`" />
          </div>
          <nav class="fc bg-accent p16 br6 mb16">
            <h4 class="white f400 caps fs32-21">Rakurs pro</h4>
            <a href="https://yandex.ru/maps/org/okhotny_ryad/1064113182/?indoorLevel=1&ll=37.614608%2C55.755804&z=17.07" class="white fs14-12">г. Москва, метро Охотный ряд, ул. Строителей, д. 1</a>
          </nav>
        </section>
        <section>
          <Map :isMobile="isMobile" />
        </section>
      </section>
    </main>
    <Footer />
  </div>
  <CtaPulseCircle 
    icon="lets-icons:calendar-add" 
  />
</template>

<script setup>
import { computed } from 'vue';
import Advantages from '~/components/index/Advantages.vue';
import Banner from '~/components/index/Banner.vue';
import Header from '~/components/index/Header.vue';
import Photosets from '~/components/index/Photosets.vue';
import Team from '~/components/index/Team.vue';
import Article from '~/components/universal/Article.vue';
import Faq from '~/components/universal/Faq.vue';
import Footer from '~/components/universal/Footer.vue';
import Tarifs from '~/components/universal/Tarifs.vue';
import { rootData } from '~/public/rootData';
import Sertificate from '~/components/universal/Sertificate.vue';
import HeaderSign from '~/components/ui/HeaderSign.vue';
import Gallery2 from '~/components/set/Gallery2.vue';
import MakeupLearning from '~/components/index/MakeupLearning.vue';
import Map from '~/components/universal/Map.vue';
import CtaPulseCircle from '~/components/ui/CtaPulseCircle.vue';
import VideoBlock from '~/components/index/VideoBlock.vue';
import ProfiTeam from '~/components/index/ProfiTeam.vue';
import ComfortConfidence from '~/components/index/ComfortConfidence.vue';
import AllInclusive from '~/components/index/AllInclusive.vue';
import ProfessionalPhotoshooting from '~/components/index/ProfessionalPhotoshooting.vue';

const config = useRuntimeConfig()
const api = (path) => `${config.public.apiUrl}${path}`
const pageUrl = `${config.public.frontendUrl}`

// Один общий useAsyncData — всё загружается параллельно на сервере
const { data: fetchedData, pending, error, refresh } = await useAsyncData(
  'index-page-data', // уникальный ключ (можно не менять при навигации)
  async () => {
    // Параллельно запрашиваем:
    // 1. список страниц (для фильтрации стилей и т.д.)
    // 2. полный контент главной страницы (id = 1)
    const [pagesList, mainPageContent] = await Promise.all([
      $fetch(api('/pages')),                    // краткий список
      $fetch(api('/pages/1'))                   // полный контент главной (id=1)
    ])

    return {
      pages: pagesList || [],
      mainContent: mainPageContent || null
    }
  }
)

// Делаем computed на основе полученных данных
const pages = computed(() => fetchedData.value?.pages ?? [])
const mainContent = computed(() => fetchedData.value?.mainContent ?? null)

const stylePages = computed(() => {
  return pages.value.filter(page => page.type === 'style').sort((a,b) => a.id - b.id)
})

const gallery = computed(() => {
  return mainContent.value?.images.filter(image => image.type === 'gallery')
})

// Для отладки (потом можно убрать)
// console.log('pages:', pages.value)
console.log('main content:', mainContent.value)



useHead({
  title: mainContent.value?.title || 'Заголовок страницы',
  meta: [
    { 
      name: 'description', 
      content: mainContent.value?.description || 'Описание этой страницы' 
    }
  ],
  link: [
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.jpg' },
    { rel: 'canonical', href: pageUrl }
  ]
})

const isMobile = ref(false)

onMounted(() => {
   isMobile.value = window.innerWidth < 760
  //  console.log(window.innerWidth)
})

const photoalbumContent = `<h2>Фотоальбом с вашими снимками</h2>
    <span>Этот фотоальбом — не просто набор снимков, а аккуратно собранная история вашего момента. После съёмки в нашей фотостудии мы отбираем лучшие кадры и оформляем их в продуманном дизайне, который подчёркивает настроение и эмоции съёмки. Такой альбом приятно листать снова и снова: он помогает сохранить воспоминания живыми, ощутимыми и по-настоящему вашими.</span>
    <img src="/seo/seo1.webp" alt="фотоальбом с вашими снимками">`


</script>
<style scoped>
@media(min-width:760px) {
  .art-3 {
    margin-top: -90px;
  }
}
@media(max-width:759px) {
  .art-3, .sert-ly {
    margin-top: -64px;
  }
}
</style>
