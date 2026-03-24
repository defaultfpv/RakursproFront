<template>
  <h2 class="hdrs tc">Галерея</h2>
  <section>
    <section class="big-ly fcc">
      <div class="gallery-container hide-scrollbar">
        <div v-for="(column, colIndex) in columns" :key="colIndex" class="column" :class="{ 'column-wide': column.type === 'A' }">
          <div v-for="(item, itemIndex) in column.items" :key="itemIndex" :class="['item', `aspect-${item.aspect}`]">
            <img :src="item.src" alt="Gallery image" @click="openImagePreview(item.src)" />
          </div>
        </div>
      </div>
    </section>
  </section>
  <teleport to="body" v-if="selectedImage">
    <div class="modal-overlay close-mod" @click="closeImagePreview">
        <div class="close-mod">
            <div class="image-preview fcc close-mod">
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
                  v-for="(image, index) in images"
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

<script>
import { Icon } from '@iconify/vue';

export default {
  components: {
      Icon
  },
  props: {
    images: {
      type: Array,
      required: true,
      default: () => []
    }
  },
  data() {
    return {
      selectedImage: null // Хранит путь к текущему изображению в превью
    };
  },
  computed: {
    columns() {
      const cols = [];
      let idx = 0;
      let colNum = 0;
      while (idx < this.images.length) {
        if (colNum % 2 === 0) {
          if (idx < this.images.length) {
            cols.push({
              type: 'A',
              items: [{ src: this.images[idx], aspect: '9-16' }]
            });
            idx++;
          }
        } else {
          const items = [];
          if (idx < this.images.length) {
            items.push({ src: this.images[idx], aspect: '3-4' });
            idx++;
          }
          if (idx < this.images.length) {
            items.push({ src: this.images[idx], aspect: '16-9' });
            idx++;
          }
          if (items.length > 0) {
            cols.push({ type: 'B', items });
          }
        }
        colNum++;
      }
      return cols;
    }
  },
  methods: {
    openImagePreview(src) {
      this.selectedImage = src;
    },
    selectImage(src) {
      this.selectedImage = src;
    },
    prevImage() {
      const currentIndex = this.images.indexOf(this.selectedImage);
      if (currentIndex > 0) {
        this.selectedImage = this.images[currentIndex - 1];
      } else {
        this.selectedImage = this.images[this.images.length - 1]; // Зациклить на последнее
      }
    },
    nextImage() {
      const currentIndex = this.images.indexOf(this.selectedImage);
      if (currentIndex < this.images.length - 1) {
        this.selectedImage = this.images[currentIndex + 1];
      } else {
        this.selectedImage = this.images[0]; // Зациклить на первое
      }
    },
    closeImagePreview(ev) {
        if(ev.target.classList.contains('close-mod')) {
            this.selectedImage = false
        }
    },
  }
};
</script>
<style scoped>
.gallery-container {
  display: flex;
  flex-direction: row;
  overflow-x: auto;
  gap: 20px; /* Space between columns */
  padding: 10px; /* Optional padding */
  scrollbar-width: thin; /* For Firefox */
}

.column {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: 20px; /* Space between items in column */
}

.column-wide {
  width: 320px; /* Ширина для Type A, чтобы aspect 9:16 дал точную высоту Type B */
}

.column:not(.column-wide) {
  width: 290px;
}

.item {
  position: relative;
  overflow: hidden;
  width: 100%;
}

.aspect-9-16 {
  aspect-ratio: 9 / 16;
}

.aspect-3-4 {
  aspect-ratio: 3 / 4;
}

.aspect-16-9 {
  aspect-ratio: 16 / 9;
}

.item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
  border-radius: 16px;
  cursor: pointer;
  transition: filter .3s ease;
}
.item img:hover {
    filter: brightness(70%) contrast(120%);
}
.image-preview {
    position: relative;
    height: 100vh;
}
.preview-thumbnails {
    position: absolute;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%);
    width: 600px;
    overflow-x: scroll;
    height: 120px;
    overflow-y: hidden;
    display: flex;
    gap: 20px;
}
.preview-main {
    margin-top: -200px;
    width: 98vw;
    height: 712px;
    overflow: hidden;
    display: flex;
    justify-content: space-between;
}
.preview-main > img {
    max-width: 700px;
    object-fit: contain;
}
.rotatte {
    transform: rotate(180deg);
}
.preview-thumbnails > img {
    filter: brightness(50%);
    transition: filter .3 ease;
    cursor: pointer;
}
.thumbnail-active {
    filter: brightness(100%) !important;
}
.arrow {
    padding: 24px;
}
</style>