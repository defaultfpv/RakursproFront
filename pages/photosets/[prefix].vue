<script setup>
import { useRoute } from '#app'
import { computed } from 'vue';
import Advantages from '~/components/index/Advantages.vue';
import Banner from '~/components/index/Banner.vue';
import Header from '~/components/index/Header.vue';
import Article from '~/components/universal/Article.vue';
import Faq from '~/components/universal/Faq.vue';
import Footer from '~/components/universal/Footer.vue';
import Tarifs from '~/components/universal/Tarifs.vue';
import { rootData } from '~/public/rootData';
import Sertificate from '~/components/universal/Sertificate.vue';
import HeaderSign from '~/components/ui/HeaderSign.vue';
import Gallery2 from '~/components/set/Gallery2.vue';
import Map from '~/components/universal/Map.vue';
import CtaPulseCircle from '~/components/ui/CtaPulseCircle.vue'
import References from '~/components/set/References.vue';
import ProfiTeam from '~/components/index/ProfiTeam.vue';
import AllInclusive from '~/components/index/AllInclusive.vue';

const route = useRoute()
const prefix = route.params.prefix 

const config = useRuntimeConfig()
const api = (path) => `${config.public.apiUrl}${path}`
const pageUrl = `${config.public.frontendUrl}/photosets/${prefix}`

const { data: mainContent, pending, error } = await useAsyncData(
  `page-${prefix}`,
  async () => {
    // 1. Получаем список страниц (краткие данные)
    const pages = await $fetch(api('/pages'))

    // 2. Ищем страницу по prefix / slug / или любому другому полю
    const found = pages.find(p => 
      p.prefix === prefix || 
      p.slug === prefix || 
      p.url?.endsWith(prefix)
    )

    if (!found || !found.id) {
      throw createError({
        statusCode: 404,
        statusMessage: `Страница с адресом ${prefix} не найдена`
      })
    }

    // 3. Запрашиваем полную версию страницы
    const fullPage = await $fetch(api(`/pages/${found.id}`))

    return fullPage
  }
)


useHead({
  title: mainContent.value?.title || 'Заголовок страницы',
  meta: [
    { 
      name: 'description', 
      content: mainContent.value?.description || 'Описание этой страницы' 
    },
  ],
  link: [
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.jpg' },
    { rel: 'canonical', href: pageUrl }
  ]
})

const isMobile = ref(false)

const gallery = computed(() => {
  return mainContent.value?.images.filter(image => image.type === 'gallery')
})

const photoalbumContent = `<h2>Фотоальбом с вашими снимками</h2>
    <span>Этот фотоальбом — не просто набор снимков, а аккуратно собранная история вашего момента. После съёмки в нашей фотостудии мы отбираем лучшие кадры и оформляем их в продуманном дизайне, который подчёркивает настроение и эмоции съёмки. Такой альбом приятно листать снова и снова: он помогает сохранить воспоминания живыми, ощутимыми и по-настоящему вашими.</span>
    <img src="/seo/seo1.webp" alt="фотоальбом с вашими снимками">`

onMounted(() => {
   isMobile.value = window.innerWidth < 760
})


</script>

<template>
      <div v-if="mainContent">
    <header>
      <Header :isMobile="isMobile" />
      <Banner :h1="mainContent.h1" :bannerText="mainContent.banner_text" :bannerUrl="mainContent.banner_url" />
    </header>
    <main>
      <Gallery2 :photosUrls="gallery" />
      <section id="tarifs">
        <section class="big-ly">
          <HeaderSign :range="2" :text="`Тарифы`" :signPath="`/headers_signs/semok.png`" :alt="`Тарифы съёмок`" :isMobile="isMobile" :mobileHeightSign="`20`" />
        </section>
        <Tarifs :tarifs="mainContent.tariffs" />
      </section>
      <Article :html="mainContent.html1" />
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
          <References />
        </section>
      </section>
      <Article :html="mainContent.html2" />
      <div>
        <section class="sert-ly">
          <Sertificate />
        </section>
        <section class="art-3">
          <Article :html="photoalbumContent" />
        </section>
      </div>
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