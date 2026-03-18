<template>
  <footer class="bg-dark text-stone-400 mt-20">
    <div class="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <div class="flex items-center gap-2 mb-3">
          <div class="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
            <span class="text-white text-xs font-bold">DK</span>
          </div>
          <span class="text-white font-semibold">DapurKita</span>
        </div>
        <p class="text-sm leading-relaxed">
          Catering berkualitas untuk setiap momen spesial Anda.
        </p>
      </div>
      <div>
        <p class="text-white font-medium mb-3">Menu</p>
        <div class="flex flex-col gap-2 text-sm">
          <RouterLink to="/"     class="hover:text-white transition-colors">Beranda</RouterLink>
          <RouterLink to="/menu" class="hover:text-white transition-colors">Semua Menu</RouterLink>
          <RouterLink to="/cart" class="hover:text-white transition-colors">Keranjang</RouterLink>
        </div>
      </div>
      <div>
        <p class="text-white font-medium mb-3">Kontak</p>
        <div class="flex flex-col gap-2 text-sm">
          <span>📞 0812-3456-7890</span>
          <span>📧 info@dapurkita.id</span>
          <span>📍 Bandung, Jawa Barat</span>
        </div>
      </div>
    </div>
    <div class="border-t border-stone-700 py-4 text-center text-xs">
      © 2024 DapurKita. All rights reserved.
    </div>
  </footer>
</template>