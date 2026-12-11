<template> 
  <footer class="bg-gray-900 text-gray-300 pt-12 pb-6">
    <div class="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
      <!-- Informasi Toko -->
      <div>
        <h3 class="text-xl font-bold text-white mb-3">DAKOFFE</h3>
        <p class="text-sm leading-relaxed">
          Menyajikan kopi terbaik dengan biji pilihan
          dan racikan penuh cinta sejak 2020.
        </p>
      </div>

      <!-- Link Cepat -->
      <div>
        <h4 class="text-white font-semibold mb-3">Menu</h4>
        <ul class="space-y-2 text-sm">
          <li><NuxtLink to="/" class="hover:text-amber-500">Home</NuxtLink></li>
          <li><NuxtLink to="/menu" class="hover:text-amber-500">Menu</NuxtLink></li>
          <li><NuxtLink to="/about" class="hover:text-amber-500">About</NuxtLink></li>
          <li><NuxtLink to="/contact" class="hover:text-amber-500">Contact</NuxtLink></li>
        </ul>
      </div>

      <!-- Kontak & Sosial Media -->
      <div>
        <h4 class="text-white font-semibold mb-3">Hubungi Kami</h4>
        <p class="text-sm mb-1">Jl. Kopi Nikmat No. 123, Bandung</p>
        <p class="text-sm mb-4">hello@dakoffe.com</p>
        <div class="flex gap-4">
          <a href="https://www.instagram.com/nurzazidhan.fahrl?stkn=dmswOGM1cDhydjhx&utm_source=qr" class="hover:text-amber-500">Instagram</a>
          <a href="#" class="hover:text-amber-500">Facebook</a>
          <a href="#" class="hover:text-amber-500">TikTok</a>
        </div>
      </div>
    </div>

    <!-- Copyright -->
    <div class="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
      © {{ new Date().getFullYear() }} Coffee Shop. All rights reserved.
    </div>
  </footer>
</template>