<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../../stores/user'

const router = useRouter()
const userStore = useUserStore()
if (!userStore.isAdmin) router.push('/')

const promotions = ref([
  { id: 1, code: 'CANIFA10', type: 'percent', value: 10, minOrder: 500000, uses: 128, maxUses: 500, status: 'active', expiry: '2025-02-28' },
  { id: 2, code: 'CANIFA20', type: 'percent', value: 20, minOrder: 1000000, uses: 45, maxUses: 200, status: 'active', expiry: '2025-01-31' },
  { id: 3, code: 'FREESHIP', type: 'fixed', value: 30000, minOrder: 0, uses: 350, maxUses: 1000, status: 'active', expiry: '2025-03-31' },
  { id: 4, code: 'SAVE50K', type: 'fixed', value: 50000, minOrder: 500000, uses: 200, maxUses: 200, status: 'expired', expiry: '2025-01-15' }
])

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
        <h1>Quản lý khuyến mãi</h1>
        <button class="btn btn-primary">+ Tạo mã mới</button>
      </header>

      <div class="admin-content">
        <div class="promo-grid">
          <div v-for="promo in promotions" :key="promo.id" class="promo-card">
            <div class="promo-header">
              <span class="promo-code">{{ promo.code }}</span>
              <span :class="['status', promo.status]">{{ promo.status === 'active' ? 'Đang hoạt động' : 'Hết hạn' }}</span>
            </div>
            <div class="promo-value">
              {{ promo.type === 'percent' ? `Giảm ${promo.value}%` : `Giảm ${promo.value.toLocaleString()}đ` }}
            </div>
            <div class="promo-details">
              <p>Đơn tối thiểu: {{ promo.minOrder > 0 ? promo.minOrder.toLocaleString() + 'đ' : 'Không yêu cầu' }}</p>
              <p>Đã dùng: {{ promo.uses }}/{{ promo.maxUses }}</p>
              <p>Hết hạn: {{ promo.expiry }}</p>
            </div>
            <div class="promo-progress">
              <div class="progress-bar" :style="{ width: (promo.uses / promo.maxUses * 100) + '%' }"></div>
            </div>
            <div class="promo-actions">
              <button class="action-btn">✏️ Sửa</button>
              <button class="action-btn delete">🗑️ Xóa</button>
            </div>
          </div>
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
.admin-content { padding: 30px; }
.promo-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
.promo-card { background: white; border-radius: 12px; padding: 20px; }
.promo-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; }
.promo-code { font-size: 18px; font-weight: 700; color: var(--primary-red); }
.status { padding: 4px 10px; border-radius: 15px; font-size: 11px; font-weight: 600; }
.status.active { background: #dcfce7; color: #16a34a; }
.status.expired { background: #fee2e2; color: #dc2626; }
.promo-value { font-size: 24px; font-weight: 700; margin-bottom: 15px; }
.promo-details { font-size: 13px; color: #666; margin-bottom: 15px; }
.promo-details p { margin-bottom: 5px; }
.promo-progress { height: 6px; background: #eee; border-radius: 3px; overflow: hidden; margin-bottom: 15px; }
.progress-bar { height: 100%; background: var(--primary-red); }
.promo-actions { display: flex; gap: 10px; }
.action-btn { padding: 8px 15px; border: 1px solid #ddd; border-radius: 6px; font-size: 12px; cursor: pointer; background: white; }
.action-btn.delete { color: #dc2626; border-color: #dc2626; }
</style>
