<template>
  <div>
    <Navbar />

    <div class="max-w-4xl mx-auto px-4 py-10">
      <h1 class="text-2xl font-bold text-stone-800 mb-8">Checkout</h1>

      <div class="grid md:grid-cols-3 gap-6">

        <!-- Form -->
        <div class="md:col-span-2 space-y-6">

          <!-- Data pelanggan -->
          <div class="card p-5">
            <h2 class="font-semibold text-stone-800 mb-4">Data Pelanggan</h2>

            <!-- Info sudah login -->
            <div
              v-if="auth.isLoggedIn"
              class="flex items-center gap-3 mb-4 p-3 bg-green-50
                     border border-green-200 rounded-xl text-sm"
            >
              <div class="w-8 h-8 bg-green-100 rounded-full flex items-center
                          justify-center text-green-700 font-bold text-xs">
                {{ auth.user?.name?.charAt(0) }}
              </div>
              <div>
                <p class="font-medium text-green-800">{{ auth.user?.name }}</p>
                <p class="text-green-600 text-xs">Data diisi otomatis dari akun kamu</p>
              </div>
            </div>

            <div class="space-y-4">
              <div>
                <label class="block text-sm text-stone-500 mb-1">Nama Lengkap</label>
                <input
                  v-model="form.customer_name"
                  class="input"
                  placeholder="Nama lengkap"
                />
              </div>
              <div>
                <label class="block text-sm text-stone-500 mb-1">No. Telepon</label>
                <input
                  v-model="form.phone"
                  class="input"
                  placeholder="08xx-xxxx-xxxx"
                />
              </div>
              <div>
                <label class="block text-sm text-stone-500 mb-1">Alamat Pengiriman</label>
                <textarea
                  v-model="form.address"
                  class="input min-h-24"
                  placeholder="Alamat lengkap"
                />
              </div>
              <div>
                <label class="block text-sm text-stone-500 mb-1">Tanggal Acara</label>
                <input
                  v-model="form.order_date"
                  type="date"
                  class="input"
                  :min="today"
                />
              </div>
            </div>
          </div>

          <!-- Metode bayar -->
          <div class="card p-5">
            <h2 class="font-semibold text-stone-800 mb-4">Metode Pembayaran</h2>
            <div class="space-y-3">
              <label
                v-for="method in paymentMethods"
                :key="method.value"
                class="flex items-center gap-3 p-3 border rounded-xl
                       cursor-pointer transition-colors"
                :class="form.payment_method === method.value
                  ? 'border-primary bg-orange-50'
                  : 'border-stone-200 hover:border-stone-300'"
              >
                <input
                  type="radio"
                  v-model="form.payment_method"
                  :value="method.value"
                  class="accent-primary"
                />
                <div>
                  <p class="text-sm font-medium text-stone-800">{{ method.label }}</p>
                  <p class="text-xs text-stone-400">{{ method.desc }}</p>
                </div>
              </label>

              <!-- Info transfer manual -->
              <div
                v-if="form.payment_method === 'transfer'"
                class="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm"
              >
                <p class="font-medium text-amber-800 mb-1">Info Transfer</p>
                <p class="text-amber-700">BCA — 1234567890 a/n DapurKita</p>
                <p class="text-amber-600 text-xs mt-1">
                  Upload bukti transfer setelah melakukan pembayaran
                </p>
              </div>
            </div>
          </div>

          <!-- Belum login: saran daftar -->
          <div
            v-if="!auth.isLoggedIn"
            class="card p-4 bg-blue-50 border-blue-100"
          >
            <p class="text-sm text-blue-700 font-medium mb-1">
              Punya akun? Masuk untuk mempermudah pemesanan
            </p>
            <p class="text-xs text-blue-500 mb-3">
              Riwayat pesanan tersimpan dan form terisi otomatis
            </p>
            <div class="flex gap-2">
              <RouterLink to="/login" class="btn-outline text-xs px-3 py-1.5">
                Masuk
              </RouterLink>
              <RouterLink to="/register" class="btn-primary text-xs px-3 py-1.5">
                Daftar
              </RouterLink>
            </div>
          </div>

        </div>

        <!-- Ringkasan order -->
        <div class="md:col-span-1">
          <div class="card p-5 sticky top-20">
            <h2 class="font-semibold text-stone-800 mb-4">Ringkasan</h2>

            <div class="space-y-2 mb-4">
              <div
                v-for="item in cart"
                :key="item.menu_id"
                class="flex justify-between text-sm"
              >
                <span class="text-stone-500">{{ item.name }} x{{ item.qty }}</span>
                <span class="text-stone-700">{{ formatPrice(item.price * item.qty) }}</span>
              </div>
            </div>

            <div class="border-t border-stone-100 pt-3 space-y-1.5 text-sm">
              <div class="flex justify-between text-stone-500">
                <span>Subtotal</span>
                <span>{{ formatPrice(cartTotal) }}</span>
              </div>
              <div class="flex justify-between text-stone-500">
                <span>Ongkir</span>
                <span>{{ formatPrice(15000) }}</span>
              </div>
              <div class="flex justify-between font-semibold text-base pt-1">
                <span>Total</span>
                <span class="text-primary">{{ formatPrice(cartTotal + 15000) }}</span>
              </div>
            </div>

            <button
              class="btn-primary w-full mt-4"
              :disabled="loading || cart.length === 0"
              @click="submit"
            >
              <span v-if="loading">Memproses...</span>
              <span v-else>Pesan Sekarang</span>
            </button>
          </div>
        </div>

      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import Navbar from '@/components/layout/Navbar.vue'
import Footer from '@/components/layout/Footer.vue'
import { useOrderStore } from '@/stores/orderStore'
import { useAuthStore }  from '@/stores/authStore'

const router     = useRouter()
const orderStore = useOrderStore()
const auth       = useAuthStore()
const loading    = ref(false)
const today      = new Date().toISOString().split('T')[0] as string

const cart      = computed(() => orderStore.cart)
const cartTotal = computed(() => orderStore.cartTotal)

// Auto-fill dari data user yang sudah login
const form = ref<{
  customer_name:  string
  phone:          string
  address:        string
  order_date:     string
  payment_method: string
}>({
  customer_name:  auth.user?.name  ?? '',
  phone:          auth.user?.phone ?? '',
  address:        '',
  order_date:     today,
  payment_method: 'transfer',
})

const paymentMethods = [
  {
    value: 'transfer',
    label: 'Transfer Bank',
    desc:  'BCA / Mandiri — upload bukti setelah transfer',
  },
  {
    value: 'midtrans',
    label: 'Bayar via Midtrans',
    desc:  'QRIS, GoPay, OVO, Kartu Kredit',
  },
]

async function submit() {
  if (!form.value.customer_name || !form.value.phone || !form.value.address) {
    ;(window as any).$toast?.error('Lengkapi semua data terlebih dahulu')
    return
  }

  loading.value = true
  try {
    const order = await orderStore.checkout({
      customer_name:  form.value.customer_name,
      phone:          form.value.phone,
      address:        form.value.address,
      order_date:     form.value.order_date ?? today,
      payment_method: form.value.payment_method,
    })

    if (form.value.payment_method === 'midtrans') {
      const { snap_token, client_key } = await orderStore.getSnapToken(order.id)
      await openMidtrans(snap_token, client_key, order.id)
    } else {
      router.push({
        path: '/checkout/success',
        query: { order_id: order.id, method: 'transfer' },
      })
    }
  } catch (e: any) {
    ;(window as any).$toast?.error(e?.response?.data?.message ?? 'Terjadi kesalahan')
  } finally {
    loading.value = false
  }
}

function openMidtrans(snapToken: string, clientKey: string, orderId: number) {
  return new Promise<void>((resolve) => {
    const script = document.createElement('script')
    script.src = 'https://app.sandbox.midtrans.com/snap/snap.js'
    script.setAttribute('data-client-key', clientKey)
    script.onload = () => {
      ;(window as any).snap.pay(snapToken, {
        onSuccess: () => {
          router.push({
            path: '/checkout/success',
            query: { order_id: orderId, method: 'midtrans' },
          })
          resolve()
        },
        onPending: () => {
          router.push({
            path: '/checkout/success',
            query: { order_id: orderId, method: 'midtrans' },
          })
          resolve()
        },
        onError: () => {
          ;(window as any).$toast?.error('Pembayaran gagal, silakan coba lagi')
          resolve()
        },
        onClose: () => resolve(),
      })
    }
    document.head.appendChild(script)
  })
}

function formatPrice(n: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', maximumFractionDigits: 0,
  }).format(n)
}
</script>