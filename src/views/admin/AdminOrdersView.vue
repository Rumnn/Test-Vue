<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../../stores/user'

const router = useRouter()
const userStore = useUserStore()

if (!userStore.isAdmin) router.push('/')

const orders = ref([
  { id: 'CAN001', customer: 'Nguyễn Văn A', phone: '0901234567', total: 1250000, items: 3, status: 'pending', date: '2025-01-16' },
  { id: 'CAN002', customer: 'Trần Thị B', phone: '0912345678', total: 850000, items: 2, status: 'processing', date: '2025-01-16' },
  { id: 'CAN003', customer: 'Lê Văn C', phone: '0923456789', total: 2100000, items: 5, status: 'shipping', date: '2025-01-15' },
  { id: 'CAN004', customer: 'Phạm Thị D', phone: '0934567890', total: 650000, items: 1, status: 'delivered', date: '2025-01-15' },
  { id: 'CAN005', customer: 'Hoàng Văn E', phone: '0945678901', total: 1800000, items: 4, status: 'cancelled', date: '2025-01-14' }
])

const activeFilter = ref('all')
const statusLabels = { pending: 'Chờ xác nhận', processing: 'Đang xử lý', shipping: 'Đang giao', delivered: 'Đã giao', cancelled: 'Đã hủy' }
const statusColors = { pending: '#f59e0b', processing: '#3b82f6', shipping: '#8b5cf6', delivered: '#10b981', cancelled: '#ef4444' }

const menuItems = [
  { icon: '📊', label: 'Dashboard', path: '/admin' },
  { icon: '📦', label: 'Đơn hàng', path: '/admin/orders' },
  { icon: '🛍️', label: 'Sản phẩm', path: '/admin/products' },
  { icon: '👥', label: 'Khách hàng', path: '/admin/customers' },
  { icon: '🎫', label: 'Khuyến mãi', path: '/admin/promotions' }
]

const updateStatus = (orderId, newStatus) => {
  const order = orders.value.find(o => o.id === orderId)
  if (order) order.status = newStatus
}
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
        <h1>Quản lý đơn hàng</h1>
      </header>

      <div class="admin-content">
        <div class="filters">
          <button :class="['filter-btn', { active: activeFilter === 'all' }]" @click="activeFilter = 'all'">Tất cả</button>
          <button v-for="(label, key) in statusLabels" :key="key" :class="['filter-btn', { active: activeFilter === key }]" @click="activeFilter = key">
            {{ label }}
          </button>
        </div>

        <div class="card">
          <table class="data-table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Khách hàng</th>
                <th>SĐT</th>
                <th>Sản phẩm</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
                <th>Ngày đặt</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in orders.filter(o => activeFilter === 'all' || o.status === activeFilter)" :key="order.id">
                <td><strong>{{ order.id }}</strong></td>
                <td>{{ order.customer }}</td>
                <td>{{ order.phone }}</td>
                <td>{{ order.items }} sp</td>
                <td>{{ order.total.toLocaleString() }}đ</td>
                <td>
                  <select 
                    class="status-select" 
                    :value="order.status"
                    :style="{ color: statusColors[order.status] }"
                    @change="updateStatus(order.id, $event.target.value)"
                  >
                    <option v-for="(label, key) in statusLabels" :key="key" :value="key">{{ label }}</option>
                  </select>
                </td>
                <td>{{ order.date }}</td>
                <td>
                  <button class="action-btn">👁️</button>
                  <button class="action-btn">🖨️</button>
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
.admin-header { background: white; padding: 20px 30px; border-bottom: 1px solid #eee; }
.admin-header h1 { font-size: 24px; }
.admin-content { padding: 30px; }
.filters { display: flex; gap: 10px; margin-bottom: 20px; }
.filter-btn { padding: 10px 20px; background: white; border: 1px solid #ddd; border-radius: 8px; cursor: pointer; }
.filter-btn.active { background: var(--primary-red); color: white; border-color: var(--primary-red); }
.card { background: white; border-radius: 12px; overflow: hidden; }
.data-table { width: 100%; border-collapse: collapse; }
.data-table th, .data-table td { padding: 15px 20px; text-align: left; border-bottom: 1px solid #f5f5f5; font-size: 14px; }
.data-table th { font-size: 12px; font-weight: 600; color: #666; text-transform: uppercase; }
.status-select { padding: 6px 10px; border: 1px solid #ddd; border-radius: 6px; font-weight: 600; cursor: pointer; }
.action-btn { padding: 5px 8px; background: none; border: none; cursor: pointer; font-size: 16px; }
</style>
