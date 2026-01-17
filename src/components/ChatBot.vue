<script setup>
import { ref } from 'vue'

const isOpen = ref(false)
const messages = ref([
  { type: 'bot', text: 'Xin chào! Tôi là trợ lý ảo CANIFA. Tôi có thể giúp gì cho bạn?' }
])
const inputMessage = ref('')

const quickReplies = [
  'Tư vấn size',
  'Chính sách đổi trả',
  'Theo dõi đơn hàng',
  'Khuyến mãi'
]

const sendMessage = () => {
  if (!inputMessage.value.trim()) return
  
  const userMessage = inputMessage.value
  messages.value.push({ type: 'user', text: userMessage })
  inputMessage.value = ''
  
  // Simulate bot response
  setTimeout(() => {
    const response = getBotResponse(userMessage)
    messages.value.push({ type: 'bot', text: response })
  }, 500)
}

const handleQuickReply = (reply) => {
  inputMessage.value = reply
  sendMessage()
}

const getBotResponse = (message) => {
  const msg = message.toLowerCase()
  
  if (msg.includes('size') || msg.includes('kích')) {
    return 'Để chọn size phù hợp, bạn có thể tham khảo bảng size tại mỗi trang sản phẩm. Nếu bạn thường mặc size M ở các hãng khác, size tương đương tại CANIFA cũng là M. Bạn cũng có thể đến cửa hàng để được tư vấn trực tiếp!'
  }
  
  if (msg.includes('đổi') || msg.includes('trả')) {
    return 'CANIFA hỗ trợ đổi hàng miễn phí trong vòng 30 ngày tại tất cả cửa hàng. Sản phẩm cần còn nguyên tem, nhãn và chưa qua sử dụng. Bạn có thể mang hóa đơn hoặc tra cứu đơn hàng trên app để đổi hàng nhé!'
  }
  
  if (msg.includes('đơn hàng') || msg.includes('theo dõi')) {
    return 'Bạn có thể theo dõi đơn hàng bằng cách đăng nhập vào tài khoản, vào mục "Đơn hàng của tôi". Hoặc bạn có thể cung cấp mã đơn hàng để tôi kiểm tra giúp bạn!'
  }
  
  if (msg.includes('khuyến mãi') || msg.includes('giảm giá') || msg.includes('sale')) {
    return 'Hiện tại CANIFA đang có chương trình SHOPPING DAYS - Giảm tới 50% nhiều sản phẩm! Ngoài ra còn có ưu đãi Mua 2 Nhận 3 cho các sản phẩm được chọn. Bạn có thể xem chi tiết tại mục Sale!'
  }
  
  if (msg.includes('cửa hàng') || msg.includes('địa chỉ')) {
    return 'CANIFA có hệ thống hơn 100 cửa hàng trên toàn quốc. Bạn có thể xem danh sách cửa hàng gần nhất tại mục "Hệ thống cửa hàng" ở footer website hoặc trên app CANIFA!'
  }
  
  return 'Cảm ơn bạn đã liên hệ! Để được hỗ trợ nhanh nhất, bạn có thể gọi đến hotline miễn phí 1800 6061 hoặc để lại thông tin, nhân viên sẽ liên hệ lại sớm nhất!'
}
</script>

<template>
  <div class="chatbot-container">
    <!-- Chat Button -->
    <button 
      class="chat-button"
      :class="{ active: isOpen }"
      @click="isOpen = !isOpen"
    >
      <svg v-if="!isOpen" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      </svg>
      <svg v-else width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    </button>

    <!-- Chat Panel -->
    <Transition name="slide">
      <div v-if="isOpen" class="chat-panel">
        <div class="chat-header">
          <div class="chat-header-info">
            <div class="chat-avatar">🤖</div>
            <div>
              <h4>CANIFA Assistant</h4>
              <p>Luôn sẵn sàng hỗ trợ bạn</p>
            </div>
          </div>
        </div>

        <div class="chat-messages" ref="messagesContainer">
          <div 
            v-for="(msg, index) in messages" 
            :key="index"
            :class="['message', msg.type]"
          >
            <div class="message-content">{{ msg.text }}</div>
          </div>
          
          <!-- Quick Replies -->
          <div v-if="messages.length === 1" class="quick-replies">
            <button 
              v-for="reply in quickReplies" 
              :key="reply"
              class="quick-reply-btn"
              @click="handleQuickReply(reply)"
            >
              {{ reply }}
            </button>
          </div>
        </div>

        <div class="chat-input">
          <input 
            type="text" 
            v-model="inputMessage"
            placeholder="Nhập tin nhắn..."
            @keypress.enter="sendMessage"
          >
          <button class="send-btn" @click="sendMessage">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.chatbot-container {
  position: fixed;
  bottom: 25px;
  right: 25px;
  z-index: 9999;
}

.chat-button {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #DA291C, #c41e3a);
  border: none;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 20px rgba(218, 41, 28, 0.4);
  transition: all 0.3s;
}

.chat-button:hover {
  transform: scale(1.1);
}

.chat-button.active {
  background: #333;
}

.chat-panel {
  position: absolute;
  bottom: 80px;
  right: 0;
  width: 380px;
  height: 500px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 50px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.chat-header {
  background: linear-gradient(135deg, #DA291C, #c41e3a);
  color: white;
  padding: 20px;
}

.chat-header-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.chat-avatar {
  width: 45px;
  height: 45px;
  background: rgba(255,255,255,0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.chat-header h4 {
  font-size: 16px;
  margin-bottom: 2px;
}

.chat-header p {
  font-size: 12px;
  opacity: 0.9;
}

.chat-messages {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.message {
  max-width: 85%;
}

.message.bot {
  align-self: flex-start;
}

.message.user {
  align-self: flex-end;
}

.message-content {
  padding: 12px 16px;
  border-radius: 18px;
  font-size: 14px;
  line-height: 1.5;
}

.message.bot .message-content {
  background: #f0f0f0;
  color: #333;
  border-bottom-left-radius: 4px;
}

.message.user .message-content {
  background: linear-gradient(135deg, #DA291C, #c41e3a);
  color: white;
  border-bottom-right-radius: 4px;
}

.quick-replies {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.quick-reply-btn {
  padding: 8px 16px;
  background: white;
  border: 1px solid #DA291C;
  border-radius: 20px;
  color: #DA291C;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.quick-reply-btn:hover {
  background: #DA291C;
  color: white;
}

.chat-input {
  padding: 15px;
  border-top: 1px solid #eee;
  display: flex;
  gap: 10px;
}

.chat-input input {
  flex: 1;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 25px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}

.chat-input input:focus {
  border-color: #DA291C;
}

.send-btn {
  width: 45px;
  height: 45px;
  background: #DA291C;
  border: none;
  border-radius: 50%;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.send-btn:hover {
  background: #c41e3a;
}

/* Transitions */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

@media (max-width: 500px) {
  .chat-panel {
    width: calc(100vw - 50px);
    right: -10px;
  }
}
</style>
