<script setup>
const text = 'Вы получаете готовый результат без лишних хлопот. В стоимость уже входит аренда студии, работа фотографа, создание образа, макияж, укладка и последующая обработка снимков'
</script>
<template>
    <section class="big-ly fc aic">
        <section class="a-i-imgs-ly">
            <img src="/public/root_photos/all-inclusive.png" alt="Концепция всё включено">
        </section>
        <section class="a-i-info-ly">
            <article class="tc text fs24-14 a-i-art">{{ text }}</article>
        </section>
    </section>
</template>
<style scoped>
.a-i-art {
    max-width: 690px;
}
@media(min-width:760px) {
    .a-i-info-ly {
        margin-top: 16px;
    }
}
@media(max-width:759px) {
.a-i-imgs-ly {
    height: 320px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
}
.a-i-imgs-ly > img {
    object-fit: cover;
    width: 100%;
    height: 100%;
    object-position: center;
}
}
</style>