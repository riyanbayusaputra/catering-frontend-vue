<template>
  <div>
    <Navbar />

    <div class="max-w-lg mx-auto px-4 py-16 text-center">
      <!-- Icon sukses -->
      <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center
                  mx-auto mb-6">
        <svg class="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
        </svg>
      </div>

      <h1 class="text-2xl font-bold text-stone-800 mb-2">Pesanan Berhasil!</h1>
      <p class="text-stone-400 mb-2">Terima kasih telah memesan di DapurKita</p>
      <div class="inline-block bg-stone-100 text-stone-600 text-sm font-mono
                  px-4 py-2 rounded-lg mb-6">
        #ORDER-{{ orderId }}
      </div>

      <!-- Upload bukti transfer (hanya jika method transfer) -->
      <div
        v-if="method === 'transfer'"
        class="card p-6 text-left mb-6"
      >
        <h2 class="font-semibold text-stone-800 mb-1">Upload Bukti Transfer</h2>
        <p class="text-sm text-stone-400 mb-4">
          Pesanan akan diproses setelah admin memverifikasi pembayaran
        </p>

        <!-- Preview -->
        <div
          v-if="previewUrl"
          class="mb-4 rounded-xl overflow-hidden border border-stone-200"
        >
          <img :src="previewUrl" class="w-full object-cover max-h-56" />
        </div>

        <!-- Drop zone -->
        <label
          class="block border-2 border-dashed border-stone-200 rounded-xl p-6
                 text-center cursor-pointer hover:border-primary hover:bg-orange-50
                 transition-colors"
          :class="{ 'border-primary bg-orange-50': isDragging }"
          @dragover.prevent="isDragging = true"
          @dragleave="isDragging = false"
          @drop.prevent="onDrop"
        >
          <div class="text-3xl mb-2">📎</div>
          <p class="text-sm text-stone-500">
            <span class="text-primary font-medium">Klik untuk pilih</span>
            atau drag file di sini
          </p>
          <p class="text-xs text-stone-400 mt-1">JPG, PNG — maks 3MB</p>
          <input
            type="file"
            accept="image/jpg,image/jpeg,image/png"
            class="hidden"
            @change="onFileChange"
          />
        </label>

        <!-- Status upload -->
        <div v-if="uploadStatus" class="mt-3 text-sm text-center"
          :class="uploadStatus === 'success' ? 'text-green-600' : 'text-red-500'">
          {{ uploadStatus === 'success'
            ? '✓ Bukti berhasil diunggah! Admin akan segera memverifikasi.'
            : '✗ Upload gagal, coba lagi.' }}
        </div>

        <button
          class="btn-primary w-full mt-4"
          :disabled="!selectedFile || uploading"
          @click="uploadBukti"
        >
          <span v-if="uploading">Mengunggah...</span>
          <span v-else>Upload Bukti Pembayaran</span>
        </button>
      </div>

      <!-- Midtrans: cukup info saja -->
      <div
        v-else
        class="card p-5 text-left mb-6 bg-blue-50 border-blue-100"
      >
        <p class="text-sm text-blue-700 font-medium">Pembayaran via Midtrans</p>
        <p class="text-xs text-blue-500 mt-1">
          Status pembayaran akan diperbarui otomatis. Cek email Anda untuk konfirmasi.
        </p>
      </div>

      <div class="flex gap-3 justify-center">
        <RouterLink to="/menu" class="btn-outline">Pesan Lagi</RouterLink>
        <RouterLink to="/" class="btn-secondary">Ke Beranda</RouterLink>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import Navbar from '@/components/layout/Navbar.vue'
import Footer from '@/components/layout/Footer.vue'
import { useOrderStore } from '@/stores/orderStore'
import api from '@/services/api'

const route      = useRoute()
const orderStore = useOrderStore()

const orderId = computed(() => route.query.order_id as string)
const method  = computed(() => route.query.method as string)

const selectedFile = ref<File | null>(null)
const previewUrl   = ref<string | null>(null)
const isDragging   = ref(false)
const uploading    = ref(false)
const uploadStatus = ref<'success' | 'error' | null>(null)

// Payment ID dari currentOrder yang disimpan di store
const paymentId = computed(() => orderStore.currentOrder?.payment?.id)

function onFileChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file) setFile(file)
}

function onDrop(e: DragEvent) {
  isDragging.value = false
  const file = e.dataTransfer?.files[0]
  if (file) setFile(file)
}

function setFile(file: File) {
  selectedFile.value = file
  previewUrl.value   = URL.createObjectURL(file)
  uploadStatus.value = null
}

async function uploadBukti() {
  if (!selectedFile.value || !paymentId.value) return
  uploading.value = true
  try {
    await orderStore.uploadProof(paymentId.value, selectedFile.value)
    uploadStatus.value = 'success'
  } catch {
    uploadStatus.value = 'error'
  } finally {
    uploading.value = false
  }
}
</script>