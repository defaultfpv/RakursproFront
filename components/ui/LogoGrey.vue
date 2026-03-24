<script setup>
</script>
<template>
    <nuxt-link to="/" aria-label="Перейти на главную страницу фотостудии Ракурс">
        <img src="/logo-grey.png" class="grey-logo" alt="Логотип серый фотостудии Ракурс">
        <h2 class="none">Фотостудия Ракурс</h2>
    </nuxt-link>
</template>
<style scoped>
@media(min-width:760px) {
    .grey-logo {
        width: 176px;
        height: 40px;
        transition: all .2s ease-in-out;
    }
    .grey-logo:hover {
        filter: contrast(120%);
    }
}
@media(max-width:759px) {
    .grey-logo {
        width: 147px;
        height: 33px;
    }
}
</style>