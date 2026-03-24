<script setup>
import { rootData } from '~/public/rootData';
import RecordBtn from '../ui/RecordBtn.vue';

</script>
<template>
    <section class="article-bloknot">
        <aside></aside>
        <section class="big-ly flex sb flex-mob-col">
            <section class="grow fc sb sert-gift-info relative">
                <h2 class="mt0 f400 text caps">Подарочный сертификат на фотосессию</h2>
                <RecordBtn :payload="`Подарочный сертификат`" />
                <aside class="sertificat-nakleika"></aside>
                <article class="text sert-gift-art">Подарочный сертификат на фотосессию — это отличный способ подарить близкому человеку не просто снимки, а целое приключение и трансформацию. Вы можете выбрать номинал сертификата или конкретный пакет услуг.</article>
            </section>
            <section>
                <img class="sert-gift-img" src="/root_photos/sertificate.png" alt="Подарочный сертификат">
            </section>
        </section>
    </section>
</template>
<style scoped>

.article-bloknot {
    background-color: var(--alternate);
    position: relative;
}
.article-bloknot > aside {
    position: absolute;
    background-image: url('/styles/bloknot.png');
    background-color: var(--alternate);
}
.sert-gift-art > ul > li {
    font-weight: 500;
}
@media(min-width:760px) {
    .sertificat-nakleika {
        position: absolute;
        right: 0;
        top: 90px;
        z-index: 4;
        width: 300px;
        height: 300px;
        background-repeat: no-repeat;
        background-image: url('/public/root_photos/Layer_1.png');
        background-size: contain;
        background-position: center;
    }
    .sert-gift-info > h2 {
        font-size: 64px;
    }
    .article-bloknot {
        padding: 128px 0 60px 0;
    }
    .sert-gift-img {
        width: 548px;
        height: 470px;
    }
    .sert-gift-info {
        margin-right: 32px;
    }
    .article-bloknot > aside {
        top: -50px;
        left: 12px;
        width: 100%;
        height: 96px;
    }
    .sert-gift-art > ul > li {
        font-size: 14px;
        margin-top: 12px;
    }
}
@media(max-width:759px) {
    .sertificat-nakleika {
        display: none;
    }
    .sert-gift-info > h2 {
        font-size: 32px;
    }
    .article-bloknot {
        display: flex;
        flex-direction: column;
        padding: 42px 0;
        margin-top: 52px !important;
    }
    .sert-gift-img {
        width: 100%;
        height: 300px;
        margin-top: 12px;
    }
    .sert-gift-info {
        margin-right: 0;
    }
    .article-bloknot > aside {
        top: -18px;
        height: 56px;
        background-size: 160%;
        background-repeat: repeat-x;
    }
    .sert-gift-art > ul > li {
        font-size: 12px;
        margin-top: 8px;
    }
    .sert-gift-art {
        line-height: 160%;
        margin-top: 8px;
    }
}
</style>