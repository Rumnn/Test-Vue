<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const router = useRouter()
const userStore = useUserStore()

// Redirect if not logged in
if (!userStore.isLoggedIn) {
  router.push('/')
}

const orders = ref([])
const activeTab = ref('all')

onMounted(() => {
  // Load orders from localStorage
  orders.value = JSON.parse(localStorage.getItem('canifaOrders') || '[]')
    .filter(o => o.customer?.phone === userStore.user?.phone)
})

const tabs = [
  { id: 'all', label: 'Tất cả' },
  { id: 'pending', label: 'Chờ xác nhận' },
  { id: 'processing', label: 'Đang xử lý' },
  { id: 'shipping', label: 'Đang giao' },
  { id: 'delivered', label: 'Đã giao' },
  { id: 'cancelled', label: 'Đã hủy' }
]

const statusLabels = {
  pending: 'Chờ xác nhận',
  processing: 'Đang xử lý',
  shipping: 'Đang giao hàng',
  delivered: 'Đã giao',
  cancelled: 'Đã hủy'
}

const statusColors = {
  pending: '#f59e0b',
  processing: '#3b82f6',
  shipping: '#8b5cf6',
  delivered: '#10b981',
  cancelled: '#ef4444'
}

const filteredOrders = computed(() => {
  if (activeTab.value === 'all') return orders.value
  return orders.value.filter(o => o.status === activeTab.value)
})

const formatPrice = (price) => price.toLocaleString() + 'đ'
const formatDate = (date) => new Date(date).toLocaleDateString('vi-VN')

const menuItems = [
  { icon: '👤', label: 'Thông tin tài khoản', path: '/profile' },
  { icon: '📦', label: 'Đơn hàng của tôi', path: '/orders' },
  { icon: '❤️', label: 'Yêu thích', path: '/wishlist' }
]
</script>

<template>
  <div class="orders-page">
    <div class="container">
      <div class="profile-layout">
        <!-- Sidebar -->
        <aside class="profile-sidebar">
          <div class="user-info">
            <div class="avatar">{{ userStore.userName.charAt(0).toUpperCase() }}</div>
            <div>
              <h4>{{ userStore.userName }}</h4>
              <span class="member-level">{{ userStore.memberLevel }} Member</span>
            </div>
          </div>

          <nav class="profile-menu">
            <router-link v-for="item in menuItems" :key="item.path" :to="item.path" class="menu-item">
              <span class="menu-icon">{{ item.icon }}</span>
              {{ item.label }}
            </router-link>
          </nav>
        </aside>

        <!-- Content -->
        <div class="profile-content">
          <h2>Đơn hàng của tôi</h2>

          <!-- Tabs -->
          <div class="order-tabs">
            <button 
              v-for="tab in tabs" 
              :key="tab.id"
              :class="['tab-btn', { active: activeTab === tab.id }]"
              @click="activeTab = tab.id"
            >
              {{ tab.label }}
            </button>
          </div>

          <!-- Orders List -->
          <div v-if="filteredOrders.length" class="orders-list">
            <div v-for="order in filteredOrders" :key="order.id" class="order-card">
              <div class="order-header">
                <div>
                  <span class="order-id">{{ order.id }}</span>
                  <span class="order-date">{{ formatDate(order.createdAt) }}</span>
                </div>
                <span class="order-status" :style="{ color: statusColors[order.status] }">
                  {{ statusLabels[order.status] }}
                </span>
              </div>
              
              <div class="order-items">
                <div v-for="item in order.items.slice(0, 2)" :key="item.id" class="order-item">
                  <img :src="item.image" :alt="item.name" class="item-image">
                  <div class="item-info">
                    <p class="item-name">{{ item.name }}</p>
                    <p class="item-variant">{{ item.color }} / {{ item.size }} × {{ item.qty }}</p>
                  </div>
                  <span class="item-price">{{ formatPrice(item.price * item.qty) }}</span>
                </div>
                <p v-if="order.items.length > 2" class="more-items">
                  +{{ order.items.length - 2 }} sản phẩm khác
                </p>
              </div>
              
              <div class="order-footer">
                <span class="order-total">Tổng: <strong>{{ formatPrice(order.total) }}</strong></span>
                <button class="btn btn-secondary btn-sm">Xem chi tiết</button>
              </div>
            </div>
          </div>

          <div v-else class="empty-state">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="3" y1="9" x2="21" y2="9"></line>
            </svg>
            <h3>Chưa có đơn hàng</h3>
            <p>Bạn chưa có đơn hàng nào trong mục này</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.orders-page {
  padding: 40px 0 80px;
  background: #f8f9fa;
}

.profile-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 30px;
}

.profile-sidebar {
  background: white;
  border-radius: 12px;
  padding: 25px;
  height: fit-content;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.avatar {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, var(--primary-red), #c41e3a);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  font-weight: 700;
}

.member-level {
  font-size: 12px;
  color: #10b981;
  font-weight: 600;
}

.profile-menu {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 15px;
  border-radius: 8px;
  font-size: 14px;
  color: #333;
  text-decoration: none;
}

.menu-item:hover {
  background: #f5f5f5;
}

.menu-item.router-link-exact-active {
  background: rgba(218, 41, 28, 0.1);
  color: var(--primary-red);
  font-weight: 600;
}

.profile-content {
  background: white;
  border-radius: 12px;
  padding: 30px;
}

.profile-content h2 {
  font-size: 20px;
  margin-bottom: 20px;
}

.order-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
  overflow-x: auto;
  padding-bottom: 10px;
}

.tab-btn {
  padding: 10px 20px;
  background: #f5f5f5;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.2s;
}

.tab-btn:hover {
  background: #eee;
}

.tab-btn.active {
  background: var(--primary-red);
  color: white;
}

.order-card {
  border: 1px solid #eee;
  border-radius: 12px;
  margin-bottom: 15px;
  overflow: hidden;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: #f8f9fa;
}

.order-id {
  font-weight: 600;
  margin-right: 15px;
}

.order-date {
  font-size: 13px;
  color: #666;
}

.order-status {
  font-weight: 600;
  font-size: 13px;
}

.order-items {
  padding: 15px 20px;
}

.order-item {
  display: flex;
  gap: 15px;
  padding: 10px 0;
  align-items: center;
}

.item-image {
  width: 60px;
  height: 75px;
  object-fit: cover;
  border-radius: 6px;
}

.item-info {
  flex: 1;
}

.item-name {
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 4px;
}

.item-variant {
  font-size: 12px;
  color: #999;
}

.item-price {
  font-weight: 600;
}

.more-items {
  font-size: 13px;
  color: #666;
  padding-top: 10px;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  border-top: 1px solid #eee;
}

.order-total {
  font-size: 14px;
}

.order-total strong {
  color: var(--primary-red);
  font-size: 16px;
}

.btn-sm {
  padding: 8px 16px;
  font-size: 13px;
}

@media (max-width: 900px) {
  .profile-layout {
    grid-template-columns: 1fr;
  }
}
</style>
