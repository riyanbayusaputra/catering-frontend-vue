import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'
import type { CartItem, Order } from '@/types'

export const useOrderStore = defineStore('order', () => {
  const cart         = ref<CartItem[]>([])
  const orders       = ref<Order[]>([])
  const myOrders     = ref<Order[]>([])
  const currentOrder = ref<Order | null>(null)
  const lastOrderId  = ref<number | null>(
    Number(localStorage.getItem('last_order_id')) || null
  )

  const cartTotal = computed(() =>
    cart.value.reduce((sum, i) => sum + i.price * i.qty, 0)
  )
  const cartCount = computed(() =>
    cart.value.reduce((sum, i) => sum + i.qty, 0)
  )

  function addToCart(menu: any) {
    const existing = cart.value.find(i => i.menu_id === menu.id)
    if (existing) {
      existing.qty++
    } else {
      cart.value.push({
        menu_id:   menu.id,
        name:      menu.name,
        price:     menu.price,
        qty:       1,
        image_url: menu.image_url ?? null,
      })
    }
  }

  function removeFromCart(menuId: number) {
    cart.value = cart.value.filter(i => i.menu_id !== menuId)
  }

  function updateQty(menuId: number, qty: number) {
    if (qty <= 0) { removeFromCart(menuId); return }
    const item = cart.value.find(i => i.menu_id === menuId)
    if (item) item.qty = qty
  }

  function clearCart() { cart.value = [] }

  async function checkout(payload: {
    customer_name:  string
    phone:          string
    address:        string
    order_date:     string
    payment_method: string
  }) {
    const items = cart.value.map(i => ({ menu_id: i.menu_id, qty: i.qty }))
    const { data } = await api.post('/orders', { ...payload, items })
    currentOrder.value = data
    lastOrderId.value  = data.id
    localStorage.setItem('last_order_id', String(data.id))
    clearCart()
    return data
  }

  async function uploadProof(paymentId: number, file: File) {
    const formData = new FormData()
    formData.append('proof_image', file)
    const { data } = await api.post(
      `/payments/${paymentId}/upload-proof`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    )
    return data
  }

  async function getSnapToken(orderId: number) {
    const { data } = await api.get(`/payments/${orderId}/snap-token`)
    return data
  }

  // Admin: semua pesanan
  async function fetchOrders(status?: string) {
    const params = status ? { status } : {}
    const { data } = await api.get('/orders', { params })
    orders.value = data.data
  }

  // Customer: riwayat pesanan milik sendiri
  async function fetchMyOrders() {
    const { data } = await api.get('/my-orders')
    myOrders.value = data
  }

  async function updateOrderStatus(orderId: number, status: string) {
    const { data } = await api.patch(`/orders/${orderId}/status`, { status })
    const idx = orders.value.findIndex(o => o.id === orderId)
    if (idx !== -1) orders.value[idx] = data
  }

  async function verifyPayment(paymentId: number) {
    await api.post(`/payments/${paymentId}/verify`)
  }

  async function rejectPayment(paymentId: number) {
    await api.post(`/payments/${paymentId}/reject`)
  }

  return {
    cart,
    orders,
    myOrders,
    currentOrder,
    lastOrderId,
    cartTotal,
    cartCount,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    checkout,
    uploadProof,
    getSnapToken,
    fetchOrders,
    fetchMyOrders,
    updateOrderStatus,
    verifyPayment,
    rejectPayment,
  }
})