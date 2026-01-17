<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '../stores/products'
import ProductCard from '../components/ui/ProductCard.vue'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()

const filters = ref({
  category: route.query.category || '',
  sortBy: route.query.sortBy || 'newest',
  sale: route.query.sale === 'true',
  minPrice: null,
  maxPrice: null,
  colors: [],
  sizes: []
})

const products = computed(() => {
  return productStore.filterProducts({
    category: filters.value.category,
    sortBy: filters.value.sortBy,
    onSale: filters.value.sale,
    minPrice: filters.value.minPrice,
    maxPrice: filters.value.maxPrice,
    colors: filters.value.colors,
    sizes: filters.value.sizes
  })
})

const categoryTitle = computed(() => {
  const titles = {
    'nu': 'Thời Trang Nữ',
    'nam': 'Thời Trang Nam',
    'be-gai': 'Thời Trang Bé Gái',
    'be-trai': 'Thời Trang Bé Trai'
  }
  return titles[filters.value.category] || 'Tất Cả Sản Phẩm'
})

const sortOptions = [
  { value: 'newest', label: 'Mới nhất' },
  { value: 'price-asc', label: 'Giá: Thấp đến Cao' },
  { value: 'price-desc', label: 'Giá: Cao đến Thấp' }
]

const colorOptions = ['Đen', 'Trắng', 'Be', 'Navy', 'Xám', 'Đỏ đô', 'Hồng']
const sizeOptions = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

const updateSort = (val) => {
  filters.value.sortBy = val
  updateQuery()
}

const toggleColor = (color) => {
  const idx = filters.value.colors.indexOf(color)
  if (idx > -1) {
    filters.value.colors.splice(idx, 1)
  } else {
    filters.value.colors.push(color)
  }
}

const toggleSize = (size) => {
  const idx = filters.value.sizes.indexOf(size)
  if (idx > -1) {
    filters.value.sizes.splice(idx, 1)
  } else {
    filters.value.sizes.push(size)
  }
}

const updateQuery = () => {
  router.push({
    query: {
      ...(filters.value.category && { category: filters.value.category }),
      ...(filters.value.sale && { sale: 'true' }),
      ...(filters.value.sortBy !== 'newest' && { sortBy: filters.value.sortBy })
    }
  })
}

const clearFilters = () => {
  filters.value = {
    category: '',
    sortBy: 'newest',
    sale: false,
    minPrice: null,
    maxPrice: null,
    colors: [],
    sizes: []
  }
  router.push('/products')
}

watch(() => route.query, (query) => {
  filters.value.category = query.category || ''
  filters.value.sale = query.sale === 'true'
  filters.value.sortBy = query.sortBy || 'newest'
}, { immediate: true })
</script>

<template>
  <div class="products-page">
    <!-- Page Header -->
    <div class="page-header">
      <div class="container">
        <div class="breadcrumb">
          <router-link to="/">Trang chủ</router-link>
          <span>/</span>
          <span>{{ categoryTitle }}</span>
        </div>
        <h1 class="page-title">{{ categoryTitle }}</h1>
      </div>
    </div>

    <div class="container">
      <div class="products-layout">
        <!-- Sidebar Filters -->
        <aside class="filters-sidebar">
          <div class="filter-section">
            <h4>Danh mục</h4>
            <ul class="filter-list">
              <li>
                <label class="filter-checkbox">
                  <input type="radio" v-model="filters.category" value="" @change="updateQuery">
                  <span>Tất cả</span>
                </label>
              </li>
              <li>
                <label class="filter-checkbox">
                  <input type="radio" v-model="filters.category" value="nu" @change="updateQuery">
                  <span>Nữ</span>
                </label>
              </li>
              <li>
                <label class="filter-checkbox">
                  <input type="radio" v-model="filters.category" value="nam" @change="updateQuery">
                  <span>Nam</span>
                </label>
              </li>
              <li>
                <label class="filter-checkbox">
                  <input type="radio" v-model="filters.category" value="be-gai" @change="updateQuery">
                  <span>Bé Gái</span>
                </label>
              </li>
              <li>
                <label class="filter-checkbox">
                  <input type="radio" v-model="filters.category" value="be-trai" @change="updateQuery">
                  <span>Bé Trai</span>
                </label>
              </li>
            </ul>
          </div>

          <div class="filter-section">
            <h4>Màu sắc</h4>
            <div class="color-filters">
              <button 
                v-for="color in colorOptions" 
                :key="color"
                :class="['color-btn', { active: filters.colors.includes(color) }]"
                @click="toggleColor(color)"
              >
                {{ color }}
              </button>
            </div>
          </div>

          <div class="filter-section">
            <h4>Kích cỡ</h4>
            <div class="size-filters">
              <button 
                v-for="size in sizeOptions" 
                :key="size"
                :class="['size-btn', { active: filters.sizes.includes(size) }]"
                @click="toggleSize(size)"
              >
                {{ size }}
              </button>
            </div>
          </div>

          <div class="filter-section">
            <label class="filter-checkbox">
              <input type="checkbox" v-model="filters.sale">
              <span>Chỉ xem hàng sale</span>
            </label>
          </div>

          <button class="btn btn-secondary" @click="clearFilters" style="width: 100%">
            Xóa bộ lọc
          </button>
        </aside>

        <!-- Products Grid -->
        <div class="products-content">
          <div class="products-header">
            <p class="product-count">{{ products.length }} sản phẩm</p>
            <select 
              class="sort-select" 
              :value="filters.sortBy"
              @change="updateSort($event.target.value)"
            >
              <option v-for="opt in sortOptions" :key="opt.value" :value="opt.value">
                {{ opt.label }}
              </option>
            </select>
          </div>

          <div v-if="products.length" class="products-grid">
            <ProductCard 
              v-for="product in products" 
              :key="product.id" 
              :product="product" 
            />
          </div>

          <div v-else class="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
            <h3>Không tìm thấy sản phẩm</h3>
            <p>Thử thay đổi bộ lọc hoặc tìm kiếm khác</p>
            <button class="btn btn-primary" @click="clearFilters">Xóa bộ lọc</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.products-page {
  padding-bottom: 60px;
}

.products-layout {
  display: flex;
  gap: 30px;
  padding: 30px 0;
}

/* Sidebar */
.filters-sidebar {
  width: 260px;
  flex-shrink: 0;
}

.filter-section {
  margin-bottom: 25px;
  padding-bottom: 25px;
  border-bottom: 1px solid #eee;
}

.filter-section h4 {
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 15px;
  text-transform: uppercase;
}

.filter-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.filter-checkbox {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  font-size: 14px;
}

.filter-checkbox input {
  accent-color: var(--primary-red);
}

.color-filters,
.size-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.color-btn,
.size-btn {
  padding: 8px 12px;
  font-size: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
}

.color-btn:hover,
.size-btn:hover {
  border-color: #333;
}

.color-btn.active,
.size-btn.active {
  background: var(--primary-red);
  color: white;
  border-color: var(--primary-red);
}

/* Products */
.products-content {
  flex: 1;
}

.products-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
}

.product-count {
  font-size: 14px;
  color: #666;
}

.sort-select {
  padding: 10px 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
}

/* Responsive */
@media (max-width: 900px) {
  .products-layout {
    flex-direction: column;
  }
  
  .filters-sidebar {
    width: 100%;
  }
}
</style>
