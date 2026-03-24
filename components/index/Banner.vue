<script setup>
import { rootData } from '~/public/rootData';
import RecordBtn from '../ui/RecordBtn.vue';
import LogoWhite from '../ui/LogoWhite.vue';

const props = defineProps({
  bannerUrl: {
    type: String,
    default: '/root_photos/banner2.png'
  },
  h1: {
    type: String,
    default: 'Профессиональная фотосессия в Москве под ключъ'
  },
  bannerText: {
    type: String,
    default: 'с макияжем, одеждой и заботой о вашем комфортеъ'
  }
})
</script>
<template>
    <section class="banner mt64" :style="`background-image: url('${bannerUrl}');`">
      <section class="big-ly fc aic sb h100">
        <h1 class="banner-hdr">{{ h1 }}</h1>
        <div class="fc aic">
          <RecordBtn :payload="`Баннер страницы`" />
          <article class="caps fs24-14 mt64 alternate bannner-art">{{ bannerText }}</article>
          <div class=" mt24 banner-logowhite-cont">
            <LogoWhite />
          </div>
        </div>
      </section>
    </section>
</template>
<style scoped>
@media(max-width:759px) {
  .banner-logowhite-cont {
    display: none;
  }
}
.banner-hdr {
  font-weight: 400;
  color: white;
  text-align: center;
}

.banner {
  position: relative;
  width: 100%;
  aspect-ratio: 2.2;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  overflow: hidden;
}
@media(min-width:760px) {
  .banner::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 0;
    border-style: solid;
    border-width: 260px 0 0 260px;
    border-color: transparent transparent transparent  white;
    z-index: 1;
    pointer-events: none;
  }
  .banner-hdr {
    width: 756px;
    margin-top: 80px;
    font-size: 52px;
  }
  .banner-logowhite-cont {
    margin-bottom: 30px;
  }
}
@media(max-width:759px) {
    .banner::after {
      content: "";
      position: absolute;
      bottom: 0;
      left: 0;
      width: 0;
      height: 0;
      border-style: solid;
      border-width: 80px 0 0 80px;
      border-color: transparent transparent transparent  white;
      z-index: 1;
      pointer-events: none;
    }
      .banner-hdr {
        font-size: 32px;
      }
      .bannner-art {
        overflow: hidden;
        margin-left: 80px;
        margin-bottom: 12px;
        margin-top: 42px !important;
      }
}

/* Адаптив для планшетов */
@media (max-width: 1024px) {
  .banner {
    height: 40vw; /* Высота зависит от ширины экрана для сохранения пропорций */
    min-height: 300px; /* Минимальная высота для избежания слишком узкого баннера */
  }
}

/* Адаптив для мобильных */
@media (max-width: 768px) {
  .banner {
    height: 50vw; /* Увеличиваем высоту относительно ширины для мобильных */
    min-height: 250px; /* Минимальная высота для читаемости */
  }
}

/* Для очень маленьких экранов */
@media (max-width: 480px) {
  .banner {
    height: 540px; 
  }
}
</style>