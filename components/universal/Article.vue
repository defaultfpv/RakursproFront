<script setup>
import { rootData } from '~/public/rootData';
import RecordBtn from '../ui/RecordBtn.vue';

const props = defineProps({
    html: {
        type: String,
    }
})

const displayTitle = ref(rootData.h2) // начальное значение
const featuredImage = ref(null)
const cleanedHtml = ref(props.html)

onMounted(() => {
  if (!props.html) return

  const parser = new DOMParser()
  const doc = parser.parseFromString(props.html, 'text/html')

  // 1. Заголовок (h1 → h2 → h3)
  const heading = doc.querySelector('h1, h2, h3')
  if (heading) {
    const text = heading.textContent?.trim()
    if (text) {
      displayTitle.value = text
      heading.remove() // удаляем из документа
    }
  }

  // 2. Первая картинка (любая <img>)
  const firstImg = doc.querySelector('img')
  if (firstImg) {
    const src = firstImg.getAttribute('src')
    if (src) {
      featuredImage.value = src
      firstImg.remove() // удаляем картинку из основного контента
    }
  }

  // 3. Получаем очищенный HTML
  cleanedHtml.value = doc.body.innerHTML.trim()

  // Если после очистки ничего не осталось — можно показать заглушку
  if (!cleanedHtml.value) {
    cleanedHtml.value = '<p>Содержимое статьи отсутствует</p>'
  }
})

</script>
<template>
    <section class="mt90 article-bloknot">
        <aside></aside>
        <section class="big-ly flex sb flex-mob-col">
            <section class="grow fc sb art-info">
                    <h2 class="mt0 f400 text">{{ displayTitle }}</h2>
                    <RecordBtn :payload="`Статья страницы`" />
                    <article class="text art-art fs16-14" v-html="cleanedHtml"></article>
            </section>
            <section>
                <img class="art-img" :src="featuredImage" :alt="displayTitle">
            </section>
        </section>
    </section>
</template>
<style>
.article-bloknot {
    background-color: var(--alternate);
    position: relative;
}
.article-bloknot > aside {
    position: absolute;
    top: -50px;
    left: 12px;
    background-image: url('/styles/bloknot.png');
}
.art-art > ul > li {
    font-weight: 500;
}

@media(min-width:760px) {
.article-bloknot {
    padding: 128px 0 60px 0;
}
.art-img {
    width: 548px;
    height: 470px;
}
.art-info {
    margin-right: 32px;
}
.art-info > h2 {
    font-size: 64px;
}
.article-bloknot > aside {
    top: -50px;
    height: 96px;
    width: 98vw;
}
.art-art > ul > li {
    font-size: 14px;
    margin-top: 12px;
}
}
@media(max-width:759px) {
    .article-bloknot {
        display: flex;
        flex-direction: column;
        padding: 42px 0;
        margin-top: 52px !important;
    }
    .art-img {
        width: 100%;
        height: 300px;
        margin-top: 12px;
    }
    
    .art-info {
        margin-right: 0;
        overflow-x: hidden;
    }
    .art-info > h2 {
        font-size: 32px;
        text-transform: uppercase;
    }
    .article-bloknot > aside {
        top: -18px;
        height: 56px;
        width: 96vw;
        background-size: 160%;
        background-repeat: repeat-x;
    }
    .art-art {
        margin-top: 12px;
    }
    .art-art > ul > li {
        font-size: 12px;
        margin-top: 8px;
    }
}
</style>