<template>
  <div class="p-6">
    <div class="mb-6">
      <h1 class="text-xl font-bold text-stone-800">Data Pelanggan</h1>
      <p class="text-stone-400 text-sm mt-0.5">Semua pelanggan yang pernah memesan</p>
    </div>

    <!-- Search -->
    <div class="mb-5 max-w-xs">
      <input v-model="search" class="input" placeholder="Cari pelanggan..." />
    </div>

    <div class="bg-white rounded-xl border border-stone-200 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-stone-100 bg-stone-50">
              <th class="text-left px-5 py-3 text-xs font-medium text-stone-400">Pelanggan</th>
              <th class="text-left px-5 py-3 text-xs font-medium text-stone-400">Telepon</th>
              <th class="text-left px-5 py-3 text-xs font-medium text-stone-400">Total Pesanan</th>
              <th class="text-left px-5 py-3 text-xs font-medium text-stone-400">Total Belanja</th>
              <th class="text-left px-5 py-3 text-xs font-medium text-stone-400">Pesanan Terakhir</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="customer in filteredCustomers"
              :key="customer.name"
              class="border-b border-stone-50 hover:bg-stone-50 transition-colors"
            >
              <td class="px-5 py-3">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-full bg-orange-100 flex items-center
                              justify-center text-primary font-semibold text-sm flex-shrink-0">
                    {{ customer.name.charAt(0) }}
                  </div>
                  <div>
                    <p class="font-medium text-stone-700">{{ customer.name }}</p>
                  </div>
                </div>
              </td>
              <td class="px-5 py-3 text-stone-500">{{ customer.phone }}</td>
              <td class="px-5 py-3">
                <span class="font-semibold text-stone-800">{{ customer.orderCount }}</span>
                <span class="text-stone-400 text-xs ml-1">pesanan</span>
              </td>
              <td class="px-5 py-3 font-semibold text-green-600">
                {{ formatPrice(customer.totalSpend) }}
              </td>
              <td class="px-5 py-3 text-stone-400 text-xs">
                {{ formatDate(customer.lastOrder) }}
              </td>
            </tr>
            <tr v-if="filteredCustomers.length === 0">
              <td colspan="5" class="px-5 py-12 text-center text-stone-400">
                Tidak ada pelanggan
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useOrderStore } from '@/stores/orderStore'

const orderStore = useOrderStore()
const search     = ref('')

// Derive data pelanggan unik dari orders
const customers = computed(() => {
  const map = new Map<string, any>()

  for (const order of orderStore.orders) {
    const key = order.phone
    if (!map.has(key)) {
      map.set(key, {
        name:       order.customer_name,
        phone:      order.phone,
        orderCount: 0,
        totalSpend: 0,
        lastOrder:  order.created_at,
      })
    }
    const c = map.get(key)
    c.orderCount++
    c.totalSpend += order.total_price
    if (order.created_at > c.lastOrder) c.lastOrder = order.created_at
  }

  return Array.from(map.values())
})

const filteredCustomers = computed(() => {
  if (!search.value) return customers.value
  return customers.value.filter(c =>
    c.name.toLowerCase().includes(search.value.toLowerCase()) ||
    c.phone.includes(search.value)
  )
})

function formatPrice(n: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', maximumFractionDigits: 0,
  }).format(n)
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('id-ID', {
    day: '2-digit', month: 'short', year: 'numeric',
  })
}

onMounted(() => orderStore.fetchOrders())
</script>