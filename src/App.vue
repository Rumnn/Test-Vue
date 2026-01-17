<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { useUserStore } from './stores/user'
import AppHeader from './components/layout/AppHeader.vue'
import AppFooter from './components/layout/AppFooter.vue'
import LoginModal from './components/ui/LoginModal.vue'
import Toast from './components/ui/Toast.vue'
import ChatBot from './components/ChatBot.vue'

const route = useRoute()
const userStore = useUserStore()

// Show login modal if redirected with login query
watch(() => route.query.login, (val) => {
  if (val === 'true') {
    userStore.openLoginModal()
  }
}, { immediate: true })
</script>

<template>
  <div id="app" :class="{ 'admin-layout': route.path.startsWith('/admin') }">
    <!-- Main Layout -->
    <template v-if="!route.path.startsWith('/admin')">
      <AppHeader />
      <main class="main-content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
      <AppFooter />
    </template>
    
    <!-- Admin Layout -->
    <template v-else>
      <router-view />
    </template>
    
    <!-- Global Components -->
    <LoginModal />
    <Toast />
    <ChatBot v-if="!route.path.startsWith('/admin')" />
  </div>
</template>

<style>
/* Page transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.main-content {
  min-height: calc(100vh - 200px);
}

/* Admin layout */
.admin-layout {
  background: #f5f6fa;
}
</style>
