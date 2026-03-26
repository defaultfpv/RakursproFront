<script setup>
import RecordBtn from '../ui/RecordBtn.vue';


const content = {
    h: 'Профессиональная фотосессия',
}

</script>
<template>
    <section class="mt90 article-bloknot">
        <aside></aside>
        <section class="flex sb big-ly aie flex-mob-col mob-ais">
            <section class="prof-ps-info">
                <h3 class="f400 caps prof-ps-h text">{{ content.h }}</h3>
                <RecordBtn :payload="`блок ${content.h}`" />
                <div class="prof-ps-h-f prof-ps-info-list-ly">
                    <section class="prof-ps-info-list">
                        <section class="prof-ps-info-item">
                            <h4 class="text f400">Съёмка с макияжем, одеждой и заботой о вашем комфорте</h4>
                            <article>
                                <p class="text fs18-14">
                                    Мечтаете о красивой фотосессии в Москве, где каждая деталь будет идеальной, а вы сможете полностью расслабиться?
                                </p>
                                <p class="text fs18-14">
                                    Наша фотостудия полного цикла превращает эту мечту в реальность. Мы предлагаем не просто аренду зала, а комплексную услугу «фотосессия все включено»
                                </p>
                            </article>
                        </section>
                    </section>
                    <section class="prof-ps-info-list">
                        <section class="prof-ps-info-item">
                            <h4 class="text f400">Забудьте о сложной организации. Мы взяли на себя все этапы подготовки:</h4>
                            <article>
                                <ul class="prof-ps-ul">
                                    <li class="text fs18-14">Профессиональный визажист создаст безупречный макияж и укладку, подчеркивающий вашу природную красоту</li>
                                    <li class="text fs18-14">Подберем одежду из нашего обширного гардероба, чтобы образ получился целостным и эффектным</li>
                                    <li class="text fs18-14">Опытный фотограф поймает ваши лучшие эмоции в одном из наших двух стильных съемочных залов</li>
                                </ul>
                            </article>
                        </section>
                    </section>
                </div>
            </section>
            <section class="ml32 prof-ps-right">
                <aside></aside>
                <img class="prof-ps-h-f" src="/public/root_photos/prof-ps.webp" alt="">
            </section>
        </section>
    </section>
</template>
<style scoped>

.prof-ps-info-list-ly {
    display: flex;
    flex-direction: column;
}
.prof-ps-info-list {
    background-color: #D9D9D9;  
}
.prof-ps-right {
    position: relative;
}
.prof-ps-right > aside {
    position: absolute;
    background-image: url('/public/root_photos/prof.png');
}
.prof-ps-ul  {
    padding-left: 22px;
}
.prof-ps-ul > li {
    list-style: disc;
    margin-top: 8px;
}
@media(min-width:760px) {
.prof-ps-h-f {
    height: 600px;
}
.prof-ps-info-list-ly {
    gap: 20px;
}
.prof-ps-info-list {
    flex: 0 0 48%;
    display: flex;
    justify-content: center;
    align-items: center;
}
.prof-ps-h {
    font-size: 70px;
    margin-top: 0;
}
.prof-ps-info {
    flex: 0 0 500px;
}
.prof-ps-info-list-ly {
    margin-top: 22px;
}
.prof-ps-info-list {
    padding-inline: 15px;
    border-radius: 15px;
}
.prof-ps-info-item > h4 {
    margin-top: 0;
    margin-bottom: 12px;
    font-size: 34px;
}
.prof-ps-right > aside {
    width: 336px;
    height: 336px;
    background-size: contain;
    background-repeat: no-repeat;
    top: -230px;
    left: 0;
}
}
@media(max-width:759px) {
    .prof-ps-h {
    font-size: 26px;
}
.prof-ps-info-item > h4 {
    margin-top: 0;
    font-size: 18px;
}
.prof-ps-info-list-ly {
    flex-direction: column;
}
.prof-ps-info-list {
    padding: 10px;
    border-radius: 10px;
    margin-top: 12px;
}
.prof-ps-right {
    width: 100%;
    height: 300px;
    display: flex;
    justify-content: center;
    margin-left: 0 !important;
    margin-top: 130px;
}
.prof-ps-right > img {
    object-fit: cover;
}
.prof-ps-right > aside {
    width: 190px;
    height: 190px;
    background-size: contain;
    background-repeat: no-repeat;
    top: -140px;
    left: 0;
    z-index: 3;
}
}
</style>