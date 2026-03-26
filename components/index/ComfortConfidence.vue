<script setup>

const text = 'Два просторных зала, профессиональная техника и уютная атмосфера — здесь вы почувствуете себя как дома. А еще к нам можно с питомцами — чтобы и ваш любимец стал частью незабываемых кадров'
</script>
<template>
    <section class="mt32">
        <section class="big-ly flex aic c-c">
            <section class="ml32 pt-info-ly fc aic">
                <img src="/root_photos/static/2-1.webp" alt="Команда профи стикер">
                <article class="tc text fs24-14">{{ text }}</article>
            </section>
            <section class="pt-img-ly">
                <img src="/root_photos/static/2.webp" alt="Команда профи фото">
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
    .c-c {
        flex-direction: column-reverse;
    }
}
    
</style>