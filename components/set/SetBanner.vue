<script setup>

const props = defineProps(['path', 'h1'])
const imageUrl = props.path
const h1 = props.h1

</script>
<template>
    <section class="banner mt64" :style="{ backgroundImage: `url('${imageUrl}')` }">
      <section class="big-ly">
        <h1 class="banner-hdr">{{ h1 }}</h1>
        <button class="accent-btn pi6 fs18-14 f600">Записаться</button>
      </section>
    </section>
</template>
<style scoped>
.banner-hdr {
  margin-top: 80px;
  font-size: 54px;
  font-weight: 400;
  color: white;
  width: 520px;
}

.banner {
  position: relative;
  width: 100%;
  height: 512px; /* Базовая высота для десктопа, соответствует пропорции 1536x512 */
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  overflow: hidden;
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
    height: 60vw; /* Еще больше высота для маленьких экранов */
    min-height: 200px;
  }
}
</style>