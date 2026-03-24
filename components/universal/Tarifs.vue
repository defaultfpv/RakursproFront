<script setup>
import RecordBtn from '../ui/RecordBtn.vue';
import RoundPlus from '../ui/RoundPlus.vue';
import { ref } from 'vue';

const props = defineProps({
    tarifs: {
        type: Array,
        default: []
    }
})


// const tarifs = [
//     {
//         name: 'Basic',
//         sets: [
//             {
//                 title: '1 час',
//                 description: 'фотосессия'
//             },
//             {
//                 title: '2–3 образа',
//                 description: 'из гардероба студии'
//             },
//             {
//                 title: '10 фото',
//                 description: 'в ретуши'
//             },
//             {
//                 title: '250–300',
//                 description: 'исходных кадров'
//             },
//             {
//                 title: 'Гардероб',
//                 description: 'одежда студии в аренду'
//             },
//             {
//                 title: 'Гримерная',
//                 description: 'аренда помещения'
//             },
//         ],
//         price: '10.000 ₽'
//     },
//     {
//         name: 'Complete',
//         sets: [
//             {
//                 title: '1 час',
//                 description: 'фотосессия'
//             },
//             {
//                 title: 'Макияж',
//                 description: 'от визажиста студии'
//             },
//             {
//                 title: 'Укладка',
//                 description: 'от стилиста студии'
//             },
//             {
//                 title: '3–4 образа',
//                 description: 'из гардероба студии'
//             },
//             {
//                 title: '15 фото',
//                 description: 'в ретуши'
//             },
//             {
//                 title: '350–400',
//                 description: 'исходных кадров'
//             },
//             {
//                 title: 'Гардероб',
//                 description: 'одежда студии в аренду'
//             },
//             {
//                 title: 'Гримерная',
//                 description: 'аренда помещения'
//             },
//         ],
//         price: '18.000 ₽'
//     },
//     {
//         name: 'Deluxe',
//         sets: [
//             {
//                 title: '2 часа',
//                 description: 'фотосессия'
//             },
//             {
//                 title: 'Макияж',
//                 description: 'от визажиста студии'
//             },
//             {
//                 title: 'Укладка',
//                 description: 'от стилиста студии'
//             },
//             {
//                 title: '5–6 образов',
//                 description: 'из гардероба студии'
//             },
//             {
//                 title: '20 фото',
//                 description: 'в ретуши'
//             },
//             {
//                 title: '400–500',
//                 description: 'исходных кадров'
//             },
//             {
//                 title: 'Гардероб',
//                 description: 'одежда студии в аренду'
//             },
//             {
//                 title: 'Гримерная',
//                 description: 'аренда помещения'
//             },
//         ],
//         price: '25.000 ₽'
//     }
// ]

const hoveredIndex = ref(-1)

function formattedPrice(gg) {
  return gg
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.')  // точка каждые 3 цифры
    + ' ₽'
}

</script>
<template>
    <section class="mt32">
        <div class="flex jcc flex-mob-col cont-ly">
            <section v-for="(tarif, index) in tarifs" class="tarif-item fc ml16"
                :key="tarif.name"     
                @mouseenter="hoveredIndex = index"
                @mouseleave="hoveredIndex = -1"
                :class="{ 'tarif-hovered': hoveredIndex === index }"
            >
                <p class="text fs40-21" :class="{ 'white': hoveredIndex === index }" >{{ tarif.name }}</p>
                <span class="text fs50-24" :class="{ 'white': hoveredIndex === index }">{{ formattedPrice(String(tarif.price)) }}</span>
                <ul class="fc" :class="{ 'white': hoveredIndex === index }">
                    <li v-for="item in tarif.tariff_list"
                      class="fs14 flex text mb12"
                      :class="{ 'white': hoveredIndex === index }"
                    >
                        <div class="mt3">
                            <RoundPlus/>
                        </div>
                        <div class="ml12 fc">
                            <span class="fs32-21">{{ item.title }}</span>
                            <span class="fs16-14">{{ item.description }}</span>
                        </div>
                    </li>
                </ul>
                <div class="mta ase">
                    <RecordBtn :active="hoveredIndex === index" :payload="`Тариф ${tarif.name} ${tarif.price}`" />
                </div>
            </section>
        </div>
    </section>
</template>
<style scoped>
    .tarif-item {
        background-color: var(--alternate);
        position: relative;
        transition: all .4s ease-in-out;
        cursor: pointer;
    }
    .tarif-hovered {
        background-color: var(--accent) !important;
    }

    .tarif-item > p {
        text-transform: uppercase;
    }


    .tarif-item::after {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 0 86px 86px 0;           /* размер среза — 60×60 px */
  border-color: transparent white transparent  transparent;
  z-index: 1;
  pointer-events: none;
}

/* Левый нижний угол — белый треугольник (срез) */
.tarif-item::before {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 86px 0 0 86px;           /* размер среза — 70×70 px */
  border-color: transparent transparent transparent white;
  z-index: 1;
  pointer-events: none;
}

.tarif-item::after {
  border-width: 0  clamp(40px, 8vw, 80px) clamp(40px, 8vw, 80px) 0;
}

.tarif-item::before {
  border-width: clamp(50px, 9vw, 80px)  0 0 clamp(50px, 9vw, 80px);
}
@media(min-width:760px) {
.tarif-item {
    padding: 16px;
}
.tarif-item {
    width: 306px;
    height: 860px;
}
.tarif-item > p {
    margin: 12px 0;
}
.tarif-item > span {
    font-size: 42px;
    margin: 12px 0;
}
.tarif-item > ul {
    margin-bottom: 18px;
}
}
@media(max-width:759px) {
.tarif-item {
    padding: 8px;
    margin-bottom: 4px;
}
.tarif-item > p {
    margin: 12px 0;
}
.tarif-item > span {
    font-size: 21px;
    margin: 0 0 12px 0;
}
.tarif-item > ul {
    margin-bottom: 18px;
}
}
</style>