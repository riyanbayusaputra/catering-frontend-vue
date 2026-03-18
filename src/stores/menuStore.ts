import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/services/api'
import type { Menu, Category } from '@/types'

export const useMenuStore = defineStore('menu', () => {
  const menus      = ref<Menu[]>([])
  const categories = ref<Category[]>([])
  const loading    = ref(false)

  async function fetchMenus(categoryId?: number, search?: string) {
    loading.value = true
    try {
      const params: Record<string, any> = {}
      if (categoryId) params.category_id = categoryId
      if (search)     params.search      = search
      const { data } = await api.get('/menus', { params })
      menus.value = data
    } finally {
      loading.value = false
    }
  }

  async function fetchCategories() {
    const { data } = await api.get('/categories')
    categories.value = data
  }

  async function createMenu(formData: FormData) {
    const { data } = await api.post('/menus', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    menus.value.unshift(data)
    return data
  }

  async function updateMenu(id: number, formData: FormData) {
    formData.append('_method', 'PUT')
    const { data } = await api.post(`/menus/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    const idx = menus.value.findIndex(m => m.id === id)
    if (idx !== -1) menus.value[idx] = data
    return data
  }

  async function deleteMenu(id: number) {
    await api.delete(`/menus/${id}`)
    menus.value = menus.value.filter(m => m.id !== id)
  }

  return {
    menus,
    categories,
    loading,
    fetchMenus,
    fetchCategories,
    createMenu,
    updateMenu,
    deleteMenu,
  }
})