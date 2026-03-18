<template>
  <div>
    <Navbar />

    <div class="max-w-3xl mx-auto px-4 py-10">

      <div class="flex items-center gap-3 mb-8">
        <RouterLink to="/" class="text-stone-400 hover:text-stone-600">←</RouterLink>
        <div>
          <h1 class="text-xl font-bold text-stone-800">Riwayat Pesanan</h1>
          <p class="text-stone-400 text-sm mt-0.5">Semua pesanan kamu</p>
        </div>
      </div>

      <LoadingSpinner v-if="loading" />

      <div v-else-if="orderStore.myOrders.length === 0" class="text-center py-20">
        <div class="text-6xl mb-4">📦</div>
        <p class="text-stone-500 font-medium mb-1">Belum ada pesanan</p>
        <p class="text-stone-400 text-sm mb-6">Yuk pesan menu catering favorit kamu!</p>
        <RouterLink to="/menu" class="btn-primary">Lihat Menu</RouterLink>
      </div>

      <div v-else class="space-y-4">
        <div
          v-for="order in orderStore.myOrders"
          :key="order.id"
          class="card p-5 hover:shadow-md transition-shadow cursor-pointer"
          @click="router.push(`/orders/${order.id}`)"
        >
          <div class="flex items-start justify-between gap-4 mb-3">
            <div>
              <p class="font-mono text-xs text-stone-400 mb-1">#ORDER-{{ order.id }}</p>
              <p class="font-semibold text-stone-800">{{ order.customer_name }}</p>
              <p class="text-sm text-stone-400 mt-0.5">{{ formatDate(order.created_at) }}</p>
            </div>
            <div class="text-right flex-shrink-0">
              <p class="font-bold text-primary text-lg">{{ formatPrice(order.total_price) }}</p>
              <span :class="`badge-${order.status} mt-1 inline-block`">
                {{ order.status }}
              </span>
            </div>
          </div>

          <div class="border-t border-stone-100 pt-3 mb-3">
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="item in order.items"
                :key="item.id"
                class="text-xs bg-stone-100 text-stone-600 px-2.5 py-1 rounded-full"
              >
                {{ item.menu?.name }} ×{{ item.qty }}
              </span>
            </div>
          </div>

          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="text-xs text-stone-400">Pembayaran:</span>
              <span :class="`badge-${order.payment?.status ?? 'pending'}`">
                {{ order.payment?.status ?? 'pending' }}
              </span>
            </div>
            <div class="flex items-center gap-2">
              <span
                v-if="order.payment?.method === 'transfer'
                   && order.payment?.status === 'pending'"
                class="text-xs text-amber-600 font-medium"
              >
                ⚠️ Belum upload bukti
              </span>
              <button
                class="text-xs text-primary font-medium hover:underline"
                @click.stop="router.push(`/orders/${order.id}`)"
              >
                Lihat Detail →
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Navbar         from '@/components/layout/Navbar.vue'
import Footer         from '@/components/layout/Footer.vue'
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'
import { useOrderStore } from '@/stores/orderStore'

const router     = useRouter()
const orderStore = useOrderStore()
const loading    = ref(false)

onMounted(async () => {
  loading.value = true
  try {
    await orderStore.fetchMyOrders()
  } finally {
    loading.value = false
  }
})

function formatPrice(n: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', maximumFractionDigits: 0,
  }).format(n)
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('id-ID', {
    day: '2-digit', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}
</script>