<template>
  <div class="min-h-screen bg-stone-50 flex items-center justify-center px-4">
    <div class="w-full max-w-sm">

      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="w-12 h-12 bg-primary rounded-xl flex items-center
                    justify-center mx-auto mb-3">
          <span class="text-white font-bold text-lg">DK</span>
        </div>
        <h1 class="text-xl font-bold text-stone-800">Daftar Akun</h1>
        <p class="text-stone-400 text-sm mt-1">Buat akun untuk mulai memesan</p>
      </div>

      <div class="card p-6">
        <div class="space-y-4">
          <div>
            <label class="block text-sm text-stone-500 mb-1">Nama Lengkap</label>
            <input v-model="form.name" class="input" placeholder="Nama lengkap" />
          </div>
          <div>
            <label class="block text-sm text-stone-500 mb-1">Email</label>
            <input v-model="form.email" type="email" class="input"
              placeholder="email@kamu.com" />
          </div>
          <div>
            <label class="block text-sm text-stone-500 mb-1">No. Telepon</label>
            <input v-model="form.phone" class="input" placeholder="08xx-xxxx-xxxx" />
          </div>
          <div>
            <label class="block text-sm text-stone-500 mb-1">Password</label>
            <input v-model="form.password" type="password" class="input"
              placeholder="Min. 6 karakter" />
          </div>
          <div>
            <label class="block text-sm text-stone-500 mb-1">Konfirmasi Password</label>
            <input v-model="form.password_confirmation" type="password" class="input"
              placeholder="Ulangi password" />
          </div>

          <div v-if="errorMsg"
            class="bg-red-50 border border-red-200 rounded-lg px-4 py-3
                   text-sm text-red-600">
            {{ errorMsg }}
          </div>

          <button class="btn-primary w-full" :disabled="loading" @click="register">
            <span v-if="loading">Mendaftar...</span>
            <span v-else>Daftar Sekarang</span>
          </button>
        </div>

        <p class="text-center text-sm text-stone-400 mt-4">
          Sudah punya akun?
          <RouterLink to="/login" class="text-primary hover:underline font-medium">
            Masuk
          </RouterLink>
        </p>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router  = useRouter()
const auth    = useAuthStore()
const loading = ref(false)
const errorMsg = ref('')

const form = ref({
  name:                  '',
  email:                 '',
  phone:                 '',
  password:              '',
  password_confirmation: '',
})

async function register() {
  if (!form.value.name || !form.value.email || !form.value.password) {
    errorMsg.value = 'Lengkapi semua field yang wajib diisi'
    return
  }
  if (form.value.password !== form.value.password_confirmation) {
    errorMsg.value = 'Password tidak cocok'
    return
  }
  if (form.value.password.length < 6) {
    errorMsg.value = 'Password minimal 6 karakter'
    return
  }

  errorMsg.value = ''
  loading.value  = true
  try {
    await auth.register(form.value)
    router.push('/')
    ;(window as any).$toast?.success('Akun berhasil dibuat!')
  } catch (e: any) {
    errorMsg.value = e?.response?.data?.message ?? 'Registrasi gagal'
  } finally {
    loading.value = false
  }
}
</script>