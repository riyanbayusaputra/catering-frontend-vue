<template>
  <div class="min-h-screen bg-stone-50 flex items-center justify-center px-4">
    <div class="w-full max-w-sm">

      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mx-auto mb-3">
          <span class="text-white font-bold text-lg">DK</span>
        </div>
        <h1 class="text-xl font-bold text-stone-800">DapurKita Admin</h1>
        <p class="text-stone-400 text-sm mt-1">Masuk ke panel admin</p>
      </div>

      <!-- Form -->
      <div class="card p-6">
        <div class="space-y-4">
          <div>
            <label class="block text-sm text-stone-500 mb-1">Email</label>
            <input
              v-model="form.email"
              type="email"
              class="input"
              placeholder="admin@catering.com"
              @keyup.enter="login"
            />
          </div>
          <div>
            <label class="block text-sm text-stone-500 mb-1">Password</label>
            <div class="relative">
              <input
                v-model="form.password"
                :type="showPass ? 'text' : 'password'"
                class="input pr-10"
                placeholder="••••••••"
                @keyup.enter="login"
              />
              <button
                type="button"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400
                       hover:text-stone-600"
                @click="showPass = !showPass"
              >
                {{ showPass ? '🙈' : '👁️' }}
              </button>
            </div>
          </div>

          <div
            v-if="errorMsg"
            class="bg-red-50 border border-red-200 rounded-lg px-4 py-3
                   text-sm text-red-600"
          >
            {{ errorMsg }}
          </div>

          <button
            class="btn-primary w-full"
            :disabled="loading"
            @click="login"
          >
            <span v-if="loading">Masuk...</span>
            <span v-else>Masuk</span>
          </button>
        </div>
      </div>

      <p class="text-center text-xs text-stone-400 mt-6">
        Demo: admin@catering.com / password
      </p>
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
const showPass = ref(false)
const errorMsg = ref('')

const form = ref({ email: '', password: '' })

async function login() {
  if (!form.value.email || !form.value.password) {
    errorMsg.value = 'Email dan password wajib diisi'
    return
  }
  errorMsg.value = ''
  loading.value  = true
  try {
    await auth.login(form.value.email, form.value.password)
    router.push('/admin')
  } catch (e: any) {
    errorMsg.value = e?.response?.data?.message ?? 'Login gagal'
  } finally {
    loading.value = false
  }
}
</script>