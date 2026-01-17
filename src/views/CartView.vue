<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'

const router = useRouter()
const cartStore = useCartStore()

const couponInput = ref('')
const couponError = ref('')

const applyCoupon = () => {
  if (!couponInput.value) return
  
  const success = cartStore.applyCoupon(couponInput.value)
  if (success) {
    window.$toast?.('Áp dụng mã giảm giá thành công!', 'success')
    couponError.value = ''
  } else {
    couponError.value = 'Mã giảm giá không hợp lệ'
  }
}

const formatPrice = (price) => price.toLocaleString() + 'đ'
</script>

<template>
  <div class="cart-page">
    <div class="container">
      <h1 class="page-title">Giỏ hàng của bạn</h1>

      <div v-if="cartStore.items.length" class="cart-layout">
        <!-- Cart Items -->
        <div class="cart-items">
          <div class="cart-header">
            <span class="col-product">Sản phẩm</span>
            <span class="col-price">Đơn giá</span>
            <span class="col-qty">Số lượng</span>
            <span class="col-total">Thành tiền</span>
            <span class="col-action"></span>
          </div>

          <div 
            v-for="(item, index) in cartStore.items" 
            :key="`${item.id}-${item.color}-${item.size}`"
            class="cart-item"
          >
            <div class="col-product">
              <router-link :to="`/product/${item.id}`" class="item-image">
                <img :src="item.image" :alt="item.name">
              </router-link>
              <div class="item-info">
                <router-link :to="`/product/${item.id}`" class="item-name">{{ item.name }}</router-link>
                <p class="item-variant">{{ item.color }} / {{ item.size }}</p>
              </div>
            </div>
            <div class="col-price">{{ formatPrice(item.price) }}</div>
            <div class="col-qty">
              <div class="qty-control">
                <button @click="cartStore.updateQuantity(index, item.qty - 1)">-</button>
                <span>{{ item.qty }}</span>
                <button @click="cartStore.updateQuantity(index, item.qty + 1)">+</button>
              </div>
            </div>
            <div class="col-total">{{ formatPrice(item.price * item.qty) }}</div>
            <div class="col-action">
              <button class="remove-btn" @click="cartStore.removeItem(index)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Cart Summary -->
        <div class="cart-summary">
          <h3>Tóm tắt đơn hàng</h3>
          
          <div class="summary-line">
            <span>Tạm tính</span>
            <span>{{ formatPrice(cartStore.subtotal) }}</span>
          </div>
          
          <div class="summary-line">
            <span>Phí vận chuyển</span>
            <span :class="{ 'text-green': cartStore.shippingFee === 0 }">
              {{ cartStore.shippingFee === 0 ? 'Miễn phí' : formatPrice(cartStore.shippingFee) }}
            </span>
          </div>

          <div v-if="cartStore.discount > 0" class="summary-line discount">
            <span>Giảm giá ({{ cartStore.couponCode }})</span>
            <span>-{{ formatPrice(cartStore.discount) }}</span>
          </div>

          <!-- Coupon -->
          <div class="coupon-section">
            <div class="coupon-input">
              <input 
                type="text" 
                v-model="couponInput"
                placeholder="Nhập mã giảm giá"
                @keypress.enter="applyCoupon"
              >
              <button @click="applyCoupon">Áp dụng</button>
            </div>
            <p v-if="couponError" class="coupon-error">{{ couponError }}</p>
            <p class="coupon-hint">Thử: CANIFA10, CANIFA20, FREESHIP</p>
          </div>

          <div class="summary-total">
            <span>Tổng cộng</span>
            <span class="total-amount">{{ formatPrice(cartStore.total) }}</span>
          </div>

          <button class="btn btn-primary btn-lg checkout-btn" @click="router.push('/checkout')">
            Tiến hành thanh toán
          </button>

          <router-link to="/products" class="continue-shopping">
            ← Tiếp tục mua sắm
          </router-link>
        </div>
      </div>

      <!-- Empty Cart -->
      <div v-else class="empty-cart">
        <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <path d="M16 10a4 4 0 0 1-8 0"></path>
        </svg>
        <h2>Giỏ hàng của bạn đang trống</h2>
        <p>Hãy thêm sản phẩm vào giỏ hàng để tiếp tục mua sắm</p>
        <router-link to="/products" class="btn btn-primary btn-lg">
          Khám phá sản phẩm
        </router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart-page {
  padding: 40px 0 80px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 30px;
}

.cart-layout {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 30px;
  align-items: start;
}

/* Cart Items */
.cart-items {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #eee;
}

.cart-header {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 50px;
  gap: 15px;
  padding: 15px 20px;
  background: #f8f9fa;
  font-size: 13px;
  font-weight: 600;
  color: #666;
}

.cart-item {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 50px;
  gap: 15px;
  padding: 20px;
  align-items: center;
  border-bottom: 1px solid #eee;
}

.col-product {
  display: flex;
  gap: 15px;
}

.item-image {
  width: 80px;
  height: 100px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-name {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 5px;
  display: block;
}

.item-name:hover {
  color: var(--primary-red);
}

.item-variant {
  font-size: 12px;
  color: #999;
}

.col-price,
.col-total {
  font-weight: 600;
  font-size: 14px;
}

.col-total {
  color: var(--primary-red);
}

.qty-control {
  display: inline-flex;
  align-items: center;
  border: 1px solid #ddd;
  border-radius: 6px;
}

.qty-control button {
  width: 32px;
  height: 32px;
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
}

.qty-control span {
  width: 40px;
  text-align: center;
  font-weight: 600;
}

.remove-btn {
  color: #999;
  padding: 8px;
  transition: color 0.2s;
}

.remove-btn:hover {
  color: #ef4444;
}

/* Summary */
.cart-summary {
  background: white;
  border-radius: 12px;
  padding: 25px;
  border: 1px solid #eee;
  position: sticky;
  top: 120px;
}

.cart-summary h3 {
  font-size: 18px;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
}

.summary-line {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  font-size: 14px;
}

.summary-line.discount {
  color: #10b981;
}

.text-green {
  color: #10b981;
}

.coupon-section {
  margin: 20px 0;
  padding: 15px 0;
  border-top: 1px solid #eee;
  border-bottom: 1px solid #eee;
}

.coupon-input {
  display: flex;
  gap: 10px;
}

.coupon-input input {
  flex: 1;
  padding: 10px 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 13px;
}

.coupon-input button {
  padding: 10px 20px;
  background: #333;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.coupon-error {
  color: #ef4444;
  font-size: 12px;
  margin-top: 8px;
}

.coupon-hint {
  color: #999;
  font-size: 11px;
  margin-top: 8px;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  padding: 15px 0;
  font-size: 16px;
  font-weight: 700;
}

.total-amount {
  color: var(--primary-red);
  font-size: 22px;
}

.checkout-btn {
  width: 100%;
  margin-top: 15px;
}

.continue-shopping {
  display: block;
  text-align: center;
  margin-top: 15px;
  font-size: 13px;
  color: #666;
}

.continue-shopping:hover {
  color: var(--primary-red);
}

/* Empty Cart */
.empty-cart {
  text-align: center;
  padding: 80px 20px;
}

.empty-cart svg {
  color: #ddd;
  margin-bottom: 25px;
}

.empty-cart h2 {
  font-size: 24px;
  margin-bottom: 10px;
}

.empty-cart p {
  color: #666;
  margin-bottom: 30px;
}

/* Responsive */
@media (max-width: 900px) {
  .cart-layout {
    grid-template-columns: 1fr;
  }
  
  .cart-header {
    display: none;
  }
  
  .cart-item {
    grid-template-columns: 1fr;
    gap: 10px;
  }
  
  .col-product {
    margin-bottom: 10px;
  }
}
</style>
