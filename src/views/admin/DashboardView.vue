<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../../stores/user'

const router = useRouter()
const userStore = useUserStore()

// Admin check
if (!userStore.isAdmin) {
  router.push('/')
}

const stats = [
  { label: 'Doanh thu hôm nay', value: '45,250,000đ', icon: '💰', change: '+12%', color: '#10b981' },
  { label: 'Đơn hàng mới', value: '128', icon: '📦', change: '+8%', color: '#3b82f6' },
  { label: 'Khách hàng mới', value: '56', icon: '👥', change: '+15%', color: '#8b5cf6' },
  { label: 'Sản phẩm đã bán', value: '342', icon: '🛍️', change: '+5%', color: '#f59e0b' }
]

const recentOrders = [
  { id: 'CAN001', customer: 'Nguyễn Văn A', total: '1,250,000đ', status: 'pending', date: '16/01/2025' },
  { id: 'CAN002', customer: 'Trần Thị B', total: '850,000đ', status: 'processing', date: '16/01/2025' },
  { id: 'CAN003', customer: 'Lê Văn C', total: '2,100,000đ', status: 'shipping', date: '15/01/2025' },
  { id: 'CAN004', customer: 'Phạm Thị D', total: '650,000đ', status: 'delivered', date: '15/01/2025' }
]

const statusColor = {
  pending: '#f59e0b',
  processing: '#3b82f6',
  shipping: '#8b5cf6',
  delivered: '#10b981'
}

const statusLabel = {
  pending: 'Chờ xác nhận',
  processing: 'Đang xử lý',
  shipping: 'Đang giao',
  delivered: 'Đã giao'
}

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
    <!-- Sidebar -->
    <aside class="admin-sidebar">
      <div class="sidebar-header">
        <img src="https://canifa.com/assets/images/logo.svg" alt="CANIFA" class="logo">
        <span>Admin</span>
      </div>
      
      <nav class="sidebar-nav">
        <router-link 
          v-for="item in menuItems" 
          :key="item.path"
          :to="item.path"
          class="nav-item"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          {{ item.label }}
        </router-link>
      </nav>
      
      <div class="sidebar-footer">
        <router-link to="/" class="back-btn">
          ← Về trang chủ
        </router-link>
      </div>
    </aside>

    <!-- Main -->
    <main class="admin-main">
      <header class="admin-header">
        <h1>Dashboard</h1>
        <div class="header-right">
          <span>Xin chào, {{ userStore.userName }}</span>
        </div>
      </header>

      <div class="admin-content">
        <!-- Stats -->
        <div class="stats-grid">
          <div v-for="stat in stats" :key="stat.label" class="stat-card">
            <div class="stat-icon" :style="{ background: stat.color + '20', color: stat.color }">
              {{ stat.icon }}
            </div>
            <div class="stat-info">
              <span class="stat-value">{{ stat.value }}</span>
              <span class="stat-label">{{ stat.label }}</span>
            </div>
            <span class="stat-change" :style="{ color: stat.color }">{{ stat.change }}</span>
          </div>
        </div>

        <!-- Recent Orders -->
        <div class="card">
          <div class="card-header">
            <h3>Đơn hàng gần đây</h3>
            <router-link to="/admin/orders" class="view-all">Xem tất cả →</router-link>
          </div>
          <table class="data-table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Khách hàng</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
                <th>Ngày đặt</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in recentOrders" :key="order.id">
                <td><strong>{{ order.id }}</strong></td>
                <td>{{ order.customer }}</td>
                <td>{{ order.total }}</td>
                <td>
                  <span class="status-badge" :style="{ background: statusColor[order.status] + '20', color: statusColor[order.status] }">
                    {{ statusLabel[order.status] }}
                  </span>
                </td>
                <td>{{ order.date }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
}

/* Sidebar */
.admin-sidebar {
  width: 260px;
  background: #1a1a2e;
  color: white;
  display: flex;
  flex-direction: column;
  position: fixed;
  height: 100vh;
}

.sidebar-header {
  padding: 25px;
  display: flex;
  align-items: center;
  gap: 15px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.sidebar-header .logo {
  height: 30px;
  filter: brightness(0) invert(1);
}

.sidebar-header span {
  font-weight: 600;
  font-size: 14px;
  background: var(--primary-red);
  padding: 3px 10px;
  border-radius: 4px;
}

.sidebar-nav {
  flex: 1;
  padding: 20px 15px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 15px;
  color: #a0a0a0;
  border-radius: 8px;
  margin-bottom: 5px;
  transition: all 0.2s;
  text-decoration: none;
}

.nav-item:hover {
  background: rgba(255,255,255,0.1);
  color: white;
}

.nav-item.router-link-exact-active {
  background: var(--primary-red);
  color: white;
}

.nav-icon {
  font-size: 18px;
}

.sidebar-footer {
  padding: 20px;
  border-top: 1px solid rgba(255,255,255,0.1);
}

.back-btn {
  color: #a0a0a0;
  font-size: 13px;
  text-decoration: none;
}

.back-btn:hover {
  color: white;
}

/* Main */
.admin-main {
  flex: 1;
  margin-left: 260px;
  background: #f5f6fa;
}

.admin-header {
  background: white;
  padding: 20px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #eee;
}

.admin-header h1 {
  font-size: 24px;
}

.admin-content {
  padding: 30px;
}

/* Stats */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 30px;
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
}

.stat-icon {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.stat-info {
  flex: 1;
}

.stat-value {
  display: block;
  font-size: 20px;
  font-weight: 700;
}

.stat-label {
  font-size: 12px;
  color: #666;
}

.stat-change {
  font-size: 12px;
  font-weight: 600;
}

/* Card */
.card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #eee;
}

.card-header h3 {
  font-size: 16px;
}

.view-all {
  font-size: 13px;
  color: var(--primary-red);
  text-decoration: none;
}

/* Table */
.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table th,
.data-table td {
  padding: 15px 20px;
  text-align: left;
  border-bottom: 1px solid #f5f5f5;
}

.data-table th {
  font-size: 12px;
  font-weight: 600;
  color: #666;
  text-transform: uppercase;
}

.data-table td {
  font-size: 14px;
}

.status-badge {
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}

@media (max-width: 1200px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
