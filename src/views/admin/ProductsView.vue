<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../../stores/user'
import { useProductStore } from '../../stores/products'

const router = useRouter()
const userStore = useUserStore()
const productStore = useProductStore()

if (!userStore.isAdmin) router.push('/')

const products = ref(productStore.products)
const searchQuery = ref('')

const menuItems = [
  { icon: '📊', label: 'Dashboard', path: '/admin' },
  { icon: '📦', label: 'Đơn hàng', path: '/admin/orders' },
  { icon: '🛍️', label: 'Sản phẩm', path: '/admin/products' },
  { icon: '👥', label: 'Khách hàng', path: '/admin/customers' },
  { icon: '🎫', label: 'Khuyến mãi', path: '/admin/promotions' }
]
</script>

<template>
  <div class="admin-layout">
    <aside class="admin-sidebar">
      <div class="sidebar-header">
        <img src="https://canifa.com/assets/images/logo.svg" alt="CANIFA" class="logo">
        <span>Admin</span>
      </div>
      <nav class="sidebar-nav">
        <router-link v-for="item in menuItems" :key="item.path" :to="item.path" class="nav-item">
          <span class="nav-icon">{{ item.icon }}</span>{{ item.label }}
        </router-link>
      </nav>
      <div class="sidebar-footer">
        <router-link to="/" class="back-btn">← Về trang chủ</router-link>
      </div>
    </aside>

    <main class="admin-main">
      <header class="admin-header">
        <h1>Quản lý sản phẩm</h1>
        <div class="header-actions">
          <input type="text" v-model="searchQuery" placeholder="Tìm sản phẩm..." class="search-input">
          <button class="btn btn-primary">+ Thêm sản phẩm</button>
        </div>
      </header>

      <div class="admin-content">
        <div class="card">
          <table class="data-table">
            <thead>
              <tr>
                <th>Sản phẩm</th>
                <th>SKU</th>
                <th>Danh mục</th>
                <th>Giá gốc</th>
                <th>Giá sale</th>
                <th>Tồn kho</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))" :key="p.id">
                <td class="product-cell">
                  <img :src="p.image" class="product-thumb">
                  <span>{{ p.name }}</span>
                </td>
                <td>{{ p.sku }}</td>
                <td>{{ p.category }}</td>
                <td>{{ p.originalPrice.toLocaleString() }}đ</td>
                <td class="text-red">{{ p.price.toLocaleString() }}đ</td>
                <td><span :class="['stock', p.inStock ? 'in-stock' : 'out']">{{ p.inStock ? 'Còn hàng' : 'Hết hàng' }}</span></td>
                <td>
                  <button class="action-btn">✏️</button>
                  <button class="action-btn">🗑️</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.admin-layout { display: flex; min-height: 100vh; }
.admin-sidebar { width: 260px; background: #1a1a2e; color: white; display: flex; flex-direction: column; position: fixed; height: 100vh; }
.sidebar-header { padding: 25px; display: flex; align-items: center; gap: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); }
.sidebar-header .logo { height: 30px; filter: brightness(0) invert(1); }
.sidebar-header span { font-weight: 600; font-size: 14px; background: var(--primary-red); padding: 3px 10px; border-radius: 4px; }
.sidebar-nav { flex: 1; padding: 20px 15px; }
.nav-item { display: flex; align-items: center; gap: 12px; padding: 14px 15px; color: #a0a0a0; border-radius: 8px; margin-bottom: 5px; text-decoration: none; }
.nav-item:hover { background: rgba(255,255,255,0.1); color: white; }
.nav-item.router-link-exact-active { background: var(--primary-red); color: white; }
.sidebar-footer { padding: 20px; border-top: 1px solid rgba(255,255,255,0.1); }
.back-btn { color: #a0a0a0; font-size: 13px; text-decoration: none; }
.admin-main { flex: 1; margin-left: 260px; background: #f5f6fa; }
.admin-header { background: white; padding: 20px 30px; border-bottom: 1px solid #eee; display: flex; justify-content: space-between; align-items: center; }
.admin-header h1 { font-size: 24px; }
.header-actions { display: flex; gap: 15px; }
.search-input { padding: 10px 20px; border: 1px solid #ddd; border-radius: 25px; width: 250px; }
.admin-content { padding: 30px; }
.card { background: white; border-radius: 12px; overflow: hidden; }
.data-table { width: 100%; border-collapse: collapse; }
.data-table th, .data-table td { padding: 15px 20px; text-align: left; border-bottom: 1px solid #f5f5f5; font-size: 14px; }
.data-table th { font-size: 12px; font-weight: 600; color: #666; text-transform: uppercase; }
.product-cell { display: flex; align-items: center; gap: 12px; }
.product-thumb { width: 50px; height: 65px; object-fit: cover; border-radius: 6px; }
.text-red { color: var(--primary-red); font-weight: 600; }
.stock { padding: 4px 10px; border-radius: 15px; font-size: 11px; font-weight: 600; }
.stock.in-stock { background: #dcfce7; color: #16a34a; }
.stock.out { background: #fee2e2; color: #dc2626; }
.action-btn { padding: 5px 8px; background: none; border: none; cursor: pointer; font-size: 16px; }
</style>
