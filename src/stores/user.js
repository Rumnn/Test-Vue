import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
    // State
    const user = ref(JSON.parse(localStorage.getItem('canifaUser') || 'null'))
    const showLoginModal = ref(false)
    const showOtpModal = ref(false)
    const pendingPhone = ref('')

    // Getters
    const isLoggedIn = computed(() => !!user.value)
    const userName = computed(() => user.value?.name || 'Khách hàng')
    const userPoints = computed(() => user.value?.points || 0)
    const memberLevel = computed(() => user.value?.memberLevel || 'Green')
    const isAdmin = computed(() => user.value?.isAdmin || false)

    // Actions
    function openLoginModal() {
        showLoginModal.value = true
    }

    function closeLoginModal() {
        showLoginModal.value = false
        showOtpModal.value = false
        pendingPhone.value = ''
    }

    function requestOtp(phone) {
        pendingPhone.value = phone
        showLoginModal.value = false
        showOtpModal.value = true
        // In real app, send OTP via API
        console.log('OTP sent to:', phone)
    }

    function verifyOtp(otp) {
        // In real app, verify OTP via API
        // For demo, any 6-digit code works
        if (otp.length === 6) {
            const newUser = {
                id: Date.now(),
                phone: pendingPhone.value,
                name: 'Khách hàng',
                email: '',
                memberLevel: 'Green',
                points: 200,
                isAdmin: false
            }
            user.value = newUser
            localStorage.setItem('canifaUser', JSON.stringify(newUser))
            closeLoginModal()
            return true
        }
        return false
    }

    function loginWithGoogle() {
        // Simulate Google OAuth
        const googleUser = {
            id: Date.now(),
            phone: '',
            name: 'Google User',
            email: 'user@gmail.com',
            memberLevel: 'Green',
            points: 0,
            isAdmin: false,
            loginMethod: 'google'
        }
        user.value = googleUser
        localStorage.setItem('canifaUser', JSON.stringify(googleUser))
        closeLoginModal()
    }

    function updateProfile(data) {
        if (user.value) {
            user.value = { ...user.value, ...data }
            localStorage.setItem('canifaUser', JSON.stringify(user.value))
        }
    }

    function logout() {
        user.value = null
        localStorage.removeItem('canifaUser')
    }

    // Admin login (for demo)
    function loginAsAdmin() {
        const adminUser = {
            id: 1,
            phone: '0901234567',
            name: 'Admin',
            email: 'admin@canifa.com',
            memberLevel: 'Platinum',
            points: 10000,
            isAdmin: true
        }
        user.value = adminUser
        localStorage.setItem('canifaUser', JSON.stringify(adminUser))
    }

    return {
        // State
        user,
        showLoginModal,
        showOtpModal,
        pendingPhone,
        // Getters
        isLoggedIn,
        userName,
        userPoints,
        memberLevel,
        isAdmin,
        // Actions
        openLoginModal,
        closeLoginModal,
        requestOtp,
        verifyOtp,
        loginWithGoogle,
        updateProfile,
        logout,
        loginAsAdmin
    }
})
