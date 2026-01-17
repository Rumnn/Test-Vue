import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
    // State
    const items = ref(JSON.parse(localStorage.getItem('canifaCart') || '[]'))
    const couponCode = ref('')
    const discount = ref(0)

    // Getters
    const itemCount = computed(() =>
        items.value.reduce((sum, item) => sum + item.qty, 0)
    )

    const subtotal = computed(() =>
        items.value.reduce((sum, item) => sum + (item.price * item.qty), 0)
    )

    const shippingFee = computed(() =>
        subtotal.value >= 499000 ? 0 : 30000
    )

    const total = computed(() =>
        subtotal.value + shippingFee.value - discount.value
    )

    // Actions
    function addItem(product) {
        const existing = items.value.find(
            item => item.id === product.id &&
                item.color === product.color &&
                item.size === product.size
        )

        if (existing) {
            existing.qty += product.qty || 1
        } else {
            items.value.push({
                ...product,
                qty: product.qty || 1
            })
        }
        saveCart()
    }

    function updateQuantity(index, qty) {
        if (qty < 1) {
            removeItem(index)
        } else {
            items.value[index].qty = qty
            saveCart()
        }
    }

    function removeItem(index) {
        items.value.splice(index, 1)
        saveCart()
    }

    function applyCoupon(code) {
        // Demo coupon codes
        const coupons = {
            'CANIFA10': 0.1,   // 10% off
            'CANIFA20': 0.2,   // 20% off
            'FREESHIP': 30000, // Free shipping
            'SAVE50K': 50000   // 50K off
        }

        const coupon = coupons[code.toUpperCase()]
        if (coupon) {
            couponCode.value = code.toUpperCase()
            if (coupon < 1) {
                // Percentage discount
                discount.value = Math.round(subtotal.value * coupon)
            } else {
                // Fixed amount
                discount.value = coupon
            }
            return true
        }
        return false
    }

    function removeCoupon() {
        couponCode.value = ''
        discount.value = 0
    }

    function clearCart() {
        items.value = []
        couponCode.value = ''
        discount.value = 0
        localStorage.removeItem('canifaCart')
    }

    function saveCart() {
        localStorage.setItem('canifaCart', JSON.stringify(items.value))
    }

    return {
        // State
        items,
        couponCode,
        discount,
        // Getters
        itemCount,
        subtotal,
        shippingFee,
        total,
        // Actions
        addItem,
        updateQuantity,
        removeItem,
        applyCoupon,
        removeCoupon,
        clearCart
    }
})
