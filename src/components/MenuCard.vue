<template>
  <div class="card group hover:shadow-md transition-shadow cursor-pointer">
    <!-- Gambar -->
    <div class="h-36 bg-stone-100 flex items-center justify-center overflow-hidden">
      <img
        v-if="menu.image_url"
        :src="menu.image_url"
        :alt="menu.name"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <span v-else class="text-4xl">🍽️</span>
    </div>

    <div class="p-3">
      <span class="text-xs text-stone-400">{{ menu.category?.name }}</span>
      <h3 class="text-sm font-semibold text-stone-800 mt-0.5 line-clamp-1">
        {{ menu.name }}
      </h3>
      <p class="text-xs text-stone-400 mt-1 line-clamp-2">{{ menu.description }}</p>

      <div class="flex items-center justify-between mt-3">
        <span class="text-primary font-semibold text-sm">
          {{ formatPrice(menu.price) }}
        </span>
        <button
          class="w-7 h-7 bg-primary text-white rounded-full flex items-center
                 justify-center hover:bg-orange-700 transition-colors text-lg leading-none"
          @click.stop="$emit('add')"
        >+</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Menu } from '@/types'

defineProps<{ menu: Menu }>()
defineEmits(['add'])

function formatPrice(price: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', maximumFractionDigits: 0,
  }).format(price)
}
</script>