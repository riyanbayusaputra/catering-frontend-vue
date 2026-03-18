<template>
  <div>
    <Navbar />

    <!-- Hero -->
    <section class="bg-gradient-to-br from-stone-50 to-orange-50 py-20 px-4">
      <div class="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div class="flex-1">
          <span class="inline-block bg-orange-100 text-primary text-sm font-medium
                       px-3 py-1 rounded-full mb-4">
            🍱 Catering Terpercaya #1
          </span>
          <h1 class="text-4xl md:text-5xl font-bold text-stone-800 leading-tight mb-4">
            Sajian Lezat untuk<br>
            <span class="text-primary">Setiap Momen</span>
          </h1>
          <p class="text-stone-500 text-lg leading-relaxed mb-8 max-w-md">
            Pesan catering berkualitas dengan mudah. Menu lengkap,
            pengiriman tepat waktu, harga terjangkau.
          </p>
          <div class="flex gap-3">
            <RouterLink to="/menu" class="btn-primary">
              Lihat Menu
            </RouterLink>
            <RouterLink to="/cart" class="btn-outline">
              Keranjang ({{ cartCount }})
            </RouterLink>
          </div>
        </div>

        <!-- Ilustrasi -->
        <div class="flex-shrink-0 w-72 h-64 bg-white rounded-2xl border border-stone-200
                    flex flex-col items-center justify-center gap-3 shadow-sm">
          <span class="text-7xl">🍱</span>
          <span class="text-sm text-stone-400 font-medium">Catering Premium</span>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="border-y border-stone-100 bg-white">
      <div class="max-w-6xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
        <div v-for="stat in stats" :key="stat.label" class="text-center">
          <div class="text-2xl font-bold text-stone-800">{{ stat.value }}</div>
          <div class="text-sm text-stone-400 mt-1">{{ stat.label }}</div>
        </div>
      </div>
    </section>

    <!-- Menu Populer -->
    <section class="max-w-6xl mx-auto px-4 py-16">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h2 class="text-2xl font-bold text-stone-800">Menu Populer</h2>
          <p class="text-stone-400 text-sm mt-1">Pilihan terfavorit pelanggan kami</p>
        </div>
        <RouterLink to="/menu" class="text-sm text-primary font-medium hover:underline">
          Lihat semua →
        </RouterLink>
      </div>

      <LoadingSpinner v-if="menuStore.loading" />

      <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MenuCard
          v-for="menu in menuStore.menus.slice(0, 4)"
          :key="menu.id"
          :menu="menu"
          @add="orderStore.addToCart(menu)"
        />
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-primary py-16 px-4">
      <div class="max-w-xl mx-auto text-center text-white">
        <h2 class="text-2xl font-bold mb-3">Siap Pesan Sekarang?</h2>
        <p class="opacity-80 mb-6">Pilih menu favorit Anda dan kami siap melayani</p>
        <RouterLink to="/menu"
          class="inline-block bg-white text-primary px-6 py-3 rounded-lg font-semibold
                 hover:bg-stone-100 transition-colors">
          Mulai Pesan
        </RouterLink>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, defineAsyncComponent } from 'vue'
import Navbar        from '@/components/layout/Navbar.vue'
import Footer        from '@/components/layout/Footer.vue'
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'
import MenuCard      from '@/components/MenuCard.vue'
import { useMenuStore  } from '@/stores/menuStore'
import { useOrderStore } from '@/stores/orderStore'

const menuStore  = useMenuStore()
const orderStore = useOrderStore()
const cartCount  = computed(() => orderStore.cartCount)

const stats = [
  { value: '500+', label: 'Pelanggan Puas' },
  { value: '50+',  label: 'Pilihan Menu' },
  { value: '5 Th', label: 'Pengalaman' },
  { value: '4.9★', label: 'Rating' },
]

onMounted(() => menuStore.fetchMenus())
</script>