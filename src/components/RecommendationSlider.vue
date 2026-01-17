<script setup>
import { computed } from 'vue'
import ProductCard from './ui/ProductCard.vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    default: ''
  },
  products: {
    type: Array,
    required: true
  },
  type: {
    type: String,
    default: 'default' // default, ai, trending
  },
  showViewAll: {
    type: Boolean,
    default: false
  },
  viewAllLink: {
    type: String,
    default: '/products'
  }
})

const modules = [Navigation, Autoplay]

const typeIcons = {
  default: '',
  ai: '🤖',
  trending: '🔥',
  personalized: '✨',
  cart: '🛒',
  viewed: '👀'
}
</script>

<template>
  <section v-if="products.length > 0" class="recommendation-section">
    <div class="section-header">
      <div class="title-wrapper">
        <span v-if="typeIcons[type]" class="type-icon">{{ typeIcons[type] }}</span>
        <div>
          <h3 class="section-title">{{ title }}</h3>
          <p v-if="subtitle" class="section-subtitle">{{ subtitle }}</p>
        </div>
      </div>
      <router-link v-if="showViewAll" :to="viewAllLink" class="view-all">
        Xem tất cả →
      </router-link>
    </div>

    <Swiper
      :modules="modules"
      :slides-per-view="4"
      :space-between="20"
      :navigation="true"
      :breakpoints="{
        320: { slidesPerView: 1.5, spaceBetween: 10 },
        500: { slidesPerView: 2, spaceBetween: 15 },
        768: { slidesPerView: 3, spaceBetween: 15 },
        1024: { slidesPerView: 4, spaceBetween: 20 }
      }"
      class="recommendation-slider"
    >
      <SwiperSlide v-for="product in products" :key="product.id">
        <ProductCard :product="product" />
      </SwiperSlide>
    </Swiper>
  </section>
</template>

<style scoped>
.recommendation-section {
  margin: 40px 0;
  padding: 30px 0;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.title-wrapper {
  display: flex;
  align-items: center;
  gap: 15px;
}

.type-icon {
  font-size: 32px;
  background: linear-gradient(135deg, #f8f9fa, #e9ecef);
  width: 50px;
  height: 50px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.section-title {
  font-size: 20px;
  font-weight: 700;
  text-transform: uppercase;
  margin-bottom: 4px;
}

.section-subtitle {
  font-size: 13px;
  color: #666;
}

.view-all {
  font-size: 14px;
  color: var(--primary-red);
  font-weight: 600;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: gap 0.2s;
}

.view-all:hover {
  gap: 10px;
}

.recommendation-slider {
  padding: 5px;
}

.recommendation-slider :deep(.swiper-button-prev),
.recommendation-slider :deep(.swiper-button-next) {
  width: 40px;
  height: 40px;
  background: white;
  border-radius: 50%;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.recommendation-slider :deep(.swiper-button-prev)::after,
.recommendation-slider :deep(.swiper-button-next)::after {
  font-size: 14px;
  font-weight: bold;
  color: #333;
}

.recommendation-slider :deep(.swiper-button-disabled) {
  opacity: 0;
}
</style>
