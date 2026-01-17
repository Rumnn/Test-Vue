<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../../stores/user'
import { useCartStore } from '../../stores/cart'
import { useProductStore } from '../../stores/products'

const router = useRouter()
const userStore = useUserStore()
const cartStore = useCartStore()
const productStore = useProductStore()

const searchQuery = ref('')
const showSearch = ref(false)
const searchResults = ref([])

const handleSearch = () => {
  if (searchQuery.value.length > 2) {
    searchResults.value = productStore.searchProducts(searchQuery.value).slice(0, 5)
  } else {
    searchResults.value = []
  }
}

const goToProduct = (product) => {
  router.push(`/product/${product.id}`)
  searchQuery.value = ''
  searchResults.value = []
  showSearch.value = false
}

const submitSearch = () => {
  if (searchQuery.value) {
    router.push({ path: '/products', query: { q: searchQuery.value } })
    searchQuery.value = ''
    showSearch.value = false
  }
}

const handleAccountClick = () => {
  if (userStore.isLoggedIn) {
    router.push('/profile')
  } else {
    userStore.openLoginModal()
  }
}
</script>

<template>
  <!-- Top Promo Banner -->
  <div class="top-banner">
    <div class="container">
      <router-link to="/products?sale=true" class="promo-link">
        <span class="promo-text">CANIFA SHOPPING DAYS</span>
        <span class="promo-divider">|</span>
        <span>GIẢM TỚI 50%</span>
        <span class="promo-divider">|</span>
        <span>MUA 2 NHẬN 3</span>
      </router-link>
    </div>
  </div>

  <!-- Sub Header -->
  <div class="sub-header">
    <div class="container">
      <div class="sub-header-content">
        <div class="sub-header-item">
          <span>🔄</span>
          <span>ĐỔI HÀNG MIỄN PHÍ - TẠI TẤT CẢ CỬA HÀNG TRONG 30 NGÀY</span>
        </div>
      </div>
    </div>
  </div>

  <!-- Main Header -->
  <header class="main-header">
    <div class="container">
      <div class="header-content">
        <!-- Logo -->
        <router-link to="/" class="logo">
          <img src="https://canifa.com/assets/images/logo.svg" alt="CANIFA" class="logo-img">
        </router-link>

        <!-- Search Bar -->
        <div class="search-bar" :class="{ active: showSearch }">
          <input 
            type="text" 
            placeholder="Tìm kiếm sản phẩm..." 
            class="search-input"
            v-model="searchQuery"
            @input="handleSearch"
            @focus="showSearch = true"
            @keypress.enter="submitSearch"
          >
          <button class="search-btn" @click="submitSearch">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </button>
          
          <!-- Search Results Dropdown -->
          <div v-if="searchResults.length > 0" class="search-dropdown">
            <div 
              v-for="product in searchResults" 
              :key="product.id" 
              class="search-result-item"
              @click="goToProduct(product)"
            >
              <img :src="product.image" :alt="product.name" class="result-image">
              <div class="result-info">
                <p class="result-name">{{ product.name }}</p>
                <p class="result-price">{{ product.price.toLocaleString() }}đ</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Header Icons -->
        <div class="header-icons">
          <router-link to="/wishlist" class="header-icon-link">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            <span>Yêu thích</span>
            <span v-if="productStore.wishlist.length" class="icon-badge">{{ productStore.wishlist.length }}</span>
          </router-link>
          
          <a href="#" class="header-icon-link" @click.prevent="handleAccountClick">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            <span>{{ userStore.isLoggedIn ? userStore.userName : 'Tài khoản' }}</span>
          </a>
          
          <router-link to="/cart" class="header-icon-link cart-link">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <span>Giỏ hàng</span>
            <span v-if="cartStore.itemCount" class="cart-count">{{ cartStore.itemCount }}</span>
          </router-link>
        </div>
      </div>
    </div>
  </header>

  <!-- Navigation Menu -->
  <nav class="main-nav">
    <div class="container">
      <ul class="nav-menu">
        <li class="nav-item sale-item">
          <router-link to="/products?sale=true" class="nav-link sale-link">CANIFA SHOPPING DAY</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/products?category=nu" class="nav-link">NỮ</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/products?category=nam" class="nav-link">NAM</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/products?category=be-gai" class="nav-link">BÉ GÁI</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/products?category=be-trai" class="nav-link">BÉ TRAI</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/products?new=true" class="nav-link">SẢN PHẨM MỚI</router-link>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.top-banner {
  background: var(--primary-red, #DA291C);
  padding: 10px 0;
}

.promo-link {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  color: white;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
}

.promo-divider {
  opacity: 0.5;
}

.sub-header {
  background: #f5f5f5;
  padding: 8px 0;
  border-bottom: 1px solid #e5e5e5;
}

.sub-header-content {
  display: flex;
  justify-content: center;
}

.sub-header-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #666;
}

.main-header {
  background: white;
  padding: 15px 0;
  border-bottom: 1px solid #e5e5e5;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
}

.logo-img {
  height: 36px;
}

.search-bar {
  flex: 1;
  max-width: 500px;
  display: flex;
  align-items: center;
  background: #f5f5f5;
  border-radius: 25px;
  padding: 0 20px;
  border: 1px solid #e5e5e5;
  position: relative;
  transition: all 0.2s;
}

.search-bar:focus-within,
.search-bar.active {
  border-color: var(--primary-red, #DA291C);
  box-shadow: 0 0 0 3px rgba(218, 41, 28, 0.1);
}

.search-input {
  flex: 1;
  padding: 12px 0;
  font-size: 14px;
  background: transparent;
  border: none;
  outline: none;
}

.search-btn {
  color: #666;
  padding: 8px;
  background: none;
  border: none;
  cursor: pointer;
}

.search-btn:hover {
  color: var(--primary-red, #DA291C);
}

.search-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.15);
  margin-top: 10px;
  overflow: hidden;
  z-index: 100;
}

.search-result-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 15px;
  cursor: pointer;
  transition: background 0.2s;
}

.search-result-item:hover {
  background: #f5f5f5;
}

.result-image {
  width: 50px;
  height: 65px;
  object-fit: cover;
  border-radius: 6px;
}

.result-name {
  font-size: 13px;
  font-weight: 500;
  margin-bottom: 4px;
}

.result-price {
  font-size: 13px;
  color: var(--primary-red, #DA291C);
  font-weight: 600;
}

.header-icons {
  display: flex;
  align-items: center;
  gap: 25px;
}

.header-icon-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: #666;
  font-size: 11px;
  position: relative;
  text-decoration: none;
}

.header-icon-link:hover {
  color: var(--primary-red, #DA291C);
}

.icon-badge,
.cart-count {
  position: absolute;
  top: -5px;
  right: -8px;
  background: var(--primary-red, #DA291C);
  color: white;
  font-size: 10px;
  font-weight: 600;
  min-width: 18px;
  height: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.main-nav {
  background: white;
  border-bottom: 1px solid #e5e5e5;
  position: sticky;
  top: 66px;
  z-index: 999;
}

.nav-menu {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-link {
  display: block;
  padding: 14px 18px;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  color: #1a1a1a;
  text-decoration: none;
  transition: color 0.2s;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--primary-red, #DA291C);
}

.sale-link {
  color: var(--primary-red, #DA291C) !important;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
}
</style>
