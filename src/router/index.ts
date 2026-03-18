import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/stores/authStore";

const router = createRouter({
    history: createWebHistory(),
    scrollBehavior: () => ({ top: 0 }),
    routes: [
        // Customer
        {
            path: "/",
            component: () => import("@/views/landing/Home.vue"),
        },
        {
            path: "/menu",
            component: () => import("@/views/landing/Menu.vue"),
        },
        {
            path: "/cart",
            component: () => import("@/views/cart/Cart.vue"),
        },
        {
            path: "/checkout",
            component: () => import("@/views/checkout/Checkout.vue"),
        },
        {
            path: "/checkout/success",
            component: () => import("@/views/checkout/OrderSuccess.vue"),
        },
        {
            path: "/orders/:id",
            component: () => import("@/views/orders/OrderStatus.vue"),
        },
        {
         path: '/my-orders',
        component: () => import('@/views/orders/Myorder.vue'),
        meta: { requiresAuth: true },
        },
        // Auth
        {
        path: '/register',
        component: () => import('@/views/auth/Register.vue'),
        meta: { guestOnly: true },
        },
        {
            path: "/login",
            component: () => import("@/views/auth/Login.vue"),
            meta: { guestOnly: true },
        },
        // Admin
        {
            path: "/admin",
            component: () => import("@/views/admin/AdminLayout.vue"),
            meta: { requiresAdmin: true },
            children: [
                {
                    path: "",
                    component: () => import("@/views/admin/Dashboard.vue"),
                },
                {
                    path: "orders",
                    component: () => import("@/views/admin/Orders.vue"),
                },
                {
                    path: "menus",
                    component: () => import("@/views/admin/Menus.vue"),
                },
                {
                    path: "customers",
                    component: () => import("@/views/admin/Customers.vue"),
                },
            ],
        },
    ],
});

router.beforeEach(async (to) => {
    const auth = useAuthStore();

    // Cek token yang tersimpan
    if (auth.token && !auth.user) {
        await auth.fetchMe();
    }

    if (to.meta.requiresAdmin) {
        if (!auth.isLoggedIn) return "/login";
        if (!auth.isAdmin) return "/";
    }

    if (to.meta.guestOnly && auth.isLoggedIn) {
        return auth.isAdmin ? "/admin" : "/";
    }
});

export default router;
