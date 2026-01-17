<template>
  <footer class="main-footer">
    <div class="container">
      <div class="footer-content">
        <!-- Column 1 -->
        <div class="footer-col">
          <h4>CÔNG TY CỔ PHẦN CANIFA</h4>
          <p>Số ĐKKD: 0107574310, ngày cấp 23/09/2016, nơi cấp: Sở Kế Hoạch và Đầu Tư Hà Nội</p>
          <p><strong>Địa chỉ:</strong> Tầng 18 Tòa nhà Center Building, số 1 Nguyễn Huy Tưởng, P. Thanh Xuân Trung, Q. Thanh Xuân, Hà Nội</p>
          <p><strong>Điện thoại:</strong> 1800 6061 (miễn phí)</p>
          <p><strong>Email:</strong> support@canifa.com</p>
        </div>

        <!-- Column 2 -->
        <div class="footer-col">
          <h4>VỀ CANIFA</h4>
          <ul>
            <li><router-link to="/about">Giới thiệu</router-link></li>
            <li><router-link to="/stores">Hệ thống cửa hàng</router-link></li>
            <li><router-link to="/news">Tin tức & Sự kiện</router-link></li>
            <li><router-link to="/careers">Tuyển dụng</router-link></li>
            <li><router-link to="/contact">Liên hệ</router-link></li>
          </ul>
        </div>

        <!-- Column 3 -->
        <div class="footer-col">
          <h4>HỖ TRỢ KHÁCH HÀNG</h4>
          <ul>
            <li><router-link to="/size-guide">Hướng dẫn chọn size</router-link></li>
            <li><router-link to="/loyalty">Chính sách khách hàng thân thiết</router-link></li>
            <li><router-link to="/returns">Chính sách đổi/trả</router-link></li>
            <li><router-link to="/privacy">Chính sách bảo mật</router-link></li>
            <li><router-link to="/shipping">Chính sách Thanh toán, Vận chuyển</router-link></li>
          </ul>
        </div>

        <!-- Column 4 -->
        <div class="footer-col">
          <h4>TÀI KHOẢN</h4>
          <ul>
            <li><router-link to="/profile">Đăng nhập/Đăng ký</router-link></li>
            <li><router-link to="/profile">Chi tiết tài khoản</router-link></li>
            <li><router-link to="/orders">Lịch sử mua hàng</router-link></li>
          </ul>
          <h4 class="social-title">MẠNG XÃ HỘI</h4>
          <div class="social-links">
            <a href="https://facebook.com/canifa" target="_blank" class="social-link">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a href="https://instagram.com/canifa" target="_blank" class="social-link">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="https://youtube.com/canifa" target="_blank" class="social-link">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#fff"></polygon>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Payment Methods -->
      <div class="footer-payment">
        <span>Phương thức thanh toán:</span>
        <div class="payment-icons">
          <img src="https://cdn-icons-png.flaticon.com/128/349/349221.png" alt="Visa" style="height: 24px;">
          <img src="https://cdn-icons-png.flaticon.com/128/349/349228.png" alt="MasterCard" style="height: 24px;">
          <img src="https://upload.wikimedia.org/wikipedia/vi/f/fe/MoMo_Logo.png" alt="MoMo" style="height: 24px;">
          <img src="https://vnpay.vn/assets/images/logo-icon/logo-primary.svg" alt="VNPay" style="height: 24px;">
        </div>
      </div>

      <div class="footer-bottom">
        <p>© 2026 CANIFA. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.main-footer {
  background: #2d343a;
  color: #ccc;
  padding: 50px 0 0;
  margin-top: 60px;
}

.footer-content {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 40px;
  padding-bottom: 40px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.footer-col h4 {
  color: white;
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 20px;
  text-transform: uppercase;
}

.footer-col p {
  font-size: 13px;
  line-height: 1.8;
  margin-bottom: 8px;
}

.footer-col ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-col ul li {
  margin-bottom: 12px;
}

.footer-col ul a {
  color: #ccc;
  font-size: 13px;
  text-decoration: none;
  transition: color 0.2s;
}

.footer-col ul a:hover {
  color: white;
}

.social-title {
  margin-top: 25px !important;
}

.social-links {
  display: flex;
  gap: 15px;
}

.social-link {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255,255,255,0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  transition: all 0.2s;
}

.social-link:hover {
  background: var(--primary-red, #DA291C);
  transform: translateY(-3px);
}

.footer-payment {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 25px 0;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  font-size: 13px;
}

.payment-icons {
  display: flex;
  gap: 15px;
  align-items: center;
}

.footer-bottom {
  text-align: center;
  padding: 25px 0;
  font-size: 13px;
  color: #999;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
}

@media (max-width: 900px) {
  .footer-content {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 600px) {
  .footer-content {
    grid-template-columns: 1fr;
  }
}
</style>
