<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const router = useRouter()
const userStore = useUserStore()

// Redirect if not logged in
if (!userStore.isLoggedIn) {
  userStore.openLoginModal()
  router.push('/')
}

const form = ref({
  name: userStore.user?.name || '',
  phone: userStore.user?.phone || '',
  email: userStore.user?.email || '',
  gender: 'female',
  birthday: ''
})

const saveProfile = () => {
  userStore.updateProfile(form.value)
  window.$toast?.('Cập nhật thành công!', 'success')
}

const menuItems = [
  { icon: '👤', label: 'Thông tin tài khoản', path: '/profile' },
  { icon: '📦', label: 'Đơn hàng của tôi', path: '/orders' },
  { icon: '🎫', label: 'Voucher của tôi', path: '/vouchers' },
  { icon: '📍', label: 'Sổ địa chỉ', path: '/address' },
  { icon: '💳', label: 'Thẻ thành viên', path: '/membership' }
]
</script>

<template>
  <div class="profile-page">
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
          
          <div class="points-card">
            <span class="points-label">Điểm tích lũy</span>
            <span class="points-value">{{ userStore.userPoints.toLocaleString() }}</span>
          </div>

          <nav class="profile-menu">
            <router-link 
              v-for="item in menuItems" 
              :key="item.path"
              :to="item.path"
              class="menu-item"
            >
              <span class="menu-icon">{{ item.icon }}</span>
              {{ item.label }}
            </router-link>
            
            <button class="menu-item logout" @click="userStore.logout(); router.push('/')">
              <span class="menu-icon">🚪</span>
              Đăng xuất
            </button>
          </nav>
        </aside>

        <!-- Content -->
        <div class="profile-content">
          <h2>Thông tin tài khoản</h2>
          
          <form @submit.prevent="saveProfile" class="profile-form">
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Họ và tên</label>
                <input type="text" v-model="form.name" class="form-control">
              </div>
              <div class="form-group">
                <label class="form-label">Số điện thoại</label>
                <input type="tel" v-model="form.phone" class="form-control" disabled>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Email</label>
              <input type="email" v-model="form.email" class="form-control">
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Giới tính</label>
                <div class="gender-options">
                  <label class="radio-option">
                    <input type="radio" value="male" v-model="form.gender">
                    <span>Nam</span>
                  </label>
                  <label class="radio-option">
                    <input type="radio" value="female" v-model="form.gender">
                    <span>Nữ</span>
                  </label>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Ngày sinh</label>
                <input type="date" v-model="form.birthday" class="form-control">
              </div>
            </div>

            <button type="submit" class="btn btn-primary">
              Lưu thay đổi
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.profile-page {
  padding: 40px 0 80px;
  background: #f8f9fa;
}

.profile-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 30px;
}

/* Sidebar */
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

.user-info h4 {
  font-size: 16px;
  margin-bottom: 4px;
}

.member-level {
  font-size: 12px;
  color: #10b981;
  font-weight: 600;
}

.points-card {
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 10px;
  padding: 20px;
  color: white;
  margin-bottom: 20px;
}

.points-label {
  font-size: 12px;
  opacity: 0.9;
}

.points-value {
  display: block;
  font-size: 28px;
  font-weight: 700;
  margin-top: 5px;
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
  transition: all 0.2s;
  text-decoration: none;
  border: none;
  background: none;
  width: 100%;
  text-align: left;
  cursor: pointer;
}

.menu-item:hover {
  background: #f5f5f5;
}

.menu-item.router-link-exact-active {
  background: rgba(218, 41, 28, 0.1);
  color: var(--primary-red);
  font-weight: 600;
}

.menu-item.logout {
  color: #ef4444;
  margin-top: 10px;
  border-top: 1px solid #eee;
  padding-top: 15px;
}

/* Content */
.profile-content {
  background: white;
  border-radius: 12px;
  padding: 30px;
}

.profile-content h2 {
  font-size: 20px;
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
}

.profile-form {
  max-width: 600px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.gender-options {
  display: flex;
  gap: 20px;
  padding-top: 8px;
}

.radio-option {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.radio-option input {
  accent-color: var(--primary-red);
}

/* Responsive */
@media (max-width: 900px) {
  .profile-layout {
    grid-template-columns: 1fr;
  }
}
</style>
