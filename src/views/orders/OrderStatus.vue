<template>
  <div>
    <Navbar />

    <div class="max-w-2xl mx-auto px-4 py-10">

      <LoadingSpinner v-if="loading" />

      <div v-else-if="!order" class="text-center py-20">
        <div class="text-5xl mb-4">🔍</div>
        <p class="text-stone-400">Pesanan tidak ditemukan</p>
        <RouterLink to="/" class="btn-primary inline-block mt-4">Ke Beranda</RouterLink>
      </div>

      <div v-else>
        <!-- Header -->
        <div class="flex items-center gap-3 mb-6">
          <RouterLink to="/" class="text-stone-400 hover:text-stone-600">←</RouterLink>
          <div>
            <h1 class="text-xl font-bold text-stone-800">Status Pesanan</h1>
            <p class="text-stone-400 text-sm font-mono">#ORDER-{{ order.id }}</p>
          </div>
        </div>

        <!-- Status tracker -->
        <div class="card p-6 mb-4">
          <div class="flex items-center justify-between relative">
            <!-- Garis penghubung -->
            <div class="absolute top-5 left-0 right-0 h-0.5 bg-stone-200 z-0" />
            <div
              class="absolute top-5 left-0 h-0.5 bg-primary z-0 transition-all duration-700"
              :style="{ width: progressWidth }"
            />

            <div
              v-for="(step, i) in steps"
              :key="step.value"
              class="flex flex-col items-center gap-2 z-10"
            >
              <div
                class="w-10 h-10 rounded-full flex items-center justify-center
                       text-sm font-semibold transition-all duration-300"
                :class="stepIndex >= i
                  ? 'bg-primary text-white'
                  : 'bg-white border-2 border-stone-200 text-stone-300'"
              >
                {{ stepIndex > i ? '✓' : i + 1 }}
              </div>
              <span
                class="text-xs font-medium"
                :class="stepIndex >= i ? 'text-primary' : 'text-stone-300'"
              >{{ step.label }}</span>
            </div>
          </div>
        </div>

        <!-- Info pesanan -->
        <div class="card p-5 mb-4">
          <h2 class="font-semibold text-stone-800 mb-3">Info Pesanan</h2>
          <div class="space-y-2 text-sm">
            <div class="flex justify-between">
              <span class="text-stone-400">Nama</span>
              <span class="font-medium">{{ order.customer_name }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-stone-400">Telepon</span>
              <span>{{ order.phone }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-stone-400">Tanggal Acara</span>
              <span>{{ order.order_date }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-stone-400">Alamat</span>
              <span class="text-right max-w-xs">{{ order.address }}</span>
            </div>
          </div>
        </div>

        <!-- Item pesanan -->
        <div class="card p-5 mb-4">
          <h2 class="font-semibold text-stone-800 mb-3">Item Pesanan</h2>
          <div class="space-y-2">
            <div
              v-for="item in order.items"
              :key="item.id"
              class="flex justify-between text-sm"
            >
              <span class="text-stone-500">
                {{ item.menu?.name }} × {{ item.qty }}
              </span>
              <span class="font-medium">{{ formatPrice(item.subtotal) }}</span>
            </div>
          </div>
          <div class="flex justify-between font-semibold mt-3 pt-3
                      border-t border-stone-100 text-base">
            <span>Total</span>
            <span class="text-primary">{{ formatPrice(order.total_price) }}</span>
          </div>
        </div>

        <!-- Status pembayaran -->
        <div class="card p-5 mb-6">
          <h2 class="font-semibold text-stone-800 mb-3">Pembayaran</h2>
          <div class="flex items-center justify-between text-sm">
            <div>
              <p class="text-stone-500">Metode</p>
              <p class="font-medium capitalize mt-0.5">{{ order.payment?.method }}</p>
            </div>
            <span :class="`badge-${order.payment?.status ?? 'pending'}`">
              {{ order.payment?.status ?? 'pending' }}
            </span>
          </div>

          <!-- Bukti transfer sudah diupload -->
          <div
            v-if="order.payment?.proof_url"
            class="mt-4 pt-4 border-t border-stone-100"
          >
            <p class="text-sm text-stone-500 mb-2">Bukti Transfer</p>
            <img
              :src="order.payment.proof_url"
              class="w-full max-h-48 object-contain rounded-xl
                     border border-stone-200 bg-stone-50"
            />
          </div>

          <!-- Belum upload bukti -->
          <div
            v-else-if="order.payment?.method === 'transfer'
                    && order.payment?.status === 'pending'"
            class="mt-4 pt-4 border-t border-stone-100"
          >
            <p class="text-sm text-amber-600 font-medium mb-3">
              ⚠️ Belum upload bukti transfer
            </p>

            <!-- Preview -->
            <div v-if="previewUrl" class="mb-3 rounded-xl overflow-hidden border border-stone-200">
              <img :src="previewUrl" class="w-full object-cover max-h-48" />
            </div>

            <!-- Drop zone -->
            <label
              class="block border-2 border-dashed border-stone-200 rounded-xl p-5
                     text-center cursor-pointer hover:border-primary hover:bg-orange-50
                     transition-colors"
            >
              <div class="text-2xl mb-1">📎</div>
              <p class="text-sm text-stone-500">
                <span class="text-primary font-medium">Klik pilih file</span>
                atau drag di sini
              </p>
              <p class="text-xs text-stone-400 mt-1">JPG, PNG — maks 3MB</p>
              <input
                type="file"
                accept="image/jpg,image/jpeg,image/png"
                class="hidden"
                @change="onFileChange"
              />
            </label>

            <button
              class="btn-primary w-full mt-3"
              :disabled="!selectedFile || uploading"
              @click="uploadBukti"
            >
              <span v-if="uploading">Mengunggah...</span>
              <span v-else>Upload Bukti Transfer</span>
            </button>
          </div>
        </div>

        <RouterLink to="/" class="btn-secondary w-full text-center block">
          Kembali ke Beranda
        </RouterLink>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import Navbar         from '@/components/layout/Navbar.vue'
import Footer         from '@/components/layout/Footer.vue'
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'
import { useOrderStore } from '@/stores/orderStore'
import api from '@/services/api'
import type { Order } from '@/types'

const route      = useRoute()
const orderStore = useOrderStore()

const order        = ref<Order | null>(null)
const loading      = ref(false)
const selectedFile = ref<File | null>(null)
const previewUrl   = ref<string | null>(null)
const uploading    = ref(false)

const steps = [
  { value: 'pending',  label: 'Pending'  },
  { value: 'diproses', label: 'Diproses' },
  { value: 'dikirim',  label: 'Dikirim'  },
  { value: 'selesai',  label: 'Selesai'  },
]

const stepIndex = computed(() => {
  return steps.findIndex(s => s.value === order.value?.status)
})

const progressWidth = computed(() => {
  if (stepIndex.value <= 0) return '0%'
  return `${(stepIndex.value / (steps.length - 1)) * 100}%`
})

function onFileChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  selectedFile.value = file
  previewUrl.value   = URL.createObjectURL(file)
}

async function uploadBukti() {
  if (!selectedFile.value || !order.value?.payment?.id) return
  uploading.value = true
  try {
    await orderStore.uploadProof(order.value.payment.id, selectedFile.value)
    // Refresh data order
    await fetchOrder()
    ;(window as any).$toast?.success('Bukti berhasil diunggah!')
  } catch {
    ;(window as any).$toast?.error('Upload gagal, coba lagi')
  } finally {
    uploading.value = false
  }
}

async function fetchOrder() {
  loading.value = true
  try {
    const { data } = await api.get(`/orders/${route.params.id}`)
    order.value = data
  } catch {
    order.value = null
  } finally {
    loading.value = false
  }
}

function formatPrice(n: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', maximumFractionDigits: 0,
  }).format(n)
}

onMounted(() => fetchOrder())
</script>