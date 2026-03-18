<template>
  <Teleport to="body">
    <Transition name="toast">
      <div
        v-if="toast.visible"
        class="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3
               rounded-xl shadow-lg text-sm font-medium max-w-sm"
        :class="{
          'bg-stone-800 text-white':          toast.type === 'default',
          'bg-green-600 text-white':          toast.type === 'success',
          'bg-red-600 text-white':            toast.type === 'error',
          'bg-amber-500 text-white':          toast.type === 'warning',
        }"
      >
        {{ toast.message }}
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const toast = reactive({ visible: false, message: '', type: 'default' as string })
let timer: ReturnType<typeof setTimeout>

// Expose globally
;(window as any).$toast = {
  show(message: string, type = 'default', duration = 3000) {
    clearTimeout(timer)
    toast.message = message
    toast.type    = type
    toast.visible = true
    timer = setTimeout(() => { toast.visible = false }, duration)
  },
  success: (msg: string) => (window as any).$toast.show(msg, 'success'),
  error:   (msg: string) => (window as any).$toast.show(msg, 'error'),
  warning: (msg: string) => (window as any).$toast.show(msg, 'warning'),
}
</script>

<style scoped>
.toast-enter-active, .toast-leave-active { transition: all 0.3s ease; }
.toast-enter-from, .toast-leave-to       { opacity: 0; transform: translateY(12px); }
</style>