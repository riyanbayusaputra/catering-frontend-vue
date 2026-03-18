<template>
    <div>
        <Navbar />

        <div class="max-w-6xl mx-auto px-4 py-10">
            <!-- Header -->
            <div class="mb-8">
                <h1 class="text-2xl font-bold text-stone-800">Semua Menu</h1>
                <p class="text-stone-400 text-sm mt-1">
                    Temukan menu favorit dan tambahkan ke keranjang
                </p>
            </div>

            <!-- Filter & Search -->
            <div class="flex flex-col md:flex-row gap-3 mb-8">
                <!-- Search -->
                <div class="relative flex-1 max-w-xs">
                    <svg
                        class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="1.5"
                            d="M21 21l-4.35-4.35M17 11A6 6 0 111 11a6 6 0 0116 0z"
                        />
                    </svg>
                    <input
                        v-model="search"
                        class="input pl-9"
                        placeholder="Cari menu..."
                        @input="onSearch"
                    />
                </div>

                <!-- Category pills -->
                <div class="flex gap-2 flex-wrap">
                    <button
                        class="px-4 py-2 rounded-full text-sm font-medium transition-colors"
                        :class="
                            !activeCat
                                ? 'bg-primary text-white'
                                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                        "
                        @click="setCat(null)"
                    >
                        Semua
                    </button>

                    <button
                        v-for="cat in menuStore.categories"
                        :key="cat.id"
                        class="px-4 py-2 rounded-full text-sm font-medium transition-colors"
                        :class="
                            activeCat === cat.id
                                ? 'bg-primary text-white'
                                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                        "
                        @click="setCat(cat.id)"
                    >
                        {{ cat.name }}
                    </button>
                </div>
            </div>

            <!-- Grid -->
            <LoadingSpinner v-if="menuStore.loading" />

            <div
                v-else-if="menuStore.menus.length === 0"
                class="text-center py-20 text-stone-400"
            >
                <div class="text-5xl mb-3">🍽️</div>
                <p>Menu tidak ditemukan</p>
            </div>

            <div
                v-else
                class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            >
                <MenuCard
                    v-for="menu in menuStore.menus"
                    :key="menu.id"
                    :menu="menu"
                    @add="addItem(menu)"
                />
            </div>
        </div>

        <!-- Cart floating button -->
        <Transition name="slide-up">
            <div
                v-if="cartCount > 0"
                class="fixed bottom-6 left-1/2 -translate-x-1/2 z-30"
            >
                <RouterLink
                    to="/cart"
                    class="flex items-center gap-3 bg-dark text-white px-6 py-3.5 rounded-full shadow-xl hover:bg-stone-700 transition-colors"
                >
                    <span class="text-sm font-medium">Lihat Keranjang</span>
                    <span
                        class="bg-primary text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    >
                        {{ cartCount }}
                    </span>
                    <span class="text-sm font-semibold">{{
                        formatPrice(cartTotal)
                    }}</span>
                </RouterLink>
            </div>
        </Transition>

        <Footer />
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import Navbar from "@/components/layout/Navbar.vue";
import Footer from "@/components/layout/Footer.vue";
import LoadingSpinner from "@/components/ui/LoadingSpinner.vue";
import MenuCard from "@/components/MenuCard.vue";
import { useMenuStore } from "@/stores/menuStore";
import { useOrderStore } from "@/stores/orderStore";
import type { Menu } from "@/types";

const menuStore = useMenuStore();
const orderStore = useOrderStore();

const activeCat = ref<number | null>(null);
const search = ref("");
const cartCount = computed(() => orderStore.cartCount);
const cartTotal = computed(() => orderStore.cartTotal);

let searchTimer: ReturnType<typeof setTimeout>;

function onSearch() {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
        menuStore.fetchMenus(activeCat.value ?? undefined, search.value);
    }, 400);
}

function setCat(id: number | null) {
    activeCat.value = id;
    menuStore.fetchMenus(id ?? undefined, search.value);
}

function addItem(menu: Menu) {
    orderStore.addToCart(menu);
    (window as any).$toast?.success(`${menu.name} ditambahkan!`);
}

function formatPrice(price: number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(price);
}

onMounted(async () => {
    await menuStore.fetchCategories();
    await menuStore.fetchMenus();
});
</script>

<style scoped>
.slide-up-enter-active,
.slide-up-leave-active {
    transition: all 0.3s ease;
}
.slide-up-enter-from,
.slide-up-leave-to {
    opacity: 0;
    transform: translate(-50%, 20px);
}
</style>
