import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useProductStore } from './products'
import { useCartStore } from './cart'
import { useUserStore } from './user'

export const useRecommendationStore = defineStore('recommendation', () => {
    const productStore = useProductStore()
    const cartStore = useCartStore()
    const userStore = useUserStore()

    // Track user behavior
    const viewedProducts = ref(JSON.parse(localStorage.getItem('viewedProducts') || '[]'))
    const searchHistory = ref(JSON.parse(localStorage.getItem('searchHistory') || '[]'))

    // Track a product view
    function trackView(productId) {
        const existing = viewedProducts.value.find(v => v.id === productId)
        if (existing) {
            existing.count++
            existing.lastViewed = Date.now()
        } else {
            viewedProducts.value.push({
                id: productId,
                count: 1,
                lastViewed: Date.now()
            })
        }
        // Keep only last 20 views
        viewedProducts.value = viewedProducts.value
            .sort((a, b) => b.lastViewed - a.lastViewed)
            .slice(0, 20)
        localStorage.setItem('viewedProducts', JSON.stringify(viewedProducts.value))
    }

    // Track search
    function trackSearch(query) {
        if (!query || query.length < 2) return
        searchHistory.value.unshift({ query, timestamp: Date.now() })
        searchHistory.value = searchHistory.value.slice(0, 10)
        localStorage.setItem('searchHistory', JSON.stringify(searchHistory.value))
    }

    // AI-based recommendation algorithms

    // 1. Recently Viewed
    const recentlyViewed = computed(() => {
        return viewedProducts.value
            .map(v => productStore.products.find(p => p.id === v.id))
            .filter(Boolean)
            .slice(0, 8)
    })

    // 2. Based on viewing history (collaborative filtering simulation)
    const forYou = computed(() => {
        const viewedIds = viewedProducts.value.map(v => v.id)
        const viewedCategories = viewedProducts.value
            .map(v => productStore.products.find(p => p.id === v.id)?.category)
            .filter(Boolean)

        // Count category preferences
        const categoryCount = {}
        viewedCategories.forEach(cat => {
            categoryCount[cat] = (categoryCount[cat] || 0) + 1
        })

        // Get products from preferred categories (not already viewed)
        const preferredCategories = Object.entries(categoryCount)
            .sort((a, b) => b[1] - a[1])
            .map(([cat]) => cat)

        return productStore.products
            .filter(p => !viewedIds.includes(p.id))
            .filter(p => preferredCategories.includes(p.category))
            .sort((a, b) => {
                // Prioritize by category preference order
                const aIdx = preferredCategories.indexOf(a.category)
                const bIdx = preferredCategories.indexOf(b.category)
                return aIdx - bIdx
            })
            .slice(0, 8)
    })

    // 3. Similar to cart items
    const basedOnCart = computed(() => {
        const cartCategories = cartStore.items
            .map(item => productStore.products.find(p => p.id === item.id)?.category)
            .filter(Boolean)
        const cartIds = cartStore.items.map(item => item.id)

        if (!cartCategories.length) return []

        return productStore.products
            .filter(p => !cartIds.includes(p.id))
            .filter(p => cartCategories.includes(p.category))
            .slice(0, 8)
    })

    // 4. Similar products (for product detail page)
    function getSimilarProducts(productId, limit = 6) {
        const product = productStore.products.find(p => p.id === parseInt(productId))
        if (!product) return []

        return productStore.products
            .filter(p => p.id !== product.id)
            .map(p => ({
                ...p,
                score: calculateSimilarity(product, p)
            }))
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
    }

    // 5. "Customers also bought" simulation
    function getFrequentlyBoughtTogether(productId, limit = 4) {
        const product = productStore.products.find(p => p.id === parseInt(productId))
        if (!product) return []

        // Simulate complementary products based on category
        const complementary = {
            'nu': ['ao-khoac', 'quan-jean', 'ao-len'],
            'nam': ['ao-polo', 'ao-khoac', 'quan-jean'],
            'be-gai': ['dam', 'ao-thun'],
            'be-trai': ['ao-thun', 'quan']
        }

        return productStore.products
            .filter(p => p.id !== product.id)
            .filter(p => p.category === product.category ||
                (complementary[product.category] &&
                    complementary[product.category].includes(p.subcategory)))
            .slice(0, limit)
    }

    // 6. Trending products (most viewed)
    const trending = computed(() => {
        // In real app, this would come from analytics
        // Simulate by mixing new and sale items
        return productStore.products
            .filter(p => p.isNew || p.isSale)
            .sort(() => Math.random() - 0.5)
            .slice(0, 8)
    })

    // 7. Personalized deals
    const personalizedDeals = computed(() => {
        const preferredCategories = viewedProducts.value
            .map(v => productStore.products.find(p => p.id === v.id)?.category)
            .filter(Boolean)

        return productStore.products
            .filter(p => p.isSale)
            .filter(p => preferredCategories.includes(p.category) || preferredCategories.length === 0)
            .sort((a, b) => b.discount - a.discount)
            .slice(0, 6)
    })

    // Helper: Calculate product similarity score
    function calculateSimilarity(product1, product2) {
        let score = 0

        // Same category: +3
        if (product1.category === product2.category) score += 3

        // Same subcategory: +2
        if (product1.subcategory === product2.subcategory) score += 2

        // Similar price range (within 30%): +1
        const priceDiff = Math.abs(product1.price - product2.price) / product1.price
        if (priceDiff < 0.3) score += 1

        // Common colors: +0.5 each
        const commonColors = product1.colors?.filter(c1 =>
            product2.colors?.some(c2 => c2.name === c1.name)
        )
        score += (commonColors?.length || 0) * 0.5

        // Both on sale: +0.5
        if (product1.isSale && product2.isSale) score += 0.5

        return score
    }

    return {
        // State
        viewedProducts,
        searchHistory,
        // Actions
        trackView,
        trackSearch,
        getSimilarProducts,
        getFrequentlyBoughtTogether,
        // Computed recommendations
        recentlyViewed,
        forYou,
        basedOnCart,
        trending,
        personalizedDeals
    }
})
