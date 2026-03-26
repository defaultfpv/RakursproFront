<script setup>

const text = 'Приносите свои примеры фотосессий для девушек, и мы не просто повторим их, а адаптируем под ваш тип внешности и характер, создав уникальные кадры'
</script>
<template>
    <section class="mt32">
        <section class="big-ly flex aic c-c">
            <section class="ml32 pt-info-ly fc aic">
                <img src="/root_photos/ref-2.png" alt="Команда профи стикер">
                <article class="tc text fs24-14">{{ text }}</article>
            </section>
            <section class="pt-img-ly">
                <img src="/root_photos/ref-1.webp" alt="Команда профи фото">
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
    margin-left: 24px;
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
    .c-c {
        flex-direction: column-reverse;
    }
}
    
</style>