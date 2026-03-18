<template>
  <div class="overflow-x-hidden">
    <Navbar />

    <!-- Hero -->
    <section class="relative min-h-[90vh] flex items-center bg-stone-950 overflow-hidden">
      <!-- Background pattern -->
      <div class="absolute inset-0 opacity-10"
        style="background-image: radial-gradient(circle at 1px 1px, #d6d3d1 1px, transparent 0); background-size: 32px 32px;">
      </div>
      <!-- Glow -->
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                  w-[600px] h-[600px] rounded-full opacity-20"
        style="background: radial-gradient(circle, #D85A30 0%, transparent 70%);">
      </div>

      <div class="relative max-w-6xl mx-auto px-6 py-24 w-full">
        <div class="grid md:grid-cols-2 gap-16 items-center">

          <!-- Text -->
          <div>
            <div class="hero-badge inline-flex items-center gap-2 bg-white/10 border border-white/20
                        text-white/80 text-sm px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
              <span class="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              Catering Terpercaya #1 di Bandung
            </div>

            <h1 class="hero-title text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Sajian Lezat<br>
              untuk Setiap<br>
              <span class="text-primary">Momen</span>
            </h1>

            <p class="hero-desc text-stone-400 text-lg leading-relaxed mb-10 max-w-md">
              Pesan catering berkualitas dengan mudah. Menu lengkap,
              pengiriman tepat waktu, harga terjangkau untuk semua acara.
            </p>

            <div class="hero-cta flex flex-wrap gap-3">
              <RouterLink to="/menu"
                class="flex items-center gap-2 bg-primary text-white px-6 py-3.5
                       rounded-xl font-semibold hover:bg-orange-600 transition-all
                       hover:scale-105 active:scale-95 shadow-lg shadow-primary/30">
                Lihat Menu
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </RouterLink>
              <RouterLink to="/cart"
                class="flex items-center gap-2 bg-white/10 border border-white/20
                       text-white px-6 py-3.5 rounded-xl font-semibold
                       hover:bg-white/20 transition-all backdrop-blur-sm">
                Keranjang
                <span v-if="cartCount > 0"
                  class="bg-primary text-white text-xs w-5 h-5 rounded-full
                         flex items-center justify-center font-bold">
                  {{ cartCount }}
                </span>
              </RouterLink>
            </div>
          </div>

          <!-- Card ilustrasi -->
          <div class="hero-card hidden md:flex flex-col gap-4">
            <!-- Main card -->
            <div class="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-sm">
              <div class="flex items-center gap-4 mb-4">
                <div class="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center text-3xl">
                  🍱
                </div>
                <div>
                  <p class="text-white font-semibold">Nasi Tumpeng Komplit</p>
                  <p class="text-stone-400 text-sm">Catering Premium</p>
                </div>
                <div class="ml-auto text-primary font-bold">Rp 350k</div>
              </div>
              <div class="flex gap-2">
                <span class="text-xs bg-white/10 text-white/70 px-3 py-1 rounded-full">Nasi</span>
                <span class="text-xs bg-white/10 text-white/70 px-3 py-1 rounded-full">Lauk Lengkap</span>
                <span class="text-xs bg-primary/20 text-primary px-3 py-1 rounded-full">Populer</span>
              </div>
            </div>

            <!-- Stats mini cards -->
            <div class="grid grid-cols-2 gap-4">
              <div class="bg-white/10 border border-white/20 rounded-xl p-4 backdrop-blur-sm">
                <p class="text-2xl font-bold text-white">500+</p>
                <p class="text-stone-400 text-xs mt-0.5">Pelanggan Puas</p>
              </div>
              <div class="bg-white/10 border border-white/20 rounded-xl p-4 backdrop-blur-sm">
                <p class="text-2xl font-bold text-white">4.9 ★</p>
                <p class="text-stone-400 text-xs mt-0.5">Rating Rata-rata</p>
              </div>
            </div>

            <!-- Order notification -->
            <div class="order-notif flex items-center gap-3 bg-white/10 border border-white/20
                        rounded-xl p-3 backdrop-blur-sm">
              <div class="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <svg class="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
              </div>
              <div>
                <p class="text-white text-xs font-medium">Pesanan baru masuk!</p>
                <p class="text-stone-400 text-xs">Nasi Box x20 — barusan</p>
              </div>
              <div class="ml-auto w-2 h-2 bg-green-400 rounded-full animate-pulse flex-shrink-0"></div>
            </div>
          </div>

        </div>
      </div>

      <!-- Scroll indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <p class="text-stone-500 text-xs">Scroll</p>
        <svg class="w-4 h-4 text-stone-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
        </svg>
      </div>
    </section>

    <!-- Stats bar -->
    <section class="bg-primary">
      <div class="max-w-6xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        <div v-for="stat in stats" :key="stat.label"
          class="stat-item text-center">
          <div class="text-2xl font-bold text-white">{{ stat.value }}</div>
          <div class="text-sm text-white/70 mt-0.5">{{ stat.label }}</div>
        </div>
      </div>
    </section>

    <!-- Menu Populer -->
    <section class="max-w-6xl mx-auto px-6 py-20">
      <div class="menu-section-header flex items-end justify-between mb-10">
        <div>
          <p class="text-primary text-sm font-semibold mb-2 uppercase tracking-widest">Menu Pilihan</p>
          <h2 class="text-3xl font-bold text-stone-800">Menu Populer</h2>
          <p class="text-stone-400 mt-2">Pilihan terfavorit pelanggan kami</p>
        </div>
        <RouterLink to="/menu"
          class="hidden md:flex items-center gap-2 text-sm text-primary font-semibold
                 hover:gap-3 transition-all">
          Lihat semua
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </RouterLink>
      </div>

      <LoadingSpinner v-if="menuStore.loading" />

      <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-5">
        <div
          v-for="(menu, i) in menuStore.menus.slice(0, 4)"
          :key="menu.id"
          class="menu-card-item"
          :style="{ animationDelay: `${i * 0.1}s` }"
        >
          <MenuCard
            :menu="menu"
            @add="addToCart(menu)"
          />
        </div>
      </div>

      <div class="md:hidden text-center mt-8">
        <RouterLink to="/menu" class="btn-primary">Lihat Semua Menu</RouterLink>
      </div>
    </section>

    <!-- Keunggulan -->
    <section class="bg-stone-50 py-20 px-6">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <p class="text-primary text-sm font-semibold mb-2 uppercase tracking-widest">Kenapa Kami</p>
          <h2 class="text-3xl font-bold text-stone-800">Keunggulan DapurKita</h2>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <div v-for="(feat, i) in features" :key="feat.title"
            class="feature-card bg-white rounded-2xl p-6 border border-stone-200
                   hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
              :style="{ background: feat.bg }">
              {{ feat.icon }}
            </div>
            <h3 class="font-semibold text-stone-800 mb-2">{{ feat.title }}</h3>
            <p class="text-stone-400 text-sm leading-relaxed">{{ feat.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimoni -->
    <section class="max-w-6xl mx-auto px-6 py-20">
      <div class="text-center mb-12">
        <p class="text-primary text-sm font-semibold mb-2 uppercase tracking-widest">Testimoni</p>
        <h2 class="text-3xl font-bold text-stone-800">Kata Pelanggan Kami</h2>
      </div>

      <div class="grid md:grid-cols-3 gap-6">
        <div v-for="review in reviews" :key="review.name"
          class="review-card bg-white rounded-2xl p-6 border border-stone-200
                 hover:shadow-md transition-shadow">
          <div class="flex gap-1 mb-3">
            <span v-for="s in 5" :key="s" class="text-amber-400 text-sm">★</span>
          </div>
          <p class="text-stone-600 text-sm leading-relaxed mb-4">"{{ review.text }}"</p>
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 bg-primary/10 rounded-full flex items-center
                        justify-center text-primary font-bold text-sm">
              {{ review.name.charAt(0) }}
            </div>
            <div>
              <p class="font-medium text-stone-800 text-sm">{{ review.name }}</p>
              <p class="text-stone-400 text-xs">{{ review.event }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-stone-950 py-20 px-6 relative overflow-hidden">
      <div class="absolute inset-0 opacity-10"
        style="background-image: radial-gradient(circle at 1px 1px, #d6d3d1 1px, transparent 0); background-size: 32px 32px;">
      </div>
      <div class="relative max-w-2xl mx-auto text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
          Siap Pesan Sekarang?
        </h2>
        <p class="text-stone-400 mb-8 text-lg">
          Pilih menu favorit Anda dan kami siap melayani dengan sepenuh hati
        </p>
        <div class="flex flex-wrap gap-3 justify-center">
          <RouterLink to="/menu"
            class="flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-xl
                   font-semibold hover:bg-orange-600 transition-all hover:scale-105
                   active:scale-95 shadow-lg shadow-primary/30">
            Mulai Pesan
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </RouterLink>
          <RouterLink to="/register"
            class="flex items-center gap-2 bg-white/10 border border-white/20
                   text-white px-8 py-4 rounded-xl font-semibold
                   hover:bg-white/20 transition-all backdrop-blur-sm">
            Daftar Gratis
          </RouterLink>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import Navbar         from '@/components/layout/Navbar.vue'
import Footer         from '@/components/layout/Footer.vue'
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'
import MenuCard       from '@/components/MenuCard.vue'
import { useMenuStore  } from '@/stores/menuStore'
import { useOrderStore } from '@/stores/orderStore'
import type { Menu } from '@/types'

const menuStore  = useMenuStore()
const orderStore = useOrderStore()
const cartCount  = computed(() => orderStore.cartCount)

const stats = [
  { value: '500+', label: 'Pelanggan Puas' },
  { value: '50+',  label: 'Pilihan Menu' },
  { value: '5 Th', label: 'Pengalaman' },
  { value: '4.9★', label: 'Rating' },
]

const features = [
  {
    icon: '🍽️',
    bg: '#FEF3C7',
    title: 'Menu Berkualitas',
    desc: 'Dimasak oleh chef berpengalaman dengan bahan-bahan segar pilihan setiap harinya.',
  },
  {
    icon: '🚚',
    bg: '#DBEAFE',
    title: 'Pengiriman Tepat Waktu',
    desc: 'Kami menjamin pesanan tiba tepat waktu sesuai jadwal acara Anda.',
  },
  {
    icon: '💰',
    bg: '#D1FAE5',
    title: 'Harga Terjangkau',
    desc: 'Paket catering lengkap dengan harga yang bersahabat untuk semua kalangan.',
  },
]

const reviews = [
  {
    name: 'Budi Santoso',
    event: 'Acara Pernikahan',
    text: 'Makanannya enak banget, tamu undangan semua puas! Pelayanan juga sangat profesional.',
  },
  {
    name: 'Siti Rahayu',
    event: 'Arisan Keluarga',
    text: 'Sudah 3x pesan di DapurKita, selalu memuaskan. Rekomen banget buat acara apapun!',
  },
  {
    name: 'Ahmad Fauzi',
    event: 'Meeting Kantor',
    text: 'Nasi box-nya enak, porsinya juga besar. Harga sesuai dengan kualitas yang didapat.',
  },
]

function addToCart(menu: Menu) {
  orderStore.addToCart(menu)
  ;(window as any).$toast?.success(`${menu.name} ditambahkan!`)
}

onMounted(() => menuStore.fetchMenus())
</script>

<style scoped>
/* Hero animations */
.hero-badge {
  animation: fadeInDown 0.6s ease both;
}
.hero-title {
  animation: fadeInDown 0.6s ease 0.1s both;
}
.hero-desc {
  animation: fadeInDown 0.6s ease 0.2s both;
}
.hero-cta {
  animation: fadeInDown 0.6s ease 0.3s both;
}
.hero-card {
  animation: fadeInRight 0.8s ease 0.2s both;
}

/* Stats */
.stat-item {
  animation: fadeInUp 0.5s ease both;
}
.stat-item:nth-child(1) { animation-delay: 0.1s; }
.stat-item:nth-child(2) { animation-delay: 0.2s; }
.stat-item:nth-child(3) { animation-delay: 0.3s; }
.stat-item:nth-child(4) { animation-delay: 0.4s; }

/* Menu cards */
.menu-section-header {
  animation: fadeInUp 0.5s ease both;
}
.menu-card-item {
  animation: fadeInUp 0.5s ease both;
}

/* Feature cards */
.feature-card {
  animation: fadeInUp 0.5s ease both;
}

/* Review cards */
.review-card {
  animation: fadeInUp 0.5s ease both;
}

/* Order notif */
.order-notif {
  animation: fadeInUp 0.6s ease 0.5s both;
}

@keyframes fadeInDown {
  from { opacity: 0; transform: translateY(-20px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes fadeInRight {
  from { opacity: 0; transform: translateX(30px); }
  to   { opacity: 1; transform: translateX(0); }
}
</style>