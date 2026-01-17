<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../../stores/cart'
import { useProductStore } from '../../stores/products'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const router = useRouter()
const cartStore = useCartStore()
const productStore = useProductStore()

const isInWishlist = computed(() => productStore.isInWishlist(props.product.id))

const goToProduct = () => {
  router.push(`/product/${props.product.id}`)
}

const toggleWishlist = (e) => {
  e.stopPropagation()
  productStore.toggleWishlist(props.product.id)
  if (window.$toast) {
    window.$toast(
      isInWishlist.value ? 'Đã xóa khỏi yêu thích' : 'Đã thêm vào yêu thích',
      'success'
    )
  }
}

const addToCart = (e) => {
  e.stopPropagation()
  cartStore.addItem({
    id: props.product.id,
    name: props.product.name,
    price: props.product.price,
    image: props.product.image,
    color: props.product.colors[0]?.name || 'Default',
    size: props.product.sizes[0] || 'M'
  })
  if (window.$toast) {
    window.$toast('Đã thêm vào giỏ hàng!', 'success')
  }
}
</script>

<template>
  <div class="product-card" @click="goToProduct">
    <div class="product-image">
      <span v-if="product.discount" class="product-badge sale">-{{ product.discount }}%</span>
      <span v-if="product.isNew" class="product-badge new">Mới</span>
      <img :src="product.image" :alt="product.name" loading="lazy">
      <div class="product-actions">
        <button 
          class="action-btn wishlist"
          :class="{ active: isInWishlist }"
          @click="toggleWishlist"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" :fill="isInWishlist ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
        <button class="action-btn cart" @click="addToCart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
        </button>
      </div>
    </div>
    <div class="product-colors">
      <span 
        v-for="color in product.colors?.slice(0, 4)" 
        :key="color.name"
        class="color-dot"
        :style="{ background: color.code }"
        :title="color.name"
      ></span>
    </div>
    <div class="product-info">
      <h3 class="product-name">{{ product.name }}</h3>
      <div class="product-price">
        <span class="price-sale">{{ product.price.toLocaleString() }}đ</span>
        <span v-if="product.originalPrice > product.price" class="price-original">
          {{ product.originalPrice.toLocaleString() }}đ
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
}

.product-card:hover {
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
  transform: translateY(-5px);
}

.product-image {
  position: relative;
  aspect-ratio: 3/4;
  overflow: hidden;
  background: #f5f5f5;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.product-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 5px 12px;
  font-size: 11px;
  font-weight: 700;
  border-radius: 4px;
  text-transform: uppercase;
  z-index: 1;
}

.product-badge.sale {
  background: #DA291C;
  color: white;
}

.product-badge.new {
  background: #10b981;
  color: white;
  top: auto;
  left: 10px;
  bottom: auto;
}

.product-badge.sale + .product-badge.new {
  top: 40px;
}

.product-actions {
  position: absolute;
  bottom: 10px;
  right: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  opacity: 0;
  transform: translateY(10px);
  transition: all 0.3s;
}

.product-card:hover .product-actions {
  opacity: 1;
  transform: translateY(0);
}

.action-btn {
  width: 40px;
  height: 40px;
  background: white;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  color: #666;
  cursor: pointer;
  transition: all 0.2s;
}

.action-btn:hover {
  background: #DA291C;
  color: white;
}

.action-btn.wishlist.active {
  background: #DA291C;
  color: white;
}

.product-colors {
  display: flex;
  gap: 8px;
  padding: 12px 15px;
}

.color-dot {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid transparent;
  cursor: pointer;
  transition: border-color 0.2s;
  box-shadow: 0 0 0 1px rgba(0,0,0,0.1);
}

.color-dot:hover {
  border-color: #1a1a1a;
}

.product-info {
  padding: 0 15px 15px;
}

.product-name {
  font-size: 13px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 8px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-price {
  display: flex;
  align-items: center;
  gap: 10px;
}

.price-sale {
  font-size: 15px;
  font-weight: 700;
  color: #DA291C;
}

.price-original {
  font-size: 13px;
  color: #999;
  text-decoration: line-through;
}
</style>
