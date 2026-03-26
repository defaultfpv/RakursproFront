<script setup>
const team = [
    {
        name: 'Александр',
        vacation: 'Фотограф',
        img_path: '89.png',
        class: 'team-item-img-ly2'
    },
    {
        name: 'Екатерина',
        vacation: 'Мастер-визажист',
        img_path: '89.png',
        class: 'team-item-img-ly1 team-item-img-ly2'
    },
    {
        name: 'Юрий',
        vacation: 'Контент-специалист',
        img_path: '89.png',
        class: 'team-item-img-ly1 team-item-img-ly2'
    },
]


</script>
<template>
    <section class="mt64">
        <ul class="flex team-ly sb flex-mob-col">
            <li v-for="item in team" class="fc team-item">
                <section class="team-item-img-ly" :class="item.class">
                    <img :src="`/root_photos/team/${item.img_path}`" :alt="`${item.vacation} ${item.name}`">
                </section>
                <section class="fc ml24 text">
                    <p class="fs32 caps team-item-name">{{ item.name }}</p>
                    <article>{{ item.vacation }}</article>
                </section>
            </li>
        </ul>
    </section>
</template>
<style scoped>
.team-ly {
    gap: 24px;
}
.team-item {
    flex: 0 0  32%;
    overflow: hidden;
}
.team-item-img-ly {
    position: relative;
}
.team-item-img-ly1::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 0 0 76px 76px;
  border-color: transparent transparent transparent  white;
  z-index: 1;
  pointer-events: none;
}
.team-item-img-ly2::after {
  content: "";
  position: absolute;
  bottom: 0;
  right: 0;
  width: 0;
  height: 0;
  border-style: solid;
  border-width:  76px 76px 0 0;
  border-color: transparent white transparent transparent;
  z-index: 2;
  pointer-events: none;
}
.team-item-name {
    margin-bottom: 8px;
}
@media(min-width:760px) {
    .team-ly {
        width: 980px;
        margin-inline: auto;
    }
    .team-item-img-ly {
        height: 420px;
        overflow: hidden;
    }
    .team-item-img-ly > img {
        object-fit: cover;
        width: 100%;
        height: 100%;
    }
}
@media(max-width:759px) {
    .team-item-img-ly {
        display: flex;
        justify-content: center;
        align-items: center;
        overflow: hidden;
        height: 420px;
        width: 320px;
    }
    .team-item-img-ly1::after {
        content: "";
        position: absolute;
        bottom: 0;
        right: 0;
        width: 0;
        height: 0;
        border-style: solid;
        border-width:  86px 86px 0 0;
        border-color: transparent white transparent transparent;
        z-index: 2;
        pointer-events: none;
    }
}
</style>