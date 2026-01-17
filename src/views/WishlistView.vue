<script setup>
import { computed } from 'vue'
import { useProductStore } from '../stores/products'
import ProductCard from '../components/ui/ProductCard.vue'

const productStore = useProductStore()
const wishlistProducts = computed(() => productStore.wishlistProducts)
</script>

<template>
  <div class="wishlist-page">
    <div class="container">
      <h1 class="page-title">Sản phẩm yêu thích</h1>
      
      <div v-if="wishlistProducts.length" class="products-grid">
        <ProductCard v-for="product in wishlistProducts" :key="product.id" :product="product" />
      </div>

      <div v-else class="empty-state">
        <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
        <h3>Chưa có sản phẩm yêu thích</h3>
        <p>Hãy khám phá và thêm sản phẩm bạn yêu thích</p>
        <router-link to="/products" class="btn btn-primary">
          Khám phá sản phẩm
        </router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wishlist-page {
  padding: 40px 0 80px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 30px;
}
</style>
