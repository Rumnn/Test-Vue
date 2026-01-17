<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '../stores/products'
import { useCartStore } from '../stores/cart'
import { useRecommendationStore } from '../stores/recommendation'
import ProductCard from '../components/ui/ProductCard.vue'
import RecommendationSlider from '../components/RecommendationSlider.vue'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const cartStore = useCartStore()
const recommendationStore = useRecommendationStore()

const product = computed(() => productStore.getProductById(route.params.id))
const selectedColor = ref('')
const selectedSize = ref('')
const quantity = ref(1)
const activeImage = ref(0)

// Track product view
onMounted(() => {
  if (product.value) {
    selectedColor.value = product.value.colors[0]?.name
    selectedSize.value = product.value.sizes[0]
    recommendationStore.trackView(product.value.id)
  }
})

// Track when navigating between products
watch(() => route.params.id, (newId) => {
  if (newId) {
    recommendationStore.trackView(parseInt(newId))
    activeImage.value = 0
    quantity.value = 1
  }
})

const isInWishlist = computed(() => productStore.isInWishlist(product.value?.id))

// Use AI-powered similar products
const similarProducts = computed(() => {
  if (!product.value) return []
  return recommendationStore.getSimilarProducts(product.value.id, 6)
})

// Frequently bought together
const boughtTogether = computed(() => {
  if (!product.value) return []
  return recommendationStore.getFrequentlyBoughtTogether(product.value.id, 4)
})

const addToCart = () => {
  if (!selectedSize.value) {
    window.$toast?.('Vui lòng chọn size', 'error')
    return
  }
  cartStore.addItem({
    id: product.value.id,
    name: product.value.name,
    price: product.value.price,
    image: product.value.image,
    color: selectedColor.value,
    size: selectedSize.value,
    qty: quantity.value
  })
  window.$toast?.('Đã thêm vào giỏ hàng!', 'success')
}

const buyNow = () => {
  addToCart()
  router.push('/cart')
}

const toggleWishlist = () => {
  productStore.toggleWishlist(product.value.id)
  window.$toast?.(
    isInWishlist.value ? 'Đã xóa khỏi yêu thích' : 'Đã thêm vào yêu thích',
    'success'
  )
}
</script>

<template>
  <div v-if="product" class="product-detail-page">
    <div class="container">
      <!-- Breadcrumb -->
      <div class="breadcrumb">
        <router-link to="/">Trang chủ</router-link>
        <span>/</span>
        <router-link to="/products">Sản phẩm</router-link>
        <span>/</span>
        <span>{{ product.name }}</span>
      </div>

      <div class="product-main">
        <!-- Gallery -->
        <div class="product-gallery">
          <div class="main-image">
            <img :src="product.images[activeImage] || product.image" :alt="product.name">
            <span v-if="product.discount" class="badge badge-sale">-{{ product.discount }}%</span>
          </div>
          <div class="thumbnails">
            <button 
              v-for="(img, idx) in product.images" 
              :key="idx"
              :class="['thumb', { active: activeImage === idx }]"
              @click="activeImage = idx"
            >
              <img :src="img" :alt="`${product.name} ${idx + 1}`">
            </button>
          </div>
        </div>

        <!-- Product Info -->
        <div class="product-info">
          <h1 class="product-name">{{ product.name }}</h1>
          <p class="product-sku">SKU: {{ product.sku }}</p>

          <div class="product-rating">
            <div class="stars">
              <span v-for="i in 5" :key="i" class="star" :class="{ filled: i <= product.rating }">★</span>
            </div>
            <span class="rating-count">({{ product.reviewCount }} đánh giá)</span>
          </div>

          <div class="product-price">
            <span class="price-current">{{ product.price.toLocaleString() }}đ</span>
            <span v-if="product.originalPrice > product.price" class="price-original">
              {{ product.originalPrice.toLocaleString() }}đ
            </span>
            <span v-if="product.discount" class="price-discount">-{{ product.discount }}%</span>
          </div>

          <!-- Color Selection -->
          <div class="option-group">
            <label>Màu sắc: <strong>{{ selectedColor }}</strong></label>
            <div class="color-options">
              <button 
                v-for="color in product.colors" 
                :key="color.name"
                :class="['color-btn', { active: selectedColor === color.name }]"
                :style="{ background: color.code }"
                :title="color.name"
                @click="selectedColor = color.name"
              ></button>
            </div>
          </div>

          <!-- Size Selection -->
          <div class="option-group">
            <label>Kích cỡ: <strong>{{ selectedSize }}</strong></label>
            <div class="size-options">
              <button 
                v-for="size in product.sizes" 
                :key="size"
                :class="['size-btn', { active: selectedSize === size }]"
                @click="selectedSize = size"
              >
                {{ size }}
              </button>
            </div>
          </div>

          <!-- Quantity -->
          <div class="option-group">
            <label>Số lượng</label>
            <div class="quantity-selector">
              <button @click="quantity = Math.max(1, quantity - 1)">-</button>
              <input type="number" v-model.number="quantity" min="1">
              <button @click="quantity++">+</button>
            </div>
          </div>

          <!-- Actions -->
          <div class="action-buttons">
            <button class="btn btn-primary btn-lg" @click="addToCart">
              Thêm vào giỏ hàng
            </button>
            <button class="btn btn-buy btn-lg" @click="buyNow">
              Mua ngay
            </button>
          </div>

          <button class="wishlist-btn" @click="toggleWishlist">
            <svg width="20" height="20" viewBox="0 0 24 24" :fill="isInWishlist ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            {{ isInWishlist ? 'Đã thêm vào yêu thích' : 'Thêm vào yêu thích' }}
          </button>

          <!-- Features -->
          <div class="product-features">
            <div class="feature">🚚 Miễn phí vận chuyển đơn từ 499K</div>
            <div class="feature">🔄 Đổi hàng miễn phí trong 30 ngày</div>
            <div class="feature">✅ Cam kết hàng chính hãng</div>
          </div>
        </div>
      </div>

      <!-- Description -->
      <div class="product-description">
        <h3>Mô tả sản phẩm</h3>
        <p>{{ product.description }}</p>
        <ul>
          <li><strong>Chất liệu:</strong> {{ product.material }}</li>
          <li><strong>Xuất xứ:</strong> {{ product.origin }}</li>
        </ul>
      </div>

      <!-- AI: Frequently Bought Together -->
      <section v-if="boughtTogether.length" class="ai-recommendation-section">
        <RecommendationSlider
          title="Thường được mua cùng"
          subtitle="Khách hàng cũng hay mua kèm"
          :products="boughtTogether"
          type="cart"
        />
      </section>

      <!-- AI: Similar Products -->
      <section v-if="similarProducts.length" class="ai-recommendation-section">
        <RecommendationSlider
          title="Sản phẩm tương tự"
          subtitle="Được gợi ý bởi AI dựa trên đặc điểm sản phẩm"
          :products="similarProducts"
          type="ai"
          :show-view-all="true"
          view-all-link="/products"
        />
      </section>
    </div>
  </div>
</template>

<style scoped>
.product-detail-page {
  padding: 30px 0 60px;
}

.breadcrumb {
  margin-bottom: 25px;
}

.product-main {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  margin-bottom: 50px;
}

/* Gallery */
.product-gallery {
  position: sticky;
  top: 120px;
}

.main-image {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 15px;
}

.main-image img {
  width: 100%;
  aspect-ratio: 3/4;
  object-fit: cover;
}

.thumbnails {
  display: flex;
  gap: 10px;
}

.thumb {
  width: 80px;
  height: 100px;
  border: 2px solid transparent;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  padding: 0;
  transition: border-color 0.2s;
}

.thumb.active {
  border-color: var(--primary-red);
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Product Info */
.product-name {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 8px;
}

.product-sku {
  font-size: 13px;
  color: #999;
  margin-bottom: 15px;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.stars {
  display: flex;
}

.star {
  color: #ddd;
  font-size: 18px;
}

.star.filled {
  color: #f59e0b;
}

.rating-count {
  font-size: 13px;
  color: #666;
}

.product-price {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 25px;
}

.price-current {
  font-size: 28px;
  font-weight: 700;
  color: var(--primary-red);
}

.price-original {
  font-size: 18px;
  color: #999;
  text-decoration: line-through;
}

.price-discount {
  background: var(--primary-red);
  color: white;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 600;
}

/* Options */
.option-group {
  margin-bottom: 20px;
}

.option-group label {
  display: block;
  font-size: 14px;
  margin-bottom: 10px;
}

.color-options {
  display: flex;
  gap: 10px;
}

.color-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 3px solid transparent;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 0 0 1px rgba(0,0,0,0.1);
}

.color-btn.active {
  border-color: #333;
}

.size-options {
  display: flex;
  gap: 10px;
}

.size-btn {
  min-width: 50px;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.size-btn:hover {
  border-color: #333;
}

.size-btn.active {
  background: #333;
  color: white;
  border-color: #333;
}

.quantity-selector {
  display: flex;
  align-items: center;
  width: fit-content;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
}

.quantity-selector button {
  width: 45px;
  height: 45px;
  background: #f5f5f5;
  border: none;
  font-size: 18px;
  cursor: pointer;
}

.quantity-selector input {
  width: 60px;
  height: 45px;
  text-align: center;
  border: none;
  font-size: 16px;
  font-weight: 600;
}

/* Actions */
.action-buttons {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
}

.action-buttons .btn {
  flex: 1;
}

.btn-buy {
  background: #333;
  color: white;
}

.wishlist-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  background: none;
  border: none;
  color: #666;
  font-size: 14px;
  cursor: pointer;
}

.wishlist-btn:hover {
  color: var(--primary-red);
}

.product-features {
  background: #f8f9fa;
  border-radius: 10px;
  padding: 20px;
  margin-top: 25px;
}

.feature {
  padding: 8px 0;
  font-size: 13px;
}

/* Description */
.product-description {
  background: white;
  border-radius: 12px;
  padding: 30px;
  border: 1px solid #eee;
  margin-bottom: 50px;
}

.product-description h3 {
  font-size: 18px;
  margin-bottom: 15px;
}

.product-description p {
  line-height: 1.8;
  color: #666;
  margin-bottom: 15px;
}

.product-description ul {
  list-style: none;
}

.product-description li {
  padding: 8px 0;
  color: #666;
}

/* Responsive */
@media (max-width: 900px) {
  .product-main {
    grid-template-columns: 1fr;
  }
  
  .product-gallery {
    position: static;
  }
}
</style>
