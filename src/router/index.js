import { createRouter, createWebHistory } from 'vue-router'

// Lazy load views
const HomeView = () => import('../views/HomeView.vue')
const ProductsView = () => import('../views/ProductsView.vue')
const ProductDetailView = () => import('../views/ProductDetailView.vue')
const CartView = () => import('../views/CartView.vue')
const CheckoutView = () => import('../views/CheckoutView.vue')
const OrderSuccessView = () => import('../views/OrderSuccessView.vue')
const ProfileView = () => import('../views/ProfileView.vue')
const OrdersView = () => import('../views/OrdersView.vue')
const WishlistView = () => import('../views/WishlistView.vue')

// Admin views
const AdminDashboard = () => import('../views/admin/DashboardView.vue')
const AdminOrders = () => import('../views/admin/AdminOrdersView.vue')
const AdminCustomers = () => import('../views/admin/CustomersView.vue')
const AdminProducts = () => import('../views/admin/ProductsView.vue')
const AdminPromotions = () => import('../views/admin/PromotionsView.vue')

const routes = [
    {
        path: '/',
        name: 'home',
        component: HomeView
    },
    {
        path: '/products',
        name: 'products',
        component: ProductsView
    },
    {
        path: '/product/:id',
        name: 'product-detail',
        component: ProductDetailView
    },
    {
        path: '/cart',
        name: 'cart',
        component: CartView
    },
    {
        path: '/checkout',
        name: 'checkout',
        component: CheckoutView
    },
    {
        path: '/order-success',
        name: 'order-success',
        component: OrderSuccessView
    },
    {
        path: '/profile',
        name: 'profile',
        component: ProfileView,
        meta: { requiresAuth: true }
    },
    {
        path: '/orders',
        name: 'orders',
        component: OrdersView,
        meta: { requiresAuth: true }
    },
    {
        path: '/wishlist',
        name: 'wishlist',
        component: WishlistView
    },
    // Admin routes
    {
        path: '/admin',
        name: 'admin-dashboard',
        component: AdminDashboard,
        meta: { requiresAdmin: true }
    },
    {
        path: '/admin/orders',
        name: 'admin-orders',
        component: AdminOrders,
        meta: { requiresAdmin: true }
    },
    {
        path: '/admin/customers',
        name: 'admin-customers',
        component: AdminCustomers,
        meta: { requiresAdmin: true }
    },
    {
        path: '/admin/products',
        name: 'admin-products',
        component: AdminProducts,
        meta: { requiresAdmin: true }
    },
    {
        path: '/admin/promotions',
        name: 'admin-promotions',
        component: AdminPromotions,
        meta: { requiresAdmin: true }
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition
        } else {
            return { top: 0 }
        }
    }
})

// Navigation guard
router.beforeEach((to, from, next) => {
    const user = JSON.parse(localStorage.getItem('canifaUser') || 'null')

    if (to.meta.requiresAuth && !user) {
        // Redirect to home and show login modal
        next({ name: 'home', query: { login: 'true' } })
    } else if (to.meta.requiresAdmin && (!user || !user.isAdmin)) {
        next({ name: 'home' })
    } else {
        next()
    }
})

export default router
