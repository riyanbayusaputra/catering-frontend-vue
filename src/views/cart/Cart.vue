<template>
  <div>
    <Navbar />

    <div class="max-w-4xl mx-auto px-4 py-10">
      <h1 class="text-2xl font-bold text-stone-800 mb-8">Keranjang Pesanan</h1>

      <!-- Kosong -->
      <div v-if="cart.length === 0" class="text-center py-24">
        <div class="text-6xl mb-4">🛒</div>
        <p class="text-stone-400 mb-6">Keranjang masih kosong</p>
        <RouterLink to="/menu" class="btn-primary">Lihat Menu</RouterLink>
      </div>

      <div v-else class="grid md:grid-cols-3 gap-6">
        <!-- List item -->
        <div class="md:col-span-2 space-y-3">
          <div
            v-for="item in cart"
            :key="item.menu_id"
            class="card flex items-center gap-4 p-4"
          >
            <!-- Gambar -->
            <div class="w-16 h-16 rounded-lg bg-stone-100 flex-shrink-0
                        flex items-center justify-center overflow-hidden">
              <img
                v-if="item.image_url"
                :src="item.image_url"
                class="w-full h-full object-cover"
              />
              <span v-else class="text-2xl">🍽️</span>
            </div>

            <!-- Info -->
            <div class="flex-1 min-w-0">
              <p class="font-medium text-stone-800 truncate">{{ item.name }}</p>
              <p class="text-sm text-primary font-semibold mt-0.5">
                {{ formatPrice(item.price) }}
              </p>
            </div>

            <!-- Qty control -->
            <div class="flex items-center gap-2 flex-shrink-0">
              <button
                class="w-7 h-7 rounded-full border border-stone-200 text-stone-600
                       flex items-center justify-center hover:bg-stone-100 transition-colors"
                @click="orderStore.updateQty(item.menu_id, item.qty - 1)"
              >−</button>
              <span class="w-6 text-center font-semibold text-sm">{{ item.qty }}</span>
              <button
                class="w-7 h-7 rounded-full border border-stone-200 text-stone-600
                       flex items-center justify-center hover:bg-stone-100 transition-colors"
                @click="orderStore.updateQty(item.menu_id, item.qty + 1)"
              >+</button>
            </div>

            <!-- Subtotal & hapus -->
            <div class="text-right flex-shrink-0">
              <p class="font-semibold text-stone-800 text-sm">
                {{ formatPrice(item.price * item.qty) }}
              </p>
              <button
                class="text-xs text-red-400 hover:text-red-600 mt-1 transition-colors"
                @click="orderStore.removeFromCart(item.menu_id)"
              >hapus</button>
            </div>
          </div>
        </div>

        <!-- Ringkasan -->
        <div class="md:col-span-1">
          <div class="card p-5 sticky top-20">
            <h2 class="font-semibold text-stone-800 mb-4">Ringkasan</h2>

            <div class="space-y-2 text-sm">
              <div class="flex justify-between text-stone-500">
                <span>{{ cartCount }} item</span>
                <span>{{ formatPrice(cartTotal) }}</span>
              </div>
              <div class="flex justify-between text-stone-500">
                <span>Ongkos kirim</span>
                <span>{{ formatPrice(15000) }}</span>
              </div>
            </div>

            <div class="border-t border-stone-100 mt-4 pt-4 flex justify-between font-semibold">
              <span>Total</span>
              <span class="text-primary">{{ formatPrice(cartTotal + 15000) }}</span>
            </div>

            <RouterLink to="/checkout" class="btn-primary w-full text-center mt-4 block">
              Checkout
            </RouterLink>
            <RouterLink to="/menu" class="btn-secondary w-full text-center mt-2 block">
              Tambah Menu
            </RouterLink>
          </div>
        </div>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Navbar         from '@/components/layout/Navbar.vue'
import Footer         from '@/components/layout/Footer.vue'
import { useOrderStore } from '@/stores/orderStore'

const orderStore = useOrderStore()
const cart       = computed(() => orderStore.cart)
const cartTotal  = computed(() => orderStore.cartTotal)
const cartCount  = computed(() => orderStore.cartCount)

function formatPrice(price: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', maximumFractionDigits: 0,
  }).format(price)
}
</script>