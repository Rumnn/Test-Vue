import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useProductStore = defineStore('products', () => {
    // Mock product data
    const products = ref([
        {
            id: 1,
            name: 'Áo Thun Nữ Phối Màu',
            slug: 'ao-thun-nu-phoi-mau',
            sku: '6TS24W003-SJ146',
            price: 299000,
            originalPrice: 429000,
            discount: 30,
            image: 'https://media.canifa.com/catalog/product/cache/400x/6TS24W003-SJ146-L.webp',
            images: [
                'https://media.canifa.com/catalog/product/cache/400x/6TS24W003-SJ146-L.webp',
                'https://media.canifa.com/catalog/product/cache/400x/6AT24W011-SK010-L.webp'
            ],
            colors: [
                { name: 'Xanh Navy', code: '#1a1a2e' },
                { name: 'Be', code: '#f5f5dc' },
                { name: 'Nâu', code: '#8b4513' }
            ],
            sizes: ['XS', 'S', 'M', 'L', 'XL'],
            category: 'nu',
            subcategory: 'ao-thun',
            rating: 4.8,
            reviewCount: 128,
            inStock: true,
            isNew: false,
            isSale: true,
            description: 'Áo thun nữ phối màu trendy, thiết kế trẻ trung năng động. Chất liệu cotton 100% mềm mại, thấm hút mồ hôi tốt.',
            material: 'Cotton 100%',
            origin: 'Việt Nam'
        },
        {
            id: 2,
            name: 'Áo Khoác Nữ Dáng Ngắn',
            slug: 'ao-khoac-nu-dang-ngan',
            sku: '6AT24W011-SK010',
            price: 599000,
            originalPrice: 899000,
            discount: 33,
            image: 'https://media.canifa.com/catalog/product/cache/400x/6AT24W011-SK010-L.webp',
            images: [
                'https://media.canifa.com/catalog/product/cache/400x/6AT24W011-SK010-L.webp'
            ],
            colors: [
                { name: 'Đen', code: '#000000' },
                { name: 'Xám', code: '#4a4a4a' }
            ],
            sizes: ['S', 'M', 'L', 'XL'],
            category: 'nu',
            subcategory: 'ao-khoac',
            rating: 4.9,
            reviewCount: 86,
            inStock: true,
            isNew: true,
            isSale: false,
            description: 'Áo khoác nữ dáng ngắn thời trang, phù hợp mọi phong cách.',
            material: 'Polyester pha',
            origin: 'Việt Nam'
        },
        {
            id: 3,
            name: 'Áo Len Nữ Cổ Tròn',
            slug: 'ao-len-nu-co-tron',
            sku: '6AL24W001-SK055',
            price: 359000,
            originalPrice: 599000,
            discount: 40,
            image: 'https://media.canifa.com/catalog/product/cache/400x/6AL24W001-SK055-L.webp',
            images: [
                'https://media.canifa.com/catalog/product/cache/400x/6AL24W001-SK055-L.webp'
            ],
            colors: [
                { name: 'Be', code: '#f5deb3' },
                { name: 'Đỏ đô', code: '#8b0000' },
                { name: 'Xanh rêu', code: '#2f4f4f' }
            ],
            sizes: ['S', 'M', 'L'],
            category: 'nu',
            subcategory: 'ao-len',
            rating: 4.7,
            reviewCount: 65,
            inStock: true,
            isNew: false,
            isSale: true,
            description: 'Áo len nữ cổ tròn ấm áp, thiết kế đơn giản thanh lịch.',
            material: 'Len pha Acrylic',
            origin: 'Việt Nam'
        },
        {
            id: 4,
            name: 'Quần Jean Nữ Ống Rộng',
            slug: 'quan-jean-nu-ong-rong',
            sku: '6QJ24W001-SB055',
            price: 499000,
            originalPrice: 499000,
            discount: 0,
            image: 'https://media.canifa.com/catalog/product/cache/400x/6QJ24W001-SB055-L.webp',
            images: [
                'https://media.canifa.com/catalog/product/cache/400x/6QJ24W001-SB055-L.webp'
            ],
            colors: [
                { name: 'Xanh đậm', code: '#4169e1' },
                { name: 'Xanh navy', code: '#191970' }
            ],
            sizes: ['26', '27', '28', '29', '30'],
            category: 'nu',
            subcategory: 'quan-jean',
            rating: 4.6,
            reviewCount: 92,
            inStock: true,
            isNew: true,
            isSale: false,
            description: 'Quần jean nữ ống rộng trendy, dáng suông thoải mái.',
            material: 'Cotton Denim',
            origin: 'Việt Nam'
        },
        {
            id: 5,
            name: 'Áo Sơ Mi Nữ Tay Dài',
            slug: 'ao-so-mi-nu-tay-dai',
            sku: '6AS24W001-SW807',
            price: 449000,
            originalPrice: 599000,
            discount: 25,
            image: 'https://media.canifa.com/catalog/product/cache/400x/6AS24W001-SW807-L.webp',
            images: [
                'https://media.canifa.com/catalog/product/cache/400x/6AS24W001-SW807-L.webp'
            ],
            colors: [
                { name: 'Trắng', code: '#ffffff' },
                { name: 'Xanh nhạt', code: '#add8e6' }
            ],
            sizes: ['S', 'M', 'L', 'XL'],
            category: 'nu',
            subcategory: 'ao-so-mi',
            rating: 4.8,
            reviewCount: 45,
            inStock: true,
            isNew: false,
            isSale: true,
            description: 'Áo sơ mi nữ tay dài thanh lịch, phù hợp công sở.',
            material: 'Cotton pha Polyester',
            origin: 'Việt Nam'
        },
        {
            id: 6,
            name: 'Áo Polo Nam Basic',
            slug: 'ao-polo-nam-basic',
            sku: '6TP24M001-SN010',
            price: 349000,
            originalPrice: 499000,
            discount: 30,
            image: 'https://media.canifa.com/catalog/product/cache/400x/6TP24M001-SN010-L.webp',
            images: [
                'https://media.canifa.com/catalog/product/cache/400x/6TP24M001-SN010-L.webp'
            ],
            colors: [
                { name: 'Đen', code: '#000000' },
                { name: 'Trắng', code: '#ffffff' },
                { name: 'Navy', code: '#1a1a2e' }
            ],
            sizes: ['M', 'L', 'XL', 'XXL'],
            category: 'nam',
            subcategory: 'ao-polo',
            rating: 4.7,
            reviewCount: 156,
            inStock: true,
            isNew: false,
            isSale: true,
            description: 'Áo polo nam basic, form regular fit thoải mái.',
            material: 'Cotton Pique',
            origin: 'Việt Nam'
        },
        {
            id: 7,
            name: 'Áo Khoác Nam Bomber',
            slug: 'ao-khoac-nam-bomber',
            sku: '6AK24M002-SN055',
            price: 699000,
            originalPrice: 899000,
            discount: 22,
            image: 'https://media.canifa.com/catalog/product/cache/400x/6AT24W011-SK010-L.webp',
            images: [
                'https://media.canifa.com/catalog/product/cache/400x/6AT24W011-SK010-L.webp'
            ],
            colors: [
                { name: 'Đen', code: '#000000' },
                { name: 'Xanh rêu', code: '#2f4f4f' }
            ],
            sizes: ['M', 'L', 'XL', 'XXL'],
            category: 'nam',
            subcategory: 'ao-khoac',
            rating: 4.9,
            reviewCount: 78,
            inStock: true,
            isNew: true,
            isSale: true,
            description: 'Áo khoác bomber nam phong cách, chất liệu cao cấp.',
            material: 'Polyester',
            origin: 'Việt Nam'
        },
        {
            id: 8,
            name: 'Đầm Bé Gái Họa Tiết',
            slug: 'dam-be-gai-hoa-tiet',
            sku: '6DB24G001-SP015',
            price: 299000,
            originalPrice: 399000,
            discount: 25,
            image: 'https://media.canifa.com/catalog/product/cache/400x/6TS24W003-SJ146-L.webp',
            images: [
                'https://media.canifa.com/catalog/product/cache/400x/6TS24W003-SJ146-L.webp'
            ],
            colors: [
                { name: 'Hồng', code: '#ffb6c1' },
                { name: 'Xanh', code: '#87ceeb' }
            ],
            sizes: ['100', '110', '120', '130', '140'],
            category: 'be-gai',
            subcategory: 'dam',
            rating: 4.8,
            reviewCount: 45,
            inStock: true,
            isNew: true,
            isSale: true,
            description: 'Đầm bé gái họa tiết dễ thương, chất liệu mềm mại an toàn.',
            material: 'Cotton 100%',
            origin: 'Việt Nam'
        }
    ])

    // Wishlist
    const wishlist = ref(JSON.parse(localStorage.getItem('canifaWishlist') || '[]'))

    // Getters
    const getProductById = computed(() => (id) =>
        products.value.find(p => p.id === parseInt(id))
    )

    const getProductsByCategory = computed(() => (category) =>
        products.value.filter(p => p.category === category)
    )

    const saleProducts = computed(() =>
        products.value.filter(p => p.isSale)
    )

    const newProducts = computed(() =>
        products.value.filter(p => p.isNew)
    )

    const wishlistProducts = computed(() =>
        products.value.filter(p => wishlist.value.includes(p.id))
    )

    const isInWishlist = computed(() => (id) =>
        wishlist.value.includes(id)
    )

    // Actions
    function toggleWishlist(productId) {
        const index = wishlist.value.indexOf(productId)
        if (index > -1) {
            wishlist.value.splice(index, 1)
        } else {
            wishlist.value.push(productId)
        }
        localStorage.setItem('canifaWishlist', JSON.stringify(wishlist.value))
    }

    function searchProducts(query) {
        const q = query.toLowerCase()
        return products.value.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.sku.toLowerCase().includes(q)
        )
    }

    function filterProducts(filters) {
        let result = [...products.value]

        if (filters.category) {
            result = result.filter(p => p.category === filters.category)
        }
        if (filters.subcategory) {
            result = result.filter(p => p.subcategory === filters.subcategory)
        }
        if (filters.minPrice) {
            result = result.filter(p => p.price >= filters.minPrice)
        }
        if (filters.maxPrice) {
            result = result.filter(p => p.price <= filters.maxPrice)
        }
        if (filters.colors && filters.colors.length) {
            result = result.filter(p =>
                p.colors.some(c => filters.colors.includes(c.name))
            )
        }
        if (filters.sizes && filters.sizes.length) {
            result = result.filter(p =>
                p.sizes.some(s => filters.sizes.includes(s))
            )
        }
        if (filters.onSale) {
            result = result.filter(p => p.isSale)
        }

        // Sorting
        if (filters.sortBy === 'price-asc') {
            result.sort((a, b) => a.price - b.price)
        } else if (filters.sortBy === 'price-desc') {
            result.sort((a, b) => b.price - a.price)
        } else if (filters.sortBy === 'newest') {
            result.sort((a, b) => b.id - a.id)
        }

        return result
    }

    return {
        // State
        products,
        wishlist,
        // Getters
        getProductById,
        getProductsByCategory,
        saleProducts,
        newProducts,
        wishlistProducts,
        isInWishlist,
        // Actions
        toggleWishlist,
        searchProducts,
        filterProducts
    }
})
