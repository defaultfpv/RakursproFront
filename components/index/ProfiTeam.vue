<script setup>

const text = 'Над вашими фотографиями работает не один человек, а сплоченная команда: стилист/визажист и фотограф. Это гарантирует, что каждый кадр будет выверен до мелочей'
</script>
<template>
    <section class="mt24">
        <section class="big-ly flex aic flex-mob-col">
            <section class="pt-img-ly">
                <img src="/root_photos/static/1.webp" alt="Команда профи фото">
            </section>
            <section class="ml32 pt-info-ly fc aic">
                <img src="/root_photos/static/1-1.webp" alt="Команда профи стикер">
                <article class="tc text fs24-14">{{ text }}</article>
            </section>
        </section>
    </section>
</template>
<style scoped>
.pt-img-ly > img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}
@media(min-width:760px) {
    .pt-img-ly {
    flex: 0 0 48%;
    overflow: hidden;
    aspect-ratio: 0.89; 
 }

}

@media(max-width:759px) {
    .pt-img-ly {
        width: 100%;
        aspect-ratio: 0.89;
    }
    .pt-info-ly > img {
        max-width: 320px;
    }
    .pt-info-ly {
        margin-left: 0 !important;
    }
}
    
</style>