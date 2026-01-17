<script setup>
import { ref } from 'vue'
import { useUserStore } from '../../stores/user'

const userStore = useUserStore()

const phone = ref('')
const otp = ref(['', '', '', '', '', ''])
const otpRefs = ref([])

const handlePhoneSubmit = () => {
  const phoneRegex = /^(0[3|5|7|8|9])+([0-9]{8})$/
  if (!phoneRegex.test(phone.value)) {
    alert('Vui lòng nhập số điện thoại hợp lệ')
    return
  }
  userStore.requestOtp(phone.value)
}

const handleOtpInput = (index, event) => {
  const value = event.target.value.replace(/[^0-9]/g, '')
  otp.value[index] = value
  
  if (value && index < 5) {
    otpRefs.value[index + 1]?.focus()
  }
}

const handleOtpKeydown = (index, event) => {
  if (event.key === 'Backspace' && !otp.value[index] && index > 0) {
    otpRefs.value[index - 1]?.focus()
  }
}

const handleOtpPaste = (event) => {
  event.preventDefault()
  const paste = event.clipboardData.getData('text').replace(/[^0-9]/g, '')
  const digits = paste.split('').slice(0, 6)
  digits.forEach((digit, i) => {
    otp.value[i] = digit
  })
}

const verifyOtp = () => {
  const otpString = otp.value.join('')
  if (otpString.length !== 6) {
    alert('Vui lòng nhập đầy đủ mã OTP')
    return
  }
  userStore.verifyOtp(otpString)
}

const handleGoogleLogin = () => {
  userStore.loginWithGoogle()
}

const closeModal = () => {
  userStore.closeLoginModal()
  phone.value = ''
  otp.value = ['', '', '', '', '', '']
}

const maskedPhone = () => {
  return userStore.pendingPhone.replace(/(\d{3})(\d{3})(\d{4})/, '$1 *** $3')
}
</script>

<template>
  <!-- Login Modal -->
  <Teleport to="body">
    <div v-if="userStore.showLoginModal" class="modal-overlay" @click.self="closeModal">
      <div class="modal-content">
        <button class="modal-close" @click="closeModal">×</button>
        
        <div class="modal-header">
          <img src="https://canifa.com/assets/images/logo.svg" alt="CANIFA" class="modal-logo">
          <h2>Đăng nhập / Đăng ký</h2>
          <p>Nhập số điện thoại để tiếp tục</p>
        </div>
        
        <form @submit.prevent="handlePhoneSubmit" class="login-form">
          <div class="form-group">
            <label>Số điện thoại</label>
            <input 
              type="tel" 
              v-model="phone" 
              placeholder="Nhập số điện thoại"
              class="form-control"
              pattern="[0-9]*"
            >
          </div>
          
          <button type="submit" class="btn-primary">Tiếp tục</button>
        </form>
        
        <div class="divider">
          <span>Hoặc</span>
        </div>
        
        <button class="btn-google" @click="handleGoogleLogin">
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Đăng nhập với Google
        </button>
        
        <p class="terms">
          Bằng việc đăng nhập, bạn đã đồng ý với 
          <a href="#">Điều khoản dịch vụ</a> & 
          <a href="#">Chính sách bảo mật</a>
        </p>
      </div>
    </div>
  </Teleport>

  <!-- OTP Modal -->
  <Teleport to="body">
    <div v-if="userStore.showOtpModal" class="modal-overlay" @click.self="closeModal">
      <div class="modal-content">
        <button class="modal-close" @click="closeModal">×</button>
        
        <div class="modal-header">
          <h2>Xác thực OTP</h2>
          <p>Nhập mã OTP đã gửi đến số {{ maskedPhone() }}</p>
        </div>
        
        <div class="otp-container">
          <input 
            v-for="(_, index) in 6" 
            :key="index"
            :ref="el => otpRefs[index] = el"
            type="text" 
            maxlength="1"
            class="otp-input"
            :value="otp[index]"
            @input="handleOtpInput(index, $event)"
            @keydown="handleOtpKeydown(index, $event)"
            @paste="handleOtpPaste"
          >
        </div>
        
        <button class="btn-primary" @click="verifyOtp">Xác nhận</button>
        
        <p class="resend-otp">
          Không nhận được mã? 
          <a href="#" @click.prevent="userStore.requestOtp(userStore.pendingPhone)">Gửi lại</a>
        </p>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  backdrop-filter: blur(4px);
}

.modal-content {
  background: white;
  border-radius: 16px;
  padding: 40px;
  width: 100%;
  max-width: 420px;
  position: relative;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.modal-close {
  position: absolute;
  top: 15px;
  right: 15px;
  width: 35px;
  height: 35px;
  border: none;
  background: #f5f5f5;
  border-radius: 50%;
  font-size: 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
  transition: all 0.2s;
}

.modal-close:hover {
  background: #eee;
  color: #333;
}

.modal-header {
  text-align: center;
  margin-bottom: 30px;
}

.modal-logo {
  height: 40px;
  margin-bottom: 20px;
}

.modal-header h2 {
  font-size: 22px;
  margin-bottom: 8px;
  color: #1a1a1a;
}

.modal-header p {
  color: #666;
  font-size: 14px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #333;
}

.form-control {
  width: 100%;
  padding: 14px 16px;
  border: 1px solid #ddd;
  border-radius: 10px;
  font-size: 15px;
  transition: all 0.2s;
}

.form-control:focus {
  outline: none;
  border-color: var(--primary-red, #DA291C);
  box-shadow: 0 0 0 3px rgba(218, 41, 28, 0.1);
}

.btn-primary {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #DA291C, #c41e3a);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(218, 41, 28, 0.3);
}

.divider {
  text-align: center;
  margin: 25px 0;
  position: relative;
}

.divider::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 100%;
  height: 1px;
  background: #e5e5e5;
}

.divider span {
  position: relative;
  background: white;
  padding: 0 15px;
  color: #999;
  font-size: 13px;
}

.btn-google {
  width: 100%;
  padding: 14px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: all 0.2s;
}

.btn-google:hover {
  background: #f5f5f5;
  border-color: #ccc;
}

.terms {
  text-align: center;
  font-size: 12px;
  color: #999;
  margin-top: 25px;
  line-height: 1.6;
}

.terms a {
  color: var(--primary-red, #DA291C);
  text-decoration: none;
}

.otp-container {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 25px;
}

.otp-input {
  width: 50px;
  height: 55px;
  text-align: center;
  font-size: 24px;
  font-weight: 600;
  border: 2px solid #ddd;
  border-radius: 10px;
  transition: all 0.2s;
}

.otp-input:focus {
  outline: none;
  border-color: var(--primary-red, #DA291C);
}

.resend-otp {
  text-align: center;
  font-size: 13px;
  color: #666;
  margin-top: 20px;
}

.resend-otp a {
  color: var(--primary-red, #DA291C);
  font-weight: 600;
  text-decoration: none;
}
</style>
