<template>
  <div class="p-6">
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="text-xl font-bold text-stone-800">Manajemen Pesanan</h1>
        <p class="text-stone-400 text-sm mt-0.5">Kelola dan verifikasi semua pesanan</p>
      </div>
    </div>

    <!-- Filter status -->
    <div class="flex gap-2 flex-wrap mb-5">
      <button
        v-for="f in filters"
        :key="f.value"
        class="px-4 py-1.5 rounded-full text-sm font-medium transition-colors"
        :class="activeFilter === f.value
          ? 'bg-primary text-white'
          : 'bg-white border border-stone-200 text-stone-500 hover:border-stone-300'"
        @click="setFilter(f.value)"
      >
        {{ f.label }}
        <span v-if="f.count" class="ml-1 opacity-70">({{ f.count }})</span>
      </button>
    </div>

    <!-- Table -->
    <div class="bg-white rounded-xl border border-stone-200 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-stone-100 bg-stone-50">
              <th class="text-left px-5 py-3 text-xs font-medium text-stone-400">ID</th>
              <th class="text-left px-5 py-3 text-xs font-medium text-stone-400">Pelanggan</th>
              <th class="text-left px-5 py-3 text-xs font-medium text-stone-400">Total</th>
              <th class="text-left px-5 py-3 text-xs font-medium text-stone-400">Pembayaran</th>
              <th class="text-left px-5 py-3 text-xs font-medium text-stone-400">Status Order</th>
              <th class="text-left px-5 py-3 text-xs font-medium text-stone-400">Tanggal</th>
              <th class="text-left px-5 py-3 text-xs font-medium text-stone-400">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="order in filteredOrders"
              :key="order.id"
              class="border-b border-stone-50 hover:bg-stone-50 transition-colors"
            >
              <td class="px-5 py-3 font-mono text-xs text-stone-400">#{{ order.id }}</td>
              <td class="px-5 py-3">
                <p class="font-medium text-stone-700">{{ order.customer_name }}</p>
                <p class="text-xs text-stone-400">{{ order.phone }}</p>
              </td>
              <td class="px-5 py-3 font-semibold text-primary">
                {{ formatPrice(order.total_price) }}
              </td>
              <td class="px-5 py-3">
                <span :class="`badge-${order.payment?.status ?? 'pending'}`">
                  {{ order.payment?.status ?? 'pending' }}
                </span>
                <!-- Tombol lihat bukti -->
                <button
                  v-if="order.payment?.proof_url"
                  class="block text-xs text-blue-500 hover:underline mt-1"
                  @click="viewProof(order)"
                >lihat bukti</button>
              </td>
              <td class="px-5 py-3">
                <span :class="`badge-${order.status}`">{{ order.status }}</span>
              </td>
              <td class="px-5 py-3 text-stone-400 text-xs">
                {{ formatDate(order.created_at) }}
              </td>
              <td class="px-5 py-3">
                <button
                  class="text-xs text-stone-500 hover:text-stone-800 border border-stone-200
                         px-2 py-1 rounded-lg hover:bg-stone-100 transition-colors"
                  @click="openDetail(order)"
                >Detail</button>
              </td>
            </tr>
            <tr v-if="filteredOrders.length === 0">
              <td colspan="7" class="px-5 py-12 text-center text-stone-400">
                Tidak ada pesanan
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal detail order -->
    <BaseModal v-model="showDetail" :title="`Detail Pesanan #${selectedOrder?.id}`">
      <div v-if="selectedOrder" class="space-y-4">

        <!-- Info pelanggan -->
        <div class="bg-stone-50 rounded-xl p-4 space-y-1.5 text-sm">
          <div class="flex justify-between">
            <span class="text-stone-400">Nama</span>
            <span class="font-medium">{{ selectedOrder.customer_name }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-stone-400">Telepon</span>
            <span>{{ selectedOrder.phone }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-stone-400">Tanggal acara</span>
            <span>{{ selectedOrder.order_date }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-stone-400">Alamat</span>
            <span class="text-right max-w-xs">{{ selectedOrder.address }}</span>
          </div>
        </div>

        <!-- Item pesanan -->
        <div>
          <p class="text-sm font-medium text-stone-700 mb-2">Item Pesanan</p>
          <div class="space-y-2">
            <div
              v-for="item in selectedOrder.items"
              :key="item.id"
              class="flex justify-between text-sm"
            >
              <span class="text-stone-500">
                {{ item.menu?.name }} × {{ item.qty }}
              </span>
              <span class="font-medium">{{ formatPrice(item.subtotal) }}</span>
            </div>
          </div>
          <div class="flex justify-between font-semibold mt-3 pt-3 border-t border-stone-100">
            <span>Total</span>
            <span class="text-primary">{{ formatPrice(selectedOrder.total_price) }}</span>
          </div>
        </div>

        <!-- Bukti transfer -->
        <div v-if="selectedOrder.payment?.proof_url">
          <p class="text-sm font-medium text-stone-700 mb-2">Bukti Transfer</p>
          <img
            :src="selectedOrder.payment.proof_url"
            class="w-full rounded-xl border border-stone-200 max-h-56 object-contain bg-stone-50"
          />
        </div>

        <!-- Verifikasi pembayaran -->
        <div
          v-if="selectedOrder.payment?.status === 'menunggu_verifikasi'"
          class="flex gap-3"
        >
          <button
            class="flex-1 bg-green-600 hover:bg-green-700 text-white py-2.5
                   rounded-xl text-sm font-medium transition-colors"
            :disabled="verifying"
            @click="verify(selectedOrder.payment.id)"
          >
            {{ verifying ? 'Memproses...' : '✓ Konfirmasi Pembayaran' }}
          </button>
          <button
            class="flex-1 bg-red-50 hover:bg-red-100 text-red-600 py-2.5
                   rounded-xl text-sm font-medium transition-colors border border-red-200"
            :disabled="verifying"
            @click="reject(selectedOrder.payment.id)"
          >✕ Tolak</button>
        </div>

        <!-- Update status order -->
        <div>
          <p class="text-sm font-medium text-stone-700 mb-2">Update Status Order</p>
          <div class="grid grid-cols-2 gap-2">
            <button
              v-for="s in orderStatuses"
              :key="s.value"
              class="py-2 rounded-xl text-xs font-medium border transition-colors"
              :class="selectedOrder.status === s.value
                ? 'bg-primary text-white border-primary'
                : 'bg-white text-stone-500 border-stone-200 hover:border-stone-300'"
              @click="changeStatus(selectedOrder.id, s.value)"
            >{{ s.label }}</button>
          </div>
        </div>
      </div>
    </BaseModal>

    <!-- Modal lihat bukti -->
    <BaseModal v-model="showProof" title="Bukti Pembayaran">
      <img
        v-if="proofUrl"
        :src="proofUrl"
        class="w-full rounded-xl"
      />
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import { useOrderStore } from '@/stores/orderStore'
import type { Order } from '@/types'

const orderStore = useOrderStore()
const orders     = computed(() => orderStore.orders)

const activeFilter = ref('semua')
const showDetail   = ref(false)
const showProof    = ref(false)
const selectedOrder = ref<Order | null>(null)
const proofUrl     = ref('')
const verifying    = ref(false)

const filters = computed(() => [
  { value: 'semua',    label: 'Semua',    count: orders.value.length },
  { value: 'pending',  label: 'Pending',  count: orders.value.filter(o => o.status === 'pending').length },
  { value: 'diproses', label: 'Diproses', count: orders.value.filter(o => o.status === 'diproses').length },
  { value: 'dikirim',  label: 'Dikirim',  count: orders.value.filter(o => o.status === 'dikirim').length },
  { value: 'selesai',  label: 'Selesai',  count: orders.value.filter(o => o.status === 'selesai').length },
])

const filteredOrders = computed(() => {
  if (activeFilter.value === 'semua') return orders.value
  return orders.value.filter(o => o.status === activeFilter.value)
})

const orderStatuses = [
  { value: 'pending',  label: '⏳ Pending'  },
  { value: 'diproses', label: '🔧 Diproses' },
  { value: 'dikirim',  label: '🚚 Dikirim'  },
  { value: 'selesai',  label: '✅ Selesai'  },
]

function setFilter(v: string) { activeFilter.value = v }

function openDetail(order: Order) {
  selectedOrder.value = order
  showDetail.value    = true
}

function viewProof(order: Order) {
  proofUrl.value = order.payment?.proof_url ?? ''
  showProof.value = true
}

async function verify(paymentId: number) {
  verifying.value = true
  try {
    await orderStore.verifyPayment(paymentId)
    await orderStore.fetchOrders()
    showDetail.value = false
    ;(window as any).$toast?.success('Pembayaran dikonfirmasi!')
  } finally {
    verifying.value = false
  }
}

async function reject(paymentId: number) {
  verifying.value = true
  try {
    await orderStore.rejectPayment(paymentId)
    await orderStore.fetchOrders()
    showDetail.value = false
    ;(window as any).$toast?.warning('Pembayaran ditolak')
  } finally {
    verifying.value = false
  }
}

async function changeStatus(orderId: number, status: string) {
  await orderStore.updateOrderStatus(orderId, status)
  if (selectedOrder.value?.id === orderId) {
    selectedOrder.value = orders.value.find(o => o.id === orderId) ?? null
  }
  ;(window as any).$toast?.success('Status diperbarui')
}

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