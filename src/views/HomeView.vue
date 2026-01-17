<script setup>
import { ref, onMounted } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import ProductCard from '../components/ui/ProductCard.vue'
import RecommendationSlider from '../components/RecommendationSlider.vue'
import { useProductStore } from '../stores/products'
import { useRecommendationStore } from '../stores/recommendation'

const productStore = useProductStore()
const recommendationStore = useRecommendationStore()
const saleProducts = ref([])
const newProducts = ref([])

onMounted(() => {
  saleProducts.value = productStore.saleProducts
  newProducts.value = productStore.newProducts
})

const heroSlides = [
  {
    image: 'https://media.canifa.com/Simiconnector/list_banner_mobile21Jan2025_IMG1737426609316_1500x652_100.webp',
    title: 'CANIFA SHOPPING DAYS',
    subtitle: 'GIẢM TỚI 50%',
    cta: 'MUA NGAY'
  },
  {
    image: 'https://media.canifa.com/Simiconnector/ssdsdsd_IMG1737348091628_1500x652_100.webp',
    title: 'NEW COLLECTION',
    subtitle: 'XUÂN HÈ 2025',
    cta: 'KHÁM PHÁ'
  }
]

const categories = [
  { name: 'Nữ', image: 'https://media.canifa.com/Simiconnector/Nu_IMG1706073188655_400x550_100.webp', link: '/products?category=nu' },
  { name: 'Nam', image: 'https://media.canifa.com/Simiconnector/Nam_IMG1706073195706_400x550_100.webp', link: '/products?category=nam' },
  { name: 'Bé Gái', image: 'https://media.canifa.com/Simiconnector/Begai_IMG1706073201929_400x550_100.webp', link: '/products?category=be-gai' },
  { name: 'Bé Trai', image: 'https://media.canifa.com/Simiconnector/Betrai_IMG1706073206953_400x550_100.webp', link: '/products?category=be-trai' }
]

const modules = [Autoplay, Pagination, Navigation]
</script>

<template>
  <div class="home-page">
    <!-- Hero Banner -->
    <section class="hero-section">
      <Swiper
        :modules="modules"
        :slides-per-view="1"
        :loop="true"
        :autoplay="{ delay: 5000 }"
        :pagination="{ clickable: true }"
        :navigation="true"
        class="hero-slider"
      >
        <SwiperSlide v-for="(slide, index) in heroSlides" :key="index">
          <div class="hero-slide">
            <img :src="slide.image" :alt="slide.title">
            <div class="hero-content">
              <h2>{{ slide.title }}</h2>
              <p>{{ slide.subtitle }}</p>
              <router-link to="/products" class="btn btn-primary btn-lg">{{ slide.cta }}</router-link>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>

    <!-- Categories -->
    <section class="categories-section">
      <div class="container">
        <h2 class="section-title">DANH MỤC SẢN PHẨM</h2>
        <div class="categories-grid">
          <router-link 
            v-for="cat in categories" 
            :key="cat.name" 
            :to="cat.link" 
            class="category-card"
          >
            <img :src="cat.image" :alt="cat.name">
            <h3>{{ cat.name }}</h3>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Sale Products -->
    <section class="products-section">
      <div class="container">
        <h2 class="section-title">
          <span class="sale-badge">SALE</span>
          SẢN PHẨM KHUYẾN MÃI
        </h2>
        <div class="products-grid">
          <ProductCard 
            v-for="product in saleProducts" 
            :key="product.id" 
            :product="product" 
          />
        </div>
        <div class="text-center mt-20">
          <router-link to="/products?sale=true" class="btn btn-secondary">
            Xem tất cả <span>→</span>
          </router-link>
        </div>
      </div>
    </section>

    <!-- New Arrivals -->
    <section class="products-section">
      <div class="container">
        <h2 class="section-title">SẢN PHẨM MỚI</h2>
        <div class="products-grid">
          <ProductCard 
            v-for="product in newProducts" 
            :key="product.id" 
            :product="product" 
          />
        </div>
        <div class="text-center mt-20">
          <router-link to="/products?new=true" class="btn btn-secondary">
            Xem tất cả <span>→</span>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Banner Promo -->
    <section class="promo-banner-section">
      <div class="container">
        <div class="promo-banners">
          <a href="/products?category=nu" class="promo-banner">
            <img src="https://media.canifa.com/Simiconnector/NU_MUA2NHAN3_M_1_IMG1737354068779_730x366_100.webp" alt="Sale Nữ">
          </a>
          <a href="/products?category=nam" class="promo-banner">
            <img src="https://media.canifa.com/Simiconnector/NAM_MUA2NHAN3_M_1_IMG1737354062298_730x366_100.webp" alt="Sale Nam">
          </a>
        </div>
      </div>
    </section>

    <!-- AI Recommendations: Recently Viewed -->
    <section v-if="recommendationStore.recentlyViewed.length > 0" class="ai-section">
      <div class="container">
        <RecommendationSlider
          title="Đã xem gần đây"
          subtitle="Các sản phẩm bạn đã xem trước đó"
          :products="recommendationStore.recentlyViewed"
          type="viewed"
        />
      </div>
    </section>

    <!-- AI Recommendations: For You -->
    <section v-if="recommendationStore.forYou.length > 0" class="ai-section">
      <div class="container">
        <RecommendationSlider
          title="Gợi ý dành cho bạn"
          subtitle="Dựa trên sở thích của bạn"
          :products="recommendationStore.forYou"
          type="ai"
          :show-view-all="true"
          view-all-link="/products"
        />
      </div>
    </section>

    <!-- AI Recommendations: Trending -->
    <section class="ai-section">
      <div class="container">
        <RecommendationSlider
          title="Xu hướng hot"
          subtitle="Sản phẩm được yêu thích nhất"
          :products="recommendationStore.trending"
          type="trending"
          :show-view-all="true"
          view-all-link="/products?trending=true"
        />
      </div>
    </section>

    <!-- AI Recommendations: Personalized Deals -->
    <section v-if="recommendationStore.personalizedDeals.length > 0" class="ai-section deals-section">
      <div class="container">
        <RecommendationSlider
          title="Ưu đãi dành riêng cho bạn"
          subtitle="Deals được chọn lọc theo sở thích"
          :products="recommendationStore.personalizedDeals"
          type="personalized"
        />
      </div>
    </section>

    <!-- Features -->
    <section class="features-section">
      <div class="container">
        <div class="features-grid">
          <div class="feature-item">
            <div class="feature-icon">🚚</div>
            <h4>Miễn phí giao hàng</h4>
            <p>Đơn hàng từ 499.000đ</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">🔄</div>
            <h4>Đổi hàng miễn phí</h4>
            <p>Trong vòng 30 ngày</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">💳</div>
            <h4>Thanh toán linh hoạt</h4>
            <p>COD, VNPAY, MoMo</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">📞</div>
            <h4>Hỗ trợ 24/7</h4>
            <p>Hotline: 1800 6061</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  padding-bottom: 40px;
}

/* Hero */
.hero-section {
  margin-bottom: 50px;
}

.hero-slider {
  height: 500px;
}

.hero-slide {
  position: relative;
  height: 100%;
}

.hero-slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-content {
  position: absolute;
  bottom: 80px;
  left: 60px;
  color: white;
  text-shadow: 0 2px 10px rgba(0,0,0,0.3);
}

.hero-content h2 {
  font-size: 48px;
  font-weight: 800;
  margin-bottom: 10px;
}

.hero-content p {
  font-size: 24px;
  margin-bottom: 25px;
}

/* Categories */
.categories-section {
  padding: 50px 0;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 25px;
}

.category-card {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  aspect-ratio: 3/4;
}

.category-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;
}

.category-card:hover img {
  transform: scale(1.05);
}

.category-card h3 {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 30px 20px;
  background: linear-gradient(transparent, rgba(0,0,0,0.7));
  color: white;
  font-size: 20px;
  font-weight: 700;
  text-transform: uppercase;
}

/* Products */
.products-section {
  padding: 50px 0;
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
}

.sale-badge {
  background: var(--primary-red);
  color: white;
  padding: 6px 15px;
  border-radius: 4px;
  font-size: 14px;
}

/* Promo Banners */
.promo-banner-section {
  padding: 20px 0;
}

.promo-banners {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 25px;
}

.promo-banner {
  border-radius: 12px;
  overflow: hidden;
}

.promo-banner img {
  width: 100%;
  height: auto;
  transition: transform 0.3s;
}

.promo-banner:hover img {
  transform: scale(1.02);
}

/* Features */
.features-section {
  padding: 50px 0;
  background: #f8f9fa;
  margin-top: 50px;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
}

.feature-item {
  text-align: center;
}

.feature-icon {
  font-size: 36px;
  margin-bottom: 15px;
}

.feature-item h4 {
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 5px;
}

.feature-item p {
  font-size: 13px;
  color: #666;
}

/* Responsive */
@media (max-width: 1000px) {
  .categories-grid,
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .hero-content h2 {
    font-size: 32px;
  }
}

@media (max-width: 600px) {
  .promo-banners {
    grid-template-columns: 1fr;
  }
  
  .hero-slider {
    height: 300px;
  }
  
  .hero-content {
    left: 20px;
    bottom: 40px;
  }
  
  .hero-content h2 {
    font-size: 24px;
  }
}
</style>
