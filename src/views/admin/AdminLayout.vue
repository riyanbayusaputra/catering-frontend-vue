<template>
  <div class="min-h-screen flex bg-stone-50">

    <!-- Sidebar -->
    <aside
      class="w-56 flex-shrink-0 bg-white border-r border-stone-200
             flex flex-col sticky top-0 h-screen"
    >
      <!-- Brand -->
      <div class="px-4 py-5 border-b border-stone-100">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span class="text-white text-sm font-bold">DK</span>
          </div>
          <div>
            <p class="text-sm font-semibold text-stone-800">DapurKita</p>
            <p class="text-xs text-stone-400">Admin Panel</p>
          </div>
        </div>
      </div>

      <!-- Nav -->
      <nav class="flex-1 px-3 py-4 space-y-1">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm
                 font-medium transition-colors"
          :class="isActive(item.to)
            ? 'bg-orange-50 text-primary'
            : 'text-stone-500 hover:bg-stone-100 hover:text-stone-800'"
          exact-active-class=""
        >
          <span class="text-base">{{ item.icon }}</span>
          {{ item.label }}

          <!-- Badge notif pesanan pending -->
          <span
            v-if="item.to === '/admin/orders' && pendingCount > 0"
            class="ml-auto bg-primary text-white text-xs
                   w-5 h-5 rounded-full flex items-center justify-center"
          >{{ pendingCount }}</span>
        </RouterLink>
      </nav>

      <!-- User + logout -->
      <div class="px-3 py-4 border-t border-stone-100">
        <div class="flex items-center gap-3 px-3 py-2 mb-1">
          <div class="w-7 h-7 bg-stone-200 rounded-full flex items-center justify-center
                      text-xs font-semibold text-stone-600">
            {{ auth.user?.name?.charAt(0) }}
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-xs font-medium text-stone-700 truncate">{{ auth.user?.name }}</p>
            <p class="text-xs text-stone-400 truncate">{{ auth.user?.email }}</p>
          </div>
        </div>
        <button
          class="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm
                 text-stone-500 hover:bg-stone-100 hover:text-stone-800 transition-colors"
          @click="logout"
        >
          <span>🚪</span> Keluar
        </button>
      </div>
    </aside>

    <!-- Content -->
    <main class="flex-1 overflow-auto">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore }  from '@/stores/authStore'
import { useOrderStore } from '@/stores/orderStore'

const auth       = useAuthStore()
const orderStore = useOrderStore()
const route      = useRoute()
const router     = useRouter()

const navItems = [
  { to: '/admin',           icon: '📊', label: 'Dashboard'  },
  { to: '/admin/orders',    icon: '📋', label: 'Pesanan'    },
  { to: '/admin/menus',     icon: '🍽️', label: 'Menu'       },
  { to: '/admin/customers', icon: '👥', label: 'Pelanggan'  },
]

const pendingCount = computed(() =>
  orderStore.orders.filter(o => o.status === 'pending').length
)

function isActive(to: string) {
  if (to === '/admin') return route.path === '/admin'
  return route.path.startsWith(to)
}

async function logout() {
  await auth.logout()
  router.push('/login')
}

onMounted(() => orderStore.fetchOrders())
</script>