<template>
  <nav class="sticky top-0 z-40 bg-white border-b border-stone-200">
    <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

      <!-- Logo -->
      <RouterLink to="/" class="flex items-center gap-2">
        <div class="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
          <span class="text-white text-xs font-bold">DK</span>
        </div>
        <span class="font-semibold text-stone-800">DapurKita</span>
      </RouterLink>

      <!-- Desktop Links -->
      <div class="hidden md:flex items-center gap-1">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="px-4 py-2 rounded-lg text-sm font-medium text-stone-500
                 hover:text-stone-800 hover:bg-stone-100 transition-colors"
          active-class="text-stone-800 bg-stone-100"
        >
          {{ link.label }}
        </RouterLink>
      </div>

      <!-- Desktop Right -->
      <div class="hidden md:flex items-center gap-2">
        <RouterLink
          to="/cart"
          class="relative flex items-center gap-1.5 px-4 py-2 rounded-lg
                 border border-stone-200 text-sm font-medium text-stone-700
                 hover:bg-stone-50 transition-colors"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
              d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0
                 00-2.977 2.625l-.006.045-.003.03a3.75 3.75 0 007.5 0
                 M7.5 14.25a3 3 0 013-3h7.5a3 3 0 013 3m-13.5 0h13.5
                 M7.107 5.272l1.393 5.228M16.5 14.25a3 3 0 100 6 3 3 0 000-6z"/>
          </svg>
          Keranjang
          <span
            v-if="cartCount > 0"
            class="absolute -top-1.5 -right-1.5 w-5 h-5 bg-primary text-white
                   text-xs rounded-full flex items-center justify-center font-semibold"
          >{{ cartCount }}</span>
        </RouterLink>

        <RouterLink
          v-if="lastOrderId"
          :to="`/orders/${lastOrderId}`"
          class="relative flex items-center gap-1.5 px-4 py-2 rounded-lg
                 border border-stone-200 text-sm font-medium text-stone-700
                 hover:bg-stone-50 transition-colors"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0
                 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2
                 2 0 012 2"/>
          </svg>
          Pesanan Saya
        </RouterLink>

        <RouterLink
          v-if="auth.isAdmin"
          to="/admin"
          class="px-4 py-2 bg-dark text-white rounded-lg text-sm font-medium
                 hover:bg-stone-700 transition-colors"
        >
          Admin
        </RouterLink>
      </div>

      <!-- Mobile Right: Cart + Hamburger -->
      <div class="flex md:hidden items-center gap-2">
        <RouterLink
          to="/cart"
          class="relative p-2 rounded-lg border border-stone-200
                 text-stone-700 hover:bg-stone-50 transition-colors"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
              d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0
                 00-2.977 2.625l-.006.045-.003.03a3.75 3.75 0 007.5 0
                 M7.5 14.25a3 3 0 013-3h7.5a3 3 0 013 3m-13.5 0h13.5
                 M7.107 5.272l1.393 5.228M16.5 14.25a3 3 0 100 6 3 3 0 000-6z"/>
          </svg>
          <span
            v-if="cartCount > 0"
            class="absolute -top-1 -right-1 w-4 h-4 bg-primary text-white
                   text-xs rounded-full flex items-center justify-center font-semibold"
          >{{ cartCount }}</span>
        </RouterLink>

        <button
          class="p-2 rounded-lg border border-stone-200 text-stone-700
                 hover:bg-stone-50 transition-colors"
          @click="mobileOpen = !mobileOpen"
        >
          <svg v-if="!mobileOpen" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
              d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"/>
          </svg>
          <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
              d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>

    </div>

    <!-- Mobile Menu Dropdown -->
    <Transition name="mobile-menu">
      <div
        v-if="mobileOpen"
        class="md:hidden border-t border-stone-100 bg-white px-4 py-3 space-y-1"
      >
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                 text-stone-600 hover:bg-stone-100 hover:text-stone-800 transition-colors"
          active-class="bg-stone-100 text-stone-800"
          @click="mobileOpen = false"
        >
          {{ link.label }}
        </RouterLink>

        <RouterLink
          v-if="lastOrderId"
          :to="`/orders/${lastOrderId}`"
          class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                 text-stone-600 hover:bg-stone-100 hover:text-stone-800 transition-colors"
          @click="mobileOpen = false"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0
                 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2
                 2 0 012 2"/>
          </svg>
          Pesanan Saya
        </RouterLink>

        <RouterLink
          v-if="auth.isAdmin"
          to="/admin"
          class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                 bg-dark text-white hover:bg-stone-700 transition-colors"
          @click="mobileOpen = false"
        >
          Admin Panel
        </RouterLink>
      </div>
    </Transition>

  </nav>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore }  from '@/stores/authStore'
import { useOrderStore } from '@/stores/orderStore'

const auth       = useAuthStore()
const orderStore = useOrderStore()
const route      = useRoute()

const mobileOpen  = ref(false)
const cartCount   = computed(() => orderStore.cartCount)
const lastOrderId = computed(() => orderStore.lastOrderId)

// Tutup menu otomatis kalau pindah halaman
watch(() => route.path, () => { mobileOpen.value = false })

const links = [
  { to: '/',     label: 'Beranda' },
  { to: '/menu', label: 'Menu' },
]
</script>

<style scoped>
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.25s ease;
}
.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>