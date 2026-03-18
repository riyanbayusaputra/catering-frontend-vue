<template>
  <div class="p-6">
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="text-xl font-bold text-stone-800">Manajemen Menu</h1>
        <p class="text-stone-400 text-sm mt-0.5">Tambah, edit, dan hapus menu catering</p>
      </div>
      <button class="btn-primary" @click="openCreate">+ Tambah Menu</button>
    </div>

    <!-- Search -->
    <div class="mb-5 max-w-xs">
      <input v-model="search" class="input" placeholder="Cari menu..." />
    </div>

    <!-- Grid menu -->
    <LoadingSpinner v-if="menuStore.loading" />

    <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <div
        v-for="menu in filteredMenus"
        :key="menu.id"
        class="card group"
      >
        <div class="h-32 bg-stone-100 flex items-center justify-center overflow-hidden">
          <img
            v-if="menu.image_url"
            :src="menu.image_url"
            class="w-full h-full object-cover"
          />
          <span v-else class="text-3xl">🍽️</span>
        </div>
        <div class="p-3">
          <span class="text-xs text-stone-400">{{ menu.category?.name }}</span>
          <p class="text-sm font-semibold text-stone-800 mt-0.5 truncate">{{ menu.name }}</p>
          <p class="text-primary font-semibold text-sm mt-1">{{ formatPrice(menu.price) }}</p>
          <div class="flex gap-2 mt-3">
            <button
              class="flex-1 text-xs py-1.5 rounded-lg border border-stone-200
                     hover:bg-stone-100 transition-colors text-stone-600"
              @click="openEdit(menu)"
            >Edit</button>
            <button
              class="flex-1 text-xs py-1.5 rounded-lg border border-red-200
                     hover:bg-red-50 transition-colors text-red-500"
              @click="confirmDelete(menu)"
            >Hapus</button>
          </div>
        </div>
      </div>

      <div
        v-if="filteredMenus.length === 0"
        class="col-span-full text-center py-16 text-stone-400"
      >
        Menu tidak ditemukan
      </div>
    </div>

    <!-- Modal Form -->
    <BaseModal
      v-model="showForm"
      :title="editingMenu ? 'Edit Menu' : 'Tambah Menu'"
    >
      <div class="space-y-4">
        <div>
          <label class="block text-sm text-stone-500 mb-1">Kategori</label>
          <select v-model="form.category_id" class="input">
            <option value="">Pilih kategori</option>
            <option
              v-for="cat in menuStore.categories"
              :key="cat.id"
              :value="cat.id"
            >{{ cat.name }}</option>
          </select>
        </div>
        <div>
          <label class="block text-sm text-stone-500 mb-1">Nama Menu</label>
          <input v-model="form.name" class="input" placeholder="Nama menu" />
        </div>
        <div>
          <label class="block text-sm text-stone-500 mb-1">Deskripsi</label>
          <textarea v-model="form.description" class="input min-h-20"
            placeholder="Deskripsi menu" />
        </div>
        <div>
          <label class="block text-sm text-stone-500 mb-1">Harga (Rp)</label>
          <input v-model.number="form.price" type="number" class="input"
            placeholder="35000" />
        </div>

        <!-- Upload gambar -->
        <div>
          <label class="block text-sm text-stone-500 mb-1">Foto Menu</label>
          <div v-if="imagePreview" class="mb-2 rounded-xl overflow-hidden h-36 bg-stone-100">
            <img :src="imagePreview" class="w-full h-full object-cover" />
          </div>
          <label class="block border-2 border-dashed border-stone-200 rounded-xl p-4
                        text-center cursor-pointer hover:border-primary hover:bg-orange-50
                        transition-colors text-sm text-stone-400">
            📷 Pilih foto menu
            <input type="file" accept="image/*" class="hidden" @change="onImageChange" />
          </label>
        </div>

        <div class="flex items-center gap-2">
          <input type="checkbox" v-model="form.is_available" id="available" />
          <label for="available" class="text-sm text-stone-600">Tersedia</label>
        </div>

        <div class="flex gap-3 pt-2">
          <button
            class="btn-primary flex-1"
            :disabled="saving"
            @click="saveMenu"
          >
            {{ saving ? 'Menyimpan...' : (editingMenu ? 'Simpan Perubahan' : 'Tambah Menu') }}
          </button>
          <button class="btn-outline" @click="showForm = false">Batal</button>
        </div>
      </div>
    </BaseModal>

    <!-- Modal konfirmasi hapus -->
    <BaseModal v-model="showDeleteConfirm" title="Hapus Menu">
      <p class="text-stone-600 mb-6">
        Yakin ingin menghapus menu
        <strong>{{ deletingMenu?.name }}</strong>? Tindakan ini tidak dapat dibatalkan.
      </p>
      <div class="flex gap-3">
        <button
          class="flex-1 bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-xl
                 text-sm font-medium transition-colors"
          :disabled="deleting"
          @click="deleteMenu"
        >
          {{ deleting ? 'Menghapus...' : 'Ya, Hapus' }}
        </button>
        <button class="btn-outline flex-1" @click="showDeleteConfirm = false">
          Batal
        </button>
      </div>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import BaseModal      from '@/components/ui/BaseModal.vue'
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'
import { useMenuStore } from '@/stores/menuStore'
import type { Menu } from '@/types'

const menuStore = useMenuStore()

const search            = ref('')
const showForm          = ref(false)
const showDeleteConfirm = ref(false)
const editingMenu       = ref<Menu | null>(null)
const deletingMenu      = ref<Menu | null>(null)
const imagePreview      = ref<string | null>(null)
const imageFile         = ref<File | null>(null)
const saving            = ref(false)
const deleting          = ref(false)

const form = ref({
  category_id:  '' as number | '',
  name:         '',
  description:  '',
  price:        0,
  is_available: true,
})

const filteredMenus = computed(() => {
  if (!search.value) return menuStore.menus
  return menuStore.menus.filter(m =>
    m.name.toLowerCase().includes(search.value.toLowerCase())
  )
})

function openCreate() {
  editingMenu.value  = null
  imagePreview.value = null
  imageFile.value    = null
  form.value = { category_id: '', name: '', description: '', price: 0, is_available: true }
  showForm.value = true
}

function openEdit(menu: Menu) {
  editingMenu.value  = menu
  imagePreview.value = menu.image_url ?? null
  imageFile.value    = null
  form.value = {
    category_id:  menu.category_id,
    name:         menu.name,
    description:  menu.description,
    price:        menu.price,
    is_available: menu.is_available ?? true,
  }
  showForm.value = true
}

function confirmDelete(menu: Menu) {
  deletingMenu.value      = menu
  showDeleteConfirm.value = true
}

function onImageChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  imageFile.value    = file
  imagePreview.value = URL.createObjectURL(file)
}

async function saveMenu() {
  if (!form.value.category_id || !form.value.name || !form.value.price) {
    ;(window as any).$toast?.error('Lengkapi semua field')
    return
  }

  saving.value = true
  try {
    const fd = new FormData()
    fd.append('category_id',  String(form.value.category_id))
    fd.append('name',         form.value.name)
    fd.append('description',  form.value.description)
    fd.append('price',        String(form.value.price))
    fd.append('is_available', form.value.is_available ? '1' : '0')
    if (imageFile.value) fd.append('image', imageFile.value)

    if (editingMenu.value) {
      await menuStore.updateMenu(editingMenu.value.id, fd)
      ;(window as any).$toast?.success('Menu berhasil diperbarui')
    } else {
      await menuStore.createMenu(fd)
      ;(window as any).$toast?.success('Menu berhasil ditambahkan')
    }
    showForm.value = false
  } catch {
    ;(window as any).$toast?.error('Gagal menyimpan menu')
  } finally {
    saving.value = false
  }
}

async function deleteMenu() {
  if (!deletingMenu.value) return
  deleting.value = true
  try {
    await menuStore.deleteMenu(deletingMenu.value.id)
    showDeleteConfirm.value = false
    ;(window as any).$toast?.success('Menu berhasil dihapus')
  } finally {
    deleting.value = false
  }
}

function formatPrice(n: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', maximumFractionDigits: 0,
  }).format(n)
}

onMounted(async () => {
  await menuStore.fetchCategories()
  await menuStore.fetchMenus()
})
</script>