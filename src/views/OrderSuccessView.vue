<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const orderId = route.query.orderId || 'CAN123456'
</script>

<template>
  <div class="success-page">
    <div class="container">
      <div class="success-content">
        <div class="success-icon">✓</div>
        <h1>Đặt hàng thành công!</h1>
        <p class="order-id">Mã đơn hàng: <strong>{{ orderId }}</strong></p>
        <p class="success-message">
          Cảm ơn bạn đã mua sắm tại CANIFA.<br>
          Chúng tôi sẽ liên hệ xác nhận đơn hàng trong thời gian sớm nhất.
        </p>
        
        <div class="next-steps">
          <h4>Bạn có thể:</h4>
          <ul>
            <li>✉️ Kiểm tra email để xem chi tiết đơn hàng</li>
            <li>📦 Theo dõi đơn hàng tại mục "Đơn hàng của tôi"</li>
            <li>📞 Liên hệ hotline 1800 6061 nếu cần hỗ trợ</li>
          </ul>
        </div>

        <div class="action-buttons">
          <router-link to="/orders" class="btn btn-secondary">
            Xem đơn hàng
          </router-link>
          <router-link to="/products" class="btn btn-primary">
            Tiếp tục mua sắm
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.success-page {
  min-height: 70vh;
  display: flex;
  align-items: center;
  padding: 60px 0;
}

.success-content {
  max-width: 500px;
  margin: 0 auto;
  text-align: center;
}

.success-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #10b981, #059669);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
  color: white;
  margin: 0 auto 25px;
  animation: scaleIn 0.5s ease;
}

@keyframes scaleIn {
  from {
    transform: scale(0);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

h1 {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 15px;
  color: #10b981;
}

.order-id {
  font-size: 16px;
  margin-bottom: 15px;
}

.success-message {
  color: #666;
  line-height: 1.8;
  margin-bottom: 30px;
}

.next-steps {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 25px;
  text-align: left;
  margin-bottom: 30px;
}

.next-steps h4 {
  font-size: 15px;
  margin-bottom: 15px;
}

.next-steps ul {
  list-style: none;
}

.next-steps li {
  padding: 8px 0;
  font-size: 14px;
  color: #666;
}

.action-buttons {
  display: flex;
  gap: 15px;
  justify-content: center;
}

.action-buttons .btn {
  min-width: 160px;
}
</style>
