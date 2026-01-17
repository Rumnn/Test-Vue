<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../../stores/user'

const router = useRouter()
const userStore = useUserStore()
if (!userStore.isAdmin) router.push('/')

const customers = ref([
  { id: 1, name: 'Nguyễn Văn A', phone: '0901234567', email: 'a@email.com', orders: 15, spent: 12500000, level: 'Gold', joined: '2024-03-15' },
  { id: 2, name: 'Trần Thị B', phone: '0912345678', email: 'b@email.com', orders: 8, spent: 5800000, level: 'Silver', joined: '2024-05-20' },
  { id: 3, name: 'Lê Văn C', phone: '0923456789', email: 'c@email.com', orders: 25, spent: 28000000, level: 'Platinum', joined: '2023-11-10' },
  { id: 4, name: 'Phạm Thị D', phone: '0934567890', email: 'd@email.com', orders: 3, spent: 1200000, level: 'Green', joined: '2025-01-05' }
])

const searchQuery = ref('')
const levelColors = { Green: '#10b981', Silver: '#9ca3af', Gold: '#f59e0b', Platinum: '#8b5cf6' }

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
        <h1>Quản lý khách hàng</h1>
        <input type="text" v-model="searchQuery" placeholder="Tìm kiếm khách hàng..." class="search-input">
      </header>

      <div class="admin-content">
        <div class="stats-row">
          <div class="mini-stat"><span class="value">{{ customers.length }}</span><span class="label">Tổng khách hàng</span></div>
          <div class="mini-stat"><span class="value">{{ customers.filter(c => c.level === 'Platinum').length }}</span><span class="label">Platinum</span></div>
          <div class="mini-stat"><span class="value">{{ customers.filter(c => c.level === 'Gold').length }}</span><span class="label">Gold</span></div>
        </div>

        <div class="card">
          <table class="data-table">
            <thead>
              <tr>
                <th>Khách hàng</th>
                <th>SĐT</th>
                <th>Email</th>
                <th>Số đơn</th>
                <th>Tổng chi tiêu</th>
                <th>Hạng</th>
                <th>Ngày tham gia</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="c in customers.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()))" :key="c.id">
                <td><strong>{{ c.name }}</strong></td>
                <td>{{ c.phone }}</td>
                <td>{{ c.email }}</td>
                <td>{{ c.orders }}</td>
                <td>{{ c.spent.toLocaleString() }}đ</td>
                <td><span class="level-badge" :style="{ background: levelColors[c.level] }">{{ c.level }}</span></td>
                <td>{{ c.joined }}</td>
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
.search-input { padding: 10px 20px; border: 1px solid #ddd; border-radius: 25px; width: 250px; }
.admin-content { padding: 30px; }
.stats-row { display: flex; gap: 20px; margin-bottom: 20px; }
.mini-stat { background: white; padding: 20px 30px; border-radius: 10px; text-align: center; }
.mini-stat .value { display: block; font-size: 28px; font-weight: 700; color: var(--primary-red); }
.mini-stat .label { font-size: 12px; color: #666; }
.card { background: white; border-radius: 12px; overflow: hidden; }
.data-table { width: 100%; border-collapse: collapse; }
.data-table th, .data-table td { padding: 15px 20px; text-align: left; border-bottom: 1px solid #f5f5f5; font-size: 14px; }
.data-table th { font-size: 12px; font-weight: 600; color: #666; text-transform: uppercase; }
.level-badge { padding: 4px 12px; border-radius: 20px; color: white; font-size: 11px; font-weight: 600; }
</style>
