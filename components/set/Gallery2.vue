<script setup>
import { Icon } from '@iconify/vue'
import HeaderSign from '../ui/HeaderSign.vue'
import { ref, computed, reactive } from 'vue'

const selectedImage = ref(null)

const props = defineProps({
  photosUrls: {
    type: Array,
    default: [
      {id:1, url: '/root_photos/gallery/1.png' },
      {id:2, url: '/root_photos/gallery/4.png' },
      {id:3, url: '/root_photos/gallery/2.png' },
      {id:4, url: '/root_photos/gallery/5.png' },
      {id:5, url: '/root_photos/gallery/3.png' },
      {id:6, url: '/root_photos/gallery/6.png' },
    ]
  },
  h: {
    type: String,
    default: 'Галерея'
  }
})



const photos = reactive([
  [
    { url: `${props.photosUrls[0].url}`, alt: 'Съёмка 1', class: 'ar3-4 dva-sreza' },
    { url: `${props.photosUrls[1].url}`, alt: 'Съёмка 2', class: 'ar3-4 lb-srez' },
  ],[
    { url: `${props.photosUrls[2].url}`, alt: 'Съёмка 3', class: 'ar0-51 gal-fixx dva-sreza' },
    { url: `${props.photosUrls[3].url}`, alt: 'Съёмка 4', class: 'ar4-3 gal-fix lt-srez' },
  ],[
    { url:`${props.photosUrls[4].url}`, alt: 'Съёмка 5', class: 'ar3-4 dva-sreza' },
    { url:`${props.photosUrls[5].url}`, alt: 'Съёмка 6', class: 'ar3-4 lb-srez pb-spec' },
  ],
])

// Плоский массив всех src для навигации по превью
const allImages = computed(() => {
  return photos.flat().map(item => item.url)
})

function openImagePreview(url) {
  selectedImage.value = url
}

function selectImage(url) {
  selectedImage.value = url
}

function prevImage() {
  const currentIndex = allImages.value.indexOf(selectedImage.value)
  if (currentIndex > 0) {
    selectedImage.value = allImages.value[currentIndex - 1]
  } else {
    selectedImage.value = allImages.value[allImages.value.length - 1]
  }
}

function nextImage() {
  const currentIndex = allImages.value.indexOf(selectedImage.value)
  if (currentIndex < allImages.value.length - 1) {
    selectedImage.value = allImages.value[currentIndex + 1]
  } else {
    selectedImage.value = allImages.value[0]
  }
}

function closeImagePreview(e) {
  if (e.target.classList.contains('close-mod')) {
    selectedImage.value = null
  }
}
</script>
<template>
  <section class="big-ly">
    <h3 class="none">Галерея фотографий</h3>
    <HeaderSign :range="3" :text="h" :signPath="h === 'Работы' ?`/headers_signs/vizajistov.png` : '/headers_signs/rabot.png'" />
    <div class="photo-gallery flex sb">
      <div v-for="(box, index) in photos" class="photo-box fc" :class="`photobox-${index}`">
        <div 
          v-for="(photo, i) in box" 
          :key="i"
          :class="photo.class"
          class="photo-item"
        >
          <img 
            :src="photo.url" 
            :alt="photo.alt || 'Фотография'" 
            loading="lazy"
            @click="openImagePreview(photo.url)"
          >
        </div>
      </div>
    </div>
  </section>
  <teleport to="body" v-if="selectedImage">
    <div class="modal-overlay close-mod" @click="closeImagePreview">
      <div class="close-mod">
        <div class="image-preview fcc close-mod relative">
          <div class="preview-main close-mod">
            <button @click="prevImage" class="arrow prev rotatte off-btn">
              <Icon icon="fluent-emoji-high-contrast:right-arrow" class="s24 white" />
            </button>

            <img :src="selectedImage" alt="Selected image" class="preview-image" />

            <button @click="nextImage" class="arrow next off-btn">
              <Icon icon="fluent-emoji-high-contrast:right-arrow" class="s24 white" />
            </button>
          </div>

          <div class="preview-thumbnails hide-scrollbar close-mod">
            <img
              v-for="(image, index) in allImages"
              :key="index"
              :src="image"
              :class="{ 'thumbnail-active': image === selectedImage }"
              alt="Thumbnail"
              @click="selectImage(image)"
            />
          </div>
        </div>
      </div>
    </div>
  </teleport>
</template>
<style scoped>
.photo-gallery {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.photo-box {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.photo-item {
  width: 100%;
  overflow: hidden;   /* обрезает всё лишнее */
}

/* Блоки с фиксированными пропорциями */
.ar3-4 {
  aspect-ratio: 3 / 4;
  flex: 0 0 auto;     /* высота определяется aspect-ratio */
}

.ar4-3 {
  aspect-ratio: 4 / 3;
  flex: 0 0 auto;
}

/* Блок, который должен забрать всё оставшееся пространство */
.ar0-51 {
  flex: 0 0 auto;     /* растягивается на всё оставшееся место */
  aspect-ratio: 0.517;
}

/* Самое важное — как ведут себя картинки */
.photo-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;          /* заполняет блок, обрезая лишнее */
  object-position: center;    /* центрирование — можно top, bottom и т.д. */
  display: block;
}
.lb-srez, .lt-srez, .dva-sreza {
  position: relative;
}

.lb-srez::before {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 0;
  border-style: solid;
  border-color: transparent transparent transparent  white;
  z-index: 1;
  pointer-events: none;
}

.lt-srez::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 0;
  border-style: solid;
  border-color: transparent transparent transparent  white;
  z-index: 1;
  pointer-events: none;
}
.dva-sreza::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 0;
  border-style: solid;
  border-color: transparent transparent transparent  white;
  z-index: 1;
  pointer-events: none;
}
.dva-sreza::before {
  content: "";
  position: absolute;
  bottom: 0;
  right: 0;
  width: 0;
  height: 0;
  border-style: solid;
  border-color: transparent white transparent transparent;
  z-index: 2;
  pointer-events: none;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.92);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-preview {
  max-width: 95vw;
  max-height: 95vh;
  flex-direction: column;
  gap: 16px;
}

.preview-main {
  position: relative;
  max-width: 90vw;
  max-height: 80vh;
}

.preview-image {
  max-width: 100%;
  max-height: 80vh;
  object-fit: contain;
  border-radius: 8px;
}

.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0,0,0,0.5);
  border: none;
  border-radius: 50%;
  width: 48px;
  height: 48px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.arrow:hover {
  background: rgba(0,0,0,0.7);
}

.prev {
  left: -60px;
}

.next {
  right: -60px;
}

.rotatte {
  transform: rotate(180deg);
}

.preview-thumbnails {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding: 8px;
  max-width: 90vw;
  position: fixed;
  bottom: 12px;
}

.preview-thumbnails img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  border: 2px solid transparent;
  z-index: 55;
  filter: brightness(40%);
}

.preview-thumbnails img:hover,
.thumbnail-active {
  filter: brightness(100%);
  border-color: white;
  transform: scale(1.08);
}
@media(min-width:760px) {
  .photo-gallery {
    gap: 24px; 
  }
  .photo-box {
    flex: 0 0 32%;
    height: 1200px;
    gap: 16px;
  }
  .lb-srez::before {
    border-width: 86px 0 0 86px;
  }
  .lt-srez::before {
    border-width: 0 0 86px 86px;
  }
  .dva-sreza::after {
    border-width: 0 0 86px 86px;
  }
  .dva-sreza::before {
    border-width:  86px 86px 0 0;
  }
}
@media(max-width:759px) {
  .photo-box {
    flex: 0 0 46%;
    height: 432px;
    gap: 8px;
  }
  .photo-gallery {
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 36px;
  }
  .photobox-2 {
    display: flex;
    flex-direction: row !important;
    justify-content: space-between;
    width: 100% !important;
    height: 232px !important;
    gap: 8px !important;
    flex: 0 0 100% !important;
  }
  .photobox-2 > div {
    flex: 0 0 46%;
  }
  .lb-srez::before {
    border-width: 36px 0 0 36px;
  }
  .lt-srez::before {
    border-width: 0 0 36px 36px;
  }
  .dva-sreza::after {
    border-width: 0 0 36px 36px;
  }
  .dva-sreza::before {
    border-width:  36px 36px 0 0;
  }
  .gal-fixx {
    height: 250px;
  }
  .gal-fix {
    flex-grow: 222;
  }
}
</style>
