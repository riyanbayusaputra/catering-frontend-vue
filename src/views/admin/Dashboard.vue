<template>
  <div class="p-6">
    <!-- Header -->
    <div class="mb-6">
      <h1 class="text-xl font-bold text-stone-800">Dashboard</h1>
      <p class="text-stone-400 text-sm mt-0.5">Selamat datang, {{ auth.user?.name }}</p>
    </div>

    <!-- Metric cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <div
        v-for="metric in metrics"
        :key="metric.label"
        class="bg-white rounded-xl border border-stone-200 p-4"
      >
        <div class="flex items-center justify-between mb-3">
          <span class="text-2xl">{{ metric.icon }}</span>
          <span class="text-xs font-medium px-2 py-0.5 rounded-full"
            :class="metric.deltaClass">
            {{ metric.delta }}
          </span>
        </div>
        <p class="text-2xl font-bold text-stone-800">{{ metric.value }}</p>
        <p class="text-xs text-stone-400 mt-0.5">{{ metric.label }}</p>
      </div>
    </div>

    <div class="grid lg:grid-cols-3 gap-6">

      <!-- Grafik penjualan -->
      <div class="lg:col-span-2 bg-white rounded-xl border border-stone-200 p-5">
        <div class="flex items-center justify-between mb-5">
          <h2 class="font-semibold text-stone-800">Penjualan 6 Bulan</h2>
          <span class="text-xs text-stone-400">dalam ribu rupiah</span>
        </div>

        <!-- Bar chart manual -->
        <div class="flex items-end gap-3 h-36">
          <div
            v-for="(bar, i) in chartData"
            :key="i"
            class="flex-1 flex flex-col items-center gap-1"
          >
            <span class="text-xs text-stone-400">{{ bar.val }}</span>
            <div
              class="w-full bg-primary rounded-t-md transition-all duration-700"
              :style="{ height: `${(bar.val / maxVal) * 100}%` }"
            />
            <span class="text-xs text-stone-400">{{ bar.month }}</span>
          </div>
        </div>
      </div>

      <!-- Status pesanan pie-like -->
      <div class="bg-white rounded-xl border border-stone-200 p-5">
        <h2 class="font-semibold text-stone-800 mb-4">Status Pesanan</h2>
        <div class="space-y-3">
          <div
            v-for="s in statusSummary"
            :key="s.label"
            class="flex items-center gap-3"
          >
            <div class="w-2.5 h-2.5 rounded-full flex-shrink-0" :style="{ background: s.color }" />
            <div class="flex-1">
              <div class="flex justify-between text-sm mb-1">
                <span class="text-stone-600 capitalize">{{ s.label }}</span>
                <span class="font-medium text-stone-800">{{ s.count }}</span>
              </div>
              <div class="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                <div
                  class="h-full rounded-full transition-all duration-700"
                  :style="{
                    width: totalOrders ? `${(s.count / totalOrders) * 100}%` : '0%',
                    background: s.color
                  }"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Tabel pesanan terbaru -->
    <div class="bg-white rounded-xl border border-stone-200 mt-6">
      <div class="flex items-center justify-between px-5 py-4 border-b border-stone-100">
        <h2 class="font-semibold text-stone-800">Pesanan Terbaru</h2>
        <RouterLink to="/admin/orders" class="text-sm text-primary hover:underline">
          Lihat semua →
        </RouterLink>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-stone-100">
              <th class="text-left px-5 py-3 text-xs font-medium text-stone-400">ID</th>
              <th class="text-left px-5 py-3 text-xs font-medium text-stone-400">Pelanggan</th>
              <th class="text-left px-5 py-3 text-xs font-medium text-stone-400">Total</th>
              <th class="text-left px-5 py-3 text-xs font-medium text-stone-400">Status</th>
              <th class="text-left px-5 py-3 text-xs font-medium text-stone-400">Tanggal</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="order in recentOrders"
              :key="order.id"
              class="border-b border-stone-50 hover:bg-stone-50 transition-colors"
            >
              <td class="px-5 py-3 font-mono text-xs text-stone-400">#{{ order.id }}</td>
              <td class="px-5 py-3 font-medium text-stone-700">{{ order.customer_name }}</td>
              <td class="px-5 py-3 text-primary font-semibold">{{ formatPrice(order.total_price) }}</td>
              <td class="px-5 py-3">
                <span :class="`badge-${order.status}`">{{ order.status }}</span>
              </td>
              <td class="px-5 py-3 text-stone-400 text-xs">{{ formatDate(order.created_at) }}</td>
            </tr>
            <tr v-if="recentOrders.length === 0">
              <td colspan="5" class="px-5 py-8 text-center text-stone-400">
                Belum ada pesanan
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useAuthStore }  from '@/stores/authStore'
import { useOrderStore } from '@/stores/orderStore'

const auth       = useAuthStore()
const orderStore = useOrderStore()

const orders       = computed(() => orderStore.orders)
const recentOrders = computed(() => orders.value.slice(0, 5))
const totalOrders  = computed(() => orders.value.length)

const totalRevenue = computed(() =>
  orders.value
    .filter(o => o.payment?.status === 'lunas')
    .reduce((sum, o) => sum + o.total_price, 0)
)

const metrics = computed(() => [
  {
    icon: '📋', label: 'Total Pesanan',
    value: totalOrders.value,
    delta: '+12%', deltaClass: 'bg-green-100 text-green-700',
  },
  {
    icon: '⏳', label: 'Pesanan Pending',
    value: orders.value.filter(o => o.status === 'pending').length,
    delta: 'baru', deltaClass: 'bg-amber-100 text-amber-700',
  },
  {
    icon: '💰', label: 'Total Pendapatan',
    value: formatPrice(totalRevenue.value),
    delta: '+18%', deltaClass: 'bg-green-100 text-green-700',
  },
  {
    icon: '✅', label: 'Selesai',
    value: orders.value.filter(o => o.status === 'selesai').length,
    delta: 'order', deltaClass: 'bg-blue-100 text-blue-700',
  },
])

const statusSummary = computed(() => [
  { label: 'pending',  color: '#F59E0B', count: orders.value.filter(o => o.status === 'pending').length },
  { label: 'diproses', color: '#3B82F6', count: orders.value.filter(o => o.status === 'diproses').length },
  { label: 'dikirim',  color: '#8B5CF6', count: orders.value.filter(o => o.status === 'dikirim').length },
  { label: 'selesai',  color: '#10B981', count: orders.value.filter(o => o.status === 'selesai').length },
])

const chartData = [
  { month: 'Okt', val: 180 },
  { month: 'Nov', val: 220 },
  { month: 'Des', val: 150 },
  { month: 'Jan', val: 280 },
  { month: 'Feb', val: 240 },
  { month: 'Mar', val: 310 },
]
const maxVal = Math.max(...chartData.map(d => d.val))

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