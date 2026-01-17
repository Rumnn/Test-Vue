<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useUserStore } from '../stores/user'

const router = useRouter()
const cartStore = useCartStore()
const userStore = useUserStore()

const form = ref({
  name: userStore.user?.name || '',
  phone: userStore.user?.phone || '',
  email: userStore.user?.email || '',
  province: '',
  district: '',
  ward: '',
  address: '',
  note: ''
})

const paymentMethod = ref('cod')
const isProcessing = ref(false)

const paymentMethods = [
  { id: 'cod', name: 'Thanh toán khi nhận hàng (COD)', icon: '💵' },
  { id: 'vnpay', name: 'VNPAY', icon: '🏦' },
  { id: 'momo', name: 'Ví MoMo', icon: '📱' },
  { id: 'bank', name: 'Chuyển khoản ngân hàng', icon: '🏧' }
]

const formatPrice = (price) => price.toLocaleString() + 'đ'

const placeOrder = async () => {
  // Validate
  if (!form.value.name || !form.value.phone || !form.value.address) {
    window.$toast?.('Vui lòng điền đầy đủ thông tin', 'error')
    return
  }

  isProcessing.value = true

  // Simulate order processing
  await new Promise(resolve => setTimeout(resolve, 1500))

  // Create order
  const order = {
    id: 'CAN' + Date.now(),
    items: cartStore.items,
    subtotal: cartStore.subtotal,
    shipping: cartStore.shippingFee,
    discount: cartStore.discount,
    total: cartStore.total,
    customer: form.value,
    paymentMethod: paymentMethod.value,
    status: 'pending',
    createdAt: new Date().toISOString()
  }

  // Save order (in real app, send to API)
  const orders = JSON.parse(localStorage.getItem('canifaOrders') || '[]')
  orders.push(order)
  localStorage.setItem('canifaOrders', JSON.stringify(orders))

  // Clear cart
  cartStore.clearCart()

  isProcessing.value = false
  router.push({ name: 'order-success', query: { orderId: order.id } })
}
</script>

<template>
  <div class="checkout-page">
    <div class="container">
      <h1 class="page-title">Thanh toán</h1>

      <div class="checkout-layout">
        <!-- Form -->
        <div class="checkout-form">
          <section class="form-section">
            <h3>Thông tin giao hàng</h3>
            
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Họ và tên *</label>
                <input type="text" v-model="form.name" class="form-control" placeholder="Nhập họ tên">
              </div>
              <div class="form-group">
                <label class="form-label">Số điện thoại *</label>
                <input type="tel" v-model="form.phone" class="form-control" placeholder="Nhập số điện thoại">
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Email</label>
              <input type="email" v-model="form.email" class="form-control" placeholder="Nhập email">
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Tỉnh/Thành phố *</label>
                <select v-model="form.province" class="form-control">
                  <option value="">Chọn tỉnh/thành</option>
                  <option value="hanoi">Hà Nội</option>
                  <option value="hcm">Hồ Chí Minh</option>
                  <option value="danang">Đà Nẵng</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Quận/Huyện *</label>
                <select v-model="form.district" class="form-control">
                  <option value="">Chọn quận/huyện</option>
                  <option value="d1">Quận 1</option>
                  <option value="d2">Quận 2</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Địa chỉ cụ thể *</label>
              <input type="text" v-model="form.address" class="form-control" placeholder="Số nhà, đường, phường/xã">
            </div>

            <div class="form-group">
              <label class="form-label">Ghi chú</label>
              <textarea v-model="form.note" class="form-control" rows="3" placeholder="Ghi chú về đơn hàng"></textarea>
            </div>
          </section>

          <section class="form-section">
            <h3>Phương thức thanh toán</h3>
            
            <div class="payment-methods">
              <label 
                v-for="method in paymentMethods" 
                :key="method.id"
                :class="['payment-option', { active: paymentMethod === method.id }]"
              >
                <input 
                  type="radio" 
                  :value="method.id" 
                  v-model="paymentMethod"
                  class="payment-radio"
                >
                <span class="payment-icon">{{ method.icon }}</span>
                <span class="payment-name">{{ method.name }}</span>
              </label>
            </div>
          </section>
        </div>

        <!-- Order Summary -->
        <div class="order-summary">
          <h3>Đơn hàng của bạn</h3>
          
          <div class="order-items">
            <div v-for="item in cartStore.items" :key="`${item.id}-${item.size}`" class="order-item">
              <img :src="item.image" :alt="item.name" class="item-thumb">
              <div class="item-details">
                <p class="item-name">{{ item.name }}</p>
                <p class="item-variant">{{ item.color }} / {{ item.size }} × {{ item.qty }}</p>
              </div>
              <span class="item-price">{{ formatPrice(item.price * item.qty) }}</span>
            </div>
          </div>

          <div class="order-totals">
            <div class="line">
              <span>Tạm tính</span>
              <span>{{ formatPrice(cartStore.subtotal) }}</span>
            </div>
            <div class="line">
              <span>Phí vận chuyển</span>
              <span>{{ cartStore.shippingFee === 0 ? 'Miễn phí' : formatPrice(cartStore.shippingFee) }}</span>
            </div>
            <div v-if="cartStore.discount > 0" class="line discount">
              <span>Giảm giá</span>
              <span>-{{ formatPrice(cartStore.discount) }}</span>
            </div>
            <div class="line total">
              <span>Tổng cộng</span>
              <span class="total-amount">{{ formatPrice(cartStore.total) }}</span>
            </div>
          </div>

          <button 
            class="btn btn-primary btn-lg place-order-btn"
            :disabled="isProcessing"
            @click="placeOrder"
          >
            <span v-if="isProcessing" class="spinner"></span>
            {{ isProcessing ? 'Đang xử lý...' : 'Đặt hàng' }}
          </button>

          <p class="terms-notice">
            Bằng việc đặt hàng, bạn đồng ý với 
            <a href="#">Điều khoản dịch vụ</a> của CANIFA
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.checkout-page {
  padding: 40px 0 80px;
  background: #f8f9fa;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 30px;
}

.checkout-layout {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 30px;
  align-items: start;
}

/* Form */
.form-section {
  background: white;
  border-radius: 12px;
  padding: 25px;
  margin-bottom: 20px;
}

.form-section h3 {
  font-size: 18px;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

/* Payment */
.payment-methods {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.payment-option {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 18px;
  border: 2px solid #eee;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.payment-option:hover {
  border-color: #ccc;
}

.payment-option.active {
  border-color: var(--primary-red);
  background: rgba(218, 41, 28, 0.02);
}

.payment-radio {
  accent-color: var(--primary-red);
}

.payment-icon {
  font-size: 24px;
}

.payment-name {
  font-weight: 500;
}

/* Order Summary */
.order-summary {
  background: white;
  border-radius: 12px;
  padding: 25px;
  position: sticky;
  top: 120px;
}

.order-summary h3 {
  font-size: 18px;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
}

.order-items {
  max-height: 300px;
  overflow-y: auto;
  margin-bottom: 20px;
}

.order-item {
  display: flex;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}

.item-thumb {
  width: 60px;
  height: 75px;
  object-fit: cover;
  border-radius: 6px;
}

.item-details {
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
  font-size: 14px;
}

.order-totals {
  padding: 15px 0;
  border-top: 1px solid #eee;
}

.line {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 14px;
}

.line.discount {
  color: #10b981;
}

.line.total {
  padding-top: 15px;
  margin-top: 10px;
  border-top: 1px solid #eee;
  font-weight: 700;
}

.total-amount {
  color: var(--primary-red);
  font-size: 22px;
}

.place-order-btn {
  width: 100%;
  margin-top: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.terms-notice {
  text-align: center;
  font-size: 12px;
  color: #999;
  margin-top: 15px;
}

.terms-notice a {
  color: var(--primary-red);
}

/* Responsive */
@media (max-width: 900px) {
  .checkout-layout {
    grid-template-columns: 1fr;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
